---
weight: 30
---

# Verbs

Verbs are the heart of {{< param langName >}}. They are highly agglutinative and polysynthetic, with the maximally inflected forms containing at least 13 categories per word (cpw).[^wals22] A single verb can name the actor and the undergoer, the voice, the manner, the time, the aspect, the mood, and the speaker's source of knowledge. It can also take nouns into its stem. Full clauses may need no other words.

[^wals22]: Balthasar Bickel and Johanna Nichols, "Inflectional Synthesis of the Verb (V2020.6)," in <cite>The World Atlas of Language Structures Online</cite>, ed. Matthew S. Dryer and Martin Haspelmath, Zenodo, 2013, https://wals.info/chapter/22.

Verbs are predominantly suffixing, in line with the rest of the language.[^wals26] Prefixes appear only at the left edge of the word and include negation, manner, and incorporated nouns.

[^wals26]: Matthew S. Dryer, "Prefixing vs. Suffixing in Inflectional Morphology (V2020.6)," in <cite>The World Atlas of Language Structures Online</cite>, ed. Matthew S. Dryer and Martin Haspelmath, Zenodo, 2013, https://wals.info/chapter/26.

## The Verb Template

A verb has up to 15 slots. Every slot is optional except the root. Within a slot, at most one member may appear.

{{< tab name="verb-template" caption="The Verb Template" >}}
  | Slot | Position | Category | Section |
  |------|----------|----------|---------|
  | 1 | prefix | negation | [Negation](#negation) |
  | 2 | prefix | manner of action | [Manner](#manner-prefixes) |
  | 3 | prefix | means or body part | [Manner](#manner-prefixes) |
  | 4 | prefix | incorporated noun | [Incorporation](#incorporation) |
  | 5 | root | verb root | |
  | 6 | suffix | pluractionality | [Pluractionality](#pluractionality) |
  | 7 | suffix | voice | [Voice](#voice) |
  | 8 | suffix | posture | [Posture](#posture) |
  | 9 | suffix | motion | [Motion](#motion) |
  | 10 | suffix | aspect 1: quantity and duration | [Aspect](#aspect) |
  | 11 | suffix | aspect 2: phase | [Aspect](#aspect) |
  | 12 | suffix | aspect 3: viewpoint | [Aspect](#aspect) |
  | 13 | suffix | tense | [Tense](#tense) |
  | 14 | suffix | mood | [Mood](#mood) |
  | 15 | suffix | evidentiality | [Evidentiality](#evidentiality) |
  | 16 | suffix | person | [Person](#person-marking) |
{{< /tab >}}

Several categories have an unmarked default, written <i>-&empty;</i> in the tables: active voice, perfective aspect, present tense, indicative mood, and witnessed evidence. A short verb is therefore a plain statement of fact about a present event.

Here is a long verb, built slot by slot (the example is explained in the sections below).

{{< gloss name="long-verb" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Eikapojottaqontajanuna.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Eikapojottaqontajanuna.{{< /gline >}}
  {{< gline line="rmn" >}}ei- kapo -jo -tta -ko -nta -ja -nuna{{< /gline >}}
  {{< gline line="gloss" >}}NEG- carry -PLUR.EVT -CAUS -TOWARD -HAB -PST -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He did not habitually make it carry bit by bit toward here.{{< /gline >}}
{{< /gloss >}}

## Stems and Joins

{{< param langName >}} verb roots follow the same four classes as [nouns](../grammatical-categories/nouns.md#case): vowel-final (I), ending in a medial coda (II), ending in <i>t</i> or <i>k</i> (III), and ending in <i>q</i> or <i>ł</i> (IV). Suffixes follow the usual rules of the language.

- **Harmony.** Prefixes and suffixes follow the vowel harmony of the root. In the tables, forms are given as back / front, such as <i>-ja/-jä</i>. The vowels <i>e</i> and <i>i</i> are neutral. Incorporated nouns are treated like compounds and retain their own vowel harmony within the word.
- **Vowel meets vowel.** A short final vowel of the stem drops before a vowel-initial suffix: <i>kapo</i> + <i>-utu</i> gives <i>kaputu</i>. A long vowel or diphthong adds <i>-l-</i>. One exception: the language bans <i>jy</i> and <i>ji</i> after a vowel, so the front pluractional <i>-jö</i> keeps its vowel before the reflexive <i>-yty</i>. The result is <i>-jöyty</i> instead of *<i>-jyty</i>. (The back pair is regular: <i>-jo</i> + <i>-utu</i> gives <i>-jutu</i>.)
- **Illegal clusters.** A consonant-final root adds an epenthetic <i>-i-</i> when the join would be illegal. This always happens before geminates, because a geminate may follow only a vowel.
- **Gradation.** Suffixes undergo [consonant gradation](../phonology/phonotactics.md) like any other part of the word. A consonant that begins a closed syllable weakens. Most suffix tables list only the strong grade.
- **Geminate suffixes.** A suffix that starts with a geminate (<i>-tta</i>, <i>-kka</i>, <i>-ppa</i>) closes the syllable before it. That syllable's onset weakens: <i>kapo</i> + <i>-tta</i> gives <i>kawotta</i>.
- **Habitual.** A suffix that starts with a consonant cluster does the same: <i>kapo</i> + <i>-nta</i> gives <i>kawonta</i>.

## Prefixes

The prefix zone has four slots. They behave in different ways:
 
- The **negative prefix** <i>ei-</i> is neutral for harmony.
- The two **manner prefixes** (action, then means or body part) are ordinary syllables of the word. Each follows the harmony of the verb root, even when an incorporated noun stands between it and the root. Normal gradation applies to both.
- An **incorporated noun** is a compound member, in the same way as numeral compounds. It keeps its own vowel harmony. Gradation does not apply across its join, so the root keeps its strong grade. A consonant clash is repaired with <i>-i-</i> and a vowel clash with <i>-l-</i>.

### Negation

The negative prefix is <i>ei-</i>. It is neutral for harmony. A vowel-initial root adds <i>-l-</i>, as in <i>eil-</i>.

{{< gloss name="neg" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Eikapojanuna.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Eikapojanuna.{{< /gline >}}
  {{< gline line="rmn" >}}ei- kapo -ja -nuna{{< /gline >}}
  {{< gline line="gloss" >}}NEG- carry -PST -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He did not carry it.{{< /gline >}}
{{< /gloss >}}

Combined with the [imperative](#mood), the negative prefix makes a prohibitive.

### Manner Prefixes
 
Bound manner roots can precede the verb root, like the medials of Athabaskan and Algonquian languages. They indicate how the action is done: in what manner, by what means, or with which part of the body. There are two slots. The action prefix (slot 2) comes first, and the means or body-part prefix (slot 3) follows it. Each slot takes at most one prefix.
 
Every manner prefix has the shape CVC, with one of the medial codas <i>n l r s h</i>. A manner prefix is an ordinary part of the word, not a compound member. It follows the vowel harmony of the verb root, so most have a back and a front form, such as <i>man-/män-</i>. The prefixes <i>hil-</i>, <i>šin-</i>, and <i>mes-</i> have a neutral vowel and never change. A prefix follows the vowel harmony of the root even when an incorporated noun stands between them. Table {{< ref manner-prefixes >}} lists the 28 prefixes in three groups: means (13), body parts (9), and manner of action (6).

{{< tab name="manner-prefixes" caption="Manner Prefixes" >}}
  | Prefix | Group | Meaning |
  |--------|-------|---------|
  | <i>čas-/čäs-</i> | means | by cutting, with a blade or edge |
  | <i>tol-/töl-</i> | means | by striking or pounding |
  | <i>kur-/kyr-</i> | means | by pulling or dragging |
  | <i>pus-/pys-</i> | means | by pushing or pressing |
  | <i>łan-/łän-</i> | means | by fire or heat |
  | <i>hil-</i> | means | by water or liquid |
  | <i>šur-/šyr-</i> | means | by rubbing, twisting, or grinding |
  | <i>wuh-/wyh-</i> | means | by wind or breath, by blowing |
  | <i>lun-/lyn-</i> | means | by weight, by falling |
  | <i>tar-/tär-</i> | means | by throwing or hurling |
  | <i>ron-/rön-</i> | means | by binding or wrapping |
  | <i>łos-/łös-</i> | means | by a long object moving lengthwise (thrusting, piercing) |
  | <i>šin-</i> | means | by light |
  | <i>man-/män-</i> | body | by hand, in the hands |
  | <i>jal-/jäl-</i> | body | by foot, with the feet |
  | <i>kas-/käs-</i> | body | by mouth, with the teeth |
  | <i>nor-/nör-</i> | body | by eye, by looking |
  | <i>cor-/cör-</i> | body | by head, on the head |
  | <i>nus-/nys-</i> | body | by the whole body |
  | <i>son-/sön-</i> | body | by finger or fist (poking, pointing) |
  | <i>tuh-/tyh-</i> | body | by tongue (licking, tasting) |
  | <i>mes-</i> | body | by nose (smelling) |
  | <i>sul-/syl-</i> | action | quickly |
  | <i>lah-/läh-</i> | action | slowly |
  | <i>jan-/jän-</i> | action | gently, carefully |
  | <i>poh-/pöh-</i> | action | forcefully, violently |
  | <i>hon-/hön-</i> | action | secretly, stealthily |
  | <i>was-/wäs-</i> | action | by mistake, wrongly |
{{< /tab >}}

The means prefixes name a way of acting, not a particular tool. To name the tool, use the instrumental [applicative](#applicative) or [incorporate](#incorporation) the noun. A body-part prefix names the part of the actor that does the work. An action prefix says how the action is done, not what is used. None of the prefixes adds an argument.

The two slots can both be filled. The action prefix stands outside the means prefix and has wider scope, so <span class="ortho">sulmankapojanuna</span> <i>sulmankapojanuna</i> is 'he carried it quickly, in his hands', and with negation, <span class="ortho">eisulmankapojanuna</span> <i>eisulmankapojanuna</i> is 'he did not carry it quickly in his hands'. Each slot still takes only one prefix.

**Joins.** The coda of a prefix meets the first consonant of what follows: the next prefix, or the root. If the cluster is legal, the two simply join. If it is forbidden, the epenthetic <i>-i-</i> separates them.
 
- After <i>-n</i>, the prefix needs <i>-i-</i> before <i>h m l w</i>.
- After <i>-l</i> and <i>-r</i>, it needs <i>-i-</i> before <i>c ł č s š h j w</i>.
- After <i>-s</i>, it needs <i>-i-</i> before <i>c ł č š h l j w</i>.
- No prefix ends in <i>-h</i>, so that coda is not a concern.
- Before a vowel-initial root, the coda simply moves to the root: <i>man-</i> + <i>ula</i> gives <i>manula</i>.
 
**Gradation.** Because the prefix is part of the word, normal [gradation](../phonology/phonotactics.md) applies. It has three visible effects:
 
- **After the negative prefix.** Once <i>ei-</i> stands before it, a prefix is no longer in the first syllable of the word, and its closed syllable weakens. Seven prefixes show this: <i>tol-</i> gives <i>eirol-</i>, <i>kur-</i> gives <i>eiqur-</i>, <i>pus-</i> gives <i>eiwus-</i>, <i>tar-</i> gives <i>eirar-</i>, <i>kas-</i> gives <i>eiqas-</i>, <i>tuh-</i> gives <i>eiruh-</i>, and <i>poh-</i> gives <i>eiwoh-</i>. For example, <span class="ortho">eiqurkapojanuna</span> <i>eiqurkapojanuna</i> 'He did not drag it.' The other 21 prefixes do not begin with a gradable consonant, so they do not change.
- **Between the two prefixes.** A means prefix is a closed syllable. When it follows an action prefix that ends in a nasal or <i>l</i>, its onset weakens by the usual rules. The action prefixes <i>jan-</i> and <i>hon-</i> end in <i>n</i>: <i>jan-</i> + <i>kas-</i> gives <i>janjas-</i> (<i>nk</i> → <i>nj</i>), <i>hon-</i> + <i>tol-</i> gives <i>honnol-</i> (<i>nt</i> → <i>nn</i>), and <i>jan-</i> + <i>pus-</i> gives <i>jammus-</i> (<i>np</i> → <i>mm</i>). The action prefix <i>sul-</i> ends in <i>l</i>: <i>sul-</i> + <i>tol-</i> gives <i>sullol-</i> (<i>lt</i> → <i>ll</i>). The prefixes <i>was-</i>, <i>lah-</i>, and <i>poh-</i> end in <i>s</i> or <i>h</i> and cause no change.
- **Before a root with a closed first syllable.** The first syllable of the root is no longer the first syllable of the word, so its onset can weaken after the prefix coda. With a root such as <i>kalto</i>, <i>man-</i> + <i>kalto</i> gives <i>manjalto</i> (<i>nk</i> → <i>nj</i>). With a root such as <i>talto</i>, <i>kur-</i> + <i>talto</i> gives <i>kurralto</i> (<i>rt</i> → <i>rr</i>), and <i>tol-</i> + <i>talto</i> gives <i>tollalto</i> (<i>lt</i> → <i>ll</i>). Roots with an open first syllable, such as <i>kapo</i> and <i>sala</i>, are never affected. (The roots <i>kalto</i> and <i>talto</i> are invented.)
 
After an incorporated noun, the root keeps its strong grade, because the noun is a compound member.
 
The following examples use the verbs <span class="ortho">saltata</span> <i>saltata</i> &lsquo;to split&rsquo; and <span class="ortho">kapota</span> <i>kapota</i> &lsquo;to carry&rsquo;.
 
{{< gloss name="manner-example-mankapojanuna" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Mankapojanuna.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Mankapojanuna.{{< /gline >}}
  {{< gline line="rmn" >}}man- kapo -ja -nuna{{< /gline >}}
  {{< gline line="gloss" >}}by_hand- carry -PST -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He carried it in his hands.{{< /gline >}}
{{< /gloss >}}
 
{{< gloss name="manner-example-kaskapojanuna" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kaskapojanuna.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kaskapojanuna.{{< /gline >}}
  {{< gline line="rmn" >}}kas- kapo -ja -nuna{{< /gline >}}
  {{< gline line="gloss" >}}by_mouth- carry -PST -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He carried it in his mouth.{{< /gline >}}
{{< /gloss >}}
 
{{< gloss name="manner-example-kurkapojanuna" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kurkapojanuna.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kurkapojanuna.{{< /gline >}}
  {{< gline line="rmn" >}}kur- kapo -ja -nuna{{< /gline >}}
  {{< gline line="gloss" >}}by_pulling- carry -PST -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He dragged it.{{< /gline >}}
{{< /gloss >}}
 
{{< gloss name="manner-example-tolisaltajanuna" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Tolisaltajanuna.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Tolisaltajanuna.{{< /gline >}}
  {{< gline line="rmn" >}}toli- salta -ja -nuna{{< /gline >}}
  {{< gline line="gloss" >}}by_striking- split -PST -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He split it by pounding.{{< /gline >}}
{{< /gloss >}}
 
{{< gloss name="manner-example-corsaltalununa" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Corsaltalununa.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Corsaltalununa.{{< /gline >}}
  {{< gline line="rmn" >}}cor- salta -lu -nuna{{< /gline >}}
  {{< gline line="gloss" >}}by_head- split -FUT -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He will break it apart with his head.{{< /gline >}}
{{< /gloss >}}
 
{{< gloss name="manner-example-mankysätikapojanu" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Mankysätikapojanu.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Mankysätikapojanu.{{< /gline >}}
  {{< gline line="rmn" >}}man- kysät -i- kapo -ja -nu{{< /gline >}}
  {{< gline line="gloss" >}}by_hand- table -EP- carry -PST -3.SG.M.DIR.AT{{< /gline >}}
  {{< gline line="trans" free=true >}}He carried tables by hand.{{< /gline >}}
{{< /gloss >}}
 
Action prefixes work in the same way. The negative example shows the weak grade of <i>poh-</i>.
 
{{< gloss name="manner-example-honkapojanuna" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Honkapojanuna.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Honkapojanuna.{{< /gline >}}
  {{< gline line="rmn" >}}hon- kapo -ja -nuna{{< /gline >}}
  {{< gline line="gloss" >}}secretly- carry -PST -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He carried it secretly.{{< /gline >}}
{{< /gloss >}}
 
Both slots can be filled in one verb. The second example shows the weak grade of the means prefix after <i>jan-</i>.
 
{{< gloss name="manner-two-slots" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Eijanjurkapojanuna.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Eijanjurkapojanuna.{{< /gline >}}
  {{< gline line="rmn" >}}ei- jan- kur- kapo -ja -nuna{{< /gline >}}
  {{< gline line="gloss" >}}NEG- gently- pull- carry -PST -3.SG.M.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He did not drag it gently.{{< /gline >}}
{{< /gloss >}}
 
As shown in example {{< gref manner-example-mankysätikapojanu >}}, with the incorporated noun <span class="ortho">kysät</span> <i>kysät</i> in <span class="ortho">mankysätikapojanu</span> <i>mankysätikapojanu</i>, the prefix still uses the back vowel <i>a</i> rather than the front vowel <i>ä</i> because the root <i>kapo</i> is back.

### Incorporation

A bare noun stem can stand right before the verb root. The stem has no case and no number. Class III stems take <i>-i-</i> before a consonant, so <i>kysät</i> &lsquo;table&rsquo; gives <i>kysäti-</i>. An incorporated noun is treated like a compound in that it retains its own vowel harmony and neither changes nor is changed by the verb's vowel harmony.

Incorporation absorbs the patient, reducing the verb's valency. A transitive verb then becomes intransitive.

{{< gloss name="incorp" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kysätikapojanu.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kysätikapojanu.{{< /gline >}}
  {{< gline line="rmn" >}}kysät -i- kapo -ja -nu{{< /gline >}}
  {{< gline line="gloss" >}}table -EP- carry -PST -3.SG.M.DIR.AT{{< /gline >}}
  {{< gline line="trans" free=true >}}He table-carried.{{< /gline >}}
  {{< gline line="trans" free=true >}}He carried tables.{{< /gline >}}
{{< /gloss >}}

**Possessor raising.** If the incorporated noun is possessed, the possessor stays outside the stem. The possessor then becomes the indirect ({{< ilgl >}}IDR{{< /ilgl >}}) argument, and the verb remains transitive.

{{< gloss name="possessor" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kysätikapojanuni čiqaraa.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kysätikapojanuni čiqaraa.{{< /gline >}}
  {{< gline line="rmn" >}}kysät-i-kapo-ja-nuni čiqar-aa{{< /gline >}}
  {{< gline line="gloss" >}}table-carry-PST-3.SG.M.DIR.AT/3.SG.F.IDR hers-SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}He table-carried hers.{{< /gline >}}
  {{< gline line="trans" free=true >}}He carried her table.{{< /gline >}}
{{< /gloss >}}

A full noun phrase may double an incorporated noun in order to add detail.

## Suffixes

### Pluractionality

Pluractionality says that an event is made up of many separate acts. It is a stem-level category, so a few roots may already include it. The suffix comes directly after the root, before voice.

{{< tab name="pluractional" caption="Pluractional Suffixes" >}}
  | Type | Suffix | Meaning | Example |
  |------|--------|---------|---------|
  | Event | <i>-jo/-jö</i> | many small acts | <i>kapojonuna</i> 'he carries it bit by bit' |
  | Actor | <i>-qe</i> | each actor on their own | <i>kapoqenunał</i> 'they each carry the things' |
  | Object | <i>-pu/-py</i> | each object handled separately | <i>kapopununat</i> 'he carries them one by one' |
{{< /tab >}}

Do not confuse pluractionality with the [iterative](#aspect) aspect, which repeats the same event over time.

### Voice

Active voice is unmarked. The suffixes are given in table {{< ref voice-suffixes >}}.

{{< tab name="voice-suffixes" caption="Voice Suffixes" >}}
  | Voice | Suffix | Effect |
  |-------|--------|--------|
  | Causative | <i>-tta/-ttä</i> | adds a causer, who is treated as the agent of the verb |
  | Applicative | <i>-ki-</i> + case | promotes an oblique argument, see table {{< ref applicative-suffixes >}} |
  | Reflexive | <i>-utu/-yty</i> | the actor acts on themself |
  | Reciprocal | <i>-ppa/-ppä</i> | actors act on each other |
  | Passive | <i>-nu/-ny</i> | demotes the actor; the patient is treated as the agent of the verb |
  | Antipassive | <i>-ho/-hö</i> | demotes the patient; only the actor is shown |
{{< /tab >}}

Several voice suffixes can stack, in this order: causative, applicative, reflexive or reciprocal, then passive or antipassive. For example, <span class="ortho">kawottakine</span> <i>kawottakine</i> combines the causative and the instrumental applicative.

### Applicative

The applicative promotes an oblique argument to a core argument. It builds on the [noun cases](../grammatical-categories/nouns.md#case): the suffix is <i>-ki-</i> plus a syllable taken from the case ending.

{{< tab name="applicative-suffixes" caption="Applicative Suffixes" >}}
  | Case | Noun ending | Applicative | Promotes |
  |------|-------------|-------------|----------|
  | DAT | <i>-l</i> | <i>-ki</i> | recipient (default) |
  | BEN | <i>-ł</i> | <i>-kiła/-kiłä</i> | beneficiary |
  | LOC | <i>-s</i> | <i>-kisa/-kisä</i> | place |
  | ALL | <i>-u/-y</i> | <i>-kilu/-kily</i> | goal |
  | ABL | <i>-q</i> | <i>-kiqa/-kiqä</i> | source |
  | PRO | <i>-ča/-čä</i> | <i>-kiča/-kičä</i> | path |
  | ESS | <i>-an/-än</i> | <i>-kina/-kinä</i> | role or state |
  | INS | <i>-en</i> | <i>-kine</i> | tool |
  | CAU | <i>-at/-ät</i> | <i>-kita/-kitä</i> | cause |
  | COM | <i>-wee</i> | <i>-kiwe</i> | companion |
  | PRV | <i>-pa/-pä</i> | <i>-kipa/-kipä</i> | absent thing |
{{< /tab >}}

An applicative promotes an oblique argument to the patient role of the verb. If the verb was intransitive, it becomes transitive. If it was transitive, it becomes ditransitive and the oblique replaces the original patient in the verbal agreement. The original patient (the theme) can then be handled in two possible ways:

- The theme stays outside the verb as a plain noun in the indirect ({{< ilgl >}}IDR{{< /ilgl >}}) case without agreeing with the verb.
- The theme can be [incorporated](#incorporation) into the verb, reducing the verb's valency to be monotransitive.

{{< gloss name="applicative" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kapokinejanaanu kysätä.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kapokinejanaanu kysätä.{{< /gline >}}
  {{< gline line="rmn" >}}kapo -ki -ne -ja -naanu kysät -ä{{< /gline >}}
  {{< gline line="gloss" >}}carry -APPL -INS -PST -3.SG.N.DIR.PT/3.SG.M.IDR table -IDR.SG{{< /gline >}}
  {{< gline line="trans" free=true >}}'Using it, he carried the table.'{{< /gline >}}
{{< /gloss >}}

### Posture

A posture suffix gives the position of the actor during the action.

{{< tab name="posture" caption="Posture Suffixes" >}}
  | Posture | Suffix |
  |---------|--------|
  | standing | <i>-qu/-qy</i> |
  | sitting | <i>-si</i> |
  | lying | <i>-la/-lä</i> |
  | hanging | <i>-wi</i> |
{{< /tab >}}

### Motion

Motion suffixes describe movement during the action, like the Nahuatl 'go and' and 'come and' directionals. They do not add arguments.

{{< tab name="motion" caption="Motion Suffixes" >}}
  | Direction | Suffix |
  |-----------|--------|
  | toward the speaker | <i>-ko/-kö</i> |
  | away | <i>-mi</i> |
  | up | <i>-po/-pö</i> |
  | down | <i>-ru/-ry</i> |
  | around | <i>-we</i> |
  | through | <i>-ča/-čä</i> |
{{< /tab >}}

### Aspect

{{< param langName >}} has 16 aspects. They are divided into three groups, each with its own slot, so a verb can combine them. One member of each group may appear.

{{< tab name="aspect-quantity" caption="Aspect 1: Quantity and Duration" >}}
  | Aspect | Suffix | Meaning |
  |--------|--------|---------|
  | Semelfactive | <i>-šu/-šy</i> | happens once |
  | Iterative | <i>-ła/-łä</i> | repeats over time |
  | Habitual | <i>-nta/-ntä</i> | happens usually |
  | Discontinuous | <i>-cu/-cy</i> | on and off |
  | Momentane | <i>-či</i> | sudden, instant |
  | Durative | <i>-sa/-sä</i> | for a while |
{{< /tab >}}

{{< tab name="aspect-phase" caption="Aspect 2: Phase" >}}
  | Aspect | Suffix | Meaning |
  |--------|--------|---------|
  | Inceptive | <i>-ha/-hä</i> | begins |
  | Continuative | <i>-mu/-my</i> | keeps on |
  | Resumptive | <i>-re</i> | starts again after a break |
  | Pausative | <i>-ši</i> | stops for a time |
  | Terminative | <i>-qa/-qä</i> | ends |
{{< /tab >}}

{{< tab name="aspect-viewpoint" caption="Aspect 3: Viewpoint" >}}
  | Aspect | Suffix | Meaning |
  |--------|--------|---------|
  | Perfective | <i>-&empty;</i> | the whole event (unmarked) |
  | Progressive | <i>-ma/-mä</i> | in progress |
  | Retrospective | <i>-ra/-rä</i> | has happened, with present relevance |
  | Prospective | <i>-pi</i> | about to happen |
  | Gnomic | <i>-na/-nä</i> | a general truth |
{{< /tab >}}

The **perfective** is the unmarked viewpoint, like the active voice and the indicative mood. An unmarked verb in the past is a completed event. An unmarked verb in the present is a simple statement of fact. Ongoing action needs the progressive.

### Tense

{{< tab name="tense" caption="Tense Suffixes" >}}
  | Tense | Suffix |
  |-------|--------|
  | Present | <i>-&empty;</i> |
  | Past | <i>-ja/-jä</i> |
  | Future | <i>-lu/-ly</i> |
{{< /tab >}}

### Mood

{{< tab name="mood" caption="Mood Suffixes" >}}
  | Mood | Suffix | Meaning |
  |------|--------|---------|
  | Indicative | <i>-&empty;</i> | statement of fact (unmarked) |
  | Subjunctive | <i>-ne</i> | wishes, doubt, subordinate events |
  | Conditional | <i>-ke</i> | 'if' and 'would' |
  | Tentative | <i>-te</i> | 'maybe', 'I suppose' |
  | Potential | <i>-čo/-čö</i> | 'can', ability |
  | Permissive | <i>-pe</i> | 'may', permission |
  | Necessitative | <i>-ło/-łö</i> | 'must', obligation |
  | Interrogative | <i>-hi</i> | question |
  | Imperative | <i>-ni</i> | command |
{{< /tab >}}

The imperative takes no tense. Its actor is the addressed person (2nd), a group including the speaker (1st inclusive, a 'let's' hortative), or a 3rd person (a jussive).

{{< gloss name="imperative" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kaponitona.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kaponitona.{{< /gline >}}
  {{< gline line="rmn" >}}kapo -ni -tona{{< /gline >}}
  {{< gline line="gloss" >}}carry -IMP -2.SG.DIR.AT/3.SG.N.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}'Carry it!'{{< /gline >}}
{{< /gloss >}}

With the negative prefix it becomes a prohibitive: <span class="ortho">eikaponitona</span> <i>eikaponitona</i> 'Don't carry it!' Questions use the interrogative: <span class="ortho">kapojahinuna</span> <i>kapojahinuna</i> 'Did he carry it?'

### Evidentiality

Evidentiality says how the speaker knows the event.

{{< tab name="evidentiality" caption="Evidential Suffixes" >}}
  | Evidence | Suffix | Meaning |
  |----------|--------|---------|
  | Witnessed | <i>-&empty;</i> | the speaker saw or experienced it (unmarked) |
  | Inferential | <i>-wu/-wy</i> | the speaker worked it out from clues |
  | Reported | <i>-qi</i> | the speaker was told |
{{< /tab >}}

For example, <span class="ortho">kapojawununa</span> <i>kapojawununa</i> 'he must have carried it' is inferential, and <span class="ortho">kapojaqinuna</span> <i>kapojaqinuna</i> 'he carried it, they say' is reported.

### Person Marking

The final suffix indicate the core arguments of the verb, including the person, number, and gender of the direct case; whether that role is the agent or patient; and the person, number, and gender of the indirect case. In the first person, these forms also indicate clusivity.

#### Roles and Triggers

{{< param langName >}} cross-references two roles on the verb. They are named after the two core cases of [nouns](../grammatical-categories/nouns.md#case): the **direct** argument ({{< ilgl >}}DIR{{< /ilgl >}}) and the **indirect** argument ({{< ilgl >}}IDR{{< /ilgl >}}).

The trigger decides the role of the direct argument:

- In the **agent trigger ({{< ilgl >}}AT{{< /ilgl >}})**, the actor is direct and the patient is indirect.
- In the **patient trigger ({{< ilgl >}}PT{{< /ilgl >}})**, the patient is direct and the actor is indirect.

#### One-Argument Forms

A verb with one agreed argument, as in an intransitive, passive, reflexive, or incorporated verb, takes a one-argument suffix. Number is a final coda: nothing for singular, <i>-k</i> for paucal, and <i>-t</i> for plural.

{{< tab name="person-one-arg" caption="One-Argument Person Suffixes" >}}
  | Participant | {{< ilgl >}}AT{{< /ilgl >}} | {{< ilgl >}}PT{{< /ilgl >}} |
  |-------------|----|----|
  | {{< ilgl >}}1.SG{{< /ilgl >}} | <i>mi</i> | <i>mii</i> |
  | {{< ilgl >}}1.PC.EXCL{{< /ilgl >}} / {{< ilgl >}}1.PC.INCL{{< /ilgl >}} | <i>mak</i> / <i>muk</i> | <i>maak</i> / <i>muuk</i> |
  | {{< ilgl >}}1.PL.EXCL{{< /ilgl >}} / {{< ilgl >}}1.PL.INCL{{< /ilgl >}} | <i>mat</i> / <i>mut</i> | <i>maat</i> / <i>muut</i> |
  | {{< ilgl >}}2.SG{{< /ilgl >}} | <i>to</i> | <i>too</i> |
  | {{< ilgl >}}2.PC{{< /ilgl >}} | <i>rok</i>* | <i>rook</i>* |
  | {{< ilgl >}}2.PL{{< /ilgl >}} | <i>rot</i>* | <i>root</i>* |
  | {{< ilgl >}}3.SG.M{{< /ilgl >}} / {{< ilgl >}}3.SG.F{{< /ilgl >}} / {{< ilgl >}}3.SG.N{{< /ilgl >}} | <i>nu</i> / <i>ni</i> / <i>na</i> | <i>nuu</i> / <i>nii</i> / <i>naa</i> |
  | {{< ilgl >}}3.PC.M{{< /ilgl >}} / {{< ilgl >}}3.PC.F{{< /ilgl >}} / {{< ilgl >}}3.PC.N{{< /ilgl >}} | <i>nuk</i> / <i>nik</i> / <i>nak</i> | <i>nuuk</i> / <i>niik</i> / <i>naak</i> |
  | {{< ilgl >}}3.PL.M{{< /ilgl >}} / {{< ilgl >}}3.PL.F{{< /ilgl >}} / {{< ilgl >}}3.PL.N{{< /ilgl >}} | <i>nut</i> / <i>nit</i> / <i>nat</i> | <i>nuut</i> / <i>niit</i> / <i>naat</i> |
{{< /tab >}}

*The second-person <i>t</i> weakens to <i>r</i> when its syllable is closed, as in <span class="ortho">kysätikapojarok</span> <i>kysätikapojarok</i> 'you carried tables'.

#### Two-Argument Forms

A two-argument suffix has the shape `block 1 + block 2 + coda`. Block 1 is the direct argument, with a long vowel for the patient trigger. Block 2 is the indirect argument. The coda is one final consonant that shows the number of both arguments together. This is a cumulative exponent: neither block carries number by itself.

{{< tab name="coda-matrix" caption="The Cumulative Coda" >}}
  | {{< ilgl >}}DIR{{< /ilgl >}} \ {{< ilgl >}}IDR{{< /ilgl >}} | {{< ilgl >}}SG{{< /ilgl >}} | {{< ilgl >}}PC{{< /ilgl >}} | {{< ilgl >}}PL{{< /ilgl >}} |
  |-------------------|----|----|----|
  | **{{< ilgl >}}SG{{< /ilgl >}}** | <i>-&empty;</i> | <i>-k</i> | <i>-t</i> |
  | **{{< ilgl >}}PC{{< /ilgl >}}** | <i>-n</i> | <i>-l</i> | <i>-r</i> |
  | **{{< ilgl >}}PL{{< /ilgl >}}** | <i>-s</i> | <i>-h</i> | <i>-ł</i> |
{{< /tab >}}

With a 3rd-person masculine actor and a 3rd-person neuter patient (agent trigger), the suffix is <i>nu</i> + <i>na</i> + coda:

{{< tab name="coda-example" caption="Coda Examples" >}}
  | {{< ilgl >}}DIR{{< /ilgl >}} / {{< ilgl >}}IDR{{< /ilgl >}} | Suffix | Meaning |
  |-------------------|--------|---------|
  | {{< ilgl >}}SG{{< /ilgl >}} / {{< ilgl >}}SG{{< /ilgl >}} | <i>nuna</i> | he carried it |
  | {{< ilgl >}}SG{{< /ilgl >}} / {{< ilgl >}}PC{{< /ilgl >}} | <i>nunak</i> | he carried a few things |
  | {{< ilgl >}}SG{{< /ilgl >}} / {{< ilgl >}}PL{{< /ilgl >}} | <i>nunat</i> | he carried many things |
  | {{< ilgl >}}PC{{< /ilgl >}} / {{< ilgl >}}SG{{< /ilgl >}} | <i>nunan</i> | a few carried it |
  | {{< ilgl >}}PC{{< /ilgl >}} / {{< ilgl >}}PC{{< /ilgl >}} | <i>nunal</i> | a few carried a few things |
  | {{< ilgl >}}PC{{< /ilgl >}} / {{< ilgl >}}PL{{< /ilgl >}} | <i>nunar</i> | a few carried many things |
  | {{< ilgl >}}PL{{< /ilgl >}} / {{< ilgl >}}SG{{< /ilgl >}} | <i>nunas</i> | many carried it |
  | {{< ilgl >}}PL{{< /ilgl >}} / {{< ilgl >}}PC{{< /ilgl >}} | <i>nunah</i> | many carried a few things |
  | {{< ilgl >}}PL{{< /ilgl >}} / {{< ilgl >}}PL{{< /ilgl >}} | <i>nunał</i> | many carried many things |
{{< /tab >}}

A coda closes block 2, so the weakening of <i>t</i> to <i>r</i> shows up whenever the indirect argument is 2nd person:

{{< tab name="coda-gradation" caption="Gradation in Second-Person Indirect Arguments" >}}
  | Suffix | Underlying | Surface |
  |--------|------------|---------|
  | {{< ilgl >}}3.SG.F.DIR.AT/2.SG.IDR{{< /ilgl >}} | <i>nito</i> | <i>nito</i> |
  | {{< ilgl >}}3.SG.F.DIR.AT/2.PC.IDR{{< /ilgl >}} | *<i>nitok</i> | <i>nirok</i> |
  | {{< ilgl >}}3.SG.F.DIR.AT/2.PL.IDR{{< /ilgl >}} | *<i>nitot</i> | <i>nirot</i> |
  | {{< ilgl >}}3.PC.F.DIR.AT/2.SG.IDR{{< /ilgl >}} | *<i>niton</i> | <i>niron</i> |
  | {{< ilgl >}}3.PL.F.DIR.AT/2.PL.IDR{{< /ilgl >}} | *<i>nitoł</i> | <i>niroł</i> |
{{< /tab >}}

The same event can be said with either trigger. Take 'I carried them (f.)':

- In the agent trigger, the direct argument is 'I'. The suffix is <i>mi</i> + <i>ni</i> + <i>t</i> = <i>minit</i>.
- In the patient trigger, the direct argument is 'them'. The suffix is <i>nii</i> + <i>mi</i> + <i>s</i> = <i>niimis</i>. The coda is <i>s</i> because the direct argument is plural and the indirect argument is singular.

{{< gloss name="trigger-pair-kapojaminit" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kapojaminit.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kapojaminit.{{< /gline >}}
  {{< gline line="rmn" >}}kapo -ja -minit{{< /gline >}}
  {{< gline line="gloss" >}}carry -PST -1.SG.DIR.AT/3.PL.F.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}I carried them.{{< /gline >}}
{{< /gloss >}}

{{< gloss name="trigger-pair-kapojaniimis" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kapojaniimis.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kapojaniimis.{{< /gline >}}
  {{< gline line="rmn" >}}kapo -ja -niimis{{< /gline >}}
  {{< gline line="gloss" >}}carry -PST -3.PL.F.DIR.PT/1.SG.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}Them I carried.{{< /gline >}}
{{< /gloss >}}

#### Local Forms

When one argument is 1st person and the other is 2nd person, the forms fuse into a single syllable with the onset <i>s</i> (exclusive) or <i>š</i> (inclusive).

- The **onset** shows the clusivity of the 1st person.
- The **vowel** shows who is direct: <i>a/ä</i> if the 1st person is direct, <i>o/ö</i> if the 2nd person is direct.
- A **long vowel** marks the patient trigger, as with other person markings.
- The **coda** follows the same table as above.

For the same event, there are two forms, one per trigger:

{{< tab name="local-basic" caption="Local Forms (Singular)" >}}
  | Event | {{< ilgl >}}AT{{< /ilgl >}} | {{< ilgl >}}PT{{< /ilgl >}} |
  |-------|----|----|
  | I carried you | <i>-sa/-sä</i> | <i>-soo/-söö</i> |
  | You carried me | <i>-so/-sö</i> | <i>-saa/-sää</i> |
{{< /tab >}}

{{< tab name="local-exclusive" caption="Local Forms (Exclusive, AT)" >}}
  | Direction | Suffix | Meaning |
  |-----------|--------|---------|
  | {{< ilgl >}}1.SG/2.PC{{< /ilgl >}} | <i>-sak</i> | I carried you (few) |
  | {{< ilgl >}}1.SG/2.PL{{< /ilgl >}} | <i>-sat</i> | I carried you all |
  | {{< ilgl >}}1.PC.EXCL/2.SG{{< /ilgl >}} | <i>-san</i> | we (few) carried you |
  | {{< ilgl >}}1.PC.EXCL/2.PC{{< /ilgl >}} | <i>-sal</i> | we (few) carried you (few) |
  | {{< ilgl >}}1.PC.EXCL/2.PL{{< /ilgl >}} | <i>-sar</i> | we (few) carried you all |
  | {{< ilgl >}}1.PL.EXCL/2.SG{{< /ilgl >}} | <i>-sas</i> | we (many) carried you |
  | {{< ilgl >}}1.PL.EXCL/2.PC{{< /ilgl >}} | <i>-sah</i> | we (many) carried you |
  | {{< ilgl >}}1.PL.EXCL/2.PL{{< /ilgl >}} | <i>-sał</i> | we (many) carried you |
  | {{< ilgl >}}2.SG/1.PC.EXCL{{< /ilgl >}} | <i>-sok</i> | you carried us (few) |
  | {{< ilgl >}}2.PC/1.PL.EXCL{{< /ilgl >}} | <i>-sot</i> | you carried us all |
  | {{< ilgl >}}2.PC/1.SG{{< /ilgl >}} | <i>-son</i> | you (few) carried me |
  | {{< ilgl >}}2.PC/1.PC.EXCL{{< /ilgl >}} | <i>-sol</i> | you (few) carried us (few) |
  | {{< ilgl >}}2.PC/1.PL.EXCL{{< /ilgl >}} | <i>-sor</i> | you (few) carried us all |
  | {{< ilgl >}}2.PL/1.SG{{< /ilgl >}} | <i>-sos</i> | you all carried me |
  | {{< ilgl >}}2.PL/1.PC.EXCL{{< /ilgl >}} | <i>-soh</i> | you all carried us (few) |
  | {{< ilgl >}}2.PL/1.PL.EXCL{{< /ilgl >}} | <i>-soł</i> | you all carried us all |
{{< /tab >}}

The inclusive local forms describe an action by or on a group that includes the addressee, and therefore are partly reflexive. They use <i>š</i>:

{{< tab name="local-inclusive" caption="Local Forms (Inclusive, AT)" >}}
  | Direction | Suffix | Meaning |
  |-----------|--------|---------|
  | {{< ilgl >}}1.PC.INCL/2.SG{{< /ilgl >}} | <i>-šan</i> | we (few) carried you |
  | {{< ilgl >}}1.PC.INCL/2.PC{{< /ilgl >}} | <i>-šal</i> | we (few) carried you (few) |
  | {{< ilgl >}}1.PC.INCL/2.PL{{< /ilgl >}} | <i>-šar</i> | we (few) carried you all |
  | {{< ilgl >}}1.PL.INCL/2.SG{{< /ilgl >}} | <i>-šas</i> | we (many) carried you |
  | {{< ilgl >}}1.PL.INCL/2.PC{{< /ilgl >}} | <i>-šah</i> | we (many) carried you |
  | {{< ilgl >}}1.PL.INCL/2.PL{{< /ilgl >}} | <i>-šał</i> | we (many) carried you |
  | {{< ilgl >}}2.SG/1.PC.INCL{{< /ilgl >}} | <i>-šok</i> | you carried us (few) |
  | {{< ilgl >}}2.PC/1.PL.INCL{{< /ilgl >}} | <i>-šot</i> | you carried us all |
  | {{< ilgl >}}2.PC/1.PC.INCL{{< /ilgl >}} | <i>-šol</i> | you (few) carried us (few) |
  | {{< ilgl >}}2.PC/1.PL.INCL{{< /ilgl >}} | <i>-šor</i> | you (few) carried us all |
  | {{< ilgl >}}2.PL/1.PC.INCL{{< /ilgl >}} | <i>-šoh</i> | you all carried us (few) |
  | {{< ilgl >}}2.PL/1.PL.INCL{{< /ilgl >}} | <i>-šoł</i> | you all carried us all |
{{< /tab >}}

In the patient trigger, the direct and indirect roles swap and the vowel lengthens. {{< ilgl >}}1.PC.INCL.PT/2.SG{{< /ilgl >}} is <i>-šook</i>: the direct argument is 'you' ({{< ilgl >}}SG{{< /ilgl >}}) and the indirect is 'us' ({{< ilgl >}}PC{{< /ilgl >}}), so the coda is <i>k</i>.

For full self-action, use the reflexive or reciprocal voice.

#### Examples

{{< gloss name="person-example-kysätikapojarok" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kysätikapojarok.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kysätikapojarok.{{< /gline >}}
  {{< gline line="rmn" >}}kysät -i- kapo -ja -rok{{< /gline >}}
  {{< gline line="gloss" >}}carry -PST -2.PC.AT{{< /gline >}}
  {{< gline line="trans" free=true >}}You (few) table-carried.{{< /gline >}}
{{< /gloss >}}

{{< gloss name="person-example-kapojatoonis" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kapojatoonis.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kapojatoonis.{{< /gline >}}
  {{< gline line="rmn" >}}kapo -ja -toonis{{< /gline >}}
  {{< gline line="gloss" >}}carry -PST -2.PL.DIR.PT/3.SG.F.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}You all, she carried you.{{< /gline >}}
{{< /gloss >}}

{{< gloss name="person-example-kapojasak" >}}
  {{< gline line="ortho" free=true >}}<span class="ortho">Kapojasak.</span>{{< /gline >}}
  {{< gline line="source" free=true >}}Kapojasak.{{< /gline >}}
  {{< gline line="rmn" >}}kapo -ja -sak{{< /gline >}}
  {{< gline line="gloss" >}}carry -PST -1.SG.DIR.AT/2.PC.IDR{{< /gline >}}
  {{< gline line="trans" free=true >}}I carried you (few).{{< /gline >}}
{{< /gloss >}}

### Infinitives

{{< param langName >}} has three infinitives. All are suffixes on the stem. Pluractionality, voice, posture, motion, and aspect can all come before them.

{{< tab name="infinitives" caption="The Three Infinitives" >}}
  | Infinitive | Suffix | Use | Example |
  |------------|--------|-----|---------|
  | First | <i>-ta/-tä</i> | 'to V', the action itself | <i>kapota</i> 'to carry' |
  | Second | <i>-lle-</i> | participle | <i>kawolle</i> 'carrying, carried' |
  | Third | <i>-mis</i> | gerundive | <i>kapomis</i> 'carrying (as a thing)' |
{{< /tab >}}

- The **first infinitive** is the dictionary form of the verb.
- The **second infinitive** is a participle. It can take tense, aspect, and mood suffixes. It then agrees like an [adjective](../grammatical-categories/adjectives.md) in gender, number, and case. It can trigger gradation in the preceding consonant. The masculine singular direct, for example, is <i>kawolles</i>.
- The **third infinitive** behaves like a Class II noun in the singular. It takes the [noun case endings](../grammatical-categories/nouns.md#case): <i>kapomis</i> in the instrumental is <i>kapomisen</i> 'with carrying'.

Infinitives can take a **patient marker**, built from the one-argument shapes. A short vowel means that the patient is not triggered. A long vowel means that it is. For example, <span class="ortho">kapotanuk</span> <i>kapotanuk</i> &lsquo;to carry them&rsquo; ({{< ilgl >}}carry-INF-PC.M.AT{{< /ilgl >}}), while <span class="ortho">kapotanuuk</span> <i>kapotanuuk</i> means the same, but with the patient trigger ({{< ilgl >}}carry-INF-PC.M.PT{{< /ilgl >}}).

## Unfinished Items

The following parts of the verb system are not yet finished:

- **A copula** and existential verb, needed for predicate adjectives.
- **Subordination** and switch-reference.
- **Irregular and suppletive** roots.