---
date: 2026-11-28
tags: [progress, site]
---

In the past, the grammars I've created have been built using TeX (XeLaTeX, to be precise). However, inspired by some issues getting packages to work on my current OS, I'm going to try building it as a website instead.

The site is built using Hugo, a lightning-fast framework I've used for other sites in the past.

Today I set up the project framework, and then spent time figuring out how to handle [interlinear glosses](https://en.wikipedia.org/wiki/Interlinear_gloss). I ended up building a series of Hugo shortcodes that can render interlinear glosses correctly, and I've published them as a Hugo theme [here](https://github.com/nai888/hugo-gloss). Example {{< gref colloquial >}}[^leipzig] shows what it can do:

[^leipzig]: Interlinear gloss example taken from the site for [leipzig.js](https://bdchauvette.net/leipzig.js/), which inspired these shortcodes.

{{< gloss name="colloquial" >}}
  {{< gline line="source" free=true >}}Die Umgangssprache ist ein Teil des menschlichen Organismus und nicht weniger kompliziert als dieser.{{< /gline >}}
  {{< gline line="rmn" >}}die umgangssprache ist ein teil des mensch -lich -en organismus und nicht wenig -er kompliziert als dies -er.{{< /gline >}}
  {{< gline line="gloss" >}}DET.NOM.F.SG colloquial_language be.3.SG.PRS DET.NOM.M.SG part DET.GEN.M.SG human -ADJ -AGR.GEN.M.SG organism and NEG less -CMPR complicated CMPR DET -AGR.M.SG{{< /gline >}}
  {{% gline line="trans" free=true %}}‘Colloquial language is a part of the human organism and is not less complicated than it.’ &mdash;Wittgenstein{{% /gline %}}
{{< /gloss >}}

I thought I was going to need to build similar shortcodes to handle footnotes, but that seems to be taken care of[^footnotes].

[^footnotes]: Hugo uses Goldmark for rendering, and includes certain extensions by default, [including footnotes](https://gohugo.io/configuration/markup/#footnote).

I also created a series of Hugo shortcodes very similar to those used for the interlinear glosses that are more generic, used to number figures and tables. I've similarly published them as a Hugo theme [here](https://github.com/nai888/hugo-ref).