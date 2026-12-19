/** @type {import('next').NextConfig} */

const nextConfig = {
    reactStrictMode: false,
    output: 'standalone',
    experimental: { cpus: 1 },
    // 配置图片来源
    images: {
        qualities: [75, 80, 90, 100],
        unoptimized: true,
    },
};

export default nextConfig;
