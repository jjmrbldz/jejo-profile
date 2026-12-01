import type { Metadata } from "next";
import { CvDocument } from "@/components/cv/cv-document";
import { CvToolbar } from "@/components/cv/cv-toolbar";
import { person } from "@/lib/profile";

export const metadata: Metadata = {
  title: `CV, ${person.title}`,
  description: `Curriculum vitae of ${person.name}, ${person.title}: experience, skills, case studies and education.`,
  alternates: { canonical: "/cv" },
};

export default function CvPage() {
  return (
    <main className="cv-stage">
      <CvToolbar pdf={person.cvPdf} other={{ href: "/resume", label: "One-page resume" }} />
      <CvDocument variant="cv" />
    </main>
  );
}
