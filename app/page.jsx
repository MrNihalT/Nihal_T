import { getAchievements, getLatestCv, getProjects } from "../lib/portfolio";
import Portfolio from "./Portfolio";

export default async function Home({ searchParams }) {
  const [projects, achievements, cv, params] = await Promise.all([
    getProjects(),
    getAchievements(),
    getLatestCv(),
    searchParams,
  ]);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.description.split("\n")[0],
        url: project.demo_url || project.source_url || "https://nihalt.in/",
        codeRepository: project.source_url || undefined,
        keywords: project.tech_stack.join(", "),
      },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Portfolio
        projects={projects}
        achievements={achievements}
        cv={cv}
        initialDesign={params.design}
        initialProject={params.project}
      />
    </>
  );
}
