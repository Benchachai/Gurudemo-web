import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 = ค่าเริ่มต้น · 90 = รูป Hero เต็มจอ (ให้คมขึ้น)
    qualities: [75, 90],
  },
};

export default nextConfig;
