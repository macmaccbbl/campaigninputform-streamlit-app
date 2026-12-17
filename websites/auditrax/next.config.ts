import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

// Static export: every EN and VI page is pre-rendered to plain HTML in `out/`.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {unoptimized: true}
};

export default createNextIntlPlugin()(nextConfig);
