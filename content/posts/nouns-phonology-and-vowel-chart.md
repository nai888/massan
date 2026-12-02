---
title: "Nouns, Phonology, and Vowel Chart"
date: 2026-11-30
tags: [progress, site, Hugo, shortcodes, theme, lexicon]
params:
  # bookComments: false
  # bookSearchExclude: false
  # bookPostThumbnail: thumbnail.*
---

Today I built out much more of the skeleton of the site, and I added a lot of information to the phonology and nouns.

I also added my first four words to the lexicon!

{{< gloss name="examples" >}}
  {{< gline free=true >}}<span class="ortho">kysät</span> <i>kysät</i> /ˈky.sæt/ &lsquo;table&rsquo;{{< /gline >}}
  {{< gline free=true >}}<span class="ortho">maahun</span> <i>maahun</i> /ˈmaː.hun/ 'river'{{< /gline >}}
  {{< gline free=true >}}<span class="ortho">naihu</span> <i>naihu</i> /ˈnai.hu/ 'wind'{{< /gline >}}
  {{< gline free=true >}}<span class="ortho">tapoł</span> <i>tapoł</i> /ˈta.potł/ 'star' or 'pinpoint'{{< /gline >}}
{{< /gloss >}}

It was a fun exercise testing these words out by putting them through the [noun declensions](../grammar/grammatical-categories/nouns.md#tab-example-declensions) I put together.

I also added [a third Hugo theme](https://github.com/nai888/hugo-ipa-vowel-chart) that has a shortcode for displaying an IPA vowel chart. For example:

{{< tab name="vowel-chart" caption="An IPA vowel chart." >}}
  {{< vowel-chart "i ɨ ɯ ɪ ʊ e ɘ ɤ e̞ ə ɤ̞ ɛ ɜ ʌ æ a ä ɑ y ʉ u ʏ ø ɵ o ø̞ o̞ œ ɞ ɔ ɐ ɶ ɒ" >}}
{{< /tab >}}

You can see the chart for {{< param langName >}} [here](../grammar/phonology/phoneme-inventory.md#tab-vowel-chart).
