import type { Metadata } from "next";
import { site, services, type Faq, type Post } from "./content";

export const abs = (path = "/") => `${site.url}${path}`;
const orgId = `${site.url}/#organization`;
const socials = () => Object.values(site.social).filter(Boolean);

/** The default 1200x630 share image (src/app/opengraph-image.png). A page can pass its own `image` to override it. */
export const shareImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${site.name}: Social media that brings you clients` };

/** Title, description, canonical, Open Graph and Twitter tags for one page. `title` gets " | Createflowz" appended. */
export function pageMeta({ title, description, path, image = shareImage }: { title: string; description: string; path: string; image?: typeof shareImage }): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    // A page that sets openGraph replaces the root one, so the image is repeated here.
    openGraph: { type: "website", title: full, description, url: path, siteName: site.name, images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

const ctx = "https://schema.org";

export function organizationLd() {
  return {
    "@context": ctx,
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": orgId,
        name: site.name,
        url: abs("/"),
        logo: abs("/icon.png"),
        image: abs("/opengraph-image.png"),
        description: site.description,
        email: site.email,
        serviceType: services.map((s) => s.name),
        ...(socials().length ? { sameAs: socials() } : {}),
      },
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: abs("/"), name: site.name, publisher: { "@id": orgId } },
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": ctx,
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@context": ctx,
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceLd(s: { name: string; text: string; slug: string }) {
  return {
    "@context": ctx,
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.text,
    url: abs(`/services/${s.slug}`),
    provider: { "@id": orgId },
  };
}

export function articleLd(p: Post) {
  return {
    "@context": ctx,
    "@type": "Article",
    headline: p.title,
    description: p.description,
    datePublished: p.published,
    dateModified: p.updated,
    author: { "@type": "Organization", name: p.author },
    publisher: { "@id": orgId },
    mainEntityOfPage: abs(`/blog/${p.slug}`),
    image: abs("/opengraph-image.png"),
  };
}
