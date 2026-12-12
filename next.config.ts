import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Chạy PostCSS/loader trong worker thread thay vì child process qua socket:
    // máy build của Hostinger chặn kết nối loopback nên child process không kết nối được.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
