import { Download, Mail } from "lucide-react";
import { person } from "@/lib/profile";
import { GitHubIcon, LinkedInIcon } from "../icons";
import { Button } from "../ui/button";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t bg-brand-soft">
      <div className="shell py-20 md:py-28">
        <p className="eyebrow">
          <span className="text-brand">06</span>
          <span className="mx-2 text-border">/</span>
          Contact
        </p>
        <h2
          id="contact-title"
          className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl"
        >
          Want to talk about AI products, agentic engineering or a project?
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {person.availability} I work remotely from {person.location} with teams and clients across time zones.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={`mailto:${person.email}`}>
              <Mail /> {person.email}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer me">
              <LinkedInIcon /> LinkedIn
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={person.github} target="_blank" rel="noopener noreferrer me">
              <GitHubIcon /> GitHub
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={person.resumePdf} target="_blank" rel="noopener">
              <Download /> One-page resume
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
