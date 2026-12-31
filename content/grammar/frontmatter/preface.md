---
weight: 10
---

# Preface

This website provides a detailed grammatical description of the constructed language (or _conlang_) of {{< param langName >}}, which is spoken by a fictional group of people set in a fictional constructed world (or _conworld_). This project serves as a method for linguistic research, as an intellectual exercise, as an outlet for creative and artistic expression, and as a setting for potential future works of fiction. It is intended primarily for my own personal use and entertainment, though others with similar linguistic interests will hopefully find it interesting and entertaining as well.

## Methodology

In the past, I have created similar grammars as long PDF files using [LaTeX](https://www.latex-project.org/) for typesetting. This time, I have chosen to build the grammar as a static website using the Hugo framework. This not only allows me to use Git for version control so I can keep track of changes over time (a benefit shared by LaTeX), but also enables easier access, easier navigation, and easier sharing.

## Goals

My goal is to build a language with a naturalistic grammar that is linguistically plausible and consistent, yet also original in its content and details. Some elements of this language are influenced by existing languages such as Japanese, Finnish, Navajo, Nahuatl, and more, but they are not meant to simply mimic these, instead drawing this inspiration into new forms along with entirely <i lang="la">a priori</i> lexicons. {{< param langName >}} is an ongoing project with no fixed endpoint or goal.

## Format

This website is my attempt to document the {{< param langName >}} language in an official and systemic way, and as comprehensively as possible. It is intended to be the official description of the language. This really can be called a "concise" grammar because, admittedly, I am not a professional linguist, nor have I taken any linguistics coursework. My education in linguistics consists solely of self-guided research, which means invariably my knowledge will be limited. It is a concise grammar because, frankly, I don't know enough to go into greater detail. It is also a concise grammar because, admittedly, I have a full-time job and other hobbies that keep me busy as well. That being said, I am always eager to learn. Again, learning is one of the reasons for this endeavor.

Since the purpose of writing this grammar is to provide a comprehensive description of the {{< param langName >}} language, not to teach them to others, it is not intended to serve as a textbook or as a way to learn the language. I have organized topics thematically, rather than curricularly, and I employ technical terms when they are precise, accurate, and appropriate. I have not conducted a formal analysis of the language, but I have worked to make it as descriptive as possible.

The discussion is ordered from the smallest elements of the language to the largest. It begins with a description of the language's phonology and orthography, it addresses morphology and the combining of words, it discusses vocabulary and derivation, and it explains syntax and discourse. The final chapter serves as a reference grammar, summarizing the previous chapters. There are also appendices for content such as translation examples.

## Linguistic Formatting

This site uses several linguistics conventions to clarify meaning. Any reference to specific orthographic spelling is marked with angled brackets, such as ⟨hin⟩. Pronunciations are usually given phonemically, in which case they are marked with slashes, such as /hin/. Phonetic pronunciations are used only when conveying specific details like the difference between allophones, and are marked with square brackets, such as [çin]. Both phonemic and phonetic pronunciations are given using the [International Phonetic Alphabet](https://en.wikipedia.org/wiki/International_Phonetic_Alphabet). Foreign words are always written in italics, such as <i>lu</i>. English glosses are surrounded by single quotes, such as 'and'. If a morphological gloss is provided in-line, it is surrounded by parentheses, such as ({{< ilgl >}}INF{{< /ilgl >}}).

Many short examples are provided in one single line.

{{< gloss name="inline" >}}
{{< gline free=true >}}<span class="ortho">iinte</span> <i>iinte</i> /ˈiːn.te/ 'bird' ({{< ilgl >}}bird.DIR.SG{{< /ilgl >}}){{< /gline >}}
{{< /gloss >}}

Longer examples are usually provided with a multi-line, or interlinear, gloss. In these examples, the first lines present the text in {{< param langName >}}, one in its script and one using the romanization. There may be a line that indicates the pronunciation. After this, the text is broken into its component morphemes, and the following line provides a morpheme-by-morpheme gloss. The final line provides an English translation of the example phrase or sentence.

{{< gloss name="interlinear" >}}
{{< gline line="ortho" free=true >}}<span class="ortho">iinteka mäkejä</span>{{< /gline >}}
{{< gline line="source rmn" free=true >}}iinteka mäkejä{{< /gline >}}
{{< gline line="rmn" >}}iinte-ka mäk-ejä{{< /gline >}}
{{< gline line="ipa" >}}/ˈiːn.te.ka ˈmæ.ke.jæ/{{< /gline >}}
{{< gline line="gloss" >}}bird-PC.IDR cold-F.PC.IDR{{< /gline >}}
{{< gline line="trans" free=true >}}a few cold birds{{< /gline >}}
{{< /gloss >}}

As shown in example {{< gref interlinear >}}, morpheme glosses are labeled with abbreviations in <span class="sc">small caps</span>. A hyphen marks a morpheme boundary within a word that is shared between the text and its gloss, while a period marks a boundary present in only one or the other, including when a single word in the text corresponds to multiple words in its gloss. Clitics are marked with an equals sign, reduplication with a tilde, discontinuous affixes (e.g., infixes, circumfixes) with angle brackets, morphemes that cannot be easily separated out with semicolons, and morphemes signalled by morphophonological changes with backslashes. As shown in examples {{< gref questionable >}} and {{< gref ungrammatical >}}, glosses with questionable grammatical validity are marked with a superscript ʔ, while glosses that are grammatically invalid are marked with an asterisk.

{{< gloss name="questionable" >}}
{{< gline free=true class="questionable" >}}&lsquo;this is questionable&rsquo;{{< /gline >}}
{{< /gloss >}}

{{< gloss name="ungrammatical" >}}
{{< gline free=true class="ungrammatical" >}}&lsquo;this is ungrammatical&rsquo;{{< /gline >}}
{{< /gloss >}}

## Feedback

The source code for this grammar are available in a public [GitHub repository](https://github.com/nai888/massan). Undoubtedly, there will be errors in this document. If you notice any, please feel free to open an issue in the GitHub repository with a description and the location of the error.
