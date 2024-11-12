/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            {
                source: "/",
                destination: "/auction",
                permanent: true,
            }
        ]
    }
};

export default nextConfig;
