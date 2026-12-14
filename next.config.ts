import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  /*
    Next 16 blocks dev-only assets (the JS that makes client components work)
    when the site is opened from another origin. Testing on a phone over the
    LAN loads this machine's IP instead of localhost, so the page rendered
    but never hydrated — the menu did nothing and forms submitted natively.
    Add the LAN address you use; localhost and the machine hostname are
    allowed automatically. Update this if the router hands out a new IP.
  */
  allowedDevOrigins: ["192.168.100.15"],
};

export default nextConfig;
