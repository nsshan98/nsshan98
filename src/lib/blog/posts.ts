import { BlogLanguage, BlogPostMeta, BlogPostModule } from "./types";
import { validateAllPosts } from "./validation";
import { getPostLanguage } from "./urls";
import blogPostsMap from "@/content/blog";

export function getAllPosts(language?: BlogLanguage): BlogPostMeta[] {
  const posts = Object.values(blogPostsMap).map((module: BlogPostModule) => module.post);
  validateAllPosts(posts);

  const filtered = language
    ? posts.filter((post) => getPostLanguage(post) === language)
    : posts;

  // Sort descending by publication date
  return filtered.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPostBySlug(
  slug: string,
  language?: BlogLanguage
): BlogPostModule | null {
  const allPosts = getAllPosts();
  const exists = allPosts.some((p) => p.slug === slug);
  if (!exists) return null;

  const postModule = blogPostsMap[slug];
  if (!postModule) return null;

  if (language && getPostLanguage(postModule.post) !== language) {
    return null;
  }

  return postModule;
}

export function getTranslatedPosts(
  post: BlogPostMeta
): Partial<Record<BlogLanguage, BlogPostMeta>> {
  const currentLang = getPostLanguage(post);
  const result: Partial<Record<BlogLanguage, BlogPostMeta>> = {
    [currentLang]: post,
  };

  if (!post.translations) return result;

  (["en", "bn"] as const).forEach((lang) => {
    if (lang === currentLang) return;
    const targetSlug = post.translations?.[lang];
    if (!targetSlug) return;
    const targetModule = getPostBySlug(targetSlug, lang);
    if (targetModule) {
      result[lang] = targetModule.post;
    }
  });

  return result;
}

export function getFeaturedPosts(language?: BlogLanguage): BlogPostMeta[] {
  return getAllPosts(language).filter((post) => post.featured);
}

export function getRelatedPosts(
  currentSlug: string,
  tags: string[],
  limit = 2,
  language?: BlogLanguage
): BlogPostMeta[] {
  const pool = getAllPosts(language).filter((post) => post.slug !== currentSlug);

  const scoredPosts = pool.map((post) => {
    let score = 0;
    // Shared tags get highest score
    post.tags.forEach((tag) => {
      if (tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())) {
        score += 2;
      }
    });
    return { post, score };
  });

  scoredPosts.sort((a, b) => b.score - a.score);

  return scoredPosts.slice(0, limit).map((sp) => sp.post);
}

export function getPostNavigation(
  currentSlug: string,
  language?: BlogLanguage
): {
  prevPost: BlogPostMeta | null;
  nextPost: BlogPostMeta | null;
} {
  const allPosts = getAllPosts(language); // Sorted descending by date (newest first)
  const index = allPosts.findIndex((p) => p.slug === currentSlug);

  if (index === -1) return { prevPost: null, nextPost: null };

  // Since posts are sorted newest first:
  // Next post (newer) is index - 1
  // Prev post (older) is index + 1
  const nextPost = index > 0 ? allPosts[index - 1] : null;
  const prevPost = index < allPosts.length - 1 ? allPosts[index + 1] : null;

  return { prevPost, nextPost };
}

export function getAllCategories(language?: BlogLanguage): string[] {
  const posts = getAllPosts(language);
  const categories = new Set(posts.map((p) => p.category));
  return Array.from(categories);
}

export function getAllTags(language?: BlogLanguage): string[] {
  const posts = getAllPosts(language);
  const tagsSet = new Set<string>();
  posts.forEach((p) => p.tags.forEach((tag) => tagsSet.add(tag)));
  return Array.from(tagsSet);
}
