"use client";

import { useState } from "react";
import { boardClasses, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function ClassExplorer({ purpose }: { purpose: "series" | "coaching" }) {
  const [active, setActive] = useState(boardClasses[0].id);
  const group = boardClasses.find((c) => c.id === active)!;
  const subject = purpose === "series" ? "the test series" : "academy coaching";

  return (
    <div className="explorer">
      <div className="tabs" role="group" aria-label="Choose a class">
        {boardClasses.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === active}
            onClick={() => setActive(c.id)}
          >
            <span>{c.label}</span>
            <small>{c.level}</small>
          </button>
        ))}
      </div>

      <div className="explorer-panel" aria-live="polite">
        <table>
          <caption>
            {group.label}: subjects, Punjab boards
          </caption>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Subject</th>
            </tr>
          </thead>
          <tbody>
            {group.subjects.map((s, i) => (
              <tr key={s}>
                <td>{String(i + 1).padStart(2, "0")}</td>
                <th scope="row">{s}</th>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="explorer-foot">
          <p>
            Subject availability can change from session to session. Please confirm before
            registering.
          </p>
          <a
            className="btn btn-maroon"
            href={whatsappLink(
              `Assalam o Alaikum. Please send details of ${subject} for ${group.label}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> Ask about {group.label}
          </a>
        </div>
      </div>
    </div>
  );
}
