// Keeps a copy of the app on the phone so it opens with no signal.
// Scores and saved data are handled in index.html; this file only stores the page itself.
const SHELL = "skins-shell-v1";
const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
const PAGE = "./";

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    await c.addAll([PAGE, LIB]);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("skins-shell-") && k !== SHELL) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Newest page when there's signal; the stored copy after 3 seconds without an answer.
async function page(e){
  const cache = await caches.open(SHELL);
  const net = fetch(e.request).then(async r => { if (r.ok) await cache.put(PAGE, r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));
  const stored = await cache.match(PAGE);
  if (!stored) return net;
  const wait = new Promise(res => setTimeout(() => res(stored), 3000));
  return Promise.race([net.catch(() => stored), wait]);
}
// The library is version-pinned and fonts don't change, so a stored copy is always good.
async function stored(req){
  const cache = await caches.open(SHELL);
  const hit = await cache.match(req, {ignoreVary: true});
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === "opaque") await cache.put(req, r.clone());
  return r;
}
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url), scope = new URL(self.registration.scope);
  if (e.request.mode === "navigate" && u.origin === scope.origin && [scope.pathname, scope.pathname + "index.html"].includes(u.pathname)) e.respondWith(page(e));
  else if (e.request.url === LIB || u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") e.respondWith(stored(e.request));
});
