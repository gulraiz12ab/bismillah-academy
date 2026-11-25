"use client";

import { useState } from "react";
import { materials, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const filters = [
  { id: "all", label: "All material" },
  { id: "school", label: "School" },
  { id: "9", label: "Class 9" },
  { id: "10", label: "Class 10" },
  { id: "11", label: "1st Year" },
  { id: "12", label: "2nd Year" },
  { id: "forces", label: "Forces entry" },
];

export default function MaterialFinder() {
  const [filter, setFilter] = useState("all");
  const list = materials.filter(
    (m) => filter === "all" || (m.classes as readonly string[]).includes(filter),
  );
  const label = filters.find((f) => f.id === filter)!.label;

  return (
    <div>
      <div className="chips" role="group" aria-label="Filter material">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="ledger" aria-live="polite">
        {list.map((m) => (
          <li key={m.title}>
            <div>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
            <a
              className="btn btn-line"
              href={whatsappLink(
                `Assalam o Alaikum. I need: ${m.title}${filter === "all" ? "" : ` (${label})`}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon /> Request
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
