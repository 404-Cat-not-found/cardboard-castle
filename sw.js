/* Cardboard Castle service worker.
   Art is served from cache at once and refreshed behind your back. index.html,
   world files and pool.json go to the network first, so a tester always
   gets the newest build and the newest papers, with the cache as a
   fallback when they are offline. */
var CACHE = 'cardboard-castle-v1';
var SHELL = ['./', './index.html', './worlds/world-1.js', './manifest.webmanifest',
             './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return c.add(u).catch(function () {});   /* one bad entry must not fail the install */
    }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      return k === CACHE ? null : caches.delete(k);
    }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  var fresh = /\/$|index\.html$|\.js$|pool\.json$|\.webmanifest$/.test(url.pathname);
  if (fresh) {
    e.respondWith(
      fetch(req).then(function (r) {
        if (r && r.ok) {
          var copy = r.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return r;
      }).catch(function () {
        return caches.match(req).then(function (m) { return m || Response.error(); });
      })
    );
    return;
  }
  /* Art: serve the cached copy at once, then refresh it in the background.
     Plain cache-first would pin a replaced image forever, because the file
     names never change. This way a new sprite is in place next launch. */
  e.respondWith(
    caches.match(req).then(function (m) {
      var net = fetch(req).then(function (r) {
        if (r && r.ok) {
          var copy = r.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return r;
      }).catch(function () { return m; });
      return m || net;
    })
  );
});
