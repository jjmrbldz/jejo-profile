import Link from "next/link";
import { earlierRoles, education, experience, getCaseStudy, person } from "@/lib/profile";
import { Section } from "../section";

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      label="Experience"
      title="Professional experience"
      intro="From interface design to full-stack delivery, and now to AI products built with an agentic workflow."
    >
      <ol className="divide-y border-y">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[150px_1fr]">
            <p className="font-mono text-xs leading-6 text-muted-foreground">
              {job.start} to {job.end}
            </p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {job.title}
                <span className="font-normal text-muted-foreground"> at {job.company}</span>
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {[job.type, job.location].filter(Boolean).join(" · ")}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed marker:text-border">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {job.caseStudies?.length ? (
                <p className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <span className="text-muted-foreground">Case studies:</span>
                  {job.caseStudies.map((slug) => {
                    const study = getCaseStudy(slug);
                    return study ? (
                      <Link key={slug} href={`/work/${slug}`} className="link-underline">
                        {study.title}
                      </Link>
                    ) : null;
                  })}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        <div>
          <h3 className="eyebrow">Earlier roles</h3>
          <ul className="mt-4 space-y-3 text-[15px]">
            {earlierRoles.map((role) => (
              <li key={role.company}>
                <p className="font-medium">{role.title}</p>
                <p className="text-sm text-muted-foreground">
                  {role.company} · {role.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow">Education</h3>
          <p className="mt-4 font-medium">{education.degree}</p>
          <p className="text-sm text-muted-foreground">
            {education.school} · {education.period}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{education.note}</p>
          <p className="mt-5 text-sm">
            <Link href="/cv" className="link-underline">
              Read the full CV
            </Link>
            <span className="mx-2 text-border">/</span>
            <a href={person.cvPdf} target="_blank" rel="noopener" className="link-underline">
              Download the PDF
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}
