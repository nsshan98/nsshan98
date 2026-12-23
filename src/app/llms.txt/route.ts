import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/blog/posts";
import { getAllCaseStudies } from "@/lib/case-studies/case-studies";
import { SITE_URL, TOOLIFY_URL, CLIPY_URL, getAbsolutePostUrl } from "@/lib/blog/metadata";
import { getPostLanguage } from "@/lib/blog/urls";

export async function GET() {
  const posts = getAllPosts();
  const caseStudies = getAllCaseStudies();

  const caseStudySection =
    caseStudies.length > 0
      ? caseStudies
          .map((cs) => `- [${cs.title}](${SITE_URL}/case-studies/${cs.slug}): ${cs.description}`)
          .join("\n")
      : "Real-world technical case studies detailing backend architecture decisions, performance optimizations, and business outcomes.";

  const blogSection =
    posts.length > 0
      ? posts
          .map(
            (post) =>
              `- [${getPostLanguage(post).toUpperCase()}] [${post.title}](${getAbsolutePostUrl(post)}): ${post.description}`
          )
          .join("\n")
      : "In-depth technical writing focusing on system design, database internals, and performance.";

  const content = `# Nazmus Sakib — Frontend-Focused Full-Stack Engineer

> Portfolio, technical engineering blog, and privacy-first browser-based developer utilities built by Nazmus Sakib.

## About Author
- Name: Nazmus Sakib
- Role: Frontend-Focused Full-Stack Engineer
- Website: [${SITE_URL}](${SITE_URL})
- GitHub: [https://github.com/nsshan98](https://github.com/nsshan98)
- Expertise: Next.js, React, TypeScript, Modern UI Architecture, Web Performance & Core Web Vitals, Client-side Browser Engines, Node.js, and PostgreSQL Backends.

## Developer Tools Suite (https://toolify.bysakib.com)
All developer utilities are 100% client-side, running directly inside the user's browser with zero server uploads for complete data privacy.

- [Clipy — Cross-Device Clipboard Sync](${CLIPY_URL}):
  - Instant real-time clipboard synchronization between mobile, tablet, and PC.
  - QR code device pairing with zero accounts or logins required.
  - Transfer text snippets and images (up to 5 MB) with automatic device clipboard copying.
  - Ephemeral in-memory socket relay with zero persistent cloud storage.

- [Image Compressor & Optimizer](${TOOLIFY_URL}/image-compressor):
  - Compress, resize, and convert images (JPG, PNG, WebP, AVIF, HEIC, GIF, SVG).
  - Target size compression (e.g. compress to < 500 KB).
  - EXIF metadata removal & orientation normalization.
  - Batch ZIP archive generation.

- [JSON Toolkit](${TOOLIFY_URL}/json-toolkit):
  - JSON Formatter (2/4 space indentation, Tab, key sorting).
  - JSON Validator with exact line & column error highlighting.
  - JSON Minifier with instant byte savings statistics.
  - JSON to TypeScript Type & Interface Generator.

- [README & Markdown Viewer](${TOOLIFY_URL}/readme-viewer):
  - Ultra-fast Markdown and Readme preview engine.
  - GitHub-flavored Markdown, LaTeX math rendering, Mermaid diagram visualizer.
  - Split view, live editing, table of contents, in-doc search, workspace navigation, PDF/HTML export.

## Engineering Case Studies (/case-studies)
${caseStudySection}

## Technical Blog (/blog)
${blogSection}

## Contact & Links
- [Website](${SITE_URL})
- [Contact Form](${SITE_URL}/#contact)
- [Case Studies Hub](${SITE_URL}/case-studies)
- [Blog Index (English)](${SITE_URL}/blog)
- [Blog Index (Bangla)](${SITE_URL}/bn/blog)
- [Tools Hub](${TOOLIFY_URL})
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
