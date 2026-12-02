import { PageHero, SiteFooter, WhatsApp } from "./site";
import JsonLd from "./json-ld";
import { legal } from "@/lib/content";
import { breadcrumbLd } from "@/lib/seo";
import { formatDate } from "@/lib/date";

/** Shared layout for /privacy and /terms. Text lives in content.ts. */
export default function LegalPage({ doc, path }: { doc: keyof typeof legal; path: string }) {
  const d = legal[doc];
  return (
    <>
      <PageHero title={d.title} lede={d.intro} />
      <article className="section white" aria-label={d.title}>
        <div className="post">
          <p className="post-meta">Last updated <time dateTime={d.updated}>{formatDate(d.updated)}</time></p>
          {d.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((t) => <p key={t}>{t}</p>)}
            </section>
          ))}
        </div>
      </article>
      <JsonLd data={breadcrumbLd([{ name: d.title, path }])} />
      <SiteFooter />
      <WhatsApp />
    </>
  );
}
