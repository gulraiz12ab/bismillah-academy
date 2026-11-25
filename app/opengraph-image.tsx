import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, Bhowana, Chiniot`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logo = readFileSync(path.join(process.cwd(), "public", "brand", "logo.png")).toString(
    "base64",
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 80px",
          background: "#0c0c0d",
          color: "#ffffff",
          borderBottom: "14px solid #fbc604",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo}`}
          width={340}
          height={340}
          alt=""
          style={{ borderRadius: 999, border: "8px solid #ffffff" }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 30, letterSpacing: 6, color: "#fbc604" }}>
            MORALS, MASTERY, MISSION
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 70, lineHeight: 1.05 }}>
            <span>Bismillah</span>
            <span>Educational Complex</span>
          </div>
          <div style={{ fontSize: 28, color: "#c8c8ce" }}>
            School · Academy · Test Series · Chiniot
          </div>
          <div style={{ fontSize: 30, color: "#fbc604" }}>
            {`${site.phoneDisplay} / ${site.phone2Display}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
