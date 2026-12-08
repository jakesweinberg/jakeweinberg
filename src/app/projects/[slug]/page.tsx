import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Clip from "@/components/Clip";
import Photo from "@/components/Photo";
import { projects, type Photo as PhotoT } from "@/data/projects";
import { site } from "@/data/site";
import { coverOf, dateOf, dirOf, getProject, isVideo, neighbours, photoRows, src } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const description = p.summary ?? `${p.title}${p.client ? ` for ${p.client}` : ""}, ${dateOf(p)}. Sports photography and video by Jake Weinberg.`;
  return {
    title: p.title,
    description,
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: { siteName: site.name, type: "website", description, images: [src(dirOf(p), coverOf(p).file)] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const { prev, next } = neighbours(p.slug);

  const cs = site.portfolioMode ? p.caseStudy : undefined;
  const rows = photoRows(p.photos);
  const n = (ph: PhotoT) => p.photos.indexOf(ph) + 1;

  return (
    <article>
      <header className="p-head">
        <div>
          <h1 className="title">{p.title}</h1>
          {p.summary && <p className="p-summary">{p.summary}</p>}
        </div>
        <dl className="p-facts mono">
          {p.client && (<><dt>Client</dt><dd style={{ color: "var(--ink)" }}>{p.client}</dd></>)}
          {site.showCategories && p.category && (<><dt>Category</dt><dd style={{ color: "var(--ink)" }}>{p.category}</dd></>)}
          <dt>Date</dt><dd style={{ color: "var(--ink)" }}>{dateOf(p)}</dd>
          {p.location && (<><dt>Location</dt><dd style={{ color: "var(--ink)" }}>{p.location}</dd></>)}
          {cs?.audience && (<><dt>Audience</dt><dd style={{ color: "var(--ink)" }}>{cs.audience}</dd></>)}
        </dl>
      </header>

      {cs?.goal && (
        <section className="cs-goal wrap">
          <h2 className="mono">The goal</h2>
          <p>{cs.goal}</p>
        </section>
      )}

      <div className="p-photos">
        {rows.map((row, r) => (
          <div key={row[0].file} className={`p-row ${row.length === 1 && row[0].height > row[0].width ? "solo" : ""}`}>
            {row.map((ph) => (
              <figure key={ph.file} style={{ flex: row.length === 2 ? ph.width / ph.height : 1 }}>
                {isVideo(ph) ? (
                  <Clip dir={dirOf(p)} file={ph.file} width={ph.width} height={ph.height} label={`${p.title}, video ${n(ph)}`} />
                ) : (
                  <Photo
                    dir={dirOf(p)}
                    photo={ph}
                    alt={`${p.title}, photo ${n(ph)}`}
                    priority={r === 0}
                    sizes={row.length === 2 ? "50vw" : "100vw"}
                  />
                )}
              </figure>
            ))}
          </div>
        ))}
      </div>

      {cs && (cs.approach || cs.challenge || cs.results || cs.takeaways?.length) && (
        <section className="cs wrap" aria-label="Case study">
          <h2 className="mono cs-label">Case study</h2>
          <div className="cs-grid">
            {cs.approach && (<div><h3>Approach</h3><p>{cs.approach}</p></div>)}
            {cs.challenge && (<div><h3>Challenge</h3><p>{cs.challenge}</p></div>)}
            {cs.results && (<div><h3>Results</h3><p>{cs.results}</p></div>)}
          </div>
          {cs.takeaways && cs.takeaways.length > 0 && (
            <div className="cs-takeaways">
              <h3>Key takeaways</h3>
              <ol>{cs.takeaways.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
          )}
        </section>
      )}

      <nav className="pager">
        {prev && (
          <Link href={`/projects/${prev.slug}/`}>
            <div className="mono">← Previous</div>
            <div className="t">{prev.title}</div>
          </Link>
        )}
        {next && (
          <Link href={`/projects/${next.slug}/`} className="next">
            <div className="mono">Next →</div>
            <div className="t">{next.title}</div>
          </Link>
        )}
      </nav>
    </article>
  );
}
