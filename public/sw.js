// diazoffice.com doesn't use a service worker.
// This file exists only to remove a stale one: another project that once ran on
// localhost:3000 left a service worker in the browser, and it kept requesting
// /sw.js. Each request hit the 404 page, which leaks memory in `next dev` until
// the dev server crashes. When the browser checks for an update, it gets this
// worker, which unregisters itself and reloads any open tabs without it.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: "window" });
      windows.forEach((client) => client.navigate(client.url));
    })()
  );
});
