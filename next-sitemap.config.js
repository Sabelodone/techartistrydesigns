/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://techartistrydesigns.com",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,
  exclude: ["/_not-found"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
};
