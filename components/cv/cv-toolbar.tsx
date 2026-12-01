import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { Button } from "../ui/button";

interface Props {
  pdf: string;
  other: { href: string; label: string };
}

/** Screen-only controls above the sheet. Hidden when printing. */
export function CvToolbar({ pdf, other }: Props) {
  return (
    <div className="no-print mx-auto mb-5 flex w-[210mm] max-w-full flex-wrap items-center justify-between gap-3">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Back to the site
      </Link>
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link href={other.href}>{other.label}</Link>
        </Button>
        <Button asChild size="sm">
          <a href={pdf} target="_blank" rel="noopener">
            <Download /> Download PDF
          </a>
        </Button>
      </div>
    </div>
  );
}
