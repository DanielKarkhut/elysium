import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi open the dev server at this Mac's local address.
  // Development only; update it if the Mac's address changes (Next prints it as "Network" on start).
  allowedDevOrigins: ["192.168.1.225"],
};

export default nextConfig;
