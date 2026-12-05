import { useEffect, useState } from "react";
import { blogData } from "../data/blog";
import type { Language } from "./i18n";

export type BlogPostItem = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  seo: { title: string; description: string };
  /** Artigo vindo do WordPress: HTML pronto. */
  html?: string;
  /** Artigo antigo (fallback local): texto em markdown simples. */
  content?: string;
  date?: string;
};

// Os artigos são geridos no WordPress em vigias.pt/blog/.
// Se a API não responder, o site mostra os artigos guardados no código.
const API = "/blog/wp-json/vigias/v1/posts";

const cache: Partial<Record<Language, BlogPostItem[]>> = {};
const pending: Partial<Record<Language, Promise<BlogPostItem[] | null>>> = {};

function load(lang: Language): Promise<BlogPostItem[] | null> {
  if (!pending[lang]) {
    pending[lang] = fetch(`${API}?lang=${lang}`, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          cache[lang] = data as BlogPostItem[];
          return cache[lang]!;
        }
        return null;
      })
      .catch(() => null);
  }
  return pending[lang]!;
}

export function useBlogPosts(lang: Language) {
  const [posts, setPosts] = useState<BlogPostItem[]>(
    () => cache[lang] ?? (blogData[lang] as BlogPostItem[])
  );
  const [loading, setLoading] = useState(!cache[lang]);

  useEffect(() => {
    let alive = true;
    if (cache[lang]) {
      setPosts(cache[lang]!);
      setLoading(false);
      return;
    }
    setPosts(blogData[lang] as BlogPostItem[]);
    setLoading(true);
    load(lang).then((data) => {
      if (!alive) return;
      if (data) setPosts(data);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [lang]);

  return { posts, loading };
}
