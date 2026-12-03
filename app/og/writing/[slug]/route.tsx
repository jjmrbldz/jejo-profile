import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { person } from "@/lib/profile";
import { getPost, getPosts } from "@/lib/writing";

/**
 * The share card for one article, at a fixed address: /og/writing/<slug>.
 * A route handler rather than an opengraph-image file, because Next adds a hashed
 * suffix to image files in dynamic segments, and the structured data needs a URL
 * it can name. Rendered once at build time.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getPosts();
  return posts.length ? posts.map((post) => ({ slug: post.slug })) : [{ slug: "none" }];
}

const CARD_SIZE = { width: 1200, height: 630 };

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  // Only the placeholder path from generateStaticParams lands here without an article.
  if (!post) return new Response("Not found", { status: 404 });
  const title = post.title;
  const headshot = await readFile(join(process.cwd(), "assets/images/headshot-2026.jpg"));
  const headshotSrc = `data:image/jpeg;base64,${headshot.toString("base64")}`;

  // Longer titles step down so they stay within three lines.
  const titleSize = title.length > 90 ? 50 : title.length > 64 ? 58 : 68;
  const tags = post.tags.slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          background: "#111114",
          color: "#f5f4f1",
          backgroundImage: "radial-gradient(circle at 88% 8%, rgba(240,150,70,0.30), transparent 55%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "#a3a3ad", letterSpacing: 3 }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#f0963f", marginRight: 16 }} />
          JEJO.STACKHAVEN.TECH
          <div style={{ display: "flex", margin: "0 14px", color: "#55555e" }}>/</div>
          WRITING
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{ display: "flex", fontSize: titleSize, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 1050 }}
          >
            {title}
          </div>
          {post.highlight ? (
            <div style={{ display: "flex", marginTop: 26, fontSize: 40, fontWeight: 600, color: "#f0963f" }}>
              {post.highlight}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
            <img
              src={headshotSrc}
              alt=""
              width={76}
              height={76}
              style={{ borderRadius: 76, border: "3px solid #2a2a31", objectFit: "cover" }}
            />
            <div style={{ display: "flex", flexDirection: "column", marginLeft: 20 }}>
              <div style={{ display: "flex", fontSize: 28, fontWeight: 600 }}>{person.name}</div>
              <div style={{ display: "flex", fontSize: 22, color: "#a3a3ad", marginTop: 4 }}>{person.title}</div>
            </div>
          </div>
          <div style={{ display: "flex" }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  fontSize: 20,
                  color: "#d6d6dc",
                  border: "1px solid #3a3a42",
                  borderRadius: 999,
                  padding: "6px 18px",
                  marginLeft: 10,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    CARD_SIZE,
  );
}
