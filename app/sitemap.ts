import type { MetadataRoute } from "next";
import { nav } from "@/lib/site";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const base = host ? `https://${host}` : "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), "/admissions", "/study-material"].map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
