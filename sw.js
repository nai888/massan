const cacheName = self.location.pathname
const pages = [

  "/massan/grammar/discourse/topic/",
    "/massan/grammar/frontmatter/preface/",
    "/massan/grammar/grammatical-categories/nouns/",
    "/massan/grammar/lexical-operations/compounding/",
    "/massan/grammar/morphological-typology/morphological-typology/",
    "/massan/grammar/orthography/writing-system/",
    "/massan/grammar/phonology/phoneme-inventory/",
    "/massan/grammar/sociolinguistic-context/conceptual-metaphors/",
    "/massan/grammar/frontmatter/",
    "/massan/grammar/frontmatter/acknowledgments/",
    "/massan/grammar/grammatical-categories/pronouns-and-determiners/",
    "/massan/grammar/morphological-typology/morphological-processes/",
    "/massan/grammar/orthography/spelling/",
    "/massan/grammar/phonology/phonotactics/",
    "/massan/grammar/sociolinguistic-context/kinship-terms/",
    "/massan/grammar/syntax/word-order/",
    "/massan/grammar/lexical-operations/derivation/",
    "/massan/grammar/grammatical-categories/verbs/",
    "/massan/grammar/morphological-typology/locus-of-marking/",
    "/massan/grammar/orthography/punctuation-and-numbers/",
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
    "/massan/posts/orthography-chapter/",
    "/massan/tags/orthography/",
    "/massan/tags/progress/",
    "/massan/tags/",
    "/massan/tags/Lexember/",
    "/massan/posts/lexember-2026-day-31-and-compounding/",
    "/massan/tags/lexicon/",
    "/massan/posts/lexember-2026-day-30-and-derivation/",
    "/massan/posts/lexember-2026-day-25-and-adverbs/",
    "/massan/posts/lexember-2026-day-24-pronouns-determiners-and-conjunctions/",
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
    "/massan/book.min.6f41cba48152e0ad4be9d8a48316e3b1865f501b4ef5ec31641f94140e021185.css",
  "/massan/en.search-data.min.077b2bf04964e2a329ec6cfebdc38392edcafbb377a56d11b6ddd1a0fa62b44e.json",
  "/massan/en.search.min.18242e49556634881c63f2e2f351b597049890aa30fd8c4f1109aaa5051dd5e0.js",
  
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
