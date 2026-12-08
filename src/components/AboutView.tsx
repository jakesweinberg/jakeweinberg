import Photo from "@/components/Photo";
import { info, site } from "@/data/site";

export default function AboutView() {
  return (
    <section className="info">
      <div>
        {info.portrait && (
          <figure className="info-portrait">
            <Photo dir="info" photo={info.portrait} alt={`Portrait of ${site.shortName}`} priority sizes="(max-width: 720px) 100vw, 25vw" />
          </figure>
        )}
        {site.portfolioMode && <h1 className="mono about-h1">About</h1>}
        <div className="info-bio">
          {info.bio.map((para) => <p key={para}>{para}</p>)}
        </div>
        {site.portfolioMode && (
          <>
            <h2 className="mono">Goals</h2>
            <p className="about-goals">{info.goals}</p>
          </>
        )}
      </div>
      <div>
        {!site.portfolioMode && (
          <>
            <h2 className="mono">Contact</h2>
            <ul>
              {info.links.filter((l) => l.href).map((l) => (
                <li key={l.label}>
                  <span className="mono">{l.label}</span>
                  <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{l.text}</a>
                </li>
              ))}
            </ul>
          </>
        )}
        {site.portfolioMode && (<>
        <h2 className="mono">Experience</h2>
        <ul className="about-list">
          {info.experience.map((e) => (
            <li key={e.org + e.role}>
              <div className="about-row"><strong>{e.role}</strong><span className="mono">{e.dates}</span></div>
              <div>{e.org}</div>
              <div className="about-text">{e.text}</div>
            </li>
          ))}
        </ul>
        <h2 className="mono">Education</h2>
        <ul className="about-list">
          {info.education.map((e) => (
            <li key={e.what}>
              <div className="about-row"><strong>{e.what}</strong>{e.dates && <span className="mono">{e.dates}</span>}</div>
              <div>{e.where}</div>
            </li>
          ))}
        </ul>
        <h2 className="mono">Skills</h2>
        <ul>{info.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        <h2 className="mono">Gear</h2>
        <ul>{info.gear.map((g) => <li key={g}>{g}</li>)}</ul>
        </>)}
        {info.clients.length > 0 && (
          <>
            <h2 className="mono">Clients</h2>
            <ul>{info.clients.map((c) => <li key={c}>{c}</li>)}</ul>
          </>
        )}
        {info.publications.length > 0 && (
          <>
            <h2 className="mono">Publications</h2>
            <ul>{info.publications.map((c) => <li key={c}>{c}</li>)}</ul>
          </>
        )}
      </div>
    </section>
  );
}
