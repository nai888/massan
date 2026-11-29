const cacheName = self.location.pathname
const pages = [

  "/massan/posts/beginning/",
    "/massan/tags/progress/",
    "/massan/tags/site/",
    "/massan/tags/",
    "/massan/",
    "/massan/grammar/",
    "/massan/posts/",
    "/massan/book.min.dca9c4fd639db6f7e9fabbc046616ff84e7ef15d34f35885301ee96cc97801b7.css",
  "/massan/en.search-data.min.ed883b825997dd2a0b3af1a8df410e649270602457c03b6eb5a3ad5017690e4a.json",
  "/massan/en.search.min.9a3fe2545f96c331d0617efdc044ff61cc470a6045c306881fec744f8f68a63e.js",
  
];

self.addEventListener("install", function (event) {
  self.skipWaiting();

  caches.open(cacheName).then((cache) => {
    return cache.addAll(pages);
  });
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") {
    return;
  }

  /**
   * @param {Response} response
   * @returns {Promise<Response>}
   */
  function saveToCache(response) {
    if (cacheable(response)) {
      return caches
        .open(cacheName)
        .then((cache) => cache.put(request, response.clone()))
        .then(() => response);
    } else {
      return response;
    }
  }

  /**
   * @param {Error} error
   */
  function serveFromCache(error) {
    return caches.open(cacheName).then((cache) => cache.match(request.url));
  }

  /**
   * @param {Response} response
   * @returns {Boolean}
   */
  function cacheable(response) {
    return response.type === "basic" && response.ok && !response.headers.has("Content-Disposition")
  }

  event.respondWith(fetch(request).then(saveToCache).catch(serveFromCache));
});
