import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.fullName}, Bhowana, Chiniot`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 36,
          background: "#0d1a33",
          color: "#fbf7ee",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "2px solid #c9a45c",
            padding: 56,
          }}
        >
          <div style={{ display: "flex", fontSize: 30, color: "#c9a45c" }}>{site.tagline}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 1.1 }}>
            <span>Bismillah</span>
            <span>Educational Complex</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
            <span>Chak No. 223 J/B, Bhowana, Chiniot</span>
            <span style={{ color: "#c9a45c" }}>{site.phoneDisplay}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
