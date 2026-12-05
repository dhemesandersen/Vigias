<?php
/**
 * Vigias SEO: entrega aos motores de busca e às IAs o conteúdo do blog já escrito no HTML,
 * com título, descrição, canonical, hreflang, Open Graph e schema.org (JSON-LD).
 * Também gera /sitemap.xml (site inteiro) e /llms.txt.
 *
 * Fica em public_html/blog/vigias-seo.php e é chamado pelas regras do .htaccess da raiz:
 *   /sitemap.xml          -> ?type=sitemap
 *   /llms.txt             -> ?type=llms
 *   /{pt|es|en}/blog/     -> ?type=page&lang=xx
 *   /{pt|es|en}/blog/slug -> ?type=page&lang=xx&slug=slug
 * Depois de carregar, o React substitui o conteúdo pelo blog normal do site.
 */

define('WP_USE_THEMES', false);
require __DIR__ . '/wp-load.php';

const VS_SITE = 'https://vigias.pt';
const VS_LOGO = 'https://criealgo.pro/vigias/vigiaslogo1.png';
const VS_HREFLANG = ['pt' => 'pt-PT', 'es' => 'es-ES', 'en' => 'en'];
const VS_OGLOCALE = ['pt' => 'pt_PT', 'es' => 'es_ES', 'en' => 'en_GB'];

$VS_ROUTES = [
	'pt' => ['home' => '/pt/', 'houses' => '/pt/casas/', 'surroundings' => '/pt/envolvente/', 'about' => '/pt/vigias/', 'experiences' => '/pt/experiencias/', 'book' => '/pt/reservas/', 'contact' => '/pt/contacto/', 'blog' => '/pt/blog/'],
	'es' => ['home' => '/es/', 'houses' => '/es/casas/', 'surroundings' => '/es/entorno/', 'about' => '/es/vigias/', 'experiences' => '/es/experiencias/', 'book' => '/es/reservas/', 'contact' => '/es/contacto/', 'blog' => '/es/blog/'],
	'en' => ['home' => '/en/', 'houses' => '/en/houses/', 'surroundings' => '/en/surroundings/', 'about' => '/en/about/', 'experiences' => '/en/experiences/', 'book' => '/en/book/', 'contact' => '/en/contact/', 'blog' => '/en/blog/'],
];
const VS_HOUSES = ['casa-sol', 'casa-gaio', 'casa-cal', 'casa-feto', 'casa-ocre'];

$VS_TXT = [
	'pt' => ['blog_title' => 'Blog Vigias · Alto Alentejo, Serra de S. Mamede e slow travel', 'blog_desc' => 'Guias e artigos sobre o Alto Alentejo, Serra de S. Mamede, Marvão, Castelo de Vide, casas privadas, natureza, património e slow travel.', 'h1' => 'Blog Vigias', 'h2' => 'Guias para viver o Alto Alentejo com calma', 'home' => 'Início', 'read' => 'Ler artigo', 'more' => 'Outras histórias', 'published' => 'Publicado em'],
	'es' => ['blog_title' => 'Blog Vigias · Alto Alentejo, Sierra de S. Mamede y slow travel', 'blog_desc' => 'Guías y artículos sobre el Alto Alentejo, la Sierra de S. Mamede, Marvão, Castelo de Vide, casas privadas, naturaleza, patrimonio y slow travel.', 'h1' => 'Blog Vigias', 'h2' => 'Guías para vivir el Alto Alentejo con calma', 'home' => 'Inicio', 'read' => 'Leer artículo', 'more' => 'Otras historias', 'published' => 'Publicado el'],
	'en' => ['blog_title' => 'Vigias Blog · Northern Alentejo, Serra de S. Mamede and slow travel', 'blog_desc' => 'Guides and articles about Northern Alentejo, Serra de S. Mamede, Marvão, Castelo de Vide, private houses, nature, heritage and slow travel.', 'h1' => 'Vigias Blog', 'h2' => 'Guides to experience Northern Alentejo peacefully', 'home' => 'Home', 'read' => 'Read article', 'more' => 'More stories', 'published' => 'Published on'],
];

function vs_e($s) { return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8'); }
function vs_plain($s) { return trim(preg_replace('/\s+/', ' ', html_entity_decode(wp_strip_all_tags((string) $s), ENT_QUOTES, 'UTF-8'))); }

/** Artigos publicados de uma língua, no formato usado aqui. */
function vs_posts($lang) {
	if (!function_exists('vigias_site_slug')) {
		return [];
	}
	$q = new WP_Query(['post_type' => 'post', 'post_status' => 'publish', 'category_name' => $lang, 'posts_per_page' => 200, 'orderby' => 'date', 'order' => 'DESC', 'no_found_rows' => true]);
	$out = [];
	foreach ($q->posts as $p) {
		$html = apply_filters('the_content', $p->post_content);
		$summary = has_excerpt($p) ? $p->post_excerpt : wp_trim_words(wp_strip_all_tags($html), 40);
		$img = get_the_post_thumbnail_url($p, 'full');
		if (!$img && preg_match('/<img[^>]+src="([^"]+)"/', $html, $m)) {
			$img = $m[1];
		}
		$slug = vigias_site_slug($p, $lang);
		$title = vs_plain(get_the_title($p));
		$out[$slug] = [
			'id' => $p->ID, 'slug' => $slug, 'title' => $title, 'summary' => vs_plain($summary), 'html' => $html, 'image' => $img ?: '',
			'url' => VS_SITE . '/' . $lang . '/blog/' . $slug . '/',
			'published' => get_post_time('c', true, $p), 'modified' => get_post_modified_time('c', true, $p),
			'seo_title' => get_post_meta($p->ID, '_vigias_seo_title', true) ?: $title . ' | Vigias',
			'seo_desc' => get_post_meta($p->ID, '_vigias_seo_description', true) ?: vs_plain($summary),
			'words' => str_word_count(vs_plain($html)),
		];
	}
	return $out;
}

$type = $_GET['type'] ?? 'page';

/* ---------- sitemap.xml (site inteiro + blog) ---------- */
if ($type === 'sitemap') {
	header('Content-Type: application/xml; charset=utf-8');
	header('Cache-Control: public, max-age=3600');
	$urls = [];
	foreach (array_keys($VS_ROUTES['pt']) as $key) {
		$alts = [];
		foreach ($VS_ROUTES as $l => $r) { $alts[$l] = VS_SITE . $r[$key]; }
		foreach ($alts as $l => $u) { $urls[] = ['loc' => $u, 'alts' => $alts, 'lastmod' => null]; }
	}
	foreach (VS_HOUSES as $h) {
		$alts = [];
		foreach ($VS_ROUTES as $l => $r) { $alts[$l] = VS_SITE . $r['houses'] . $h . '/'; }
		foreach ($alts as $l => $u) { $urls[] = ['loc' => $u, 'alts' => $alts, 'lastmod' => null]; }
	}
	$all = [];
	foreach (array_keys($VS_ROUTES) as $l) { $all[$l] = vs_posts($l); }
	foreach ($all as $l => $posts) {
		foreach ($posts as $slug => $p) {
			$alts = [];
			foreach ($all as $l2 => $p2) { if (isset($p2[$slug])) { $alts[$l2] = $p2[$slug]['url']; } }
			$urls[] = ['loc' => $p['url'], 'alts' => count($alts) > 1 ? $alts : [], 'lastmod' => substr($p['modified'], 0, 10)];
		}
	}
	echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
	echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' . "\n";
	foreach ($urls as $u) {
		echo "  <url>\n    <loc>" . vs_e($u['loc']) . "</loc>\n";
		if ($u['lastmod']) { echo '    <lastmod>' . $u['lastmod'] . "</lastmod>\n"; }
		foreach ($u['alts'] as $l => $a) { echo '    <xhtml:link rel="alternate" hreflang="' . VS_HREFLANG[$l] . '" href="' . vs_e($a) . "\"/>\n"; }
		if (isset($u['alts']['pt'])) { echo '    <xhtml:link rel="alternate" hreflang="x-default" href="' . vs_e($u['alts']['pt']) . "\"/>\n"; }
		echo "  </url>\n";
	}
	echo "</urlset>\n";
	exit;
}

/* ---------- llms.txt (guia do site para assistentes de IA) ---------- */
if ($type === 'llms') {
	header('Content-Type: text/plain; charset=utf-8');
	header('Cache-Control: public, max-age=3600');
	$r = $VS_ROUTES;
	echo "# Vigias\n\n";
	echo "> Vigias são cinco casas privadas de turismo rural, cada uma com piscina própria, no Parque Natural da Serra de São Mamede, no Alto Alentejo (Portugal), perto de Marvão e Castelo de Vide. Reserva direta em vigias.pt.\n\n";
	echo "Five private country houses, each with its own pool, inside the Serra de São Mamede Natural Park in Northern Alentejo, Portugal, close to Marvão and Castelo de Vide. Site available in Portuguese, Spanish and English.\n\n";
	echo "## Páginas principais\n\n";
	echo "- [Casas](" . VS_SITE . $r['pt']['houses'] . "): Casa Sol, Casa Gaio, Casa Cal, Casa Feto e Casa Ocre\n";
	foreach (VS_HOUSES as $h) { echo "- [" . ucwords(str_replace('-', ' ', $h)) . "](" . VS_SITE . $r['pt']['houses'] . $h . "/)\n"; }
	echo "- [Envolvente](" . VS_SITE . $r['pt']['surroundings'] . "): Serra de S. Mamede, Marvão, Castelo de Vide\n";
	echo "- [Experiências](" . VS_SITE . $r['pt']['experiences'] . ")\n";
	echo "- [Sobre as Vigias](" . VS_SITE . $r['pt']['about'] . ")\n";
	echo "- [Reservas](" . VS_SITE . $r['pt']['book'] . ")\n";
	echo "- [Contacto](" . VS_SITE . $r['pt']['contact'] . ")\n";
	echo "- English: [Houses](" . VS_SITE . $r['en']['houses'] . "), [Book](" . VS_SITE . $r['en']['book'] . ")\n";
	echo "- Español: [Casas](" . VS_SITE . $r['es']['houses'] . "), [Reservas](" . VS_SITE . $r['es']['book'] . ")\n\n";
	foreach (['pt' => 'Blog (português)', 'es' => 'Blog (español)', 'en' => 'Blog (English)'] as $l => $label) {
		$posts = vs_posts($l);
		if (!$posts) { continue; }
		echo "## $label\n\n";
		foreach ($posts as $p) { echo "- [" . $p['title'] . "](" . $p['url'] . "): " . $p['seo_desc'] . "\n"; }
		echo "\n";
	}
	echo "## Opcional\n\n- [Sitemap](" . VS_SITE . "/sitemap.xml)\n";
	exit;
}

/* ---------- páginas do blog com conteúdo no HTML ---------- */
$lang = in_array($_GET['lang'] ?? '', ['pt', 'es', 'en'], true) ? $_GET['lang'] : 'pt';
$slug = trim(preg_replace('/[^a-z0-9-]/', '', strtolower($_GET['slug'] ?? '')), '-');
$t = $VS_TXT[$lang];
$shell = file_get_contents(dirname(__DIR__) . '/index.html');
$posts = vs_posts($lang);
$blogUrl = VS_SITE . $VS_ROUTES[$lang]['blog'];
$org = [
	'@type' => ['Organization', 'LodgingBusiness'], '@id' => VS_SITE . '/#organization', 'name' => 'Vigias', 'alternateName' => 'As Vigias',
	'url' => VS_SITE . '/', 'logo' => VS_LOGO, 'image' => VS_LOGO,
	'description' => 'Cinco casas privadas com piscina no Parque Natural da Serra de São Mamede, Alto Alentejo.',
	'address' => ['@type' => 'PostalAddress', 'addressRegion' => 'Portalegre', 'addressCountry' => 'PT'],
];
$status = 200;

if ($slug !== '') {
	$post = $posts[$slug] ?? null;
	if (!$post) {
		$status = 404;
		$title = $t['blog_title'];
		$desc = $t['blog_desc'];
		$canonical = $blogUrl;
		$alts = [];
		$schema = null;
		$body = '';
		$image = '';
	} else {
		$title = $post['seo_title'];
		$desc = $post['seo_desc'];
		$canonical = $post['url'];
		$image = $post['image'];
		$alts = [];
		foreach (array_keys($VS_ROUTES) as $l) {
			if ($l === $lang) { $alts[$l] = $post['url']; continue; }
			$other = vs_posts($l);
			if (isset($other[$slug])) { $alts[$l] = $other[$slug]['url']; }
		}
		if (count($alts) < 2) { $alts = []; }
		$schema = ['@context' => 'https://schema.org', '@graph' => [
			[
				'@type' => 'BlogPosting', '@id' => $post['url'] . '#article', 'headline' => $post['title'], 'description' => $desc,
				'image' => $image ? [$image] : [], 'datePublished' => $post['published'], 'dateModified' => $post['modified'],
				'inLanguage' => VS_HREFLANG[$lang], 'wordCount' => $post['words'],
				'author' => ['@id' => VS_SITE . '/#organization'], 'publisher' => ['@id' => VS_SITE . '/#organization'],
				'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $post['url']],
				'isPartOf' => ['@type' => 'Blog', '@id' => $blogUrl . '#blog', 'name' => $t['h1'], 'url' => $blogUrl],
				'about' => [['@type' => 'Place', 'name' => 'Serra de São Mamede'], ['@type' => 'Place', 'name' => 'Alto Alentejo']],
				'speakable' => ['@type' => 'SpeakableSpecification', 'cssSelector' => ['h1', '.vs-summary']],
			],
			['@type' => 'BreadcrumbList', 'itemListElement' => [
				['@type' => 'ListItem', 'position' => 1, 'name' => $t['home'], 'item' => VS_SITE . $VS_ROUTES[$lang]['home']],
				['@type' => 'ListItem', 'position' => 2, 'name' => 'Blog', 'item' => $blogUrl],
				['@type' => 'ListItem', 'position' => 3, 'name' => $post['title'], 'item' => $post['url']],
			]],
			$org,
		]];
		$others = array_slice(array_values(array_filter($posts, function ($p) use ($slug) { return $p['slug'] !== $slug; })), 0, 2);
		$back = ['pt' => '← Voltar ao Blog', 'es' => '← Volver al Blog', 'en' => '← Back to Blog'][$lang];
		$body = '<article class="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-warm-white"><div class="max-w-3xl mx-auto">'
			. '<a href="' . vs_e($VS_ROUTES[$lang]['blog']) . '" class="text-stone-400 uppercase tracking-widest text-xs font-semibold hover:text-olive-900 transition mb-8 inline-block">' . $back . '</a>'
			. '<h1 class="font-serif text-3xl sm:text-4xl text-olive-900 mb-8 leading-tight tracking-tight">' . vs_e($post['title']) . '</h1>'
			. ($image ? '<div class="w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-md mb-12 bg-zinc-200"><img src="' . vs_e($image) . '" alt="' . vs_e($post['title']) . '" class="w-full h-full object-cover"></div>' : '')
			. '<div class="prose prose-stone max-w-none text-olive-800 font-sans leading-relaxed text-lg mb-16">'
			. '<p class="lead vs-summary text-lg sm:text-xl text-stone-500 font-serif italic mb-8 leading-relaxed border-l-2 border-olive-900/40 pl-6">' . vs_e($post['summary']) . '</p>'
			. '<div class="vigias-wp-content text-stone-700">' . $post['html'] . '</div></div>'
			. '<p class="text-stone-400 text-sm">' . $t['published'] . ' <time datetime="' . vs_e($post['published']) . '">' . date_i18n('j F Y', strtotime($post['published'])) . '</time></p>'
			. '</div></article>';
		if ($others) {
			$body .= '<section class="max-w-4xl mx-auto px-4 py-16"><h2 class="font-serif text-2xl text-olive-900 mb-6">' . $t['more'] . '</h2><ul>';
			foreach ($others as $o) { $body .= '<li><a href="' . vs_e($VS_ROUTES[$lang]['blog'] . $o['slug']) . '">' . vs_e($o['title']) . '</a></li>'; }
			$body .= '</ul></section>';
		}
	}
} else {
	$title = $t['blog_title'];
	$desc = $t['blog_desc'];
	$canonical = $blogUrl;
	$image = $posts ? reset($posts)['image'] : '';
	$alts = [];
	foreach ($VS_ROUTES as $l => $r) { $alts[$l] = VS_SITE . $r['blog']; }
	$items = [];
	$i = 1;
	foreach ($posts as $p) { $items[] = ['@type' => 'ListItem', 'position' => $i++, 'url' => $p['url'], 'name' => $p['title']]; }
	$schema = ['@context' => 'https://schema.org', '@graph' => [
		['@type' => 'Blog', '@id' => $blogUrl . '#blog', 'name' => $t['h1'], 'description' => $desc, 'url' => $blogUrl, 'inLanguage' => VS_HREFLANG[$lang], 'publisher' => ['@id' => VS_SITE . '/#organization'],
			'blogPost' => array_map(function ($p) { return ['@type' => 'BlogPosting', 'headline' => $p['title'], 'url' => $p['url'], 'datePublished' => $p['published'], 'image' => $p['image']]; }, array_values($posts))],
		['@type' => 'ItemList', 'itemListElement' => $items],
		['@type' => 'BreadcrumbList', 'itemListElement' => [
			['@type' => 'ListItem', 'position' => 1, 'name' => $t['home'], 'item' => VS_SITE . $VS_ROUTES[$lang]['home']],
			['@type' => 'ListItem', 'position' => 2, 'name' => 'Blog', 'item' => $blogUrl],
		]],
		$org,
	]];
	$body = '<section class="pt-24 pb-24 px-4 sm:px-6 lg:px-8 bg-warm-white min-h-[70vh]"><div class="max-w-4xl mx-auto text-center mb-16">'
		. '<h1 class="font-serif text-4xl md:text-5xl text-olive-900 mb-6">' . vs_e($t['h1']) . '</h1>'
		. '<p class="text-stone-500 text-lg md:text-xl font-light tracking-wide uppercase mb-12">' . vs_e($t['h2']) . '</p></div>'
		. '<div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">';
	foreach ($posts as $p) {
		$body .= '<article class="group flex flex-col gap-6"><a href="' . vs_e($VS_ROUTES[$lang]['blog'] . $p['slug']) . '" class="block">'
			. '<div class="aspect-[4/3] overflow-hidden rounded-md mb-6 bg-zinc-200">' . ($p['image'] ? '<img src="' . vs_e($p['image']) . '" alt="' . vs_e($p['title']) . '" class="w-full h-full object-cover">' : '') . '</div>'
			. '<h3 class="font-serif text-2xl text-brand-ink mb-3 leading-snug">' . vs_e($p['title']) . '</h3>'
			. '<p class="text-brand-ink/60 font-sans mb-4 line-clamp-2 text-sm">' . vs_e($p['summary']) . '</p></a></article>';
	}
	$body .= '</div></section>';
}

/* Cabeçalho: tira o título e as metas genéricas do site e põe as da página. */
$head = '<title>' . vs_e($title) . "</title>\n"
	. '    <meta name="description" content="' . vs_e($desc) . '" data-prerender />' . "\n"
	. '    <meta name="robots" content="' . ($status === 404 ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1') . '" />' . "\n"
	. '    <link rel="canonical" href="' . vs_e($canonical) . '" data-prerender />' . "\n";
foreach ($alts as $l => $u) { $head .= '    <link rel="alternate" hreflang="' . VS_HREFLANG[$l] . '" href="' . vs_e($u) . '" data-prerender />' . "\n"; }
if (isset($alts['pt'])) { $head .= '    <link rel="alternate" hreflang="x-default" href="' . vs_e($alts['pt']) . '" data-prerender />' . "\n"; }
$head .= '    <meta property="og:locale" content="' . VS_OGLOCALE[$lang] . '" data-prerender />' . "\n"
	. '    <meta property="og:type" content="' . ($slug !== '' ? 'article' : 'website') . '" data-prerender />' . "\n"
	. '    <meta property="og:title" content="' . vs_e($title) . '" data-prerender />' . "\n"
	. '    <meta property="og:description" content="' . vs_e($desc) . '" data-prerender />' . "\n"
	. '    <meta property="og:url" content="' . vs_e($canonical) . '" data-prerender />' . "\n"
	. ($image ? '    <meta property="og:image" content="' . vs_e($image) . '" data-prerender />' . "\n" . '    <meta name="twitter:image" content="' . vs_e($image) . '" data-prerender />' . "\n" : '')
	. '    <meta name="twitter:title" content="' . vs_e($title) . '" data-prerender />' . "\n"
	. '    <meta name="twitter:description" content="' . vs_e($desc) . '" data-prerender />' . "\n";
if (!empty($schema)) {
	$head .= '    <script type="application/ld+json" data-prerender>' . wp_json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "</script>\n";
}

$privacy = ['pt' => 'politica-de-privacidade', 'es' => 'politica-de-privacidad', 'en' => 'privacy-policy'][$lang];
$tplFile = dirname(__DIR__) . '/' . $lang . '/' . $privacy . '/index.html';
$html = is_readable($tplFile) ? file_get_contents($tplFile) : $shell;
$html = preg_replace('#\s*<(meta|link)[^>]*data-prerender[^>]*>#', '', $html);
$html = preg_replace('#<script type="application/ld\+json">.*?</script>#s', '', $html);
$html = preg_replace('/<html lang="[^"]*"/', '<html lang="' . VS_HREFLANG[$lang] . '"', $html, 1);
$html = preg_replace('#<title>.*?</title>\s*#s', '', $html, 1);
$html = preg_replace('#\s*<meta (property|name)="(og:locale|og:type|og:title|og:description|og:url|twitter:title|twitter:description)"[^>]*>#', '', $html);
$html = str_replace('</head>', '    ' . $head . '  </head>', $html);
if (strpos($html, '<div id="root"></div>') !== false) {
	$html = str_replace('<div id="root"></div>', '<div id="root"><main class="flex-grow pt-20">' . $body . '</main></div>', $html);
} else {
	$html = preg_replace_callback('#(<main[^>]*>).*(</main>)#s', function ($m) use ($body) { return $m[1] . $body . $m[2]; }, $html, 1);
}

status_header($status);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('X-Robots-Tag: ' . ($status === 404 ? 'noindex' : 'index, follow'));
echo $html;
