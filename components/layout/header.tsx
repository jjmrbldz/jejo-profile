import Link from "next/link";
import { person } from "@/lib/profile";
import { getPosts } from "@/lib/writing";
import { GitHubIcon, LinkedInIcon } from "../icons";
import { Button } from "../ui/button";
import { ThemeToggle } from "./theme-toggle";

const baseNav = [
  { href: "/#work", label: "Work" },
  { href: "/#approach", label: "Approach" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  // "Writing" appears once there is an article to read.
  const nav = getPosts().length
    ? [...baseNav.slice(0, 4), { href: "/writing", label: "Writing" }, baseNav[4]]
    : baseNav;
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="shell flex h-14 items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-2 font-semibold tracking-tight">
          <span>{person.shortName}</span>
          <span className="hidden font-mono text-[11px] font-normal text-muted-foreground lg:inline">
            {person.title}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-0.5">
          <Button asChild variant="ghost" size="icon">
            <a href={person.github} target="_blank" rel="noopener noreferrer me" aria-label="GitHub profile">
              <GitHubIcon className="size-[18px]" />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn profile">
              <LinkedInIcon className="size-[17px]" />
            </a>
          </Button>
          <ThemeToggle />
          <Button asChild size="sm" className="ml-1.5">
            <Link href="/cv">CV</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
