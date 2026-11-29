const cacheName = self.location.pathname
const pages = [

  "/massan/grammar/frontmatter/preface/",
    "/massan/grammar/frontmatter/",
    "/massan/grammar/frontmatter/acknowledgments/",
    "/massan/grammar/ethnography/",
    "/massan/grammar/phonology/",
    "/massan/grammar/orthography/",
    "/massan/grammar/morphological-typology/",
    "/massan/grammar/grammatical-categories/",
    "/massan/grammar/syntax/",
    "/massan/grammar/lexical-operations/",
    "/massan/grammar/discourse/",
    "/massan/grammar/sociolinguistic-context/",
    "/massan/grammar/example-texts/",
    "/massan/posts/beginning/",
    "/massan/tags/progress/",
    "/massan/tags/site/",
    "/massan/tags/",
    "/massan/",
    "/massan/grammar/",
    "/massan/posts/",
    "/massan/book.min.fd5310d65fcfd3bfe7a2582d1ee618b3ce6271964f94737b56819f525a689ffc.css",
  "/massan/en.search-data.min.7587df98ac968aea948c2ba148169c5e14a83567b8f927aee3c9ab95939d26bc.json",
  "/massan/en.search.min.d8cbf6303d8b58a16523ca7bcc13e0919537f800c2afc6eb319facaa394375f6.js",
  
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
