# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 22 novembris 2026

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas ludorum talorum et certaminum contra intellegentiam artificialem localem — unum tantum fasciculum HTML, sine rete, sine dependentiis et sine telemetria.

**Live:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Imago e tabula: ludus Generala in cursu](screenshot.en.png)

**Novum in 2.2.0:** *Paginae exercitationum imprimendae* in tabula Simulator (exercitationes ex numero initiali (seed) + gradu deterministice generatae, responsa exacte computata, pagina responsorum optionalis; **didactice non verificatae**). 

**Novum in 2.1.0:** *lectio probabilitatis* in tabula Simulator: histogramma SVG exactum summae n talorum cum s faciebus (numeratio per numeros integros, contra vim brutam probata), medium, deviatio typica, P(summa ≥ v) ut fractio, tabula, et comparatio frequentiarum observatarum cum exactis in 10 000 iactibus. Vide `CHANGELOG.md`.

## Quid sit

Atlas 26 lemmatum de ludis talorum, e quibus **12 ludi possunt** contra intellegentiam artificialem localem (machinam didacticam, non exemplar linguae) et 14 sunt **in atlante tantum** (descripta, non effecta). Praeterea simulator talorum generalis. Omnia in navigatro operantur, ex uno `index.html`.

Haec **non** est applicatio aleae pecuniae verae: nullae sunt sponsiones, depositiones vel lucra vera. Craps tesseris virtualibus tantum utitur.

## Facultates (in codice et in probationibus verificatae)

- **Tali**: `crypto.getRandomValues` cum *rejection sampling* (sine errore moduli). Optione, *seed* (mulberry32) ad ludos iterabiles — quo casu tali praevideri possunt, idque applicatio dicit.
- **Tali magni SVG**, cum punctis et `aria-label` cum valore; animatio iactus `prefers-reduced-motion` et commutatorem in Configurationibus observat.
- **Interfacies octo linguarum** (RO/EN/FR/IT/ES/PT/DE/HU) cum commutatore et detectione automatica ex `navigator.languages`; `lang` dynamice renovatur.
- **Tabulatum clavium**: omnes actiones globulos habent per Tab/Enter/Space attingibiles; compendia ad talos (R = iace, 1–5 = serva) ubi opus est; scopi tactus ≥ 44 px; focus conspicuus; nuntii `aria-live`; dispositio sine volutatione horizontali in 390 px.
- **Statisticae locales** (victoriae/clades/paria) in `localStorage`, si praesto est; e Configurationibus deleri possunt.
- **Simulator**: notatio `NdM`, `+/−`, constantes (usque ad 1 000 000 000), `d%`, serva/omitte summos/infimos (`kh/kl/dh/dl`), limites 100 talorum / 1000 facierum / 12 terminorum, historia (ultimi 50 iactus, localiter servati). Distributio exacta computatur tantum pro expressionibus cum ambitu ≤ 400 valorum et sumptu humili (alioquin nota monstratur, tabula non obstruitur).
- **Analysis in simulatore** (expressiones cum distributione exacta): quaestio probabilitatis `P(S ≥ / ≤ / = v)` ex distributione exacta computata (cum ratione approximata 1 : x); globulus "Simula 10 000 iactus" qui medium et frequentias observatas cum exactis comparat; "Exscribe historiam".
- **Pluralis** rectus in nuntiis cum numeris (e.g. "1 iactus" / "2 iactus") in octo linguis.

## Variantes

| Variant | Ludibilis? | ⚠ Approximationes / quid desit |
|---|---|---|
| Generala (regulae generis "Yahtzee®", nota mercatoria Hasbro) | ita, 2–4 lusores | ⚠ Nomen "Generala" etiam ludum iberoamericanum designat, cum alia puncti ratione (scala 20, full house 30, poker 40, generala 50; lemma separatum, in atlante tantum). Hic: ratio punctorum generis Yahtzee, bonus 35 ad ≥ 63, bonus 100 tantum si "Generala" = 50, regula officialis ioci (coacta). Nullae variantes regionales. |
| 10000 (Farkle) | ita, 2–4 | Nullae sunt regulae canonicae: praeparatio "classica" (tantum unitates, quinarii, terni; quaterni/quini/seni duplicant), limen ingressus et metam configurabilia, ambitus finalis optionalis. |
| Greed (variant) | ita | Tantum praeparatio "combinationes" (scala 1–6 et tria paria = 1500); haec NON est regula canonica "Greed". |
| Perudo (tali mendacium) | ita, 2–5 | Electiones documentatae: palifico tantum cum ≥ 3 lusoribus, calza permissa, rotundum cum unitatibus (iocis) aperire vetitum (nisi palifico aut uno talo), victus proximum rotundum aperit (post "calza" qui eam vocavit aperit). |
| Tali mendacium (classici) | ita, 2–5 | Variant minimus: sine iocis, sine calza, sine palifico. |
| Mia (Meyer) | ita, 2–4 | Regulae domesticae variant; variant "calicem non visum transmittis" NON est effectus; denuntiationes stricte crescentes; Mia recte provocata 2 vitas constat. |
| Craps | ita, 1 lusor | Pass / Don't pass / Come / Don't come et odds ad rationes veras (limites 1×, 2×, 3×, 5×, 10×, 3-4-5×). NON: Place, Field, Hardways, sponsiones proposition; sponsiones retrahi non possunt; odds Come in come-out sunt inactae; 12 = push in Don't. |
| Pig | ita | — (IA optima localiter computata, Pig usque ad 100) |
| Big Pig | ita | Variant: una unitas = vicem amittis; unitas duplex = 25; alia paria = duplum summae. Nullus est variant canonicus. |
| Chicago | ita, 2–4 | Tantum variant simplex (11 rotunda, meta 2–12); nullae versiones cum sponsionibus. Merus ludus fortunae. |
| Shut the box | ita, tu contra IA | Rotundum = una vicis; 3/5/7 rotunda, tabellae reliquae summantur; regula "unius tali" optionalis/obligatoria/numquam. |
| Poker dice | ita, tu contra IA | Manus 9–A, usque ad 3 iactus; paritas dirimitur genere, deinde facie coetuum; aequale = par. |
| Generala Argentina, Yacht, Yatzy | in atlante tantum | Valores non uno fonte nituntur; regulae variant. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, tali non transitivi, tali ludorum partium | in atlante tantum | Summaria; "Pass the Pigs" sine probabilitatibus mensuratis simulari non potest; Barbut regulas incertas habet. |

## IA — quid sit et quid non sit

Non est exemplar linguae. Sunt machinae didacticae, quaeque in lemmate ludi sincere descripta:

- **Generala**: expectimax exactum super 252 multiplicia talorum et tabulas iterati iactus, praeterea aestimatio simplex "sumptus occasionis" categoriae (parametri empirice temperati: punctum medium ≈ 241,5 in plus quam 300 ludis IA contra IA; non est optimum).
- **10000/Greed**: heuristica (casus Farkle et lucrum exspectatum per enumerationem, ad limina fixa deponit). Non est optimum.
- **Perudo/Tali mendacium**: probabilitates binomiales ex suis talis + numero totali talorum + historia licitationum, decisio secundum valorem exspectatum. In probationibus numquam "calza" eligit.
- **Mia**: heuristica simplex; mentiri potest.
- **Pig/Big Pig**: consilium optimum in navigatro per iterationem valorum computatum (aliquot secundae in primo initio, cum virga progressus).
- **Shut the box**: programmatio dynamica exacta super 512 status tabellarum.
- **Poker dice**: consilium exactum per tabulas transitionum.
- **Chicago/Craps**: nulla IA decernens (fortuna).

**IA non fallit.** Talos occultos aliorum non videt (Perudo, Mia) nec iactus futuros novit. Pro Perudo est probatio quae talos adversariorum permutat et verificat decisionem IA identicam manere. Nulla est virga "difficultatis": nulli sunt gradus.

## Manuale usus

1. Aperi `index.html` (duplici ictu aut e pagina Live).
2. In **Atlas** lemmata percurris; filtra et quaestio indicem coartant. "Regulae et notae" ad lemma aperitur.
3. Preme **▶ Lude** in lemmate ludibili (aut e tabula **Lude** elige), optiones constitue et preme **Incipe**.
4. In tua vice: iace (R), elige talos servandos (1–5) et categoriam/actionem. Nuntius `aria-live` quid acciderit nuntiat.
5. **Simulator**: scribe `2d6+3` et preme Iace.
6. **Configurationes**: animatio, seed (optionale), deletio datorum localium.

Nota: mutatio linguae in ludo **ludum praesentem** de integro **incipit**.

## Linguae

Elementa interfaciei (globuli, nuntii, indices, regulae breves cuiusque ludi) in omnibus octo linguis sunt. **Textus longi in atlante (regulae, origines, notae ⚠, descriptio IA, pars De hac applicatione) tantum Romanice et Anglice exstant**; in FR/IT/ES/PT/DE/HU textus Anglice monstratur, `lang="en"` notatus, cum nota discreta "textus Anglicus". Probatio paritatem clavium i18n et substitutionum `{…}` per octo linguas inspicit.

## Secretum et rete

- Nullae petitiones retis: CSP stricta `default-src 'none'`, `script-src` tantum per hash sha256 (3 scripta inline), `style-src 'unsafe-inline'` (necessaria ad stilos ab interfacie positos), `img-src data:`, nullum `connect-src`. Nulla sunt `fetch`, `eval` vel `innerHTML` (inspectum per quaestionem in fasciculo tradito).
- `localStorage` tantum intra `try/catch` (lingua, animatio, seed, statisticae, historia simulatoris — ultimi 50 iactus; e Configurationibus delentur); applicatio etiam sine eo operatur.
- Solae nexus externi in pede/angulo paginae sunt: Buy Me a Coffee et GitHub, cum `rel="noopener"`.
- Nullus ratio, nullae crustulae, nulla analytica.

## Limites et monita

- Non est ludus aleae pecuniae verae; tesserae in Craps virtuales sunt.
- Nomina mercatoria citata (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) dominis suis pertinent; applicatio cum iis non coniungitur. Tituli nominibus traditicis/genericis utuntur; "Perudo" et "Farkle" tamen etiam commercialiter ab aliis productoribus adhibentur (in titulo servare auctoris est decisio).
- Variantes ⚠ notatae sunt approximationes aut electiones documentatae, non "regula officialis".
- Pig: computatio consilii optimi aliquot secundas in telephonis tardis capit.
- Non effecta: symbola alternativa ad daltonismum (tali punctis, non coloribus, valorem monstrant), modus "ostende talos IA".
- Probationes automatae in spatio laboris auctoris sunt, non in fasciculo (vide relationem).

## Fontes

- Regulae Yahtzee/Generala (categoriae, bonus 35, bonus 100, regula officialis ioci): Vicipaedia, "Yahtzee" (in hac sessione inspecta) et regulae a fabricatore editae (ex memoria; cum textu officiali non comparatae).
- Pig optimus (≈ 53,06% pro primo lusore ad 100): commentarius "Optimal Play of the Dice Game Pig" (The UMAP Journal, 2004); valor nostra computatione in probationibus repetitus est (intra tolerantiam 0,0006).
- Tali mendacium / Perudo, Mia, Pig, Craps, Shut the box, Farkle: articuli Vicipaediae respondentes et descriptiones regularum ludorum; regulae exactae variant et variantes electae supra enumerantur.
- Craps: probabilitas pass-line 244/495 computatione exacta et simulatione verificata; rationes verae 2:1 / 3:2 / 6:5 (et 1:2 / 2:3 / 5:6 pro "lay") et 3-4-5× secundum Vicipaediam, "Craps".
- Perudo/Dudo (ordo licitationum, unitates ut ioci, palifico, calza, apertio): Vicipaedia, "Dudo"; regulae Perudo in rulespal.com editae.
- Mia: Vicipaedia, "Mia (game)" (ordo 31 … 65, 11 … 66, 21; Mia recte provocata = 2 vitae). Hic denuntiatio *stricte* maior esse debet quam praecedens (quidam fontes "aequalem aut maiorem" accipiunt).
- Big Pig (una unitas = vicem amittis, unitas duplex = 25, alia paria = duplum summae): descriptio didactica in cursibus programmandi adhibita; nulla est regula canonica.
- Generala iberoamericana (valores in atlante citati): Vicipaedia, "Generala".
- Auditio independens: regulae supra scriptae ab altero agente relectae sunt;.

## Localiter currere

Nec aedificationem, nec servitorem, nec institutionem requirit: aperi `index.html` in navigatro hodierno.

## Historia / Changelog

### 1.2.8 — 2026-10-23
- Hungarice: nuntius "Liar’s dice" nunc monstrat quot vitae amittantur (semper unam dicebat).
- Status localis: optimum punctum non finitum in exemplari servato/importato ut 0 legitur.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: status servatus (lingua, animatio, seed, statisticae, historia iactuum) nunc sub `zaruri-fara-frontiere.state` servatur; clavis vetus `zff` in initio automatice migrat (etiam post importationem veteris exemplaris .fff.json), ita ut statisticae et historia exstantes serventur.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: scopi tactus et magnitudo textus minima

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking.

### 1.2.3 — 2026-10-22
- Omnes reliqui subtituli tabellarum tantum Anglici (Poker dice, Greed (variant), Liar’s dice (classic), Non-transitive dice, Generala (Argentine), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) nunc in lexico linguarum pro omnibus octo linguis sunt.

### 1.2.2 — 2026-10-22
- Tituli tabellarum tantum Anglici "Generala (five-dice game)" et "Role-playing dice (d4–d100)" in omnibus octo linguis localizati sunt; interfacies Anglica nunc titulos tabellarum Anglicos monstrat.

### 1.1.0 — 2026-10-14
- Exemplar subsidiarium et notatio datorum (fff-kit).

### 12 octobris 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione monstrantur

### 11 octobris 2026 (tertius transitus)
- Simulator: eventus detaillatus sine ambiguitate est (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; constantes iam non ut "= 2" apparent); historia iactuum inter sessiones localiter servatur (ultimi 50, in lectione validati, e Configurationibus → data delentur). CSP: hash recomputati.

### 11 octobris 2026 (secundus transitus)
- Simulator: probabilitas `P(S ≥/≤/= v)` ex distributione exacta, simulatio 10 000 iactuum cum comparatione observati/exacti, exscriptio historiae (novi textus in 7 linguis); tituli distributionis ad `h3` translati (rectus ordo titulorum); CSP: hash recomputati.

### 11 octobris 2026
- Accessibilitas: instrumentum auxilii Buy Me a Coffee nunc munus signi (`complementary`) habet; axe-core 0 violationes in 1280 et 360 px refert. Scripta et hash CSP non mutata sunt.

## Status

Stabilis, versio 2.2.0 (2026-10-27). 12 ludi contra IA localem ludi possunt et 14 in atlante tantum sunt; simulator distributiones exactas et quaestiones probabilitatis praebet, lectio probabilitatis eas ut histogramma pingit, et paginae exercitationum imprimendae (didactice non verificatae) ex seed generantur. Modus unificatus localis multorum lusorum paratur, non effectus. Mutationes: `CHANGELOG.md`.

## Sine rete

Unum fasciculum, `index.html`: nullus CDN, nullae litterae vel scripta externa, nulla persecutio, nullae rationes. CSP stricta nexus retis prohibet; service worker applicationem ad initium sine rete in cella servat. Lectio probabilitatis localiter in pagina computatur.

## Licentia

MIT — vide fasciculum LICENSE.

## Auctor

Alexandru-Ionuț Chiuță (Alexio).

## Summarium

Atlas ludorum talorum in uno fasciculo, sine rete, cum 26 lemmatibus; 12 contra IA localem, non-LLM, ludi possunt (Generala, 10000/Farkle, variant Greed, Perudo, tali mendacium classici, Mia, Craps cum tesseris virtualibus, Pig, Big Pig, Chicago, Shut the box, Poker dice) et reliqua in atlante tantum sunt. Tali `crypto.getRandomValues` cum rejection sampling utuntur (seed optionalis). Nullum rete (CSP stricta), nulla telemetria, non alea pecuniae verae. Interfacies octo linguarum; textus regularum longi tantum Romanice et Anglice exstant (aliae linguae Anglicum monstrant). IA non fallit. Variantes ⚠ notatae sunt approximationes aut electiones domesticae documentatae. Licentia: MIT (vide LICENSE).
