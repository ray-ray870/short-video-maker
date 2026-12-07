/* みっちーClip工房 Service Worker（本番用）
   ・アプリの画面（トップ・かんたん編集・こだわり編集）とアイコンを保存して、電波が弱くても開けるようにする
   ・ページはネットワーク優先（新しい版がすぐ届くように）。保存はページごとに分ける
   ・試し版（/preview/）には一切かかわらない */
const CACHE = "svm-v156";
const ASSETS = [
  "./",
  "./index.html",
  "./easy.html",
  "./pro.html",
  "./stamp.html",
  "./manifest.webmanifest",
  "./アイコン192.png",
  "./アイコン512.png",
  "./マスカブルアイコン.png",
  "./iPhone用アイコン.png"
];
const SCOPE = new URL("./", self.location).pathname;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(ASSETS.map((a) => c.add(new Request(a, { cache: "reload" })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith(SCOPE + "preview/")) return; // 試し版はそのまま
  // 素材の一覧・BGMは、いつも新しいものを取りに行く（古いまま出ないように）
  if (/\/materials\/materials\.json$/.test(url.pathname)) return;
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); }
          return r;
        })
        .catch(() => caches.match(e.request, { ignoreSearch: true }).then((m) => m || caches.match("./index.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(
      (m) =>
        m ||
        fetch(e.request).then((r) => {
          if (r.ok && r.type === "basic") { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); }
          return r;
        })
    )
  );
});
