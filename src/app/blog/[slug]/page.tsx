import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, CtaBand, SiteFooter, WhatsApp } from "@/components/site";
import { Tick } from "@/components/icons";
import JsonLd from "@/components/json-ld";
import { posts, site } from "@/lib/content";
import { pageMeta, breadcrumbLd, articleLd, shareImage } from "@/lib/seo";
import { formatDate } from "@/lib/date";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  const path = `/blog/${p.slug}`;
  return {
    ...pageMeta({ title: p.title, description: p.description, path }),
    openGraph: {
      type: "article",
      title: `${p.title} | ${site.name}`,
      description: p.description,
      url: path,
      siteName: site.name,
      images: [shareImage],
      publishedTime: p.published,
      modifiedTime: p.updated,
      authors: [p.author],
    },
    authors: [{ name: p.author }],
  };
}

export default async function PostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <PageHero title={p.title} lede={p.description} />

      <article className="section white" aria-label={p.title}>
        <div className="post">
          <p className="post-meta">
            By {p.author} · <time dateTime={p.published}>{formatDate(p.published)}</time>
            {p.updated !== p.published && <> · Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></>}
          </p>
          {p.body.map((b, i) =>
            "h" in b ? <h2 key={i}>{b.h}</h2> :
            "p" in b ? <p key={i}>{b.p}</p> :
            <ul key={i} className="ticks">{b.ul.map((li) => <li key={li}><span><Tick /></span>{li}</li>)}</ul>,
          )}
        </div>
      </article>

      <CtaBand />
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }])} />
      <JsonLd data={articleLd(p)} />
      <SiteFooter />
      <WhatsApp />
    </>
  );
}
