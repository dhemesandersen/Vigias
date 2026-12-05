# Blog WordPress (vigias.pt/blog/)

O WordPress em `public_html/blog/` guarda os artigos. As páginas `/pt/blog`, `/es/blog` e `/en/blog` do site vão buscá-los a `/blog/wp-json/vigias/v1/posts?lang=xx` (ver `src/lib/wpBlog.ts`). Se a API falhar, o site usa `src/data/blog.ts`.

- `vigias-headless.php` está em `blog/wp-content/mu-plugins/` no servidor.
- Língua do artigo = categoria `pt`, `es` ou `en`.
- Slugs terminados em `-es` / `-en` perdem o sufixo no endereço do site.
- Quem abre `/blog/` no navegador é redirecionado para o blog do site (exceto pré-visualizações).

## SEO, GEO, AEO e LLMO (dezembro 2026)

- `npm run build:seo` = build + pré-renderização (`scripts/prerender.py`, precisa de Playwright). Gera `dist/<língua>/<página>/index.html` com o texto da página, metas, Open Graph, hreflang e schema.org. Publicar SEMPRE com este comando: as páginas pré-renderizadas apontam para os ficheiros JS/CSS do build em que foram geradas.
- Schema por página em `src/lib/schema.ts` e `src/components/SEO.tsx` (WebSite, Organization/LodgingBusiness, WebPage, BreadcrumbList, FAQPage na home, House/Accommodation nas casas, Blog/BlogPosting).
- `wordpress/vigias-seo.php` (no servidor em `blog/vigias-seo.php`) serve `/sitemap.xml`, `/llms.txt` e as páginas `/xx/blog/...` com o conteúdo do WordPress já no HTML. Regras no `public/.htaccess`.
- `public/robots.txt` permite motores de busca e assistentes de IA e aponta para o sitemap.
