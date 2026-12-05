import { Helmet } from "react-helmet-async";
import { Language, routes, languages } from "../lib/i18n";
import { useLocation } from "react-router-dom";
import { organization, website, breadcrumbs, OG_LOCALE, HREFLANG, DEFAULT_IMAGE } from "../lib/schema";

interface SEOProps {
  title: string;
  description: string;
  lang: Language;
  /** Imagem para partilhas (Open Graph). */
  image?: string;
  /** Tipo Open Graph: website ou article. */
  ogType?: "website" | "article";
  /** Tipo schema.org da página (WebPage, ContactPage, AboutPage, CollectionPage...). */
  pageType?: string;
  /** Nós schema.org extra desta página (FAQ, casa, artigo...). */
  schema?: (Record<string, unknown> | null | undefined)[];
  /** Nome curto para o último nível do breadcrumb. */
  crumb?: string;
}

export function SEO({ title, description, lang, image, ogType = "website", pageType = "WebPage", schema = [], crumb }: SEOProps) {
  const location = useLocation();
  const baseUrl = "https://vigias.pt";
  
  // Find the route key based on the current pathname
  const currentRoutes = routes[lang];
  let routeKey = '';
  
  for (const [key, path] of Object.entries(currentRoutes)) {
    // Exact match or base match for dynamic routes (like /pt/casas/casa-sol)
    if (location.pathname === path || (path !== `/${lang}/` && location.pathname.startsWith(path))) {
      routeKey = key;
      break;
    }
  }

  // Fallback to home if not found
  if (!routeKey) routeKey = 'home';
  
  // Extract trailing dynamic parts (like /casa-sol from /pt/casas/casa-sol)
  const basePath = currentRoutes[routeKey as keyof typeof currentRoutes];
  const dynamicPart = location.pathname.substring(basePath.length);
  const normalizedDynamicPart = dynamicPart ? (dynamicPart.endsWith('/') ? dynamicPart : `${dynamicPart}/`) : '';

  let canonicalPath = location.pathname;
  if (!canonicalPath.endsWith('/')) {
    canonicalPath = `${canonicalPath}/`;
  }

  return (
    <Helmet>
        <html lang={lang === 'pt' ? 'pt-PT' : lang === 'es' ? 'es-ES' : 'en'} />
        <title>{title}</title>
        <meta name="description" content={description} />
        
        {/* Hreflang tags para SEO */}
        {languages.map((l) => {
          const alternatePath = routes[l as Language][routeKey as keyof typeof routes['pt']];
          const hreflangValue = l === 'pt' ? 'pt-PT' : l === 'es' ? 'es-ES' : 'en';
          return (
            <link 
              key={l} 
              rel="alternate" 
              hrefLang={hreflangValue} 
              href={`${baseUrl}${alternatePath}${normalizedDynamicPart}`} 
            />
          );
        })}
        {/* x-default tag recommended by Google */}
        <link 
          rel="alternate" 
          hrefLang="x-default" 
          href={`${baseUrl}${routes['pt'][routeKey as keyof typeof routes['pt']]}${normalizedDynamicPart}`} 
        />
        
        <link rel="canonical" href={`${baseUrl}${canonicalPath}`} />

        {/* Partilhas (Open Graph / Twitter) */}
        <meta property="og:locale" content={OG_LOCALE[lang]} />
        <meta property="og:type" content={ogType} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`${baseUrl}${canonicalPath}`} />
        <meta property="og:image" content={image || DEFAULT_IMAGE} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image || DEFAULT_IMAGE} />

        {/* Dados estruturados (schema.org) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              website(lang),
              organization(lang),
              {
                "@type": pageType,
                "@id": `${baseUrl}${canonicalPath}#webpage`,
                url: `${baseUrl}${canonicalPath}`,
                name: title,
                description,
                inLanguage: HREFLANG[lang],
                isPartOf: { "@id": `${baseUrl}/#website` },
                about: { "@id": `${baseUrl}/#organization` },
                primaryImageOfPage: image || DEFAULT_IMAGE,
              },
              breadcrumbs(lang, canonicalPath, crumb || title.split(/\s[|·]\s/)[0]),
              ...schema,
            ].filter(Boolean),
          })}
        </script>
    </Helmet>
  );
}
