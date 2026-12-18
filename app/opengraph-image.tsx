import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/data";

export const dynamic = "force-static";
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "node_modules/@fontsource/schibsted-grotesk/files");

export default async function OpengraphImage() {
  const [regular, bold] = await Promise.all([
    readFile(join(fontDir, "schibsted-grotesk-latin-400-normal.woff")),
    readFile(join(fontDir, "schibsted-grotesk-latin-700-normal.woff")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F8F8F6",
          color: "#171717",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#5E5E5E" }}>
          <span>{site.title}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 168, fontWeight: 700, letterSpacing: -9, lineHeight: 0.86 }}>
          <span>{site.firstName}</span>
          <span style={{ display: "flex", gap: 44 }}>
            <span>Nabeel</span>
            <span>A</span>
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Schibsted Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "Schibsted Grotesk", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
