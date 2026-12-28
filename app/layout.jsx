import "./globals.css";
import { linkedInUrl } from "../lib/profile";
export const metadata = {
  metadataBase: new URL("https://nihalt.in"),
  applicationName: "Nihal T Portfolio",
  title: "Nihal T | Full Stack Developer · MCA Student",
  description:
    "Full stack developer from Kerala and MCA student at St. Joseph’s College, Devagiri. Explore RegretMap, OpsPilot and Byway.",
  keywords: [
    "Nihal T",
    "Nihalt",
    "nihal t",
    "nihalt",
    "Nihal Developer",
    "Full Stack Developer · MCA Student",
    "Web Developer in Kozhikode",
    "MCA Devagiri",
    "Kerala Web Developer",
  ],
  authors: [{ name: "Nihal T" }],
  creator: "Nihal T",
  publisher: "Nihal T",
  category: "portfolio",
  referrer: "origin-when-cross-origin",
  robots: "index, follow",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nihal T | Full Stack Developer · MCA Student",
    description: "Projects, open source contributions and hackathons from Kerala, India.",
    url: "https://nihalt.in/",
    type: "website",
    images: ["/taj.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nihal T | Full Stack Developer · MCA Student",
    description: "Portfolio of Nihal T - Full Stack Developer · MCA Student in Kerala.",
    images: ["/taj.jpg"],
  },
  verification: {
    google: "google-site-verification=bAuy1TxVc6-XqmCkwC8d2OVOeDMOr7VDkt1B6aqjewg",
  },
  icons: {
    icon: { url: "/taj.jpg", type: "image/jpeg", sizes: "1280x1280" },
    shortcut: "/taj.jpg",
    apple: "/taj.jpg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10161c",
};

export default function RootLayout({ children }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nihal T",
    url: "https://nihalt.in",
    image: "https://nihalt.in/taj.jpg",
    jobTitle: "Full Stack Developer",
    affiliation: { "@type": "CollegeOrUniversity", name: "St. Joseph’s College (Autonomous), Devagiri" },
    worksFor: {
      "@type": "Organization",
      name: "Freelance",
    },
    sameAs: [
      "https://github.com/MrNihalT",
      linkedInUrl,
      "https://twitter.com/_nihaal_t",
      "https://www.instagram.com/_nihaal_t",
    ],
    description:
      "Nihal T is a full stack developer from Kerala and an MCA student at St. Joseph’s College, Devagiri.",
  };

  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-LTTC3D9FVX" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag("js", new Date());
              gtag("config", "G-LTTC3D9FVX");
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
