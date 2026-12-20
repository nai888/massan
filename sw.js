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
    "/massan/grammar/grammatical-categories/adjectives/",
    "/massan/grammar/orthography/",
    "/massan/grammar/grammatical-categories/numerals/",
    "/massan/grammar/morphological-typology/",
    "/massan/grammar/grammatical-categories/adverbs/",
    "/massan/grammar/grammatical-categories/",
    "/massan/grammar/grammatical-categories/adpositions/",
    "/massan/grammar/syntax/",
    "/massan/grammar/grammatical-categories/conjunctions/",
    "/massan/grammar/lexical-operations/",
    "/massan/grammar/discourse/",
    "/massan/grammar/sociolinguistic-context/",
    "/massan/grammar/example-texts/",
    "/massan/tags/Lexember/",
    "/massan/posts/lexember-2026-day-1/",
    "/massan/tags/lexicon/",
    "/massan/tags/",
    "/massan/tags/Hugo/",
    "/massan/posts/nouns-phonology-and-vowel-chart/",
    "/massan/tags/progress/",
    "/massan/tags/shortcodes/",
    "/massan/tags/site/",
    "/massan/tags/theme/",
    "/massan/posts/figures-and-tables-in-hugo/",
    "/massan/posts/beginning/",
    "/massan/",
    "/massan/grammar/",
    "/massan/posts/",
    "/massan/book.min.8d2fa7652e15722ec7147d63af8e9da28f221a0db16220fa52aefd27de6ad378.css",
  "/massan/en.search-data.min.1fa24c481e7c06977dfc7264deff82fabb918aca3837e0ca007d8e451c0b500b.json",
  "/massan/en.search.min.59f5e493c3ea8d10e7f578c2d66e963743fa66d6279ff0392fcc380199805413.js",
  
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
