import { cn } from "@/lib/utils";

interface Props {
  id: string;
  /** Two-digit counter shown in the left rail. */
  index: string;
  label: string;
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}

/** A page section: a narrow label rail on the left, the content on the right. */
export function Section({ id, index, label, title, intro, className, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("border-t", className)}>
      <div className="shell grid gap-x-10 gap-y-6 py-16 md:grid-cols-[150px_1fr] md:py-24">
        <p className="eyebrow md:pt-2">
          <span className="text-brand">{index}</span>
          <span className="mx-2 text-border">/</span>
          {label}
        </p>
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            {title}
          </h2>
          {intro ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p> : null}
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
