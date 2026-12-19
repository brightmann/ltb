/** @type {import('next').NextConfig} */

const githubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === 'true';

const nextConfig = {
    reactStrictMode: false,
    output: githubPages ? 'export' : 'standalone',
    ...(githubPages ? {
        basePath: '/ltb',
        trailingSlash: true,
        turbopack: {
            resolveAlias: Object.fromEntries(
                ['article', 'record', 'wall', 'web'].map((name) => [`@/actions/${name}`, './src/actions/pages.ts']),
            ),
        },
    } : {}),
    experimental: { cpus: 1 },
    // 配置图片来源
    images: {
        qualities: [75, 80, 90, 100],
        unoptimized: true,
    },
};

export default nextConfig;
