import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PhoneRow, ShotFigure } from "@/components/shot";
import { TechChip } from "@/components/tech";
import { shots } from "@/lib/shots";
import { LAST_UPDATED, SITE_URL, caseStudies, getCaseStudy, person } from "@/lib/profile";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

/** Column classes by number of metrics, so every row is full. */
const metricColumns: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const url = `/work/${study.slug}`;
  return {
    title: `${study.title} (case study)`,
    description: study.tagline,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: study.title,
      description: study.tagline,
      url,
      siteName: person.name,
      authors: [person.name],
      tags: study.stack,
    },
    twitter: {
      card: "summary_large_image",
      title: study.title,
      description: study.tagline,
    },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-4 border-t py-10 md:grid-cols-[190px_1fr] md:py-12">
      <h2 className="eyebrow md:pt-1.5">{title}</h2>
      <div className="min-w-0 max-w-3xl">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2.5 pl-5 text-[17px] leading-relaxed marker:text-brand">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const url = `${SITE_URL}/work/${study.slug}`;

  // The first desktop screen leads the page; without one, the phone screens do.
  const studyShots = shots[study.slug] ?? [];
  const heroShot = studyShots.find((shot) => shot.device === "desktop");
  const heroPhones = heroShot ? [] : studyShots.filter((shot) => shot.device === "phone");
  const moreDesktop = studyShots.filter((shot) => shot.device === "desktop" && shot !== heroShot);
  const morePhones = heroShot ? studyShots.filter((shot) => shot.device === "phone") : [];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.tagline,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        dateModified: LAST_UPDATED,
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: person.name, url: SITE_URL },
        about: study.stack,
        keywords: study.stack.join(", "),
        ...(studyShots.length ? { image: studyShots.map((shot) => `${SITE_URL}${shot.image.src}`) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
          { "@type": "ListItem", position: 3, name: study.title, item: url },
        ],
      },
    ],
  };

  return (
    <article className="shell pb-8">
      <JsonLd data={structuredData} />

      <header className="pt-10 pb-12 md:pt-16 md:pb-16">
        <nav aria-label="Breadcrumb">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand"
          >
            <ArrowLeft className="size-4" /> All work
          </Link>
        </nav>

        <p className="eyebrow mt-10">
          <span className="text-brand">{study.kind}</span>
          <span className="mx-2 text-border">/</span>
          {study.context}
          <span className="mx-2 text-border">/</span>
          {study.period}
        </p>
        <h1 className="mt-5 max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance md:text-6xl">
          {study.title}
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted-foreground">{study.tagline}</p>

        <dl className="mt-10 grid gap-x-8 gap-y-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="eyebrow text-[10px]">Role</dt>
            <dd className="mt-1.5">{study.role}</dd>
          </div>
          <div>
            <dt className="eyebrow text-[10px]">Built for</dt>
            <dd className="mt-1.5">{study.context}</dd>
          </div>
          <div>
            <dt className="eyebrow text-[10px]">Status</dt>
            <dd className="mt-1.5">{study.status}</dd>
          </div>
        </dl>
      </header>

      {/* A 1px gap over a border-coloured background draws the dividers. */}
      <dl className={`grid gap-px overflow-hidden rounded-2xl border bg-border ${metricColumns[study.metrics.length] ?? ""}`}>
        {study.metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col-reverse justify-end gap-2 bg-card p-6">
            <dt className="text-sm leading-snug text-muted-foreground">{metric.label}</dt>
            <dd className="font-mono text-4xl font-medium tracking-tight text-brand">{metric.value}</dd>
          </div>
        ))}
      </dl>

      {heroShot ? (
        <ShotFigure shot={heroShot} priority className="mt-10" />
      ) : heroPhones.length ? (
        <div className="mt-10">
          <PhoneRow shots={heroPhones} />
        </div>
      ) : null}

      <div className="mt-12">
        <Block title="The problem">
          <p className="text-[17px] leading-relaxed">{study.problem}</p>
        </Block>

        <Block title="What I built">
          <Bullets items={study.built} />
        </Block>

        {moreDesktop.length || morePhones.length ? (
          <Block title="Screens">
            <div className="space-y-10">
              {moreDesktop.map((shot) => (
                <ShotFigure key={shot.image.src} shot={shot} />
              ))}
              {morePhones.length ? <PhoneRow shots={morePhones} /> : null}
            </div>
          </Block>
        ) : null}

        {study.ai ? (
          <Block title="How the AI part works">
            <Bullets items={study.ai} />
          </Block>
        ) : null}

        <Block title="Decisions that mattered">
          <dl className="space-y-7">
            {study.decisions.map((decision) => (
              <div key={decision.title}>
                <dt className="text-lg font-semibold tracking-tight">{decision.title}</dt>
                <dd className="mt-1.5 text-[17px] leading-relaxed text-muted-foreground">{decision.body}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="Outcome">
          <p className="text-[17px] leading-relaxed">{study.outcome}</p>
          {study.links?.length ? (
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {study.links.map((link) =>
                link.href.startsWith("/") ? (
                  <Link key={link.href} href={link.href} className="link-underline inline-flex items-center gap-1">
                    {link.label} <ArrowRight className="size-3.5" />
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1"
                  >
                    {link.label} <ArrowUpRight className="size-3.5" />
                  </a>
                ),
              )}
            </p>
          ) : null}
        </Block>

        <Block title="Stack">
          <ul className="flex flex-wrap gap-1.5">
            {study.stack.map((tech) => (
              <TechChip key={tech} name={tech} />
            ))}
          </ul>
        </Block>
      </div>

      <nav aria-label="Next case study" className="border-t py-10">
        <Link
          href={`/work/${next.slug}`}
          className="group flex items-center justify-between gap-6 rounded-2xl border bg-card p-6 transition-colors hover:border-brand md:p-8"
        >
          <span>
            <span className="eyebrow block">Next case study</span>
            <span className="mt-2 block text-2xl font-semibold tracking-tight text-balance">{next.title}</span>
          </span>
          <ArrowRight className="size-6 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" />
        </Link>
      </nav>
    </article>
  );
}
