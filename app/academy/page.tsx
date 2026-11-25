import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead, Steps, TextLink } from "@/components/Blocks";
import ClassExplorer from "@/components/ClassExplorer";

export const metadata: Metadata = {
  title: "Academy",
  description: "Matric and Intermediate coaching for Punjab board students in Bhowana, Chiniot.",
};

export default function AcademyPage() {
  return (
    <>
      <PageHero
        crumb="Academy"
        photo="academy"
        title="Board Academy"
        urdu="اکیڈمی"
        lead="Coaching for Class 9, Class 10, 1st Year and 2nd Year students preparing for the Punjab board examinations."
      />

      <section className="section">
        <div className="wrap">
          <SectionHead
            label="Classes and subjects"
            title="Choose a class to see its subjects"
          />
          <ClassExplorer purpose="coaching" />
        </div>
      </section>

      <section className="section section-stone">
        <div className="wrap split">
          <div>
            <p className="label">Method</p>
            <h2>Understand, practise, test, correct</h2>
            <p>
              Coaching is tied to the test series, so every chapter taught is also a chapter
              examined.
            </p>
            <TextLink href="/test-series">How the test series works</TextLink>
          </div>
          <Steps
            items={[
              {
                title: "Concept",
                text: "The chapter is explained in simple language, with the textbook open.",
              },
              {
                title: "Practice",
                text: "Exercises, short questions and solved MCQs fix the main points in memory.",
              },
              {
                title: "Timed paper",
                text: "Students answer within the time limit, on an answer sheet, as in the real hall.",
              },
              {
                title: "Correction",
                text: "Checked papers show exactly what to study again.",
              },
            ]}
          />
        </div>
      </section>

      <CtaBand
        title="Reserve your place"
        message="Assalam o Alaikum. I want to join academy coaching. Class:"
      />
    </>
  );
}
