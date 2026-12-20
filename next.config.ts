import type { NextConfig } from "next";

/** BlinkPlay has no case study page: only its Figma prototype */
const BLINKPLAY_PROTOTYPE =
  "https://www.figma.com/proto/WAUU3LyJDX658QYqz2fvDu/Short-Form-Drama-application?node-id=20-75&t=jDDxnTvv6c8hSuct-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A8";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/case-studies/blinkplay", destination: BLINKPLAY_PROTOTYPE, permanent: false },
      { source: "/case-studies/blinkplayCase", destination: BLINKPLAY_PROTOTYPE, permanent: false },
    ];
  },
};

export default nextConfig;
