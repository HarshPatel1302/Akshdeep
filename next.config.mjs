/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      // Match old detail routes like `/projects/evergreen-residency`,
      // but NOT static assets under `/public/projects/` (e.g. `.jpg`),
      // so `next/image` can fetch real photos.
      { source: "/projects/:slug([^/.]+)", destination: "/#projects", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
