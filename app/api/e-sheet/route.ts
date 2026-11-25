import { DEFAULTS, LIMITS, generateESheet, printable, type TextImage } from "@/lib/esheet/generate";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_IMAGE_BYTES = 2_000_000;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

class InputError extends Error {}

function clampInt(value: FormDataEntryValue | null, [min, max]: readonly [number, number], fallback: number) {
  if (value === null || value === "") return fallback;
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

async function readPng(entry: FormDataEntryValue | null) {
  if (!(entry instanceof File) || entry.size === 0) return undefined;
  if (entry.size > MAX_IMAGE_BYTES) throw new InputError("Each image must be smaller than 2 MB.");
  const bytes = new Uint8Array(await entry.arrayBuffer());
  if (!PNG_SIGNATURE.every((b, i) => bytes[i] === b)) throw new InputError("Images must be sent as PNG.");
  return bytes;
}

async function readTextImage(form: FormData, key: string): Promise<TextImage | undefined> {
  const png = await readPng(form.get(key));
  if (!png) return undefined;
  return {
    png,
    width: clampInt(form.get(`${key}Width`), [1, 20000], 1),
    height: clampInt(form.get(`${key}Height`), [1, 20000], 1),
  };
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const field = (key: string, max: number) => String(form.get(key) ?? "").slice(0, max);

    const name = printable(field("name", 120));
    if (!name) throw new InputError("Please enter the institute name in English.");

    const { bytes, pages } = await generateESheet({
      name,
      address: field("address", 160),
      phone1: field("phone1", 20),
      phone2: field("phone2", 20),
      subject: field("subject", 40),
      logo: await readPng(form.get("logo")),
      nameUrdu: await readTextImage(form, "nameUrdu"),
      addressUrdu: await readTextImage(form, "addressUrdu"),
      mcqs: clampInt(form.get("mcqs"), LIMITS.mcqs, DEFAULTS.mcqs),
      shortQuestions: clampInt(form.get("shortQuestions"), LIMITS.shortQuestions, DEFAULTS.shortQuestions),
      shortParts: clampInt(form.get("shortParts"), LIMITS.shortParts, DEFAULTS.shortParts),
      longQuestions: clampInt(form.get("longQuestions"), LIMITS.longQuestions, DEFAULTS.longQuestions),
      longPages: clampInt(form.get("longPages"), LIMITS.longPages, DEFAULTS.longPages),
      watermark: form.get("watermark") !== "off",
    });

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "institute";
    const body = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
    return new Response(body, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${slug}-e-sheet.pdf"`,
        "Cache-Control": "no-store",
        "X-ESheet-Pages": String(pages),
      },
    });
  } catch (error) {
    if (error instanceof InputError) return Response.json({ error: error.message }, { status: 400 });
    console.error("E-Sheet generation failed", error);
    return Response.json({ error: "The E-Sheet could not be made. Please try again." }, { status: 500 });
  }
}
