import { getContent } from "../lib/content";

export const revalidate = 300;

export default async function sitemap() {
  const { projects } = await getContent();
  const paths = ["/", "/about", "/projects", "/achievements", "/contact"];
  return [...paths, ...projects.map((p) => p.caseStudy)].map((path) => ({
    url: "https://nihalt.in" + path,
  }));
}
