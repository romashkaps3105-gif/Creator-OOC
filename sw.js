const CACHE = "ooc-edit-v3";
const FILES = [
  "./",
  "./index.html",
  "./download.html",
  "./editor.html",
  "./manifest.json",
  "./ooc_icon-512.png",
  "./OOC Edit.exe"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
