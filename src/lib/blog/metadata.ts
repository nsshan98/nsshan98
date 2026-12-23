import type { Metadata } from "next";
import { BlogFaqItem, BlogPostMeta } from "./types";
import { getBlogIndexPath, getPostLanguage, getPostPath } from "./urls";
import { getTranslatedPosts } from "./posts";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bysakib.com";
export const TOOLIFY_URL = process.env.NEXT_PUBLIC_TOOLIFY_URL || "https://toolify.bysakib.com";
export const CLIPY_URL = process.env.NEXT_PUBLIC_CLIPY_URL || "https://clipy.bysakib.com";

export const AUTHOR_DEFAULT = "Nazmus Sakib";

export function getAbsolutePostUrl(post: Pick<BlogPostMeta, "slug" | "language">): string {
  return `${SITE_URL}${getPostPath(post)}`;
}

export function generateBlogMetadata(post: BlogPostMeta): Metadata {
  const lang = getPostLanguage(post);
  const url = getAbsolutePostUrl(post);
  const translated = getTranslatedPosts(post);
  const hasMultipleLanguages = Boolean(translated.en && translated.bn);

  const ogImage = post.featuredImage
    ? post.featuredImage.startsWith("http")
      ? post.featuredImage
      : `${SITE_URL}${post.featuredImage}`
    : `${SITE_URL}/og-image.png`;

  const languageAlternates: Record<string, string> = {};
  if (hasMultipleLanguages && translated.en && translated.bn) {
    languageAlternates.en = getAbsolutePostUrl(translated.en);
    languageAlternates.bn = getAbsolutePostUrl(translated.bn);
    languageAlternates["x-default"] = getAbsolutePostUrl(translated.en);
  }

  const combinedKeywords = Array.from(
    new Set([post.category, ...post.tags, ...(post.keywords ?? [])])
  );

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author || AUTHOR_DEFAULT }],
    keywords: combinedKeywords,
    alternates: {
      canonical: url,
      ...(Object.keys(languageAlternates).length > 0
        ? { languages: languageAlternates }
        : {}),
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: AUTHOR_DEFAULT,
      locale: lang === "bn" ? "bn_BD" : "en_US",
      ...(hasMultipleLanguages
        ? { alternateLocale: [lang === "bn" ? "en_US" : "bn_BD"] }
        : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.featuredImageAlt || post.title,
        },
      ],
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author || AUTHOR_DEFAULT],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

export function generateArticleJsonLd(post: BlogPostMeta) {
  const lang = getPostLanguage(post);
  const url = getAbsolutePostUrl(post);
  const ogImage = post.featuredImage
    ? post.featuredImage.startsWith("http")
      ? post.featuredImage
      : `${SITE_URL}${post.featuredImage}`
    : `${SITE_URL}/og-image.png`;

  const authorAvatarUrl = post.authorAvatar
    ? post.authorAvatar.startsWith("http")
      ? post.authorAvatar
      : `${SITE_URL}${post.authorAvatar}`
    : `${SITE_URL}/me.webp`;

  const keywords = Array.from(
    new Set([...post.tags, ...(post.keywords ?? [])])
  ).join(", ");

  return {
    "@context": "https://schema.org",
    "@type": post.schemaType || "TechArticle",
    headline: post.title,
    description: post.description,
    url,
    image: [ogImage],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: lang === "bn" ? "bn-BD" : "en-US",
    author: {
      "@type": "Person",
      name: post.author || AUTHOR_DEFAULT,
      url: SITE_URL,
      image: authorAvatarUrl,
      jobTitle: post.authorRole || "Frontend-Focused Full-Stack Engineer",
    },
    publisher: {
      "@type": "Person",
      name: AUTHOR_DEFAULT,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/me.webp`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: post.category,
    keywords,
  };
}

export function generateBreadcrumbJsonLd(post: BlogPostMeta) {
  const lang = getPostLanguage(post);
  const indexPath = getBlogIndexPath(lang);
  const url = getAbsolutePostUrl(post);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: lang === "bn" ? "হোম" : "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: lang === "bn" ? "বাংলা ব্লগ" : "Blog",
        item: `${SITE_URL}${indexPath}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: url,
      },
    ],
  };
}

export function generateFaqJsonLd(faqs?: BlogFaqItem[]) {
  if (!faqs || faqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
