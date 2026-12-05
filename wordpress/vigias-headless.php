<?php
/**
 * Plugin Name: Vigias Headless
 * Description: Liga o blog WordPress às páginas de blog do site vigias.pt (React). Os artigos são escritos aqui e mostrados no site com o mesmo layout.
 * Version: 1.0.0
 * Author: CrieAlgo
 */

if (!defined('ABSPATH')) {
	exit;
}

const VIGIAS_SITE = 'https://vigias.pt';
const VIGIAS_LANGS = ['pt', 'es', 'en'];

/** Língua do artigo pela categoria (pt, es, en). Sem categoria de língua = pt. */
function vigias_post_lang($post) {
	$slugs = wp_get_post_categories($post->ID, ['fields' => 'slugs']);
	foreach (['es', 'en', 'pt'] as $lang) {
		if (in_array($lang, $slugs, true)) {
			return $lang;
		}
	}
	return 'pt';
}

/** Endereço do artigo no site: tira o sufixo -es / -en usado para evitar slugs repetidos no WordPress. */
function vigias_site_slug($post, $lang) {
	return preg_replace('/-' . preg_quote($lang, '/') . '$/', '', $post->post_name);
}

function vigias_site_url($post) {
	$lang = vigias_post_lang($post);
	return VIGIAS_SITE . '/' . $lang . '/blog/' . vigias_site_slug($post, $lang);
}

/* "Ver artigo" no painel abre a página do site. */
add_filter('post_link', function ($url, $post) {
	if ($post->post_type === 'post' && $post->post_status === 'publish') {
		return vigias_site_url($post);
	}
	return $url;
}, 10, 2);

/* A pré-visualização de rascunhos continua no WordPress. */
add_filter('preview_post_link', function ($url, $post) {
	return add_query_arg(['p' => $post->ID, 'preview' => 'true'], home_url('/'));
}, 10, 2);

/* O blog público é o do site: quem abre /blog/ no navegador é enviado para o site. */
add_action('template_redirect', function () {
	if (is_preview() || is_feed()) {
		return;
	}
	if (is_singular('post')) {
		wp_redirect(vigias_site_url(get_queried_object()), 301);
		exit;
	}
	wp_redirect(VIGIAS_SITE . '/pt/blog/', 302);
	exit;
});

/* Campos de SEO do site (título e descrição), editáveis em cada artigo. */
add_action('init', function () {
	foreach (['_vigias_seo_title', '_vigias_seo_description'] as $key) {
		register_post_meta('post', $key, [
			'type' => 'string',
			'single' => true,
			'show_in_rest' => false,
			'auth_callback' => function () {
				return current_user_can('edit_posts');
			},
		]);
	}
});

add_action('add_meta_boxes', function () {
	add_meta_box('vigias_seo', 'SEO no site (opcional)', function ($post) {
		wp_nonce_field('vigias_seo', 'vigias_seo_nonce');
		$t = get_post_meta($post->ID, '_vigias_seo_title', true);
		$d = get_post_meta($post->ID, '_vigias_seo_description', true);
		echo '<p><label><strong>Título para o Google</strong><br><input type="text" name="vigias_seo_title" value="' . esc_attr($t) . '" style="width:100%"></label></p>';
		echo '<p><label><strong>Descrição para o Google</strong><br><textarea name="vigias_seo_description" rows="3" style="width:100%">' . esc_textarea($d) . '</textarea></label></p>';
		echo '<p class="description">Se ficar vazio, o site usa o título do artigo e o excerto. A língua do artigo é a categoria: Português, Español ou English.</p>';
	}, 'post', 'normal', 'default');
});

add_action('save_post_post', function ($post_id) {
	if (!isset($_POST['vigias_seo_nonce']) || !wp_verify_nonce($_POST['vigias_seo_nonce'], 'vigias_seo')) {
		return;
	}
	if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
		return;
	}
	if (!current_user_can('edit_post', $post_id)) {
		return;
	}
	update_post_meta($post_id, '_vigias_seo_title', sanitize_text_field(wp_unslash($_POST['vigias_seo_title'] ?? '')));
	update_post_meta($post_id, '_vigias_seo_description', sanitize_textarea_field(wp_unslash($_POST['vigias_seo_description'] ?? '')));
});

/* API lida pelo site: /blog/wp-json/vigias/v1/posts?lang=pt */
add_action('rest_api_init', function () {
	register_rest_route('vigias/v1', '/posts', [
		'methods' => 'GET',
		'permission_callback' => '__return_true',
		'args' => [
			'lang' => [
				'default' => 'pt',
				'validate_callback' => function ($v) {
					return in_array($v, VIGIAS_LANGS, true);
				},
			],
		],
		'callback' => function (WP_REST_Request $req) {
			$lang = $req->get_param('lang');
			$q = new WP_Query([
				'post_type' => 'post',
				'post_status' => 'publish',
				'category_name' => $lang,
				'posts_per_page' => 100,
				'orderby' => 'date',
				'order' => 'DESC',
				'no_found_rows' => true,
			]);
			$out = [];
			foreach ($q->posts as $post) {
				setup_postdata($post);
				$html = apply_filters('the_content', $post->post_content);
				$summary = has_excerpt($post) ? $post->post_excerpt : wp_trim_words(wp_strip_all_tags($html), 40);
				$image = get_the_post_thumbnail_url($post, 'full');
				if (!$image && preg_match('/<img[^>]+src="([^"]+)"/', $html, $m)) {
					$image = $m[1];
				}
				$title = get_the_title($post);
				$seo_title = get_post_meta($post->ID, '_vigias_seo_title', true);
				$seo_desc = get_post_meta($post->ID, '_vigias_seo_description', true);
				$out[] = [
					'slug' => vigias_site_slug($post, $lang),
					'title' => html_entity_decode($title, ENT_QUOTES, 'UTF-8'),
					'summary' => html_entity_decode(wp_strip_all_tags($summary), ENT_QUOTES, 'UTF-8'),
					'html' => $html,
					'image' => $image ?: '',
					'date' => get_the_date('c', $post),
					'seo' => [
						'title' => $seo_title ?: html_entity_decode($title, ENT_QUOTES, 'UTF-8') . ' | Vigias',
						'description' => $seo_desc ?: html_entity_decode(wp_strip_all_tags($summary), ENT_QUOTES, 'UTF-8'),
					],
				];
			}
			wp_reset_postdata();
			$res = new WP_REST_Response($out);
			$res->header('Cache-Control', 'public, max-age=60');
			return $res;
		},
	]);
});

/* Motores de busca: o conteúdo público é o do site (vigias.pt/xx/blog/), servido por vigias-seo.php.
   O sitemap do WordPress fica desligado porque apontaria para endereços redirecionados. */
add_filter('wp_sitemaps_enabled', '__return_false');
add_action('init', function () {
	if (get_option('blog_public') !== '1') {
		update_option('blog_public', '1');
	}
});
