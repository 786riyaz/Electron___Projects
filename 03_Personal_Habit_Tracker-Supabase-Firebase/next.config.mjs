const nextConfig = {
  output: 'export',
  distDir: 'web',
  env: {
    VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL || '',
    VITE_SUPABASE_PUBLISHABLE_KEY: process.env.VITE_SUPABASE_PUBLISHABLE_KEY || '',
  },
};
export default nextConfig;
