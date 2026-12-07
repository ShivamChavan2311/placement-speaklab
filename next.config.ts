import type { NextConfig } from "next";
const config: NextConfig = {
  serverExternalPackages: ["nodemailer"],
  poweredByHeader: false,
  devIndicators: false,
};
export default config;
