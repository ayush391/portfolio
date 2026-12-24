/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Projects that used to have their own page.
    return ["/projects", "/projects/blogapp", "/projects/stageverse"].map(
      (source) => ({ source, destination: "/", permanent: false }),
    );
  },
};

module.exports = nextConfig;
