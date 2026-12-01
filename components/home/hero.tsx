import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Download, Mail } from "lucide-react";
import portrait from "@/assets/images/portrait-2026.webp";
import { facts, person } from "@/lib/profile";
import { Button } from "../ui/button";

const glance = [
  { label: "Now", value: "Senior Software Engineer, DAO Labs" },
  { label: "Building", value: "AI image and persona tools" },
  { label: "Stack", value: "TypeScript, Next.js, NestJS, PostgreSQL" },
  { label: "Models", value: "Claude, GPT, Grok" },
  { label: "Workflow", value: "Agentic, with Claude Code" },
  { label: "Based", value: "Taguig City, PH (UTC+8)" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="dot-field pointer-events-none absolute inset-0 -z-10" />

      <div className="shell grid items-center gap-x-14 gap-y-10 pt-12 pb-14 md:grid-cols-[1fr_280px] md:pt-20 md:pb-20 lg:grid-cols-[1fr_340px]">
        <div className="md:col-start-1 md:row-start-1">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            {person.locationShort}
          </p>

          <h1 id="hero-title" className="mt-6 font-semibold tracking-tight">
            <span className="block text-5xl leading-none sm:text-6xl md:text-7xl">{person.shortName}</span>
            <span className="mt-3 block text-3xl leading-tight text-brand sm:text-4xl md:text-5xl">
              {person.title}
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{person.lede}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/#work">
                See the work <ArrowDown />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={person.cvPdf} target="_blank" rel="noopener">
                <Download /> Download CV
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={`mailto:${person.email}`}>
                <Mail /> Email me
              </a>
            </Button>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[300px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-none">
          <div className="relative">
            {/* A soft accent glow behind the frame. */}
            <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand-soft blur-2xl" />
            <Image
              src={portrait}
              alt={`Portrait of ${person.name}`}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 340px, (min-width: 768px) 280px, 300px"
              className="aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-sm ring-1 ring-border"
            />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl border bg-background/85 px-4 py-3 backdrop-blur-md">
              <span className="block truncate text-sm font-semibold tracking-tight">{person.name}</span>
              <span className="block font-mono text-[11px] text-muted-foreground">@{person.githubHandle}</span>
            </figcaption>
          </div>
        </figure>

        <dl
          aria-label="At a glance"
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border text-sm sm:grid-cols-3 md:col-start-1 md:row-start-2"
        >
          {glance.map((row) => (
            <div key={row.label} className="bg-card/80 px-4 py-3 backdrop-blur-sm">
              <dt className="eyebrow text-[10px]">{row.label}</dt>
              <dd className="mt-1 leading-snug">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="border-t">
        <dl className="shell grid grid-cols-2 md:grid-cols-4">
          {facts.map((fact, i) => (
            <div
              key={fact.value}
              className={[
                "flex flex-col-reverse justify-end gap-2 py-7 pr-5",
                i % 2 === 1 ? "pl-5 border-l" : "",
                i >= 2 ? "border-t md:border-t-0" : "",
                i === 2 ? "md:border-l md:pl-5" : "",
              ].join(" ")}
            >
              <dt className="text-sm leading-snug text-muted-foreground">{fact.label}</dt>
              <dd className="font-mono text-3xl font-medium tracking-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
