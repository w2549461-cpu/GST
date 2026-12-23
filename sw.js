const V = "gst-cbt-v51"; // change this number whenever you redeploy so phones refresh their saved copy
const CORE = ["./", "index.html", "questions.js", "premium-codes.js", "notices.js", "faculties.js", "logo.png", "icon-192.png", "manifest.webmanifest"];
// files you edit often: always try the network first so new questions show up straight away
const LIVE = /(\/|index\.html|questions\.js|premium-codes\.js|notices\.js|premium-questions\.js|premium-library\.js|faculties\.js)$/;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== "gst-flag").map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

const FLAG = () => new URL("premium-flag", self.registration.scope).href;
const isPrem = () => caches.open("gst-flag").then(c => c.match(FLAG())).then(h => !!h).catch(() => false);
const OFFLINE = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>OAU CBT</title><body style="font-family:system-ui,sans-serif;margin:0;min-height:100vh;display:grid;place-items:center;background:#F5F6F9;color:#101A2E;text-align:center"><main style="padding:28px;max-width:360px"><h1 style="font-size:22px;margin:0 0 10px;color:#001F47">You are offline</h1><p style="line-height:1.6;color:#586277;margin:0 0 20px">Offline use is for Premium students. Connect to the internet to keep practising.</p><button onclick="location.reload()" style="min-height:46px;padding:0 22px;border:0;border-radius:8px;background:#001F47;color:#fff;font:600 16px system-ui">Try again</button></main></body>';

// Premium phones: saved copy works offline. Free phones: always online, with a polite offline page.
function freeFetch(r) {
  const q = r.mode === "navigate" ? r.url : r;
  const same = new URL(r.url).origin === location.origin;
  return fetch(q, same ? { cache: "no-cache" } : undefined).then(n => { if (n.ok) caches.open(V).then(c => c.put(r, n.clone())); return n; })
    .catch(() => r.mode === "navigate"
      ? new Response(OFFLINE, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } })
      : new Response("", { status: 503 }));
}

function networkFirst(r) {
  return caches.open(V).then(c => {
    const net = fetch(r).then(n => { if (n.ok) c.put(r, n.clone()); return n; });
    const wait = new Promise((_, no) => setTimeout(no, 3500));
    return Promise.race([net, wait]).catch(() => c.match(r, { ignoreSearch: true }).then(hit => hit || net));
  });
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const sameOrigin = u.origin === location.origin;
  const fonts = u.hostname.endsWith("gstatic.com") || u.hostname.endsWith("googleapis.com");
  if (!sameOrigin && !fonts) return;
  if (sameOrigin && u.pathname.startsWith("/api/")) return;
  if (sameOrigin && LIVE.test(u.pathname)) { e.respondWith(isPrem().then(p => p ? networkFirst(r) : freeFetch(r))); return; }
  // everything else: show the saved copy instantly, then refresh it in the background (free phones: online only)
  e.respondWith(isPrem().then(p => !p ? freeFetch(r) : caches.open(V).then(c => c.match(r, { ignoreSearch: true }).then(hit => {
    const net = fetch(r).then(n => { if (n.ok || n.type === "opaque") c.put(r, n.clone()); return n; }).catch(() => hit);
    return hit || net;
  }))));
});
