import { SITE_URL, TOOLIFY_URL, CLIPY_URL, AUTHOR_DEFAULT } from "@/lib/blog/metadata";

export function generatePersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR_DEFAULT,
    url: SITE_URL,
    image: `${SITE_URL}/me.webp`,
    jobTitle: "Frontend-Focused Full-Stack Engineer",
    description:
      "Frontend-Focused Full-Stack Engineer specializing in Next.js, React, TypeScript, modern UI performance, and scalable Node.js / PostgreSQL backends.",
    email: "mailto:hello@bysakib.com",
    sameAs: [
      "https://github.com/nsshan98",
      "https://linkedin.com/in/nsshan98",
      "https://x.com/nsshan98",
    ],
    knowsAbout: [
      "Frontend Architecture",
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Web Performance & Core Web Vitals",
      "Client-side Browser Engines",
      "Tailwind CSS & Design Systems",
      "Backend Architecture",
      "Node.js",
      "PostgreSQL",
      "E-Commerce Architecture",
      "POS & Inventory Systems",
      "REST APIs",
      "System Design",
      "Docker & Coolify",
    ],
  };
}

export function generateProfessionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: AUTHOR_DEFAULT,
    url: SITE_URL,
    image: `${SITE_URL}/me.webp`,
    logo: `${SITE_URL}/me.webp`,
    description:
      "Full-Stack TypeScript & Web Developer helping businesses in Bangladesh and globally build fast, conversion-focused custom e-commerce storefronts, full-stack web applications, and unified POS & inventory systems using Next.js, NestJS, and PostgreSQL.",
    email: "hello@bysakib.com",
    telephone: "+8801923248529",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jashore",
      addressCountry: "BD",
    },
    areaServed: [
      { "@type": "City", name: "Jashore" },
      { "@type": "City", name: "Dhaka" },
      { "@type": "City", name: "Khulna" },
      { "@type": "Country", name: "Bangladesh" },
      { "@type": "Place", name: "Worldwide" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "22:00",
      },
    ],
    sameAs: [
      "https://github.com/nsshan98",
      "https://linkedin.com/in/nsshan98",
      "https://x.com/nsshan98",
      "https://wa.me/8801923248529",
    ],
    founder: {
      "@type": "Person",
      name: AUTHOR_DEFAULT,
      url: SITE_URL,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web & E-Commerce Development Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-commerce Website Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Next.js & POS Systems",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Headless & Custom E-Commerce Storefronts",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Payment Gateway & Courier Integration",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Full-Stack Web Application Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Technical SEO & Performance Optimization",
          },
        },
      ],
    },
  };
}

export function generateWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${AUTHOR_DEFAULT} | Frontend & Full-Stack Engineering Portfolio`,
    url: SITE_URL,
    description:
      "Portfolio, technical engineering blog, and privacy-first browser-based developer tools by Nazmus Sakib.",
    publisher: {
      "@type": "Person",
      name: AUTHOR_DEFAULT,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export interface SoftwareAppDetails {
  name: string;
  description: string;
  url: string;
  applicationCategory: string;
  operatingSystem?: string;
  featureList?: string[];
}

export function generateSoftwareAppJsonLd(app: SoftwareAppDetails) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.description,
    url: app.url,
    applicationCategory: app.applicationCategory,
    operatingSystem: app.operatingSystem || "All (Web Browser)",
    browserRequirements: "Requires HTML5, WebAssembly, modern JavaScript browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    author: {
      "@type": "Person",
      name: AUTHOR_DEFAULT,
      url: SITE_URL,
    },
    featureList: app.featureList || [],
  };
}

export function generateToolsListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Developer Tools Suite by Nazmus Sakib",
    description:
      "A collection of ultra-fast, 100% client-side browser developer tools including Cross-Device Clipboard, Image Compressor, JSON Toolkit, and Readme Viewer.",
    url: TOOLIFY_URL,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Clipy — Cross-Device Clipboard Sync",
        url: CLIPY_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Image Compressor & Optimizer",
        url: `${TOOLIFY_URL}/image-compressor`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "JSON Toolkit",
        url: `${TOOLIFY_URL}/json-toolkit`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "README & Markdown Viewer",
        url: `${TOOLIFY_URL}/readme-viewer`,
      },
    ],
  };
}
