const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

module.exports = withPWA({
  images: {
    domains: ["your-r2-public-domain.com"], // We will update this later
  },
});
