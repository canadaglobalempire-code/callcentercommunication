/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger build containers cap threads; Next's default (cores-1 = 63 workers) aborts with os error 11.
  experimental: { cpus: 2, workerThreads: false },
  // Hostinger must not keep HTML from an obsolete deployment for a year.
  expireTime: 600,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.callcentercommunications.com' }],
        destination: 'https://callcentercommunications.com/:path*',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      // Old WordPress URLs Search Console still reports as 404 (2026-12-08).
      // Category/tag/author archives were post listings; /blog is the live one.
      // Spam (/2018/04/17/invitation/*), dated and wp-* URLs get 410 in src/proxy.js.
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/category/:path*', destination: '/blog', permanent: true },
      { source: '/tag/:path*', destination: '/blog', permanent: true },
      { source: '/author/:path*', destination: '/blog', permanent: true },
    ];
  },
};

export default nextConfig;
