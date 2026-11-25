/**
 * E-Sheet generator.
 * Builds a practice answer book in the board E-Sheet pattern, branded for one institute.
 * Layout is measured in millimetres from the top-left corner of an A4 page.
 */
import fontkit from "@pdf-lib/fontkit";
import bwip from "bwip-js/node";
import { readFileSync } from "node:fs";
import path from "node:path";
import {
  PDFDocument,
  PDFFont,
  PDFImage,
  PDFPage,
  StandardFonts,
  degrees,
  rgb,
  type RGB,
} from "pdf-lib";
import { site } from "@/lib/site";
import { pageCount } from "./options";

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

export type TextImage = { png: Uint8Array; width: number; height: number };

export type ESheetInput = {
  name: string;
  address: string;
  phone1: string;
  phone2: string;
  subject: string;
  logo?: Uint8Array;
  nameUrdu?: TextImage;
  addressUrdu?: TextImage;
  mcqs: number;
  shortQuestions: number;
  shortParts: number;
  longQuestions: number;
  longPages: number;
  watermark: boolean;
};

export { DEFAULTS, LIMITS } from "./options";

/* ------------------------------------------------------------------ */
/* Geometry and drawing helpers                                        */
/* ------------------------------------------------------------------ */

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const mm = (v: number) => (v * 72) / 25.4;
const X = (v: number) => mm(v);
const Y = (top: number) => PAGE_H - mm(top);

const BLACK = rgb(0, 0, 0);
const GREY = rgb(0.45, 0.45, 0.45);
const LIGHT = rgb(0.72, 0.72, 0.72);
const WHITE = rgb(1, 1, 1);

/** Bubble glyph metrics of the OMR font (font units / unitsPerEm). */
const BUBBLE = { diameter: 0.945, cx: 0.57, cy: 0.4724 };

type Fonts = { reg: PDFFont; bold: PDFFont; oblique: PDFFont; omr: PDFFont };

const ASSETS = path.join(process.cwd(), "lib", "esheet", "assets");
const urduManifest: Record<string, { wMm: number; hMm: number }> = JSON.parse(
  readFileSync(path.join(ASSETS, "urdu", "manifest.json"), "utf8"),
);

/** Keep only characters the standard PDF fonts can print. */
export function printable(s: string) {
  return s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function roman(n: number) {
  const map: [number, string][] = [
    [10, "x"],
    [9, "ix"],
    [5, "v"],
    [4, "iv"],
    [1, "i"],
  ];
  let out = "";
  for (const [v, s] of map) while (n >= v) ((out += s), (n -= v));
  return out;
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(test, size) <= maxWidth || !line) line = test;
    else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

class Sheet {
  constructor(
    public page: PDFPage,
    public f: Fonts,
  ) {}

  text(
    s: string,
    x: number,
    baseline: number,
    size: number,
    opts: { font?: PDFFont; align?: "left" | "center" | "right"; color?: RGB } = {},
  ) {
    const font = opts.font ?? this.f.reg;
    const w = font.widthOfTextAtSize(s, size);
    let px = X(x);
    if (opts.align === "center") px -= w / 2;
    if (opts.align === "right") px -= w;
    this.page.drawText(s, { x: px, y: Y(baseline), size, font, color: opts.color ?? BLACK });
    return w / mm(1);
  }

  rect(
    x: number,
    top: number,
    w: number,
    h: number,
    opts: { border?: number; fill?: RGB; dash?: number[]; color?: RGB } = {},
  ) {
    this.page.drawRectangle({
      x: X(x),
      y: Y(top + h),
      width: mm(w),
      height: mm(h),
      borderColor: opts.border === 0 ? undefined : (opts.color ?? BLACK),
      borderWidth: opts.border ?? 0.6,
      color: opts.fill,
      borderDashArray: opts.dash,
    });
  }

  line(x1: number, y1: number, x2: number, y2: number, thickness = 0.6, dash?: number[], color = BLACK) {
    this.page.drawLine({
      start: { x: X(x1), y: Y(y1) },
      end: { x: X(x2), y: Y(y2) },
      thickness,
      color,
      dashArray: dash,
    });
  }

  /** One OMR bubble with a character inside, centred on (cx, cy). */
  bubble(ch: string, cx: number, cy: number, diameterMm: number) {
    const size = mm(diameterMm) / BUBBLE.diameter;
    this.page.drawText(ch, {
      x: X(cx) - BUBBLE.cx * size,
      y: Y(cy) - BUBBLE.cy * size,
      size,
      font: this.f.omr,
      color: BLACK,
    });
  }

  image(img: PDFImage, x: number, top: number, w: number, h: number, opacity = 1) {
    this.page.drawImage(img, { x: X(x), y: Y(top + h), width: mm(w), height: mm(h), opacity });
  }

  /** Fit an image inside a box, keeping its proportions, centred. */
  fit(img: PDFImage, x: number, top: number, w: number, h: number, opacity = 1) {
    const r = Math.min(w / img.width, h / img.height);
    const iw = img.width * r;
    const ih = img.height * r;
    this.image(img, x + (w - iw) / 2, top + (h - ih) / 2, iw, ih, opacity);
  }

  cross(cx: number, cy: number) {
    const a = 2.9;
    this.line(cx - a, cy, cx + a, cy, 1.3);
    this.line(cx, cy - a, cx, cy + a, 1.3);
  }

  /** Example circles used in the instructions. */
  exampleCircle(kind: "correct" | "cross" | "half", cx: number, cy: number, d = 2.9) {
    const r = mm(d / 2);
    this.page.drawCircle({ x: X(cx), y: Y(cy), size: r, borderColor: BLACK, borderWidth: 0.7 });
    if (kind === "correct") this.page.drawCircle({ x: X(cx), y: Y(cy), size: r, color: BLACK });
    if (kind === "cross") {
      const a = d * 0.28;
      this.line(cx - a, cy - a, cx + a, cy + a, 0.7);
      this.line(cx - a, cy + a, cx + a, cy - a, 0.7);
    }
    if (kind === "half")
      this.page.drawSvgPath(`M 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} Z`, { x: X(cx), y: Y(cy), color: BLACK });
  }
}

/* ------------------------------------------------------------------ */
/* Generator                                                           */
/* ------------------------------------------------------------------ */

export async function generateESheet(input: ESheetInput) {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const name = printable(input.name) || "Institute";
  doc.setTitle(`${name} - E-Sheet`);
  doc.setAuthor(name);
  doc.setCreator(`E-Sheet Maker, ${site.name}`);
  doc.setProducer(site.name);

  const fonts: Fonts = {
    reg: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
    oblique: await doc.embedFont(StandardFonts.HelveticaBoldOblique),
    omr: await doc.embedFont(readFileSync(path.join(ASSETS, "omr-bubbles.ttf")), { subset: true }),
  };

  const urdu = async (key: string) => ({
    img: await doc.embedPng(readFileSync(path.join(ASSETS, "urdu", `${key}.png`))),
    ...urduManifest[key],
  });
  const U = {
    hidayatNarrow: await urdu("hidayat-470"),
    hidayatWide: await urdu("hidayat-1000"),
    answerLine: await urdu("answer-line"),
    warning: await urdu("warning"),
    candidate: await urdu("candidate"),
    examiner: await urdu("examiner"),
    dontWrite: await urdu("dont-write"),
  };

  const logo = input.logo ? await doc.embedPng(input.logo) : undefined;
  const nameUrdu = input.nameUrdu ? await doc.embedPng(input.nameUrdu.png) : undefined;
  const addressUrdu = input.addressUrdu ? await doc.embedPng(input.addressUrdu.png) : undefined;

  const serial = String(Date.now() % 100000000).padStart(8, "0");
  const serialQr = await doc.embedPng(
    await bwip.toBuffer({ bcid: "qrcode", text: `ESHEET|${serial}|${name}`, scale: 4 }),
  );

  const total = pageCount(input);
  const shortTotal = input.shortQuestions * input.shortParts;
  const pages: Sheet[] = [];

  /** Adds a page with registration marks, QR codes, barcode and footer. */
  async function newPage(opts: { answerLine?: boolean } = {}) {
    const n = pages.length + 1;
    const odd = n % 2 === 1;
    const page = doc.addPage([PAGE_W, PAGE_H]);
    const s = new Sheet(page, fonts);
    pages.push(s);

    const [mL, mR] = odd ? [20, 198] : [12, 190];
    for (const [x, y] of [
      [mL, 10.5],
      [mR, 10.5],
      [mL, 286],
      [mR, 286],
    ])
      s.cross(x, y);

    const qrX = odd ? 26 : 19;
    const qrRX = odd ? 177 : 170;
    const barCx = odd ? 109 : 102;
    const pageNo = String(n).padStart(2, "0");
    const pageQr = await doc.embedPng(
      await bwip.toBuffer({ bcid: "qrcode", text: `ESHEET|${serial}|P${pageNo}`, scale: 4 }),
    );
    const barcode = await doc.embedPng(
      await bwip.toBuffer({ bcid: "code128", text: `${serial}${pageNo}`, scale: 3, height: 9 }),
    );
    s.image(pageQr, qrX, 16, 14, 14);
    s.text(pageNo, qrX + 7, 33.2, 7.5, { align: "center" });
    s.image(serialQr, qrRX, 16, 14, 14);
    s.text(serial, qrRX + 7, 33.2, 7.5, { align: "center" });
    s.image(barcode, barCx - 23, 16.5, 46, 9);

    if (opts.answerLine) {
      const w = U.answerLine.wMm * 0.92;
      s.image(U.answerLine.img, barCx - w / 2, 27.2, w, U.answerLine.hMm * 0.92);
    }

    const foot = `${name.toUpperCase()}  |  PRACTICE E-SHEET  |  PAGE ${n} OF ${total}`;
    s.text(foot, (mL + mR) / 2, 289.3, 6, { align: "center", color: GREY });
    return s;
  }

  const frame = (s: Sheet, n: number) => (n % 2 === 1 ? { x: 25, w: 168 } : { x: 18, w: 168 });

  function watermark(s: Sheet, n: number, top = 41, bottom = 284) {
    if (!logo || !input.watermark) return;
    const f = frame(s, n);
    const size = 92;
    s.fit(logo, f.x + (f.w - size) / 2, top + (bottom - top - size) / 2, size, size, 0.055);
  }

  /** Writable digit columns: boxes on top, 0-9 bubbles below. */
  function digitColumns(s: Sheet, x: number, top: number, cols: number, pitch: number, rowPitch: number, d: number) {
    for (let c = 0; c < cols; c++) s.rect(x + c * pitch, top, pitch, 6.2, { border: 0.6 });
    for (let c = 0; c < cols; c++)
      for (let r = 0; r < 10; r++) s.bubble(String(r), x + c * pitch + pitch / 2, top + 10.5 + r * rowPitch, d);
  }

  function instructionsEnglish(s: Sheet, x: number, top: number, w: number, size = 7.4) {
    const lh = size * 0.5;
    let y = top;
    const bullet = (t: string) => {
      const lines = wrap(t, fonts.reg, size, mm(w - 6));
      lines.forEach((l, i) => {
        if (i === 0) s.page.drawCircle({ x: X(x + 1.6), y: Y(y - size * 0.12), size: 0.75, color: BLACK });
        s.text(l, x + 4, y, size);
        y += lh;
      });
    };
    bullet("Use BLUE/BLACK ball pen or marker ONLY.");
    bullet("Fill/Shade the circle completely.");
    // Example line with drawn circles
    s.page.drawCircle({ x: X(x + 1.6), y: Y(y - size * 0.12), size: 0.75, color: BLACK });
    let cx = x + 4;
    const seg = (t: string) => (cx += s.text(t, cx, y, size) + 0.6);
    seg("EXAMPLE   (I) CORRECT");
    s.exampleCircle("correct", cx + 1.4, y - 1, 2.9);
    cx += 5;
    seg("(II) INCORRECT");
    s.exampleCircle("cross", cx + 1.4, y - 1, 2.9);
    cx += 5;
    seg("(III) INCORRECT");
    s.exampleCircle("half", cx + 1.4, y - 1, 2.9);
    y += lh + 0.6;
    bullet("Folding, stapling, cutting and putting unnecessary signs or identification on the sheet is strictly NOT allowed.");
    bullet("Write the Roll No. and Paper Code in the boxes above the circles, then fill the circles carefully.");
    y += 0.6;
    const disc = wrap(
      "DISCLAIMER: IN CASE OF INCOMPLETE, CANCELLED OR MULTIPLE FILLING OF CIRCLES, THE ANSWER SHALL BE DECLARED AS WRONG.",
      fonts.reg,
      size,
      mm(w),
    );
    disc.forEach((l, i) => {
      if (i === 0) {
        const bw = s.text("DISCLAIMER:", x, y, size, { font: fonts.bold });
        s.text(l.replace("DISCLAIMER:", "").trimStart(), x + bw + 1, y, size);
      } else s.text(l, x, y, size);
      y += lh;
    });
    return y;
  }

  /* ---------------- Page 1: front page ---------------- */
  {
    const s = await newPage();

    // Institute header
    if (logo) s.fit(logo, 33, 38, 30, 30);
    const hx = 72;
    const hw = 120;
    const hc = hx + hw / 2;
    let y = 40;
    if (nameUrdu && input.nameUrdu) {
      const h = 9.5;
      const w = Math.min(hw, (input.nameUrdu.width / input.nameUrdu.height) * h);
      s.image(nameUrdu, hc - w / 2, y - 2, w, (w / input.nameUrdu.width) * input.nameUrdu.height);
      y += h + 1;
    }
    let size = 19;
    let lines = wrap(name.toUpperCase(), fonts.bold, size, mm(hw));
    while ((lines.length > 2 || lines.some((l) => fonts.bold.widthOfTextAtSize(l, size) > mm(hw))) && size > 11) {
      size -= 0.5;
      lines = wrap(name.toUpperCase(), fonts.bold, size, mm(hw));
    }
    for (const l of lines) {
      y += size * 0.36;
      s.text(l, hc, y, size, { font: fonts.bold, align: "center" });
      y += 1.2;
    }
    const address = printable(input.address);
    if (addressUrdu && input.addressUrdu) {
      const h = 5.6;
      const w = Math.min(hw, (input.addressUrdu.width / input.addressUrdu.height) * h);
      s.image(addressUrdu, hc - w / 2, y + 0.6, w, (w / input.addressUrdu.width) * input.addressUrdu.height);
      y += h + 1.5;
    } else if (address) {
      for (const l of wrap(address, fonts.reg, 9, mm(hw)).slice(0, 2)) {
        y += 4;
        s.text(l, hc, y, 9, { align: "center" });
      }
    }
    const phones = [printable(input.phone1), printable(input.phone2)].filter(Boolean).join("  /  ");
    if (phones) {
      y += 4.4;
      s.text(`Ph: ${phones}`, hc, y, 9, { font: fonts.bold, align: "center" });
    }

    // Subject box
    const subject = printable(input.subject).toUpperCase();
    s.rect(hc - 36, 75, 72, 8.6, { border: 0.9 });
    if (subject) s.text(subject, hc, 81.3, 12, { font: fonts.bold, align: "center" });
    else s.text("SUBJECT", hc, 80.9, 7, { align: "center", color: LIGHT });

    // Date and session
    const dx = 85;
    s.text("Date:", dx - 1.5, 95.6, 10, { align: "right" });
    "DDMMYYYY".split("").forEach((c, i) => {
      s.text(c, dx + i * 5.2 + 2.6, 89.6, 6.5, { align: "center" });
      s.rect(dx + i * 5.2, 90.6, 5.2, 6.4, { border: 0.6 });
    });
    s.text("Morning", 133, 92.8, 7.5);
    s.bubble("M", 147.5, 92, 3.2);
    s.text("Evening", 133, 97.6, 7.5);
    s.bubble("E", 147.5, 96.8, 3.2);

    // Left column
    const lx = 26;
    const lw = 31;
    let ly = 104;
    const lrow = (h: number) => {
      s.rect(lx, ly, lw, h, { border: 0.7 });
      const t = ly;
      ly += h;
      return t;
    };
    let t = lrow(8);
    s.text("Date", lx + lw / 2, t + 5.6, 9.5, { align: "center" });
    lrow(18);
    const pair = (a: [string, string], b: [string, string]) => {
      const t = lrow(14);
      s.text(a[0], lx + 3, t + 5.4, 8.5);
      s.bubble(a[1], lx + lw - 4.5, t + 4.4, 3.4);
      s.text(b[0], lx + 3, t + 11.2, 8.5);
      s.bubble(b[1], lx + lw - 4.5, t + 10.2, 3.4);
    };
    pair(["Matric", "M"], ["Inter", "I"]);
    pair(["Part 1", "1"], ["Part 2", "2"]);
    pair(["Chapter", "C"], ["Grand", "G"]);
    pair(["Morning", "M"], ["Evening", "E"]);
    t = lrow(8);
    s.text("Subject", lx + lw / 2, t + 5.6, 9.5, { align: "center" });
    lrow(16);

    // Vertical warning on the left edge
    const wl = Math.min(ly - 104, U.warning.wMm * 0.95);
    const wh = (wl / U.warning.wMm) * U.warning.hMm;
    s.page.drawImage(U.warning.img, {
      x: X(9.5 + wh),
      y: Y(104 + (ly - 104 + wl) / 2),
      width: mm(wl),
      height: mm(wh),
      rotate: degrees(90),
    });

    // Roll No. and Paper Code
    const pitch = 5.4;
    const rowP = 4.55;
    const rx = 73;
    s.rect(rx - 1.2, 102, 6 * pitch + 2.4, 63, { border: 0.7 });
    s.rect(rx - 1.2, 102, 6 * pitch + 2.4, 5.6, { border: 0.7 });
    s.text("Roll No.", rx + (6 * pitch) / 2, 106, 8.5, { align: "center" });
    digitColumns(s, rx, 108.6, 6, pitch, rowP, 3.2);
    const px = rx + 6 * pitch + 5;
    s.rect(px - 1.2, 102, 4 * pitch + 2.4, 63, { border: 0.7 });
    s.rect(px - 1.2, 102, 4 * pitch + 2.4, 5.6, { border: 0.7 });
    s.text("Paper Code", px + (4 * pitch) / 2, 106, 8.5, { align: "center" });
    digitColumns(s, px, 108.6, 4, pitch, rowP, 3.2);

    // Urdu instructions
    const hn = U.hidayatNarrow;
    const hScale = Math.min(1, 63 / hn.hMm, 47 / hn.wMm);
    s.image(hn.img, 193 - hn.wMm * hScale, 102, hn.wMm * hScale, hn.hMm * hScale);

    // English instructions
    const ix = 72;
    const iw = 121;
    s.rect(ix, 168.5, iw, 46, { border: 0.8 });
    s.text("INSTRUCTIONS", ix + iw / 2, 174.8, 12.5, { font: fonts.bold, align: "center" });
    const instEnd = instructionsEnglish(s, ix + 3, 180, iw - 6, 7.6);
    const fTop = Math.max(214.5, instEnd + 1.5);

    // Candidate fields
    const fields = ["Name:", "Father's Name:", "Roll Number (in words):", "Signature of Candidate:"];
    fields.forEach((label, i) => {
      s.rect(ix, fTop + i * 11, iw, 11, { border: 0.8 });
      s.text(label, ix + 2, fTop + i * 11 + 4.2, 8);
    });
    s.rect(ix + 13, fTop + 44, iw - 26, 9.5, { border: 0.8 });
    s.text("Signature of Invigilator:", ix + 15, fTop + 48.2, 8);

    s.text(
      "Practice answer book in the E-Sheet pattern for internal tests. Not an official board document.",
      109,
      275,
      6.4,
      { align: "center", color: GREY },
    );
    s.text(
      `E-Sheet Maker by ${site.name}, Chiniot  |  ${site.phoneDisplay}  |  ${site.formalName}`,
      109,
      278.4,
      6.4,
      { align: "center", color: GREY },
    );
  }

  /* ---------------- Do-not-write pages ---------------- */
  async function dontWritePage() {
    const s = await newPage();
    const a = (52 * Math.PI) / 180;
    const u = { x: Math.cos(a), y: Math.sin(a) };
    const n = { x: Math.sin(a), y: -Math.cos(a) };
    const len = mm(178);
    const text = "DON'T WRITE ON THIS PAGE";
    const size = (len / fonts.bold.widthOfTextAtSize(text, 10)) * 10;
    const o = { x: X(48), y: Y(235) };
    s.page.drawText(text, { x: o.x, y: o.y, size, font: fonts.bold, color: LIGHT, rotate: degrees(52) });
    const d1 = mm(3.2);
    const ls = { x: o.x + n.x * d1, y: o.y + n.y * d1 };
    s.page.drawLine({
      start: ls,
      end: { x: ls.x + u.x * len, y: ls.y + u.y * len },
      thickness: 1.4,
      color: LIGHT,
    });
    const iw = mm(U.dontWrite.wMm * 1.12);
    const ih = mm(U.dontWrite.hMm * 1.12);
    const off = (len - iw) / 2;
    const gap = mm(1.5);
    s.page.drawImage(U.dontWrite.img, {
      x: ls.x + n.x * (gap + ih) + u.x * off,
      y: ls.y + n.y * (gap + ih) + u.y * off,
      width: iw,
      height: ih,
      rotate: degrees(52),
    });
  }

  await dontWritePage();

  /* ---------------- Page 3: MCQs and award sheet ---------------- */
  {
    const s = await newPage();
    const f = frame(s, 3);

    // Instructions (English + Urdu)
    const bw = 99;
    s.rect(f.x, 37.5, bw, 44.5, { border: 0.7, dash: [2.2, 1.4] });
    s.text("INSTRUCTIONS", f.x + bw / 2, 43.6, 12, { font: fonts.bold, align: "center" });
    instructionsEnglish(s, f.x + 2.5, 48.6, bw - 5, 7.2);
    s.rect(f.x, 83, bw, 36, { border: 0.7, dash: [2.2, 1.4] });
    const hw = U.hidayatWide;
    const hs = Math.min((bw - 4) / hw.wMm, 33 / hw.hMm);
    s.image(hw.img, f.x + bw - 2 - hw.wMm * hs, 84.5, hw.wMm * hs, hw.hMm * hs);

    // Paper code and examiner ID
    const pitch = 5.1;
    const rowP = 4.5;
    const pcx = f.x + bw + 4;
    s.rect(pcx, 37.5, 4 * pitch + 4, 81.5, { border: 0.7 });
    s.text("Paper Code", pcx + (4 * pitch + 4) / 2, 45, 8.5, { align: "center" });
    s.line(pcx, 49, pcx + 4 * pitch + 4, 49, 0.7);
    digitColumns(s, pcx + 2, 55, 4, pitch, rowP, 3.1);
    const exx = pcx + 4 * pitch + 4 + 3;
    const exw = f.x + f.w - exx;
    const exPitch = (exw - 3) / 6;
    s.rect(exx, 37.5, exw, 81.5, { border: 0.7 });
    s.text("Examiner", exx + exw / 2, 43, 8.5, { align: "center" });
    s.text("I.D", exx + exw / 2, 47, 8.5, { align: "center" });
    s.line(exx, 49, exx + exw, 49, 0.7);
    digitColumns(s, exx + 1.5, 55, 6, exPitch, rowP, 3.1);

    // MCQ response part
    const cand = U.candidate;
    let cx = f.x + 13;
    cx += s.text("MCQs RESPONSE PART", cx, 129.5, 15, { font: fonts.bold });
    cx += s.text(" (TO BE FILLED BY THE STUDENT)", cx, 129.5, 6.5, { font: fonts.bold });
    s.image(cand.img, cx + 3, 124.2, cand.wMm * 0.92, cand.hMm * 0.92);

    s.rect(f.x, 132.5, f.w, 7, { border: 0.7 });
    s.text("PLEASE CAREFULLY READ THE QUESTIONS AND FILL THE ANSWER CORRECTLY", f.x + f.w / 2, 137.4, 8.8, {
      font: fonts.bold,
      align: "center",
    });
    const cols = input.mcqs <= 24 ? 4 : 5;
    const rows = Math.ceil(input.mcqs / cols);
    const rowH = 6.3;
    const gTop = 141;
    const gH = rows * rowH + 2.4;
    s.rect(f.x, gTop, f.w, gH, { border: 0.7 });
    const colW = f.w / cols;
    for (let c = 1; c < cols; c++) s.line(f.x + c * colW, gTop, f.x + c * colW, gTop + gH, 0.6);
    for (let q = 0; q < input.mcqs; q++) {
      const c = Math.floor(q / rows);
      const r = q % rows;
      const x0 = f.x + c * colW;
      const yy = gTop + 1.2 + r * rowH + rowH / 2;
      s.text(`${q + 1}.`, x0 + 1.6, yy + 1.2, 8.2, { font: fonts.bold });
      const bx = x0 + 10.5;
      const bp = (colW - 13) / 4;
      "ABCD".split("").forEach((ch, k) => s.bubble(ch, bx + k * bp + bp / 2 - 1, yy, 4.1));
    }

    // Award sheet
    const aTop = gTop + gH + 6;
    const aH = 79;
    s.rect(f.x, aTop, f.w, aH, { border: 0.7 });
    const exm = U.examiner;
    let ax = f.x + 28;
    ax += s.text("AWARD SHEET", ax, aTop + 9, 15, { font: fonts.bold });
    ax += s.text(" (FOR OFFICIAL USE ONLY)", ax, aTop + 9, 6.5, { font: fonts.bold });
    s.image(exm.img, ax + 4, aTop + 3.6, exm.wMm * 0.92, exm.hMm * 0.92);

    const qLabels = ["MCQs"];
    const lastQ = 1 + input.shortQuestions + input.longQuestions;
    for (let q = 2; q <= lastQ; q++) qLabels.push(`Q ${q}`);
    qLabels.push("Total");
    const nCols = qLabels.length;
    const inner = f.w - 8;
    const gap = 1.8;
    const cw = (inner - gap * (nCols - 1)) / nCols;
    qLabels.forEach((label, i) => {
      const x0 = f.x + 4 + i * (cw + gap);
      const digits = label === "Total" ? 3 : 2;
      const t0 = aTop + 13;
      s.rect(x0, t0, cw, 62, { border: 0.7 });
      s.rect(x0, t0, cw, 5.4, { border: 0.7 });
      s.text(label, x0 + cw / 2, t0 + 4, 7.8, { align: "center", font: label === "Total" ? fonts.bold : fonts.reg });
      s.text("Marks", x0 + cw / 2, t0 + 9, 7, { align: "center" });
      const dp = Math.min(5, (cw - 2) / digits);
      const dx0 = x0 + (cw - dp * digits) / 2;
      for (let d = 0; d < digits; d++) {
        s.rect(dx0 + d * dp, t0 + 10.4, dp, 5.6, { border: 0.6 });
        for (let r = 0; r < 10; r++) s.bubble(String(r), dx0 + d * dp + dp / 2, t0 + 19.4 + r * 4.15, Math.min(3, dp - 0.8));
      }
    });

    s.text("Signature of Examiner:", f.x + 2, aTop + aH + 12, 9);
    s.line(f.x + 38, aTop + aH + 12.4, f.x + 110, aTop + aH + 12.4, 0.6);
  }

  await dontWritePage();

  /* ---------------- Short question pages ---------------- */
  const blocks: string[] = [];
  for (let q = 0; q < input.shortQuestions; q++)
    for (let p = 1; p <= input.shortParts; p++) blocks.push(`Q. No. ${q + 2} (${roman(p)})`);

  for (let i = 0; i < blocks.length; i += 2) {
    const s = await newPage({ answerLine: true });
    const n = pages.length;
    const f = frame(s, n);
    if (i === 0) s.text("(Section I) - Short Questions", f.x + f.w / 2, 36.8, 9.5, { font: fonts.bold, align: "center" });
    watermark(s, n);
    s.rect(f.x, 41, f.w, 243, { border: 0.8 });
    for (let b = 0; b < 2; b++) {
      const label = blocks[i + b];
      if (!label) continue;
      const top = 41 + b * 121.5;
      const lw = s.text(label, f.x + 2, top + 14, 11, { font: fonts.bold });
      s.line(f.x + 3 + lw, top + 14.6, f.x + f.w, top + 14.6, 0.6);
      for (let k = 1; k <= 10; k++) s.line(f.x, top + 14.6 + k * 9.6, f.x + f.w, top + 14.6 + k * 9.6, 0.6);
      for (let dx = -55; dx <= 55; dx += 1.9)
        s.page.drawCircle({ x: X(f.x + f.w / 2 + dx), y: Y(top + 117.5), size: 0.62, color: BLACK });
    }
  }

  /* ---------------- Long question pages ---------------- */
  for (let q = 0; q < input.longQuestions; q++) {
    const qn = 2 + input.shortQuestions + q;
    for (let p = 1; p <= input.longPages; p++) {
      const s = await newPage({ answerLine: true });
      const n = pages.length;
      const f = frame(s, n);
      if (q === 0 && p === 1)
        s.text("(Section II) - Long Questions", f.x + f.w / 2, 36.8, 9.5, { font: fonts.bold, align: "center" });
      watermark(s, n);
      s.rect(f.x, 41, f.w, 243, { border: 0.8 });
      let lw = s.text(`Q. No. ${qn}`, f.x + 2, 55, 11, { font: fonts.bold });
      lw += s.text(`  Page ${p} of ${input.longPages}`, f.x + 2 + lw, 55, 8.5);
      s.line(f.x + 3 + lw, 55.5, f.x + f.w, 55.5, 0.6);
      const pitch = (284 - 55.5) / 24;
      for (let k = 1; k < 24; k++) s.line(f.x, 55.5 + k * pitch, f.x + f.w, 55.5 + k * pitch, 0.6);
    }
  }

  /* ---------------- Rough work ---------------- */
  while (pages.length < total) {
    const s = await newPage({ answerLine: true });
    const n = pages.length;
    const f = frame(s, n);
    s.rect(f.x, 42.5, f.w - 6, 237, { border: 0.8 });
    s.rect(f.x + 9, 40, 30, 5, { border: 0, fill: WHITE });
    s.text("Rough Work", f.x + 12, 44, 11, { font: fonts.oblique });
    if (n === total) {
      const wl = U.warning.wMm * 1.05;
      const wh = U.warning.hMm * 1.05;
      s.page.drawImage(U.warning.img, {
        x: X(f.x + f.w - 6 + 4 + wh),
        y: Y(161 + wl / 2),
        width: mm(wl),
        height: mm(wh),
        rotate: degrees(90),
      });
    }
  }

  return { bytes: await doc.save(), pages: pages.length, serial };
}
