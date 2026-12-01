import Link from "next/link";
import { person } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="shell flex flex-col gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {person.name}. {person.title}, {person.location}.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <Link href="/cv" className="link-underline">
              CV
            </Link>
          </li>
          <li>
            <Link href="/resume" className="link-underline">
              Resume
            </Link>
          </li>
          <li>
            <a href={person.github} target="_blank" rel="noopener noreferrer me" className="link-underline">
              GitHub
            </a>
          </li>
          <li>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer me" className="link-underline">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={person.behance} target="_blank" rel="noopener noreferrer me" className="link-underline">
              Behance
            </a>
          </li>
          <li>
            <a href={person.team} target="_blank" rel="noopener noreferrer" className="link-underline">
              StackHaven
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
