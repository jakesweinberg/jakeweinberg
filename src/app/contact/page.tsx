import type { Metadata } from "next";
import { info, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book Jake Weinberg for sports, track and field and running photography and video in New York and New Jersey. Email, phone, Instagram and LinkedIn.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  const rows = [
    { label: "Email", href: `mailto:${site.email}`, text: site.email },
    ...(site.phone ? [{ label: "Phone", href: `tel:${site.phone.replace(/[^\d+]/g, "")}`, text: site.phone }] : []),
    ...info.links.filter((l) => l.href && l.label !== "Email"),
  ];
  return (
    <section className="wrap page-top contact">
      <h1 className="title">Let’s work together.</h1>
      <p className="contact-lede">
        Available for meets, races, athlete shoots and brand campaigns in New York, New Jersey and on the road. Tell me about the project and the dates.
      </p>
      <a className="cta" href={`mailto:${site.email}?subject=Project%20inquiry`}>Email me <span aria-hidden>→</span></a>
      <ul className="contact-list">
        {rows.map((l) => (
          <li key={l.label}>
            <span className="mono">{l.label}</span>
            <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{l.text}</a>
          </li>
        ))}
        <li><span className="mono">Based in</span><span>{site.location}</span></li>
      </ul>
    </section>
  );
}
