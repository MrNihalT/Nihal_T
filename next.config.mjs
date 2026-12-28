/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async redirects() {
    return ["about", "projects", "skills", "experience", "achievements", "contact"].map((section) => ({
      source: "/" + section,
      destination: "/#" + section,
      permanent: true,
    }));
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
};

export default nextConfig;
