import type { Metadata } from "next";
import { CtaBand, Faq, PageHero, SectionHead, Stages, Steps } from "@/components/Blocks";
import ClassExplorer from "@/components/ClassExplorer";
import { WhatsAppIcon } from "@/components/Icons";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Test Series",
  description:
    "Bismillah Test Series for Punjab boards: chapter-wise, half-book, full-book and grand tests for students, schools and academies.",
};

const joinMessage =
  "Assalam o Alaikum. I want to join the Bismillah Test Series.\nName:\nInstitution:\nCity:\nClasses:";

export default function TestSeriesPage() {
  return (
    <>
      <PageHero
        crumb="Test Series"
        photo="exam"
        title="Bismillah Test Series"
        urdu="بسم اللہ ٹیسٹ سیریز"
        lead="A planned sequence of papers for Punjab board students. Join as a single student or bring your whole school or academy."
      >
        <div className="btn-row">
          <a
            className="btn btn-primary"
            href={whatsappLink(joinMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> Join the series
          </a>
        </div>
      </PageHero>

      <section className="section section-dark">
        <div className="wrap">
          <SectionHead label="Structure" title="Four stages across the session" />
          <Stages />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            label="Classes"
            title="Subjects by class"
            text="Select a class, then ask for its current date sheet."
          />
          <ClassExplorer purpose="series" />
        </div>
      </section>

      <section className="section section-stone">
        <div className="wrap split">
          <div>
            <p className="label">Joining</p>
            <h2>Four steps to the first test</h2>
            <p>
              The grand test date sheet lists the subject and chapters for every test day, so
              teachers can plan their lessons around it.
            </p>
          </div>
          <Steps
            items={[
              {
                title: "Send your introduction",
                text: "Message your name, institution, city and classes on WhatsApp.",
              },
              {
                title: "Join the official group",
                text: "Teachers are added to the academy's WhatsApp group for announcements.",
              },
              {
                title: "Receive the date sheet",
                text: "Match your lesson plan to the dates and chapters for the session.",
              },
              {
                title: "Hold the tests",
                text: "Begin with Darood-o-Salam, keep to the time limit and check papers promptly.",
              },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead label="Questions" title="About the series" />
          <Faq
            items={[
              {
                q: "Can an individual student join?",
                a: "Send a WhatsApp message with your class and subjects. The office will explain the options for individual students.",
              },
              {
                q: "Which medium are the papers in?",
                a: "Please mention whether you need English medium or Urdu medium when you enquire, so the office can confirm availability for your class.",
              },
              {
                q: "How many marks is each test?",
                a: "It varies by subject and stage. Earlier chapter tests have included 40-mark and 50-mark papers. The current date sheet is the final reference.",
              },
              {
                q: "What is the fee?",
                a: "Ask on 0300-7980055 for the fee of the current session.",
              },
            ]}
          />
        </div>
      </section>

      <CtaBand
        title="Get this session's date sheet"
        text="Tell us the class, and whether you are a student or an institution."
        message="Assalam o Alaikum. Please send this session's test series date sheet. Class:"
      />
    </>
  );
}
