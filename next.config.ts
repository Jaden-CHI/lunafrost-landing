import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.notion.so" },
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "prod-files-secure.s3.us-west-2.amazonaws.com" },
    ],
  },
  compress: true,
  outputFileTracingIncludes: { "/stream-converter/**": ["./private-stream/**/*"] },
  async rewrites() {
    return [
      {
        source: "/tools/moageul",
        destination: "/tools/moageul/index.html",
      },
    ];
  },
  async headers() {
    return [{
      source: "/tools/moageul/:path*",
      headers: [
        { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: blob:; connect-src 'self' blob:; worker-src 'self' blob:; frame-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "no-referrer" },
      ],
    }, {
      source: "/tools/moageul/assets/draft-worker-:hash.js",
      headers: [
        { key: "Content-Security-Policy", value: "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self' https://huggingface.co https://*.hf.co; object-src 'none'; base-uri 'none'" },
      ],
    }];
  },
  async redirects() {
    return [];
  },
};

export default nextConfig;
