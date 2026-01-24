/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['cdn.magicalapk.com', 'pb.nichi.co', 'njxc.xyz', '111111.eu.org', 'api.xn--kiv.fun'],
  },
  // 允许外部脚本
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://app.chaport.com https://cdnjs.cloudflare.com https://unpkg.com"
          }
        ]
      }
    ];
  }
}

module.exports = nextConfig