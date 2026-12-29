const CACHE_NAME = "bitacora-ssr-v1.0.4";
const LOCAL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest"
];
const EXCELJS_CDN = "https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(LOCAL_ASSETS);

      try {
        const res = await fetch(EXCELJS_CDN);
        if (res.ok) {
          await cache.put(EXCELJS_CDN, res);
        }
      } catch (_) {
        // Sin conexión en la instalación: la app sigue instalando y usa el respaldo de SheetJS
      }
    })
  );
  self.skipWaiting();
});
