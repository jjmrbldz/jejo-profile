import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/profile";
import { coverShot } from "@/lib/shots";
import { cn } from "@/lib/utils";
import { Section } from "../section";
import { TechChip } from "../tech";

export function Work() {
  return (
    <Section
      id="work"
      index="01"
      label="Work"
      title="Selected work"
      intro="Six projects I designed and built end to end. Each one has a page with the problem, the design decisions, screens and the measured result."
    >
      <ol className="space-y-4">
        {caseStudies.map((item) => {
          const cover = coverShot(item.slug);
          return (
            <li key={item.slug}>
              <article
                className={cn(
                  "group relative grid gap-6 rounded-2xl border bg-card p-6 transition-colors hover:border-brand md:p-7",
                  cover ? "lg:grid-cols-[1fr_280px]" : "",
                )}
              >
                <div className="min-w-0">
                  <div className="eyebrow flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <span>
                      <span className="text-brand">{item.kind}</span>
                      <span className="mx-2 text-border">/</span>
                      {item.context}
                    </span>
                    <span>{item.period}</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-balance">
                    <Link href={`/work/${item.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                      {item.title}
                    </Link>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-1.5 inline size-5 -translate-y-0.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-1 group-hover:text-brand"
                    />
                  </h3>
                  <p className="mt-2.5 max-w-3xl leading-relaxed text-muted-foreground">{item.tagline}</p>

                  <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-3">
                    {item.metrics.slice(0, 3).map((metric) => (
                      <div key={metric.label} className="flex flex-col-reverse justify-end gap-1 border-l pl-4">
                        <dt className="text-xs leading-snug text-muted-foreground">{metric.label}</dt>
                        <dd className="font-mono text-xl font-medium">{metric.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {item.stack.slice(0, 7).map((tech) => (
                      <TechChip key={tech} name={tech} />
                    ))}
                  </ul>
                </div>

                {cover ? (
                  <div
                    className={cn(
                      "relative order-first aspect-[16/10] overflow-hidden rounded-xl border bg-muted lg:order-none lg:aspect-auto lg:min-h-full",
                    )}
                  >
                    <Image
                      src={cover.image}
                      alt=""
                      placeholder="blur"
                      fill
                      sizes="(min-width: 1024px) 280px, 100vw"
                      className={cn(
                        "transition-transform duration-500 group-hover:scale-[1.03]",
                        cover.device === "phone" ? "object-contain p-3" : "object-cover object-left-top",
                      )}
                    />
                  </div>
                ) : null}
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
