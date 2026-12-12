const V = "gst-cbt-v35"; // change this number whenever you redeploy so phones refresh their saved copy
const CORE = ["./", "index.html", "questions.js", "premium-codes.js", "notices.js", "faculties.js", "logo.png", "icon-192.png", "manifest.webmanifest"];
// files you edit often: always try the network first so new questions show up straight away
const LIVE = /(\/|index\.html|questions\.js|premium-codes\.js|notices\.js|premium-questions\.js|premium-library\.js|faculties\.js)$/;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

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
  if (sameOrigin && LIVE.test(u.pathname)) { e.respondWith(networkFirst(r)); return; }
  // everything else: show the saved copy instantly, then refresh it in the background
  e.respondWith(caches.open(V).then(c => c.match(r, { ignoreSearch: true }).then(hit => {
    const net = fetch(r).then(n => { if (n.ok || n.type === "opaque") c.put(r, n.clone()); return n; }).catch(() => hit);
    return hit || net;
  })));
});
