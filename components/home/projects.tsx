import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { otherProjects } from "@/lib/profile";
import { Section } from "../section";
import { TechChip } from "../tech";

export function Projects() {
  return (
    <Section
      id="projects"
      index="05"
      label="More"
      title="More client projects"
      intro="Earlier web builds for clients in community, retail and healthcare."
    >
      <ul className="grid gap-5 sm:grid-cols-2">
        {otherProjects.map((project) => (
          <li key={project.title}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-brand">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                width={960}
                height={540}
                sizes="(min-width: 640px) 440px, 100vw"
                className="aspect-video w-full border-b object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold tracking-tight">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="after:absolute after:inset-0"
                  >
                    {project.title}
                  </a>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-1 inline size-4 -translate-y-0.5 text-muted-foreground group-hover:text-brand"
                  />
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {project.stack.map((tech) => (
                    <TechChip key={tech} name={tech} />
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
