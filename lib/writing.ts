import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/**
 * Articles live in content/writing/<slug>.md with a small front matter block:
 *
 *   ---
 *   title: How I check brand images with Claude vision
 *   description: One sentence for search results, under 160 characters.
 *   date: 2026-12-02
 *   updated: 2026-12-10        (optional)
 *   tags: [Claude API, Vision]
 *   highlight: 1.5¢ per checked image   (optional: the big figure on the share card)
 *   status: published          (or draft)
 *   ---
 *
 * A diagram goes on a line of its own: {{diagram:upload-check | Caption text}}.
 * It inlines content/writing/diagrams/upload-check.svg, so the SVG can use the site's
 * colour variables (var(--foreground), var(--brand), ...) and follow light and dark mode.
 *
 * A draft is shown only by `npm run dev`, or when SHOW_DRAFTS=1. Production never
 * builds it. With no published article, the writing pages and the nav link do not exist.
 */

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  highlight?: string;
  status: "draft" | "published";
  html: string;
  minutes: number;
};

const DIR = path.join(process.cwd(), "content", "writing");

function showDrafts() {
  return process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "1";
}

/** Reads `key: value` lines; `[a, b]` becomes a list. Enough for the fields above. */
function parseFrontMatter(source: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) throw new Error("An article must start with a front matter block between --- lines.");
  const data: Record<string, string | string[]> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = /^([a-zA-Z]+):\s*(.*)$/.exec(line.trim());
    if (!kv) continue;
    const value = kv[2].trim();
    data[kv[1]] = value.startsWith("[")
      ? value
          .slice(1, -1)
          .split(",")
          .map((item) => item.trim().replace(/^["']|["']$/g, ""))
          .filter(Boolean)
      : value.replace(/^["']|["']$/g, "");
  }
  return { data, body: match[2] };
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Replaces {{diagram:name | caption}} lines with the inlined SVG in a figure. */
function inlineDiagrams(body: string, file: string) {
  // [ \t]* rather than \s*: the blank line after the shortcode must survive, or Markdown
  // treats the next heading as part of the HTML block.
  return body.replace(/^\{\{diagram:([a-z0-9-]+)(?:[ \t]*\|[ \t]*(.+?))?\}\}[ \t]*\r?$/gm, (_, name: string, caption?: string) => {
    const svgPath = path.join(DIR, "diagrams", `${name}.svg`);
    if (!fs.existsSync(svgPath)) throw new Error(`${file}: diagram "${name}" not found at ${svgPath}.`);
    // One HTML block with no blank lines, so Markdown passes it through untouched.
    const svg = fs
      .readFileSync(svgPath, "utf8")
      .replace(/<\?xml[^>]*>/, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .split(/\r?\n/)
      .filter((line) => line.trim())
      .join("\n");
    const figcaption = caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : "";
    return `<figure class="diagram">\n${svg}\n${figcaption}\n</figure>\n`;
  });
}

function readPost(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const { data, body } = parseFrontMatter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const text = (key: string) => {
    const value = data[key];
    if (typeof value !== "string" || !value) throw new Error(`${file}: "${key}" is missing.`);
    return value;
  };
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: text("title"),
    description: text("description"),
    date: text("date"),
    updated: typeof data.updated === "string" ? data.updated : undefined,
    tags: Array.isArray(data.tags) ? data.tags : [],
    highlight: typeof data.highlight === "string" && data.highlight ? data.highlight : undefined,
    status: data.status === "published" ? "published" : "draft",
    html: marked.parse(inlineDiagrams(body, file), { async: false, gfm: true }),
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

let cache: Post[] | undefined;

/** Visible articles, newest first. */
export function getPosts(): Post[] {
  if (!cache) {
    const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".md")) : [];
    cache = files
      .map(readPost)
      .filter((post) => post.status === "published" || showDrafts())
      .sort((a, b) => b.date.localeCompare(a.date));
  }
  return cache;
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}

/** "2026-12-02" becomes "2 December 2026". */
export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
