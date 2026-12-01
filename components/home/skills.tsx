import { skills } from "@/lib/profile";
import { Section } from "../section";
import { TechChip } from "../tech";

export function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      label="Skills"
      title="What I work with"
      intro="Everything listed here is something I have used in a shipped product."
    >
      <dl className="divide-y border-y">
        {skills.map((group) => (
          <div key={group.title} className="grid gap-3 py-5 sm:grid-cols-[210px_1fr]">
            <dt className="font-medium tracking-tight">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <TechChip key={item} name={item} />
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
