import { SITE_URL, caseStudies, experience, person, skills } from "@/lib/profile";

export const dynamic = "force-static";

/**
 * A plain-text summary for AI assistants and answer engines, following the
 * llms.txt convention. Generated from the same data as the pages.
 */
export function GET() {
  const lines = [
    `# ${person.name}`,
    "",
    `> ${person.title} based in ${person.location}. ${person.summary}`,
    "",
    `- Email: ${person.email}`,
    `- GitHub: ${person.github}`,
    `- LinkedIn: ${person.linkedin}`,
    `- CV: ${SITE_URL}/cv`,
    `- ${person.availability}`,
    "",
    "## Case studies",
    "",
    ...caseStudies.map(
      (item) => `- [${item.title}](${SITE_URL}/work/${item.slug}): ${item.tagline} Built for ${item.context}. ${item.status}.`,
    ),
    "",
    "## Skills",
    "",
    ...skills.map((group) => `- ${group.title}: ${group.items.join(", ")}`),
    "",
    "## Experience",
    "",
    ...experience.map(
      (job) =>
        `- ${job.title}, ${job.company} (${job.start} to ${job.end}${job.type ? `, ${job.type}` : ""}): ${job.bullets[0]}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
