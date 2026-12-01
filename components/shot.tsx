import Image from "next/image";
import type { Shot } from "@/lib/shots";
import { cn } from "@/lib/utils";

interface Props {
  shot: Shot;
  priority?: boolean;
  className?: string;
}

/**
 * A screenshot in a light frame, with its caption. A desktop screen gets a window bar,
 * a phone screen a rounded device edge. Clicking opens the full-size image.
 */
export function ShotFigure({ shot, priority, className }: Props) {
  const phone = shot.device === "phone";

  return (
    <figure className={cn(phone ? "mx-auto w-full max-w-[290px]" : "w-full", className)}>
      <a
        href={shot.image.src}
        target="_blank"
        rel="noopener"
        aria-label={`Open full size: ${shot.alt}`}
        className={cn(
          "block overflow-hidden bg-card shadow-sm ring-1 ring-border transition-shadow hover:shadow-md",
          phone ? "rounded-[1.75rem] border-[5px] border-muted" : "rounded-xl",
        )}
      >
        {phone ? null : (
          <span aria-hidden="true" className="flex items-center gap-1.5 border-b bg-muted/60 px-3.5 py-2.5">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </span>
        )}
        <Image
          src={shot.image}
          alt={shot.alt}
          placeholder="blur"
          priority={priority}
          sizes={phone ? "290px" : "(min-width: 1024px) 960px, 100vw"}
          className="h-auto w-full"
        />
      </a>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{shot.caption}</figcaption>
    </figure>
  );
}

/** Phone screens side by side. */
export function PhoneRow({ shots }: { shots: Shot[] }) {
  return (
    <div className={cn("grid items-start gap-8", shots.length > 1 ? "sm:grid-cols-2" : "", shots.length > 2 ? "lg:grid-cols-3" : "")}>
      {shots.map((shot) => (
        <ShotFigure key={shot.image.src} shot={shot} />
      ))}
    </div>
  );
}
