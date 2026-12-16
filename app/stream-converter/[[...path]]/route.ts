import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextRequest } from "next/server";
import { getStudioConfig, getStudioSession } from "@/lib/studio-auth";

const common = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};
const assets = new Map([
  ["index.html", ["index.html", "text/html; charset=utf-8"]],
  ["logo.svg", ["logo.svg", "image/svg+xml"]],
  ["assets/owner.js", ["assets/index-D-AyCEEe.js", "text/javascript; charset=utf-8"]],
  ["assets/index-DgLqcykn.css", ["assets/index-DgLqcykn.css", "text/css"]],
]);
const upstream = "https://moonbyte.cafe24.com/stream-api";
const allowed = {
  GET: /^api\/(health|jobs(?:\/[a-zA-Z0-9_-]+(?:\/(events|download))?)?)$/,
  POST: /^api\/(media\/inspect|jobs|ai\/analyze)$/,
  DELETE: /^api\/jobs\/[a-zA-Z0-9_-]+$/,
};

async function handle(req: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  const path = (await ctx.params).path?.join("/") || "index.html";
  const session = await getStudioSession();
  const reject = (status: number) => new Response(null, { status, headers: common });
  if (!session || session.login.toLowerCase() !== getStudioConfig().allowedLogin.toLowerCase()) {
    if (path !== "index.html" || req.method !== "GET") return reject(404);
    return new Response(null, { status: 303, headers: {
      ...common, Location: "/api/studio/auth/start?returnTo=converter",
    } });
  }

  const asset = assets.get(path);
  if (asset && req.method === "GET") {
    const source = await readFile(join(process.cwd(), "private-stream", asset[0]), "utf8");
    return new Response(source.replaceAll(upstream, "/stream-converter"), {
      headers: { ...common, "Content-Type": asset[1] },
    });
  }

  // Only proxy converter operations. Never forward the browser's cookies or follow redirects.
  const method = req.method as keyof typeof allowed;
  if (!allowed[method]?.test(path)) return reject(404);
  if (method !== "GET" && req.headers.get("origin") !== req.nextUrl.origin) return reject(403);
  const key = process.env.STREAM_ORIGIN_KEY;
  if (!key) return reject(503);
  const headers = new Headers({ Authorization: "Basic " + Buffer.from("studio:" + key).toString("base64") });
  if (method === "POST") headers.set("Content-Type", "application/json");
  const range = req.headers.get("range");
  if (range) headers.set("Range", range);
  const res = await fetch(upstream + "/" + path, {
    method, headers, body: method === "POST" ? await req.text() : undefined,
    redirect: "error", cache: "no-store", signal: req.signal,
  });
  const output = new Headers(common);
  for (const name of ["content-type", "content-disposition", "content-range", "accept-ranges"]) {
    const value = res.headers.get(name);
    if (value) output.set(name, value);
  }
  return new Response(res.body, { status: res.status, headers: output });
}

export { handle as GET, handle as POST, handle as DELETE };
