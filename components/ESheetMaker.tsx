"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { DEFAULTS, LIMITS, pageCount, type LayoutOptions } from "@/lib/esheet/options";
import { ArrowIcon, WhatsAppIcon } from "./Icons";

const URDU = /[؀-ۿݐ-ݿ]/;
const MAX_LOGO = 8 * 1024 * 1024;

type Status =
  | { kind: "idle" }
  | { kind: "working" }
  | { kind: "done"; url: string; file: string; pages: number }
  | { kind: "error"; message: string };

/** Draws Urdu text with the site's Nastaliq font. Browsers join the letters correctly. */
async function renderUrdu(text: string, px: number) {
  const family =
    getComputedStyle(document.documentElement).getPropertyValue("--font-urdu").trim() || "serif";
  const font = `700 ${px}px ${family}`;
  await document.fonts.load(font, text);
  const scale = 3;
  const probe = document.createElement("canvas").getContext("2d")!;
  probe.font = font;
  probe.direction = "rtl";
  const m = probe.measureText(text);
  const ascent = Math.ceil(m.actualBoundingBoxAscent) + 6;
  const descent = Math.ceil(m.actualBoundingBoxDescent) + 6;
  const width = Math.ceil(m.width) + 12;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = (ascent + descent) * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.font = font;
  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.fillStyle = "#000";
  ctx.fillText(text, width / 2, ascent);
  const blob = await new Promise<Blob>((res, rej) =>
    canvas.toBlob((b) => (b ? res(b) : rej(new Error("render"))), "image/png"),
  );
  return { blob, width: canvas.width, height: canvas.height };
}

/** Converts any uploaded image to a PNG, optionally clearing a plain white background. */
async function prepareLogo(file: File, clearWhite: boolean) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const max = 700;
    const r = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * r);
    canvas.height = Math.round(img.naturalHeight * r);
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    if (clearWhite) {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const p = data.data;
      for (let i = 0; i < p.length; i += 4) {
        const min = Math.min(p[i], p[i + 1], p[i + 2]);
        if (min > 238) p[i + 3] = 0;
        else if (min > 215) p[i + 3] = Math.round((p[i + 3] * (238 - min)) / 23);
      }
      ctx.putImageData(data, 0, 0);
    }
    const blob = await new Promise<Blob>((res, rej) =>
      canvas.toBlob((b) => (b ? res(b) : rej(new Error("logo"))), "image/png"),
    );
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function NumberField({
  label,
  name,
  value,
  limits,
  onChange,
  hint,
}: {
  label: string;
  name: keyof LayoutOptions;
  value: number;
  limits: readonly [number, number];
  onChange: (name: keyof LayoutOptions, v: number) => void;
  hint?: string;
}) {
  const [min, max] = limits;
  return (
    <label className="stepper">
      <span>{label}</span>
      <span className="stepper-control">
        <button
          type="button"
          aria-label={`Fewer: ${label}`}
          onClick={() => onChange(name, Math.max(min, value - 1))}
          disabled={value <= min}
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(name, Math.min(max, Math.max(min, Number(e.target.value) || min)))}
        />
        <button
          type="button"
          aria-label={`More: ${label}`}
          onClick={() => onChange(name, Math.min(max, value + 1))}
          disabled={value >= max}
        >
          +
        </button>
      </span>
      {hint && <small>{hint}</small>}
    </label>
  );
}

export default function ESheetMaker() {
  const [name, setName] = useState("");
  const [nameUrdu, setNameUrdu] = useState("");
  const [address, setAddress] = useState("");
  const [phone1, setPhone1] = useState("");
  const [phone2, setPhone2] = useState("");
  const [subject, setSubject] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoUrl, setLogoUrl] = useState("");
  const [clearWhite, setClearWhite] = useState(true);
  const [watermark, setWatermark] = useState(true);
  const [layout, setLayout] = useState<LayoutOptions>({ ...DEFAULTS });
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [logoError, setLogoError] = useState("");
  const downloadRef = useRef<HTMLAnchorElement>(null);

  const pages = useMemo(() => pageCount(layout), [layout]);

  useEffect(() => {
    if (!logoFile) {
      setLogoUrl("");
      return;
    }
    let cancelled = false;
    let made = "";
    prepareLogo(logoFile, clearWhite)
      .then((blob) => {
        if (cancelled) return;
        made = URL.createObjectURL(blob);
        setLogoUrl(made);
      })
      .catch(() => !cancelled && setLogoError("This image could not be read. Try a PNG or JPG."));
    return () => {
      cancelled = true;
      if (made) URL.revokeObjectURL(made);
    };
  }, [logoFile, clearWhite]);

  useEffect(() => {
    if (status.kind !== "done") return;
    downloadRef.current?.click();
    return () => URL.revokeObjectURL(status.url);
  }, [status]);

  function onLogo(e: ChangeEvent<HTMLInputElement>) {
    setLogoError("");
    const file = e.target.files?.[0] ?? null;
    if (file && !/^image\/(png|jpe?g|webp)$/.test(file.type)) {
      setLogoError("Please choose a PNG, JPG or WEBP image.");
      return;
    }
    if (file && file.size > MAX_LOGO) {
      setLogoError("Please choose an image smaller than 8 MB.");
      return;
    }
    setLogoFile(file);
  }

  const setOption = (key: keyof LayoutOptions, v: number) => setLayout((l) => ({ ...l, [key]: v }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status.kind === "working") return;
    if (URDU.test(name)) {
      setStatus({ kind: "error", message: "Write the English name in the first box. Urdu has its own box below." });
      return;
    }
    setStatus({ kind: "working" });
    try {
      const form = new FormData();
      form.set("name", name.trim());
      form.set("phone1", phone1.trim());
      form.set("phone2", phone2.trim());
      form.set("subject", subject.trim());
      for (const [k, v] of Object.entries(layout)) form.set(k, String(v));
      form.set("watermark", watermark ? "on" : "off");

      if (address.trim() && URDU.test(address)) {
        const img = await renderUrdu(address.trim(), 30);
        form.set("addressUrdu", img.blob, "address.png");
        form.set("addressUrduWidth", String(img.width));
        form.set("addressUrduHeight", String(img.height));
      } else form.set("address", address.trim());

      if (nameUrdu.trim()) {
        const img = await renderUrdu(nameUrdu.trim(), 44);
        form.set("nameUrdu", img.blob, "name.png");
        form.set("nameUrduWidth", String(img.width));
        form.set("nameUrduHeight", String(img.height));
      }
      if (logoFile) form.set("logo", await prepareLogo(logoFile, clearWhite), "logo.png");

      const res = await fetch("/api/e-sheet", { method: "POST", body: form });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "The E-Sheet could not be made. Please try again.");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const file = /filename="([^"]+)"/.exec(disposition)?.[1] ?? "e-sheet.pdf";
      setStatus({ kind: "done", url, file, pages: Number(res.headers.get("X-ESheet-Pages")) || pages });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  const shownName = name.trim() || "Your Institute Name";

  return (
    <form className="esheet" onSubmit={submit}>
      <div className="esheet-form">
        <fieldset>
          <legend>
            <span>1</span> Institute details
          </legend>
          <label className="field">
            <span>Institute name (English)</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={90}
              placeholder="e.g. Al-Huda Public School"
              autoComplete="organization"
            />
          </label>
          <label className="field">
            <span>Institute name in Urdu (optional)</span>
            <input
              className="urdu-input"
              dir="rtl"
              lang="ur"
              value={nameUrdu}
              onChange={(e) => setNameUrdu(e.target.value)}
              maxLength={70}
              placeholder="مثلاً الہدیٰ پبلک اسکول"
            />
          </label>
          <label className="field">
            <span>Address (English or Urdu)</span>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              maxLength={120}
              dir="auto"
              placeholder="e.g. Main Bazar, Bhowana, Chiniot"
            />
          </label>
          <div className="field-row">
            <label className="field">
              <span>Phone 1</span>
              <input value={phone1} onChange={(e) => setPhone1(e.target.value)} inputMode="tel" maxLength={16} placeholder="03XX-XXXXXXX" />
            </label>
            <label className="field">
              <span>Phone 2 (optional)</span>
              <input value={phone2} onChange={(e) => setPhone2(e.target.value)} inputMode="tel" maxLength={16} placeholder="03XX-XXXXXXX" />
            </label>
          </div>
          <label className="field">
            <span>Subject on the cover (optional)</span>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={34} placeholder="Leave empty to write by hand" />
          </label>
        </fieldset>

        <fieldset>
          <legend>
            <span>2</span> Logo
          </legend>
          <label className="upload">
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onLogo} />
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoUrl} alt="Your logo" />
            ) : (
              <span className="upload-empty" aria-hidden="true">
                +
              </span>
            )}
            <span>
              <strong>{logoFile ? logoFile.name : "Choose your logo"}</strong>
              <small>PNG, JPG or WEBP. A PNG with a clear background looks best.</small>
            </span>
          </label>
          {logoError && <p className="field-error">{logoError}</p>}
          <label className="check">
            <input type="checkbox" checked={clearWhite} onChange={(e) => setClearWhite(e.target.checked)} />
            Remove a plain white background from the logo
          </label>
          <label className="check">
            <input type="checkbox" checked={watermark} onChange={(e) => setWatermark(e.target.checked)} />
            Light logo watermark on answer pages
          </label>
        </fieldset>

        <fieldset>
          <legend>
            <span>3</span> Paper pattern
          </legend>
          <div className="steppers">
            <NumberField label="MCQs" name="mcqs" value={layout.mcqs} limits={LIMITS.mcqs} onChange={setOption} />
            <NumberField label="Short questions" name="shortQuestions" value={layout.shortQuestions} limits={LIMITS.shortQuestions} onChange={setOption} hint={`Q.2 to Q.${1 + layout.shortQuestions}`} />
            <NumberField label="Parts in each" name="shortParts" value={layout.shortParts} limits={LIMITS.shortParts} onChange={setOption} hint="(i), (ii), (iii) ..." />
            <NumberField label="Long questions" name="longQuestions" value={layout.longQuestions} limits={LIMITS.longQuestions} onChange={setOption} />
            <NumberField label="Pages for each" name="longPages" value={layout.longPages} limits={LIMITS.longPages} onChange={setOption} />
          </div>
          <button type="button" className="reset" onClick={() => setLayout({ ...DEFAULTS })}>
            Reset to the board pattern (24 MCQs, 3 × 9 short, 5 long)
          </button>
        </fieldset>

        <div className="esheet-submit">
          <button type="submit" className="btn btn-dark" disabled={status.kind === "working"}>
            {status.kind === "working" ? (
              <>
                <span className="spinner" aria-hidden="true" /> Making your E-Sheet…
              </>
            ) : (
              <>
                Make the PDF, {pages} pages <ArrowIcon />
              </>
            )}
          </button>
          <div aria-live="polite">
            {status.kind === "done" && (
              <p className="esheet-done">
                Your E-Sheet is ready: {status.pages} pages, A4.{" "}
                <a ref={downloadRef} href={status.url} download={status.file}>
                  Download again
                </a>{" "}
                or{" "}
                <a href={status.url} target="_blank" rel="noopener">
                  open it
                </a>
                .
              </p>
            )}
            {status.kind === "error" && <p className="field-error">{status.message}</p>}
          </div>
        </div>
      </div>

      {/* Live preview of the cover */}
      <aside className="esheet-preview" aria-label="Cover preview">
        <p className="preview-label">Cover preview · page 1 of {pages}</p>
        <div className="mini">
          <span className="mini-mark tl" />
          <span className="mini-mark tr" />
          <span className="mini-mark bl" />
          <span className="mini-mark br" />
          <div className="mini-codes">
            <span className="mini-qr" />
            <span className="mini-bar" />
            <span className="mini-qr" />
          </div>
          <div className="mini-head">
            <div className="mini-logo">
              {logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoUrl} alt="" />
              ) : (
                <span>LOGO</span>
              )}
            </div>
            <div className="mini-name">
              {nameUrdu.trim() && (
                <p className="urdu" lang="ur" dir="rtl">
                  {nameUrdu}
                </p>
              )}
              <p className="mini-en">{shownName}</p>
              {address.trim() && (
                <p className="mini-addr" dir="auto">
                  {address}
                </p>
              )}
              {(phone1.trim() || phone2.trim()) && (
                <p className="mini-ph">Ph: {[phone1.trim(), phone2.trim()].filter(Boolean).join(" / ")}</p>
              )}
            </div>
          </div>
          <div className="mini-subject">{subject.trim() || " "}</div>
          <div className="mini-body">
            <div className="mini-side">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
            <div className="mini-grid">
              {Array.from({ length: 10 }).map((_, r) => (
                <div key={r}>
                  {Array.from({ length: 11 }).map((_, c) => (
                    <i key={c} className={c === 6 ? "gap" : undefined}>
                      {c === 6 ? "" : r}
                    </i>
                  ))}
                </div>
              ))}
            </div>
            <div className="mini-urdu">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
          </div>
          <div className="mini-inst">
            <b>INSTRUCTIONS</b>
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          <div className="mini-fields">
            {["Name", "Father's Name", "Roll Number (in words)", "Signature of Candidate"].map((f) => (
              <span key={f}>{f}:</span>
            ))}
          </div>
        </div>
        <ul className="preview-facts">
          <li>
            <strong>{pages}</strong> pages, A4
          </li>
          <li>
            <strong>{layout.mcqs}</strong> MCQ bubbles
          </li>
          <li>
            <strong>{layout.shortQuestions * layout.shortParts}</strong> short answers
          </li>
          <li>
            <strong>{layout.longQuestions}</strong> long answers
          </li>
        </ul>
        <p className="preview-note">
          Need test papers as well?{" "}
          <a
            href={`https://wa.me/923007980055?text=${encodeURIComponent("Assalam o Alaikum. I made an E-Sheet and want the Bismillah Test Series for my institution.")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon width={15} height={15} /> Ask about the test series
          </a>
        </p>
      </aside>
    </form>
  );
}
