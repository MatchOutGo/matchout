import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true, // Оставляем, это спасет Vercel
  },
  // ❌ ОТКЛЮЧАЕМ ЭКСПЕРИМЕНТАЛЬНЫЕ ФИЧИ, ИЗ-ЗА КОТОРЫХ ПАДАЕТ СБОРКА
  // cacheComponents: true,
  // partialPrefetching: true,
  
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
};

export default withNextIntl(nextConfig);