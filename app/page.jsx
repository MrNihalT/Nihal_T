import { redirect } from "next/navigation";
import { getContent } from "../lib/content";
import { baselineHTML } from "../lib/template/baseline";
import * as helpers from "../lib/template/render-helpers";
import DesignShell from "./DesignShell";

export default async function Home({ searchParams }) {
  const [content, params] = await Promise.all([getContent(), searchParams]);
  if (params.project === "elara-stays") redirect("/projects#freelance");
  const selected = content.projects.find((p) => p.slug === params.project);
  if (selected) {
    const search = new URLSearchParams();
    for (const key of ["design", "variation"])
      if (typeof params[key] === "string") search.set(key, params[key]);
    redirect(selected.caseStudy + (search.size ? "?" + search : ""));
  }
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: content.projects.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.summary,
        url: "https://nihalt.in" + project.caseStudy,
        codeRepository: project.source || undefined,
        keywords: project.stack.join(", "),
      },
    })),
  };
  return (
    <DesignShell
      content={{ ...content, projects: content.projects.map(({ study, contributors, ...card }) => card) }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div id="app" dangerouslySetInnerHTML={{ __html: baselineHTML(content, helpers) }} />
    </DesignShell>
  );
}
