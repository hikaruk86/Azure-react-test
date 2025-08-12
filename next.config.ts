import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_ENABLE_API_MOCKING: process.env.NEXT_PUBLIC_ENABLE_API_MOCKING,
  },
  images: {
    domains: ["picsum.photos", "placehold.jp"], // 許可するドメインを追加
  },
  reactStrictMode: true, // ReactのStrict Modeを有効にして開発中の警告を表示
};

export default nextConfig;
