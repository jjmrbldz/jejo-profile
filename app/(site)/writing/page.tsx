import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { formatDate, getPosts } from "@/lib/writing";
import { person } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Writing",
  description: `Articles by ${person.name} on building LLM products: vision checks, structured outputs, spend controls and agentic engineering.`,
  alternates: { canonical: "/writing" },
};

export default function WritingIndex() {
  const posts = getPosts();
  if (!posts.length) notFound();

  return (
    <div className="shell pt-12 pb-20 md:pt-16">
      <p className="eyebrow">Writing</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Notes from building LLM products</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        How I design, measure and ship AI features, with the numbers.
      </p>

      <ol className="mt-12 space-y-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <article className="group relative rounded-2xl border bg-card p-6 transition-colors hover:border-brand md:p-7">
              <p className="eyebrow">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="mx-2 text-border">/</span>
                {post.minutes} min read
                {post.status === "draft" ? <span className="ml-2 text-brand">Draft</span> : null}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance">
                <Link href={`/writing/${post.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                  {post.title}
                </Link>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-1.5 inline size-5 -translate-y-0.5 text-muted-foreground group-hover:text-brand"
                />
              </h2>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{post.description}</p>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
