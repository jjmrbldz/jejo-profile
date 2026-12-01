import { principles } from "@/lib/profile";
import { Section } from "../section";

export function Approach() {
  return (
    <Section
      id="approach"
      index="02"
      label="Approach"
      title="How I build with AI, and with AI agents"
      intro="Since March 2026 coding agents write most of my code. What I bring is the part that decides whether that code can be trusted."
    >
      <ol className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
        {principles.map((item, i) => (
          <li key={item.title} className="bg-card p-6 md:p-7">
            <p className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
