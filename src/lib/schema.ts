import { SITE } from "./constants";

export function schoolSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "School",
    name: SITE.fullName,
    alternateName: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/eccoprime-logo.png`,
    description: SITE.description,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      addressCountry: "BR",
    },
    sameAs: [SITE.social.instagram, SITE.social.facebook, SITE.social.youtube],
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.url}`,
    })),
  };
}

export function articleSchema(article: {
  title: string;
  description: string;
  slug: string;
  date: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: SITE.fullName },
    publisher: {
      "@type": "Organization",
      name: SITE.fullName,
      logo: { "@type": "ImageObject", url: `${SITE.url}/eccoprime-logo.png` },
    },
    mainEntityOfPage: `${SITE.url}/blog/${article.slug}`,
  };
}
