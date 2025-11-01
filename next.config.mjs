import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: '**' }
    ]
  },

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.watchOptions = {
        ignored: [
          '**/node_modules',
          path.resolve('C:/System Volume Information'),
          path.resolve('C:/pagefile.sys'),
          path.resolve('C:/hiberfil.sys'),
          path.resolve('C:/swapfile.sys'),
          path.resolve('C:/DumpStack.log.tmp')
        ]
      };
    }
    return config;
  }
};

export default nextConfig;
