#!/usr/bin/env python3
"""
Pré-renderiza as páginas do site para HTML estático (SEO, GEO, AEO, LLMO).

Corre depois de `npm run build`. Para cada página, abre o site construído num browser,
espera que o React desenhe a página e grava dist/<rota>/index.html com:
  - o <head> já com título, descrição, canonical, hreflang, Open Graph e schema.org;
  - o conteúdo da página dentro de <div id="root">.
O aspeto não muda: quando o JavaScript carrega, o React desenha a mesma página por cima.

As páginas do blog não entram aqui: são servidas por public_html/blog/vigias-seo.php
(conteúdo vem do WordPress e muda sem novo build).

Uso: python3 scripts/prerender.py [dist]
Requer: pip install playwright && playwright install chromium
"""
import http.server
import os
import re
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright

DIST = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "dist")
HOUSES = ["casa-sol", "casa-gaio", "casa-cal", "casa-feto", "casa-ocre"]
ROUTES = {
    "pt": ["", "casas/", "envolvente/", "vigias/", "experiencias/", "reservas/", "contacto/", "politica-de-privacidade/", "termos-e-condicoes/"] + [f"casas/{h}/" for h in HOUSES],
    "es": ["", "casas/", "entorno/", "vigias/", "experiencias/", "reservas/", "contacto/", "politica-de-privacidad/", "terminos-y-condiciones/"] + [f"casas/{h}/" for h in HOUSES],
    "en": ["", "houses/", "surroundings/", "about/", "experiences/", "book/", "contact/", "privacy-policy/", "terms-and-conditions/"] + [f"houses/{h}/" for h in HOUSES],
}
BLOCK = re.compile(r"googletagmanager|google-analytics|facebook|fbcdn|youtube|ytimg|direct-book|siteminder|doubleclick|maps\.google|googleapis\.com/maps")

shell = open(os.path.join(DIST, "index.html"), encoding="utf-8").read()


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=DIST, **k)

    def log_message(self, *a):
        pass

    def send_head(self):
        path = self.translate_path(self.path.split("?")[0])
        if not os.path.exists(path) or os.path.isdir(path):
            self.path = "/index.html"
        return super().send_head()


def serve():
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", 4791), Handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


EXTRACT = """
() => {
  const root = document.getElementById('root').cloneNode(true);
  root.querySelectorAll('iframe, noscript, script:not([type="application/ld+json"])').forEach(e => e.remove());
  const sel = 'meta[name="description"], meta[property^="og:"]:not([property="og:site_name"]), meta[name^="twitter:"]:not([name="twitter:card"]), link[rel="canonical"], link[rel="alternate"]';
  const head = [...document.head.querySelectorAll(sel)].map(e => { const c = e.cloneNode(); c.setAttribute('data-prerender', ''); return c.outerHTML; }).join('\\n    ');
  return { title: document.title, lang: document.documentElement.lang, head, body: root.innerHTML };
}
"""


def build_page(snap):
    html = shell
    html = re.sub(r'<html lang="[^"]*"', f'<html lang="{snap["lang"] or "pt-PT"}"', html, count=1)
    title = snap["title"].replace("&", "&amp;").replace("<", "&lt;")
    html = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", html, count=1, flags=re.S)
    html = html.replace("</head>", f"    {snap['head']}\n  </head>", 1)
    html = html.replace('<div id="root"></div>', f'<div id="root">{snap["body"]}</div>', 1)
    return html


def main():
    httpd = serve()
    pages = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1366, "height": 900})
        ctx.add_init_script("try{localStorage.setItem('vigias_cookie_consent','accepted')}catch(e){}")
        ctx.route(BLOCK, lambda r: r.abort())
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        for lang, routes in ROUTES.items():
            for r in routes:
                path = f"/{lang}/{r}"
                page.goto(f"http://127.0.0.1:4791{path}", wait_until="networkidle")
                page.wait_for_timeout(600)
                snap = page.evaluate(EXTRACT)
                if len(snap["body"]) < 500 or 'application/ld+json' not in snap["body"] or 'rel="canonical"' not in snap["head"]:
                    raise SystemExit(f"Página vazia ou sem schema: {path}")
                out = os.path.join(DIST, lang, r, "index.html")
                os.makedirs(os.path.dirname(out), exist_ok=True)
                with open(out, "w", encoding="utf-8") as f:
                    f.write(build_page(snap))
                pages.append(path)
        browser.close()
    httpd.shutdown()
    if errors:
        print("Avisos JS:", errors[:5])
    print(f"{len(pages)} páginas pré-renderizadas")


if __name__ == "__main__":
    main()
