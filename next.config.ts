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
  // 모아글 PWA는 /tools/moageul/ 범위에서 동작하므로 끝 슬래시 자동 이동을 끄고, 모아글 외 경로는 아래 redirects로 이전처럼 정리합니다.
  skipTrailingSlashRedirect: true,
  outputFileTracingIncludes: { "/stream-converter/**": ["./private-stream/**/*"] },
  async rewrites() {
    return [
      {
        source: "/tools/moageul/",
        destination: "/tools/moageul/index.html",
      },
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
      source: "/tools/moageul/sw.js",
      headers: [
        { key: "Cache-Control", value: "no-cache" },
      ],
    }, {
      source: "/tools/moageul/manifest.webmanifest",
      headers: [
        { key: "Content-Type", value: "application/manifest+json" },
      ],
    }, {
      source: "/tools/moageul/assets/draft-worker-:hash.js",
      headers: [
        { key: "Content-Security-Policy", value: "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self' https://huggingface.co https://*.hf.co; object-src 'none'; base-uri 'none'" },
      ],
    }];
  },
  async redirects() {
    return [
      // skipTrailingSlashRedirect로 꺼진 끝 슬래시 정리를 모아글 외 경로에 되살립니다.
      { source: "/:path((?!tools/moageul/$).+)/", destination: "/:path", permanent: true },
    ];
  },
};

export default nextConfig;
