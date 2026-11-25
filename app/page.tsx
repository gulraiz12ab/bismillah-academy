import Link from "next/link";
import { CtaBand, SectionHead, Stages, TextLink } from "@/components/Blocks";
import ClassExplorer from "@/components/ClassExplorer";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";
import SampleSheet from "@/components/SampleSheet";
import { materials, programmes, site, whatsappLink } from "@/lib/site";

const facts = [
  { value: "Play Group", note: "to 2nd Year, with school and academy classes" },
  { value: "4 stages", note: "of testing, from single chapters to grand tests" },
  { value: "26,000+", note: "members in our Facebook education group" },
  { value: "223 J/B", note: "our campus village in Tehsil Bhowana, Chiniot" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="bismillah" lang="ar" dir="rtl">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
            <h1>
              Learn it well. <em>Then prove it on paper.</em>
            </h1>
            <p className="lead">
              {site.fullName} brings school classes, board coaching, Pak Forces preparation and a
              structured test series together in Bhowana, Chiniot.
            </p>
            <div className="btn-row">
              <Link href="/admissions" className="btn btn-gold">
                Apply for admission <ArrowIcon />
              </Link>
              <Link href="/test-series" className="btn btn-line-light">
                See the test series
              </Link>
            </div>
          </div>
          <SampleSheet />
        </div>
      </section>

      <section className="facts" aria-label="At a glance">
        <ul className="wrap">
          {facts.map((f) => (
            <li key={f.value}>
              <strong>{f.value}</strong>
              <span>{f.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            label="What we offer"
            title="One institution, four ways to study with us"
            text="Choose the section that matches the student. Each one is explained on its own page."
          />
          <ul className="programmes">
            {programmes.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>
                  <span className="programme-urdu urdu" lang="ur" dir="rtl">
                    {p.urdu}
                  </span>
                  <span className="programme-name">
                    <h3>{p.title}</h3>
                    <small>{p.range}</small>
                  </span>
                  <p>{p.text}</p>
                  <span className="programme-go">
                    <ArrowIcon width={22} height={22} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-navy">
        <div className="wrap">
          <SectionHead
            label="Bismillah Test Series"
            title="Four stages of testing before the board paper"
            text="Each stage asks more of the student than the one before it. Teachers see weak chapters early, while there is still time to repair them."
          />
          <Stages />
          <div className="btn-row">
            <Link href="/test-series" className="btn btn-gold">
              How to join <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            label="Matric and Intermediate"
            title="Find your class"
            text="Papers and coaching follow the textbooks of the Punjab boards."
          />
          <ClassExplorer purpose="coaching" />
        </div>
      </section>

      <section className="section section-ivory">
        <div className="wrap split">
          <div>
            <p className="label">For schools and academies</p>
            <h2>Run our test schedule in your own institution</h2>
            <p>
              Schools, colleges, academies and coaching centres can join the Bismillah Test Series.
              Teachers send a short introduction on WhatsApp and are added to the official group.
            </p>
            <div className="btn-row">
              <a
                className="btn btn-maroon"
                href={whatsappLink(
                  "Assalam o Alaikum. I want to join the Bismillah Test Series.\nName:\nInstitution:\nCity:\nClasses:",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon /> Send your introduction
              </a>
            </div>
          </div>
          <div className="shelf">
            <p className="shelf-title">Study material</p>
            <ul>
              {materials.slice(0, 5).map((m) => (
                <li key={m.title}>{m.title}</li>
              ))}
            </ul>
            <TextLink href="/study-material">Browse all material</TextLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap quote">
          <p className="quote-urdu urdu" lang="ur" dir="rtl">
            ہر امتحان سے پہلے درود و سلام
          </p>
          <blockquote>
            Students are asked to recite Darood-o-Salam before they begin a test. Study here starts
            with good manners and the name of Allah.
          </blockquote>
          <p className="quote-by">
            A Bismillah Educational Project of Pakistan, led by {site.director}
          </p>
          <TextLink href="/about">About the academy</TextLink>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
