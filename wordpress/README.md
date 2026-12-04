# Blog WordPress (vigias.pt/blog/)

O WordPress em `public_html/blog/` guarda os artigos. As páginas `/pt/blog`, `/es/blog` e `/en/blog` do site vão buscá-los a `/blog/wp-json/vigias/v1/posts?lang=xx` (ver `src/lib/wpBlog.ts`). Se a API falhar, o site usa `src/data/blog.ts`.

- `vigias-headless.php` está em `blog/wp-content/mu-plugins/` no servidor.
- Língua do artigo = categoria `pt`, `es` ou `en`.
- Slugs terminados em `-es` / `-en` perdem o sufixo no endereço do site.
- Quem abre `/blog/` no navegador é redirecionado para o blog do site (exceto pré-visualizações).
