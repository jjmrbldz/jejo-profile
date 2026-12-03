import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL, person } from "@/lib/profile";
import { formatDate, getPost, getPosts } from "@/lib/writing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // A placeholder keeps the route valid when no article is visible; it renders a 404.
  const posts = getPosts();
  return posts.length ? posts.map((post) => ({ slug: post.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/writing/${post.slug}`;
  const card = { url: `/og/writing/${post.slug}`, width: 1200, height: 630, alt: post.title };
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    robots: post.status === "draft" ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      siteName: person.name,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [person.name],
      tags: post.tags,
      images: [card],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [card] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/writing/${post.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        keywords: post.tags.join(", "),
        image: `${SITE_URL}/og/writing/${post.slug}`,
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: person.name, url: SITE_URL },
        publisher: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: person.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Writing", item: `${SITE_URL}/writing` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <article className="shell max-w-3xl pt-10 pb-20 md:pt-16">
      <JsonLd data={structuredData} />
      <nav aria-label="Breadcrumb">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand"
        >
          <ArrowLeft className="size-4" /> All writing
        </Link>
      </nav>

      <header className="mt-10">
        <p className="eyebrow">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="mx-2 text-border">/</span>
          {post.minutes} min read
          {post.status === "draft" ? <span className="ml-2 text-brand">Draft, not published</span> : null}
        </p>
        <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{post.description}</p>
        <p className="mt-6 text-sm text-muted-foreground">
          By{" "}
          <Link href="/" rel="author" className="link-underline">
            {person.name}
          </Link>
          , {person.title}
        </p>
      </header>

      {/* Our own Markdown, rendered at build time. */}
      <div className="prose-article mt-12" dangerouslySetInnerHTML={{ __html: post.html }} />

      {post.tags.length ? (
        <ul className="mt-12 flex flex-wrap gap-1.5 border-t pt-8" aria-label="Topics">
          {post.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
