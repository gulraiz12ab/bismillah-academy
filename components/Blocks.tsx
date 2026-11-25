import Link from "next/link";
import type { ReactNode } from "react";
import type { ImageKey } from "@/lib/images";
import { site, testStages, whatsappLink } from "@/lib/site";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import Photo from "./Photo";

export function PageHero({
  title,
  urdu,
  lead,
  crumb,
  photo,
  children,
}: {
  title: string;
  urdu: string;
  lead: string;
  crumb: string;
  photo?: ImageKey;
  children?: ReactNode;
}) {
  return (
    <>
      <section className={photo ? "page-hero has-photo" : "page-hero"}>
        <div className="wrap page-hero-grid">
          <div>
            <p className="crumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              {crumb}
            </p>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {children}
          </div>
          <p className="page-hero-urdu urdu" lang="ur" dir="rtl">
            {urdu}
          </p>
        </div>
      </section>
      {photo && (
        <div className="wrap photo-band">
          <Photo name={photo} ratio={false} priority sizes="(max-width: 1280px) 100vw, 1200px" />
        </div>
      )}
    </>
  );
}

/** Numbered heading for the School, Academy and Test Series chapters. */
export function ChapterHead({
  no,
  kicker,
  title,
  urdu,
  text,
}: {
  no: string;
  kicker: string;
  title: string;
  urdu: string;
  text: string;
}) {
  return (
    <header className="chapter-head">
      <span className="chapter-no" aria-hidden="true">
        {no}
      </span>
      <div>
        <p className="label">{kicker}</p>
        <h2>{title}</h2>
        <p className="chapter-text">{text}</p>
      </div>
      <p className="chapter-urdu urdu" lang="ur" dir="rtl">
        {urdu}
      </p>
    </header>
  );
}

export function SectionHead({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <header className="section-head">
      <p className="label">{label}</p>
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
    </header>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-link">
      {children}
      <ArrowIcon width={18} height={18} />
    </Link>
  );
}

export function Stages() {
  return (
    <ol className="stages">
      {testStages.map((stage, i) => (
        <li key={stage.title}>
          <span className="stage-no">{String(i + 1).padStart(2, "0")}</span>
          <h3>{stage.title}</h3>
          <p>{stage.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="steps">
      {items.map((item, i) => (
        <li key={item.title}>
          <span className="step-no">{i + 1}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Speak to the office",
  text = "Ask about admission, classes, fees or joining the test series. A message on WhatsApp is the quickest way.",
  message = "Assalam o Alaikum. I would like information about Bismillah Educational Complex.",
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="cta">
      <div className="wrap cta-row">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <a
            className="btn btn-dark"
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> Message on WhatsApp
          </a>
          <p className="cta-phones">
            <PhoneIcon width={18} height={18} />
            <a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a>
            <span aria-hidden="true">/</span>
            <a href={`tel:${site.phone2Intl}`}>{site.phone2Display}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
