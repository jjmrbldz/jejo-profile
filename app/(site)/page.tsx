import type { Metadata } from "next";
import portrait from "@/assets/images/headshot-2026.jpg";
import { Approach } from "@/components/home/approach";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Skills } from "@/components/home/skills";
import { StackStrip } from "@/components/home/stack-strip";
import { Work } from "@/components/home/work";
import { JsonLd } from "@/components/json-ld";
import { LAST_UPDATED, SITE_URL, caseStudies, education, person, skills } from "@/lib/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: person.name,
      description: person.metaDescription,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${person.name}, ${person.title}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      dateModified: LAST_UPDATED,
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: person.name,
      alternateName: [person.shortName, person.githubHandle],
      givenName: "Jejomar",
      familyName: "Baldoza",
      jobTitle: person.title,
      description: person.summary,
      url: SITE_URL,
      image: `${SITE_URL}${portrait.src}`,
      email: `mailto:${person.email}`,
      // Profiles that are this person and no one else. The StackHaven team page lists
      // several people, so it is linked through memberOf instead.
      sameAs: [person.github, person.linkedin, person.behance],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Taguig City",
        addressRegion: "Metro Manila",
        addressCountry: "PH",
      },
      knowsAbout: skills.flatMap((group) => group.items),
      knowsLanguage: ["en", "fil"],
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
      worksFor: { "@type": "Organization", name: "DAO Labs", url: "https://dao-labs.com" },
      memberOf: { "@type": "Organization", name: "StackHaven", url: person.team },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#work`,
      name: "Selected work",
      itemListElement: caseStudies.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.title,
        url: `${SITE_URL}/work/${item.slug}`,
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <StackStrip />
      <Work />
      <Approach />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
