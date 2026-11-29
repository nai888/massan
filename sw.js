const cacheName = self.location.pathname
const pages = [

  "/massan/posts/beginning/",
    "/massan/tags/blog/",
    "/massan/tags/interlinear-glossing/",
    "/massan/tags/progress/",
    "/massan/tags/",
    "/massan/",
    "/massan/grammar/",
    "/massan/posts/",
    "/massan/book.min.2207d7efe4f391cbb0dff14ac9cba6f3318c020daa91a53308eb81f453e39891.css",
  "/massan/en.search-data.min.a97744695e332af0a60783d3299811363b04cd25b9761f0d31dea13beb991dc9.json",
  "/massan/en.search.min.ecb51079ec2c2941e53aff834cda686b9d59f48d2af847fa22c8a8c00857a360.js",
  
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
