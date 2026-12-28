import "./globals.css";
import { getSiteSections } from "../lib/portfolio";

export async function generateMetadata() {
  const { profile: p } = await getSiteSections();
  const title = [p.name, p.role, p.focus].join(" · ");
  const description = p.description;
  const images = [p.photo];
  return {
    metadataBase: new URL("https://nihalt.in"),
    applicationName: p.name + " Portfolio",
    title,
    description,
    authors: [{ name: p.name }],
    creator: p.name,
    publisher: p.name,
    category: "portfolio",
    referrer: "origin-when-cross-origin",
    robots: "index, follow",
    alternates: { canonical: "/" },
    openGraph: { title, description, url: "/", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
    verification: {
      google: "google-site-verification=bAuy1TxVc6-XqmCkwC8d2OVOeDMOr7VDkt1B6aqjewg",
    },
    icons: {
      icon: { url: "/taj.jpg", type: "image/jpeg", sizes: "1280x1280" },
      shortcut: "/taj.jpg",
      apple: "/taj.jpg",
    },
  };
}
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10161c",
};

export default async function RootLayout({ children }) {
  const { profile: p, socials } = await getSiteSections();
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    url: "https://nihalt.in",
    image: new URL(p.photo, "https://nihalt.in").href,
    jobTitle: p.role,
    sameAs: socials.items.map((s) => s.href),
    description: p.description,
  };
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
