import type { Metadata } from "next";
import { CvDocument } from "@/components/cv/cv-document";
import { CvToolbar } from "@/components/cv/cv-toolbar";
import { person } from "@/lib/profile";

export const metadata: Metadata = {
  title: `Resume, ${person.title}`,
  description: `One-page resume of ${person.name}, ${person.title}.`,
  alternates: { canonical: "/resume" },
  // The CV is the page to index. This one is a shorter cut of the same content.
  robots: { index: false, follow: true },
};

export default function ResumePage() {
  return (
    <main className="cv-stage">
      <CvToolbar pdf={person.resumePdf} other={{ href: "/cv", label: "Full CV" }} />
      <CvDocument variant="resume" />
    </main>
  );
}
