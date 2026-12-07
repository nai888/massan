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
  "/massan/en.search-data.min.06c0b93af41d4ce4fe77bdddb1010114148a45720d91f56d0c85575705fc561a.json",
  "/massan/en.search.min.0e0124ca8335114072e0a6ae1a4aa4950378d1d93a809b6d8238562838c9b8da.js",
  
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
