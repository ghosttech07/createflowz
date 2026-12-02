import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Tick } from "@/components/icons";
import { PageHero, CtaBand, SiteFooter, WhatsApp } from "@/components/site";
import JsonLd from "@/components/json-ld";
import { cases } from "@/lib/content";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => cases.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ title: c.name, description: `${c.client}: ${c.metric} ${c.metricLabel.toLowerCase()}. ${c.result}`, path: `/work/${c.slug}` });
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) notFound();
  const more = cases.filter((x) => x.slug !== c.slug);

  return (
    <>
      <PageHero title={c.name} lede={`${c.client} · ${c.tags}`}>
        <div className="page-hero-media">
          <Image src={c.img} alt={c.alt} width={1176} height={800} priority sizes="(min-width: 1440px) 1320px, 94vw" style={{ objectPosition: "50% 0%" }} />
        </div>
      </PageHero>

      <section className="section white" aria-labelledby="case-title">
        <div className="case-grid">
          <div className="case-result">
            <p className="label">The result</p>
            <p className="study-metric"><strong><span>{c.metric}</span></strong><small>{c.metricLabel}</small></p>
            <p className="lead">{c.result}</p>
          </div>
          <div className="case-body">
            <h2 id="case-title">The challenge</h2>
            <p className="lead">{c.challenge}</p>
            <h2>Our approach</h2>
            <ul className="ticks">{c.did.map((d) => <li key={d}><span><Tick /></span>{d}</li>)}</ul>
          </div>
        </div>

        {c.gallery && c.gallery.length > 0 && (
          <div className="case-gallery">
            {c.gallery.map((g) => <Image key={g.src} src={g.src} alt={g.alt} width={1176} height={800} sizes="(min-width: 1100px) 45vw, 92vw" />)}
          </div>
        )}
      </section>

      <section className="section tint" aria-labelledby="more-work-title">
        <h2 id="more-work-title">More of our work</h2>
        <div className="svc-rows metric-rows">
          {more.map((m) => (
            <Link key={m.slug} href={`/work/${m.slug}`}>
              <span className="more-metric">{m.metric}</span>
              <h3>{m.name}</h3>
              <p>{m.client} · {m.metricLabel}</p>
              <span className="go" aria-hidden="true"><Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title="Want results like these?" text="Start with a free Instagram audit. We’ll show you what we’d change first, in a 20-minute call." />
      <JsonLd data={breadcrumbLd([{ name: "Work", path: "/work" }, { name: c.name, path: `/work/${c.slug}` }])} />
      <SiteFooter />
      <WhatsApp />
    </>
  );
}
