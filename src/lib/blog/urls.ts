import { BlogLanguage, BlogPostMeta } from "./types";

export const DEFAULT_BLOG_LANGUAGE: BlogLanguage = "en";

export function getPostLanguage(
  post: Pick<BlogPostMeta, "language">
): BlogLanguage {
  return post.language === "bn" ? "bn" : "en";
}

export function getBlogIndexPath(language: BlogLanguage = "en"): string {
  return language === "bn" ? "/bn/blog" : "/blog";
}

export function getPostPath(
  post: Pick<BlogPostMeta, "slug" | "language">
): string {
  const lang = getPostLanguage(post);
  return lang === "bn" ? `/bn/blog/${post.slug}` : `/blog/${post.slug}`;
}

export function getPostPathByLanguage(
  slug: string,
  language: BlogLanguage
): string {
  return language === "bn" ? `/bn/blog/${slug}` : `/blog/${slug}`;
}
