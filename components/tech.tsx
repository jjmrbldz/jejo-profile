import type { CSSProperties } from "react";
import { iconFor } from "@/lib/tech";
import { cn } from "@/lib/utils";

/**
 * A brand colour only when it reads on both themes. Near-black marks (Next.js, Vercel)
 * and near-white ones stay in the text colour.
 */
function hoverColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.12 && luminance < 0.85 ? `#${hex}` : undefined;
}

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const icon = iconFor(name);
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-3.5 shrink-0", className)}>
      <path d={icon.path} fillRule={"fillRule" in icon ? icon.fillRule : undefined} />
    </svg>
  );
}

/** A technology chip with its logo. Renders as a list item. */
export function TechChip({ name }: { name: string }) {
  return (
    <li className="chip">
      <TechIcon name={name} className="size-3 opacity-80" />
      {name}
    </li>
  );
}

/** A logo with its name under it, tinted in the brand colour on hover. */
export function TechTile({ name }: { name: string }) {
  const icon = iconFor(name);
  const color = icon ? hoverColor(icon.hex) : undefined;
  return (
    <li
      style={color ? ({ "--logo": color } as CSSProperties) : undefined}
      className="group flex flex-col items-center gap-2.5 px-2 py-3.5 text-muted-foreground transition-colors hover:text-[var(--logo,var(--foreground))] sm:py-5"
    >
      <TechIcon name={name} className="size-7" />
      <span className="text-center font-mono text-[11px] leading-tight text-muted-foreground transition-colors group-hover:text-foreground">
        {name}
      </span>
    </li>
  );
}
