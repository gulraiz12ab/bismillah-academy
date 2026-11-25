"use client";

import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const interests = [
  "School admission",
  "Academy coaching",
  "Test series (student)",
  "Test series (institution)",
  "Pak Forces coaching",
  "Study material",
];

const classes = [
  "Play Group / Nursery / Prep",
  "Class 1 to 5",
  "Class 6 to 8",
  "Class 9",
  "Class 10",
  "1st Year",
  "2nd Year",
  "Not applicable",
];

export default function EnquiryForm() {
  const [sentLink, setSentLink] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const lines = [
      "Assalam o Alaikum. Enquiry from the website:",
      `Name: ${value("name")}`,
      `Mobile: ${value("phone")}`,
      `Interested in: ${value("interest")}`,
      `Class: ${value("class")}`,
      value("institution") && `Institution: ${value("institution")}`,
      value("note") && `Message: ${value("note")}`,
    ].filter(Boolean);

    const link = whatsappLink(lines.join("\n"));
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-head">
        <h2>Enquiry form</h2>
        <p>
          Your details open as a ready message in WhatsApp. Nothing is sent until you press send
          there.
        </p>
      </div>

      <label>
        <span>Student or contact name</span>
        <input name="name" required autoComplete="name" maxLength={80} />
      </label>
      <label>
        <span>Mobile number</span>
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern="[0-9+\- ]{10,16}"
          title="Enter a mobile number, for example 0300-1234567"
          placeholder="03XX-XXXXXXX"
        />
      </label>
      <label>
        <span>Interested in</span>
        <select name="interest" defaultValue={interests[0]}>
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Class</span>
        <select name="class" defaultValue="Class 9">
          {classes.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        <span>School or academy name (optional)</span>
        <input name="institution" maxLength={120} />
      </label>
      <label className="wide">
        <span>Message (optional)</span>
        <textarea name="note" rows={4} maxLength={600} />
      </label>

      <div className="wide form-foot">
        <button type="submit" className="btn btn-maroon">
          <WhatsAppIcon /> Continue to WhatsApp
        </button>
        {sentLink && (
          <p role="status">
            WhatsApp did not open?{" "}
            <a href={sentLink} target="_blank" rel="noopener noreferrer">
              Open your message here
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
