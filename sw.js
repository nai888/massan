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
    "/massan/grammar/syntax/word-order/",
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
    "/massan/posts/lexember-2026-day-24-pronouns-determiners-and-conjunctions/",
    "/massan/tags/lexicon/",
    "/massan/tags/progress/",
    "/massan/tags/",
    "/massan/posts/lexember-2026-day-21-and-verbs/",
    "/massan/posts/lexember-2026-day-20-phonotactics-and-pronouns/",
    "/massan/posts/lexember-2026-day-06-and-adjectives/",
    "/massan/posts/lexember-2026-day-05-and-numerals/",
    "/massan/posts/lexember-2026-day-01/",
    "/massan/tags/Hugo/",
    "/massan/posts/nouns-phonology-and-vowel-chart/",
    "/massan/tags/shortcodes/",
    "/massan/tags/site/",
    "/massan/tags/theme/",
    "/massan/posts/figures-and-tables-in-hugo/",
    "/massan/posts/beginning/",
    "/massan/",
    "/massan/grammar/",
    "/massan/posts/",
    "/massan/book.min.3bd73aa7fe3de0e17f362f90e9bec76fe03b34207e77ba16e7f83aee5c51bdb1.css",
  "/massan/en.search-data.min.9b1b8fb2e16be787c69a6a472ae31ae8f2615f624ada5093cca7da43c3d6c962.json",
  "/massan/en.search.min.d77585b8784135c6ea3992137d5ef620c964e8fe34c29818c5ba085632b39a76.js",
  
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
