/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  // GitHub Pages only serves static files, so export the site as plain HTML/CSS/JS.
  output: "export",
  // The site lives at sothearah.github.io/<repo-name>/, not at the domain root.
  basePath: isGitHubPages ? "/14_PHORN_SOTHEARA_PVH_Web_Homework006" : "",
  // Export /products as /products/index.html so Pages finds every page.
  trailingSlash: true,
  images: {
    // The Next.js image optimizer needs a server; Pages has none.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "imgs.search.brave.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
