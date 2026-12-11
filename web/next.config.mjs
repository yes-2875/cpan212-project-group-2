let API_ORIGIN = process.env.NEXT_PUBLIC_API_ORIGIN || process.env.API_ORIGIN;
if (!API_ORIGIN) {
  
  if (process.env.NODE_ENV === 'production') {
    throw new Error("API_ORIGIN is not set. On Vercel, add it under Settings > Environment Variables, then redeploy.");
  } else {
    API_ORIGIN = 'http://localhost:4000';
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'cdn.myanimelist.net',
      port: '',
      
    }]
  },
  turbopack: {root: import.meta.dirname},
  
  async rewrites() {
    return [
      {
       source: '/api/:path*',
       destination: `${API_ORIGIN}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
