import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import MaterialFinder from "@/components/MaterialFinder";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Study Material",
  description:
    "Solved MCQs, chapter-wise tests, past paper MCQs and summer packs from Bismillah Academy.",
};

export default function MaterialPage() {
  return (
    <>
      <PageHero
        crumb="Study Material"
        title="Study Material"
        urdu="نوٹس اور ٹیسٹ پیپرز"
        lead="Test papers, solved MCQs and holiday packs prepared under the Bismillah name. Choose a class and request what you need on WhatsApp."
      />

      <section className="section">
        <div className="wrap">
          <SectionHead
            label="Library"
            title="What you can ask for"
            text="The office will tell you which subjects and sessions are available."
          />
          <MaterialFinder />
          <p className="note">
            New material and announcements are also posted in our{" "}
            <a href={site.facebookGroup} target="_blank" rel="noopener noreferrer">
              Facebook group
            </a>
            .
          </p>
        </div>
      </section>

      <CtaBand
        title="Cannot find your subject?"
        text="Send the class, subject and medium. We will tell you what is ready."
        message="Assalam o Alaikum. I need study material. Class: Subject: Medium:"
      />
    </>
  );
}
