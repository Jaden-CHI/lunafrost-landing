// 모아글 service worker. Template: scripts/pwa/sw.js, filled in at build time by
// scripts/pwa-plugin.mjs (dist/sw.js is generated; edit this file instead).
//
// - Never sees documents: files are opened from disk in the page and never fetched,
//   so nothing a user opens or saves passes through here or into a cache.
// - Only same-origin GET requests inside the app's scope are handled. Model downloads
//   (Hugging Face) and every other origin go straight to the network, untouched.
// - The app shell is precached on install so the editor opens offline. Fonts and the
//   optional AI/renderer files are cached the first time they are used.
// - A new version waits until every 모아글 tab is closed, so an open tab never mixes
//   files from two builds.
const VERSION = "4cd52847257d2689";
const PRECACHE = ["./","LICENSE.txt","THIRD_PARTY_LICENSES.txt","assets/canvaskit-renderer-RPpAmIUp.js","assets/form-action-worker-trWv7n8J.js","assets/import-worker-BZR7ZdME.js","assets/index-ChEnpm--.css","assets/index-vRkRs64o.js","assets/rhwp_bg-CZ9412tA.wasm","favicon.ico","icons/apple-touch-icon-180.png","icons/moageul-192.png","icons/moageul-512.png","icons/moageul-maskable-512.png","images/icon_small_ko.svg","images/icon_small_ko_dark.svg","locale-init.js","manifest.webmanifest","moageul-editorial.png","moageul.svg","notices.html","print.html","rhwp.js","theme-init.js"];
const SHELL = `moageul-shell-${VERSION}`;
const RUNTIME = `moageul-runtime-${VERSION}`;
const scope = new URL(self.registration.scope);
const inScope = url => url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
const absolute = path => new URL(path, scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL).then(cache =>
    cache.addAll(PRECACHE.map(path => new Request(absolute(path), { cache: 'no-cache' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('moageul-') && key !== SHELL && key !== RUNTIME) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

async function cached(request) {
  return (await (await caches.open(SHELL)).match(request))
    ?? (await (await caches.open(RUNTIME)).match(request));
}

async function networkFirst(request) {
  try {
    return await fetch(request);
  } catch (error) {
    return (await cached(request)) ?? (await cached(absolute('./'))) ?? Response.error();
  }
}

async function cacheFirst(request) {
  const hit = await cached(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok && response.status === 200 && response.type === 'basic') {
    const copy = response.clone();
    caches.open(RUNTIME).then(cache => cache.put(request, copy)).catch(() => {});
  }
  return response;
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (!inScope(url) || url.pathname.startsWith(scope.pathname + 'samples/')) return;
  event.respondWith(request.mode === 'navigate' ? networkFirst(request) : cacheFirst(request));
});
