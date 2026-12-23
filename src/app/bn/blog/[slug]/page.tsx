import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
  getPostNavigation,
  getTranslatedPosts,
} from "@/lib/blog/posts";
import {
  generateBlogMetadata,
  generateArticleJsonLd,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
} from "@/lib/blog/metadata";
import BlogPost from "@/components/blog/BlogPost";

interface BanglaBlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts("bn");
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BanglaBlogPostPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const postModule = getPostBySlug(resolvedParams.slug, "bn");

  if (!postModule) {
    return {
      title: "আর্টিকেল পাওয়া যায়নি | Nazmus Sakib",
      description: "অনুরোধকৃত বাংলা ব্লগ আর্টিকেলটি খুঁজে পাওয়া যায়নি।",
    };
  }

  return generateBlogMetadata(postModule.post);
}

export default async function BanglaBlogPostPage({
  params,
}: BanglaBlogPostPageProps) {
  const resolvedParams = await params;
  const postModule = getPostBySlug(resolvedParams.slug, "bn");

  if (!postModule) {
    notFound();
  }

  const { post, default: ArticleContent } = postModule;

  const relatedPosts = getRelatedPosts(post.slug, post.tags, 2, "bn");
  const { prevPost, nextPost } = getPostNavigation(post.slug, "bn");
  const translatedPosts = getTranslatedPosts(post);
  const toc = post.toc || [];

  const articleJsonLd = generateArticleJsonLd(post);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(post);
  const faqJsonLd = generateFaqJsonLd(post.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <BlogPost
        post={post}
        toc={toc}
        relatedPosts={relatedPosts}
        prevPost={prevPost}
        nextPost={nextPost}
        translatedPosts={translatedPosts}
      >
        <ArticleContent />
      </BlogPost>
    </>
  );
}
