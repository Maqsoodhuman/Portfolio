import { FAQS, JOBS, PROJECTS, SITE_URL } from "@/lib/data";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants, built from the same data as the page. */
export function GET() {
  const body = `# Mohammed Maqsood Ahmed

> Senior AI-Cloud Engineer in Buffalo, NY. Edge inference on drones, LLM applications and cloud platforms.

- Website: ${SITE_URL}
- Contact: ${SITE_URL}/#contact
- LinkedIn: https://linkedin.com/in/maqsoodhuman
- GitHub: https://github.com/Maqsoodhuman

## Experience

${JOBS.map((j) => `- ${j.when}, ${j.org}, ${j.role}: ${j.blurb}`).join("\n")}

## Projects

${PROJECTS.map((p) => `- [${p.name}](${p.link}) (${p.year}): ${p.desc}${p.award ? ` Award: ${p.award.label}.` : ""}`).join("\n")}

## Questions and answers

${FAQS.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
