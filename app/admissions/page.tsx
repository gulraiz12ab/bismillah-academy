import type { Metadata } from "next";
import { PageHero, Steps } from "@/components/Blocks";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Send an admission or test series enquiry to Bismillah Educational Complex.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        crumb="Admissions"
        title="Admissions and registration"
        urdu="داخلہ"
        lead="School admission, academy coaching, forces preparation and test series registration all begin with one short enquiry."
      />

      <section className="section">
        <div className="wrap form-layout">
          <EnquiryForm />
          <aside>
            <h2>What happens next</h2>
            <Steps
              items={[
                { title: "Send the message", text: "Fill in the form and press send in WhatsApp." },
                {
                  title: "Get the details",
                  text: "The office replies with fee, timing and seat information.",
                },
                { title: "Visit the campus", text: "Meet the staff and see the classes." },
                {
                  title: "Complete admission",
                  text: "Submit the documents and fee to confirm the place.",
                },
              ]}
            />
            <div className="documents">
              <h3>Usually needed for school admission</h3>
              <ul>
                <li>B-Form or birth certificate</li>
                <li>Previous school leaving certificate, if any</li>
                <li>Recent passport size photographs</li>
                <li>Copy of parent or guardian CNIC</li>
              </ul>
              <p>The office will confirm the final list.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
