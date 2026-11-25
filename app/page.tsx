import Link from "next/link";
import { ChapterHead, CtaBand, SectionHead, TextLink } from "@/components/Blocks";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import Logo from "@/components/Logo";
import Photo from "@/components/Photo";
import TestPaper from "@/components/TestPaper";
import { boardClasses, deen, dunya, schoolLevels, site, testStages, whatsappLink } from "@/lib/site";

const chapters = [
  { no: "01", href: "#school", title: "School", text: "Play Group to Matric" },
  { no: "02", href: "#academy", title: "Academy", text: "Class 9 to 2nd Year" },
  { no: "03", href: "#test-series", title: "Test Series", text: "For students and institutions" },
];

const method = ["Concept", "Practice", "Timed paper", "Correction"];

const facts = [
  { value: "3,500+", note: "institutions across Punjab receive our test series" },
  { value: "26,000+", note: "members in our education community on Facebook" },
  { value: "PG–12", note: "Play Group to 2nd Year under one name" },
  { value: "3×", note: "Darood-o-Salam recited before every test" },
];

const motto = [
  {
    word: "Morals",
    urdu: "اخلاق",
    text: "Every test opens with Darood-o-Salam. Respect for teachers, parents and classmates is expected before marks are counted.",
  },
  {
    word: "Mastery",
    urdu: "مہارت",
    text: "Chapters are taught from the textbook and checked on paper, again and again, until the board paper holds no surprises.",
  },
  {
    word: "Mission",
    urdu: "مشن",
    text: "Sound schooling within reach of village families, and a route to the Pak Forces for students who want to serve.",
  },
];

const institutionMessage =
  "Assalam o Alaikum. I want the Bismillah Test Series for my institution, with our name and monogram.\nName:\nInstitution:\nCity:\nClasses:";

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="bismillah" lang="ar" dir="rtl">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
            <p className="label">Bismillah Educational Complex, Chiniot</p>
            <h1 className="motto-title">
              <span>
                Morals<i>.</i>
              </span>
              <span>
                Mastery<i>.</i>
              </span>
              <span>
                Mission<i>.</i>
              </span>
            </h1>
            <p className="hero-urdu urdu" lang="ur" dir="rtl">
              دین کے ساتھ دنیا کی تعلیم
            </p>
            <p className="lead">
              Not just a school. An Islamic environment that teaches your child deen along with
              dunya, from Play Group to 2nd Year, in Chak No. 223 J/B, Tehsil Bhowana.
            </p>
            <div className="btn-row">
              <Link href="/admissions" className="btn btn-primary">
                Apply for admission <ArrowIcon />
              </Link>
              <a href={`tel:${site.phoneIntl}`} className="btn btn-line-light">
                <PhoneIcon /> {site.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="hero-media">
            <Photo name="hero" priority sizes="(max-width: 980px) 100vw, 480px" />
            <div className="hero-badge">
              <Logo size={132} priority />
            </div>
          </div>
        </div>

        <nav className="wrap chapters" aria-label="Sections on this page">
          {chapters.map((c) => (
            <a key={c.href} href={c.href}>
              <span className="chapters-no">{c.no}</span>
              <span className="chapters-text">
                <strong>{c.title}</strong>
                <small>{c.text}</small>
              </span>
              <ArrowIcon className="chapters-arrow" />
            </a>
          ))}
        </nav>
      </section>

      {/* ---------- 01 School ---------- */}
      <section id="school" className="section chapter">
        <div className="wrap">
          <ChapterHead
            no="01"
            kicker="School"
            title="Bismillah School System"
            urdu="اسکول"
            text="From a child's first classroom to the Matric board examination, with one continuous record of progress."
          />
          <div className="chapter-grid">
            <Photo name="school" sizes="(max-width: 980px) 100vw, 600px" />
            <div>
              <ol className="levels">
                {schoolLevels.map((level) => (
                  <li key={level.name}>
                    <h3>{level.name}</h3>
                    <span className="levels-classes">{level.classes}</span>
                    <p>{level.focus}</p>
                  </li>
                ))}
              </ol>
              <div className="btn-row">
                <Link href="/admissions" className="btn btn-dark">
                  School admission <ArrowIcon />
                </Link>
                <TextLink href="/school">The school in detail</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 02 Academy ---------- */}
      <section id="academy" className="section section-stone chapter">
        <div className="wrap">
          <ChapterHead
            no="02"
            kicker="Academy"
            title="Board Academy for Matric and Intermediate"
            urdu="اکیڈمی"
            text="Coaching for Punjab board students, built around the textbook, solved MCQs and timed papers."
          />
          <div className="chapter-grid">
            <div>
              <ul className="class-cards">
                {boardClasses.map((c) => (
                  <li key={c.id}>
                    <Link href="/academy">
                      <strong>{c.label}</strong>
                      <small>{c.level}</small>
                      <span>{c.subjects.length} subjects</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ol className="method" aria-label="How a chapter is taught">
                {method.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ol>
              <div className="btn-row">
                <a
                  className="btn btn-dark"
                  href={whatsappLink("Assalam o Alaikum. I want to join academy coaching. Class:")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon /> Reserve a seat
                </a>
                <TextLink href="/academy">Subjects by class</TextLink>
              </div>
            </div>
            <Photo name="academy" sizes="(max-width: 980px) 100vw, 600px" />
          </div>

          <Link href="/forces-coaching" className="forces-card">
            <Photo name="forces" ratio={false} sizes="(max-width: 980px) 100vw, 560px" />
            <div className="forces-body">
              <p className="label">Also at the academy</p>
              <h3>Pak Forces Coaching</h3>
              <p>
                Preparation for Military College admission tests, with subject-wise solved MCQs for
                the middle classes.
              </p>
              <span className="forces-more">
                Read about forces coaching <ArrowIcon />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ---------- 03 Test Series ---------- */}
      <section id="test-series" className="section section-dark chapter">
        <div className="wrap">
          <ChapterHead
            no="03"
            kicker="Test Series"
            title="Bismillah Test Series"
            urdu="ٹیسٹ سیریز"
            text="A dated plan of papers for the whole session, used by more than 3,500 institutions across Punjab. Schools, colleges and academies can receive it with their own name and monogram."
          />
          <div className="chapter-grid chapter-grid-sheet">
            <TestPaper />
            <div>
              <ol className="stage-list">
                {testStages.map((s, i) => (
                  <li key={s.title}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="btn-row">
                <a
                  className="btn btn-primary"
                  href={whatsappLink(institutionMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon /> Register your institution
                </a>
                <Link href="/test-series" className="btn btn-line-light">
                  How the series works
                </Link>
              </div>
              <p className="aside-link">
                MCQ solutions are sent on WhatsApp at {site.phoneDisplay}. Solved MCQs and chapter
                papers are also available. <Link href="/study-material">Browse study material</Link>
              </p>
              <p className="aside-link">
                Need answer sheets?{" "}
                <Link href="/e-sheet">Make a free E-Sheet with your institute&rsquo;s name</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Facts ---------- */}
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

      {/* ---------- Deen and dunya ---------- */}
      <section className="section deen">
        <div className="wrap">
          <header className="deen-head">
            <p className="label">More than a school</p>
            <h2>An Islamic culture that teaches your child deen along with dunya</h2>
            <p className="deen-head-urdu urdu" lang="ur" dir="rtl">
              دین کے ساتھ دنیا بھی
            </p>
          </header>

          <div className="deen-grid">
            <div className="deen-col">
              <p className="deen-word">
                <span className="urdu" lang="ur" dir="rtl">
                  دین
                </span>
                <span>Deen</span>
              </p>
              <ul>
                {deen.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="deen-join" aria-hidden="true">
              <Logo size={112} decorative />
            </div>
            <div className="deen-col">
              <p className="deen-word">
                <span className="urdu" lang="ur" dir="rtl">
                  دنیا
                </span>
                <span>Dunya</span>
              </p>
              <ul>
                {dunya.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="motto-intro">The three words around our emblem</p>
          <ol className="motto">
            {motto.map((m, i) => (
              <li key={m.word}>
                <span className="motto-index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{m.word}</h3>
                <p className="motto-urdu urdu" lang="ur" dir="rtl">
                  {m.urdu}
                </p>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Gallery ---------- */}
      <section className="section section-stone">
        <div className="wrap">
          <SectionHead label="Life at BEC" title="A year on campus" />
          <div className="gallery">
            <Photo name="assembly" ratio={false} className="g-a" caption="Morning assembly" sizes="(max-width: 720px) 100vw, 520px" />
            <Photo name="results" ratio={false} className="g-b" caption="Result day" sizes="(max-width: 720px) 50vw, 340px" />
            <Photo name="sports" ratio={false} className="g-c" caption="Sports" sizes="(max-width: 720px) 50vw, 340px" />
            <Photo name="parents" ratio={false} className="g-d" caption="Parent meetings" sizes="(max-width: 720px) 100vw, 680px" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
