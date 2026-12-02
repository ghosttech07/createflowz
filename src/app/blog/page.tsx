import Link from "next/link";
import { Arrow } from "@/components/icons";
import { PageHero, CtaBand, SiteFooter, WhatsApp } from "@/components/site";
import JsonLd from "@/components/json-ld";
import { posts } from "@/lib/content";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { formatDate } from "@/lib/date";

export const metadata = pageMeta({
  title: "Blog",
  description: "Practical guides on Instagram, reels, ads and automation from the Createflowz team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        title={<>Notes on growing brands <mark>online</mark></>}
        lede="Practical guides on Instagram, reels, ads and automation from the Createflowz team."
      />

      <section className="section white" aria-label="Articles">
        <div className="post-rows">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`}>
              <time dateTime={p.published}>{formatDate(p.published)}</time>
              <div>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
              </div>
              <span className="go" aria-hidden="true"><Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog" }])} />
      <SiteFooter />
      <WhatsApp />
    </>
  );
}
