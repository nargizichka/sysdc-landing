/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["api.sysdc.uz"], // tashqi rasm domeningiz shu yerda bo‘lishi kerak
  },
  experimental: {
    esmExternals: "loose",
  },
}

module.exports = nextConfig
