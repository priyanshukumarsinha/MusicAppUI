/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: ['images.unsplash.com', 'plus.unsplash.com'].map((hostname) => ({ protocol: 'https', hostname })),
    },
};

export default nextConfig;
