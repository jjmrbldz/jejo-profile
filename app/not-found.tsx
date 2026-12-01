import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-screen flex-col items-start justify-center py-24">
      <p className="eyebrow">
        <span className="text-brand">404</span>
        <span className="mx-2 text-border">/</span>
        Not found
      </p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">This page does not exist.</h1>
      <p className="mt-4 text-lg text-muted-foreground">The link may be old, or the page may have moved.</p>
      <Link href="/" className="link-underline mt-8">
        Back to the home page
      </Link>
    </main>
  );
}
