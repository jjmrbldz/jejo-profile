import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { person } from "@/lib/profile";

export const alt = `${person.name}, ${person.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tags = ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Claude API", "Claude Code"];

/** The card shown when the site is shared. Rendered once at build time. */
export default async function OpenGraphImage() {
  const headshot = await readFile(join(process.cwd(), "assets/images/headshot-2026.jpg"));
  const headshotSrc = `data:image/jpeg;base64,${headshot.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#111114",
          color: "#f5f4f1",
          backgroundImage: "radial-gradient(circle at 85% 10%, rgba(240,150,70,0.28), transparent 55%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "#a3a3ad", letterSpacing: 3 }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#f0963f", marginRight: 16 }} />
          JEJO.STACKHAVEN.TECH
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
            <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{person.name}</div>
            <div style={{ fontSize: 54, fontWeight: 600, color: "#f0963f", marginTop: 16, letterSpacing: -1.5 }}>
              {person.title}
            </div>
            <div style={{ fontSize: 28, color: "#b9b9c2", marginTop: 24, lineHeight: 1.35 }}>
              LLM-powered web and mobile products, built end to end and shipped with an agentic workflow.
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
          <img
            src={headshotSrc}
            alt=""
            width={240}
            height={240}
            style={{ borderRadius: 240, border: "6px solid #2a2a31", objectFit: "cover" }}
          />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                fontSize: 22,
                color: "#d6d6dc",
                border: "1px solid #3a3a42",
                borderRadius: 999,
                padding: "8px 20px",
                marginRight: 12,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
