const cacheName = self.location.pathname
const pages = [

  "/posts/beginning/",
    "/tags/blog/",
    "/tags/interlinear-glossing/",
    "/tags/progress/",
    "/tags/",
    "/",
    "/grammar/",
    "/posts/",
    "/book.min.2207d7efe4f391cbb0dff14ac9cba6f3318c020daa91a53308eb81f453e39891.css",
  "/en.search-data.min.0392e4a3abff08c875a0c03bd9c197a59b424809bb2b311caf463f101a9a833a.json",
  "/en.search.min.4d0cd8ed53390f943e8e18cb41005687c0093af0580a79bb685aac27fe1097a2.js",
  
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
