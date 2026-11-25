import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, Chak No. 223 J/B, Bhowana, Chiniot.`,
};

const principles = [
  {
    title: "Faith and manners first",
    text: "The academy carries the name Bismillah. Tests open with Darood-o-Salam, and respect for teachers and fellow students is expected.",
  },
  {
    title: "Regular written practice",
    text: "Understanding is checked on paper, chapter by chapter, so that the board examination feels familiar.",
  },
  {
    title: "Material within reach",
    text: "Tests, solved MCQs and holiday packs are shared with students and teachers well beyond our own village.",
  },
  {
    title: "A path to service",
    text: "Students who hope to join the Pak Forces receive preparation for entry tests alongside their studies.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        photo="campus"
        title="A village institution with a province-wide readership"
        urdu="ہمارا تعارف"
        lead="From Chak No. 223 J/B in Tehsil Bhowana, our school and academy serve local families, while our test papers travel to students and teachers elsewhere in Punjab."
      />

      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <h2>Who we are</h2>
            <p>
              {site.name} is also known as the {site.formalName}. It is part of the Bismillah
              Educational Project of Pakistan led by {site.director}.
            </p>
            <p>
              The work covers four connected areas: a school section, board coaching for Matric and
              Intermediate students, preparation for forces entry tests, and the Bismillah Test
              Series with its study material.
            </p>
            <p>
              Teachers and parents follow our announcements in our public Facebook group, which has
              more than 26,000 members.
            </p>
          </div>
          <table className="record">
            <caption>Institution record</caption>
            <tbody>
              <tr>
                <th scope="row">Name</th>
                <td>{site.name}</td>
              </tr>
              <tr>
                <th scope="row">Director</th>
                <td>{site.director}</td>
              </tr>
              <tr>
                <th scope="row">EMIS No.</th>
                <td>{site.emis}</td>
              </tr>
              <tr>
                <th scope="row">Campus</th>
                <td>{site.address.line1}</td>
              </tr>
              <tr>
                <th scope="row">Tehsil</th>
                <td>Bhowana</td>
              </tr>
              <tr>
                <th scope="row">District</th>
                <td>Chiniot, Punjab</td>
              </tr>
              <tr>
                <th scope="row">Phone</th>
                <td>
                  <a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a>
                  <br />
                  <a href={`tel:${site.phone2Intl}`}>{site.phone2Display}</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section section-stone">
        <div className="wrap">
          <SectionHead label="What we hold to" title="Four commitments to every student" />
          <ul className="principles">
            {principles.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Visit us in Chak No. 223 J/B"
        text="Ask about admission, classes, fees or the test series, and call before you travel." />
    </>
  );
}
