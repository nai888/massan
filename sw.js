const cacheName = self.location.pathname
const pages = [

  "/massan/grammar/discourse/topic/",
    "/massan/grammar/frontmatter/preface/",
    "/massan/grammar/grammatical-categories/nouns/",
    "/massan/grammar/lexical-operations/compounding/",
    "/massan/grammar/morphological-typology/morphological-typology/",
    "/massan/grammar/phonology/phoneme-inventory/",
    "/massan/grammar/sociolinguistic-context/conceptual-metaphors/",
    "/massan/grammar/frontmatter/",
    "/massan/grammar/frontmatter/acknowledgments/",
    "/massan/grammar/grammatical-categories/pronouns-and-determiners/",
    "/massan/grammar/lexical-operations/derivation/",
    "/massan/grammar/morphological-typology/morphological-processes/",
    "/massan/grammar/phonology/phonotactics/",
    "/massan/grammar/sociolinguistic-context/kinship-terms/",
    "/massan/grammar/grammatical-categories/verbs/",
    "/massan/grammar/morphological-typology/locus-of-marking/",
    "/massan/grammar/phonology/prosody/",
    "/massan/grammar/sociolinguistic-context/names/",
    "/massan/grammar/phonology/",
    "/massan/grammar/grammatical-categories/modifiers/",
    "/massan/grammar/orthography/",
    "/massan/grammar/grammatical-categories/adverbs/",
    "/massan/grammar/morphological-typology/",
    "/massan/grammar/grammatical-categories/adpositions/",
    "/massan/grammar/grammatical-categories/",
    "/massan/grammar/grammatical-categories/conjunctions/",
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
  "/massan/en.search-data.min.fc144175eb4a43b499aebabcdb1455975f1c1db6d124bb5ac4cce6caa6690622.json",
  "/massan/en.search.min.0497b3dc45048134f162e3cee2ec1d8575cfd6c3173e30a62484d12f8932fcc5.js",
  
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
