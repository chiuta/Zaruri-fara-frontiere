# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 22 nëntor 2026

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një atlas i lojërave me zare dhe ndeshjesh kundër një inteligjence artificiale lokale — një skedar i vetëm HTML, jashtë linje, pa varësi dhe pa telemetri.

**Live:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Pamje ekrani: një lojë Generala në vazhdim e sipër](screenshot.en.png)

**E re në 2.2.0:** *Fletë pune të printueshme* në skedën Simulator (ushtrime të gjeneruara në mënyrë deterministe nga një numër fillestar (seed) + niveli, përgjigje të llogaritura saktësisht, faqe opsionale me çelësin e përgjigjeve; **të pavërtetuara didaktikisht**). 

**E re në 2.1.0:** një *mësim probabiliteti* në skedën Simulator: një histogram SVG i saktë i shumës së n zareve me s faqe (numërim me numra të plotë, i testuar kundrejt forcës brute), mesatarja, devijimi standard, P(shuma ≥ v) si thyesë, një tabelë, dhe një krahasim i frekuencave të vërejtura me ato të sakta mbi 10 000 hedhje. Shihni `CHANGELOG.md`.

## Çfarë është

Një atlas me 26 zëra lojërash me zare, nga të cilat **12 mund të luhen** kundër një inteligjence artificiale lokale (një motor didaktik, jo model gjuhësor) dhe 14 janë **vetëm në atlas** (të përshkruara, jo të implementuara). Plus një simulator i përgjithshëm zaresh. Gjithçka funksionon në shfletues, nga një `index.html` i vetëm.

Ky **nuk është** aplikacion bixhozi me para reale: nuk ka bastet, depozita apo fitime reale. Craps përdor vetëm zhetone virtuale.

## Veçoritë (të verifikuara në kod dhe në teste)

- **Zaret**: `crypto.getRandomValues` me *rejection sampling* (pa anim moduli). Opsionalisht, një *seed* (mulberry32) për lojëra të riprodhueshme — në atë rast zaret janë të parashikueshme dhe aplikacioni e thotë këtë.
- **Zare të mëdha SVG**, me pika dhe një `aria-label` me vlerën; animacioni i hedhjes respekton `prefers-reduced-motion` dhe një çelës te Cilësimet.
- **Ndërfaqe në 8 gjuhë** (RO/EN/FR/IT/ES/PT/DE/HU) me çelës dhe zbulim automatik nga `navigator.languages`; `lang` përditësohet në mënyrë dinamike.
- **Tastiera**: të gjitha veprimet kanë butona të arritshëm me Tab/Enter/Space; shkurtore për zaret (R = hidh, 1–5 = mbaj) kur është e zbatueshme; objektiva prekjeje ≥ 44 px; fokus i dukshëm; mesazhe `aria-live`; faqosje pa rrëshqitje horizontale në 390 px.
- **Statistika lokale** (fitore/humbje/barazime) në `localStorage`, vetëm nëse është i disponueshëm; mund të fshihen nga Cilësimet.
- **Simulatori**: shënimi `NdM`, `+/−`, konstante (deri në 1 000 000 000), `d%`, mbaj/hiq më të lartat/më të ulëtat (`kh/kl/dh/dl`), kufij prej 100 zaresh / 1000 faqesh / 12 termash, historik (50 hedhjet e fundit, të ruajtura lokalisht). Shpërndarja e saktë llogaritet vetëm për shprehje me një shtrirje ≤ 400 vlera dhe me kosto të ulët (përndryshe shfaqet një shënim, skeda nuk bllokohet).
- **Analiza në simulator** (shprehje me shpërndarje të saktë): pyetje probabiliteti `P(S ≥ / ≤ / = v)` e llogaritur nga shpërndarja e saktë (me një raport të përafërt 1 : x); një buton "Simulo 10 000 hedhje" që krahason mesataren dhe frekuencat e vërejtura me ato të sakta; "Kopjo historikun".
- **Shumësi** i saktë në mesazhet me numra (p.sh. "1 hedhje" / "2 hedhje") në 8 gjuhët.

## Variantet

| Varianti | Mund të luhet? | ⚠ Përafrime / çfarë mungon |
|---|---|---|
| Generala (rregulla të tipit "Yahtzee®", markë tregtare e Hasbro) | po, 2–4 lojtarë | ⚠ Emri "Generala" tregon edhe lojën ibero-amerikane, me pikëzim ndryshe (kolor 20, full house 30, poker 40, generala 50; një zë i veçantë, vetëm në atlas). Këtu: pikëzim i tipit Yahtzee, bonus 35 në ≥ 63, bonus 100 vetëm nëse "Generala" = 50, rregulli zyrtar i xhokerit (i detyrueshëm). Pa variante rajonale. |
| 10000 (Farkle) | po, 2–4 | Nuk ka rregulla kanonike: paracaktim "klasik" (vetëm 1-sha, 5-sha, treshe; katërshet/pesëshet/gjashtëshet dyfishojnë), prag hyrjeje dhe objektiv të konfigurueshëm, raund përfundimtar opsional. |
| Greed (variant) | po | Vetëm paracaktimi "kombinime" (kolor 1–6 dhe tri çifte = 1500); ky NUK është rregull kanonik i "Greed". |
| Perudo (zare gënjeshtarësh) | po, 2–5 | Zgjedhje të dokumentuara: palifico vetëm me ≥ 3 lojtarë, calza e lejuar, hapja e një raundi me 1-sha (xhokerë) e ndaluar (përveç palifico ose një zari të vetëm), humbësi hap raundin tjetër (pas një "calza" hap ai që e thirri). |
| Zare gënjeshtarësh (klasik) | po, 2–5 | Varianti minimal: pa xhokerë, pa calza, pa palifico. |
| Mia (Meyer) | po, 2–4 | Rregullat e shtëpisë ndryshojnë; varianti "ia kalon gotën e pashikuar" NUK është implementuar; njoftime rreptësisht në rritje; një Mia e sfiduar drejt kushton 2 jetë. |
| Craps | po, 1 lojtar | Pass / Don't pass / Come / Don't come dhe odds me kuota të vërteta (kufij 1×, 2×, 3×, 5×, 10×, 3-4-5×). JO: Place, Field, Hardways, bastet proposition; bastet nuk mund të tërhiqen; odds të Come janë joaktive në come-out; 12 = push te Don't. |
| Pig | po | — (IA optimale e llogaritur lokalisht, Pig deri në 100) |
| Big Pig | po | Variant: një 1 i vetëm = humbet radhën; 1 dyshe = 25; dysheve të tjera = dyfishi i shumës. Nuk ka variant kanonik. |
| Chicago | po, 2–4 | Vetëm varianti i thjeshtë (11 raunde, objektiv 2–12); pa versione me baste. Lojë e pastër fati. |
| Shut the box | po, ti kundër IA-së | Një raund = një radhë; 3/5/7 raunde, pllakat e mbetura mblidhen; rregulli i "një zari" opsional/i detyrueshëm/asnjëherë. |
| Poker dice | po, ti kundër IA-së | Duar 9–A, deri në 3 hedhje; barazimi zgjidhet sipas llojit, pastaj sipas faqeve të grupeve; i barabartë = barazim. |
| Generala argjentinase, Yacht, Yatzy | vetëm në atlas | Vlera pa burim të vetëm; rregullat ndryshojnë. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, zare joketimtarë, zare për lojëra me role | vetëm në atlas | Përmbledhje; "Pass the Pigs" nuk mund të simulohet pa probabilitete të matura; Barbut ka rregulla të pasigurta. |

## IA — çfarë është dhe çfarë nuk është

Nuk është model gjuhësor. Janë motorë didaktikë, secili i përshkruar me ndershmëri në zërin e lojës:

- **Generala**: expectimax i saktë mbi 252 shumëbashkësitë e zareve dhe tabelat e rihedhjes, plus një vlerësim i thjeshtë i "kostos së mundësisë" të kategorisë (parametra të akorduar empirikisht: pikët mesatare ≈ 241,5 në mbi 300 lojëra IA kundër IA; nuk është optimale).
- **10000/Greed**: heuristikë (shansi për një Farkle dhe fitimi i pritur me numërim shteruës, depoziton në pragje fikse). Nuk është optimale.
- **Perudo/Zare gënjeshtarësh**: probabilitete binomiale nga zaret e veta + numri total i zareve + historiku i ofertave, vendim sipas vlerës së pritur. Në teste nuk zgjedh kurrë "calza".
- **Mia**: heuristikë e thjeshtë; mund të gënjejë.
- **Pig/Big Pig**: politikë optimale e llogaritur në shfletues me iterim vlerash (disa sekonda në nisjen e parë, me shirit përparimi).
- **Shut the box**: programim dinamik i saktë mbi 512 gjendjet e pllakave.
- **Poker dice**: politikë e saktë nëpërmjet tabelave të tranzicionit.
- **Chicago/Craps**: pa IA vendimmarrëse (fat).

**IA nuk mashtron.** Nuk i sheh zaret e fshehura të të tjerëve (Perudo, Mia) dhe nuk i di hedhjet e ardhshme. Për Perudo ekziston një test që ndërron zaret e kundërshtarëve dhe verifikon që vendimi i IA-së mbetet identik. Nuk ka shirit "vështirësie": nuk ka nivele.

## Udhëzues përdorimi

1. Hapni `index.html` (me dyklik ose nga faqja Live).
2. Te **Atlas** shfletoni zërat; filtrat dhe kërkimi e ngushtojnë listën. "Rregullat dhe shënime" hapet te zëri.
3. Shtypni **▶ Luaj** te një zë i luajtshëm (ose zgjidhni nga skeda **Luaj**), caktoni opsionet dhe shtypni **Fillo**.
4. Në radhën tuaj: hidhni (R), zgjidhni zaret për të mbajtur (1–5) dhe kategorinë/veprimin. Një mesazh `aria-live` njofton çfarë ndodhi.
5. **Simulatori**: shkruani `2d6+3` dhe shtypni Hidh.
6. **Cilësimet**: animacioni, seed (opsional), fshirja e të dhënave lokale.

Shënim: ndryshimi i gjuhës gjatë një loje **rinis** lojën aktuale.

## Gjuhët

Elementet e ndërfaqes (butonat, mesazhet, menutë, rregullat e shkurtra të çdo loje) janë në të 8 gjuhët. **Tekstet e gjata në atlas (rregullat, origjinat, shënimet ⚠, përshkrimi i IA-së, seksioni Rreth) ekzistojnë vetëm në rumanisht dhe anglisht**; në FR/IT/ES/PT/DE/HU teksti shfaqet në anglisht, i shënuar `lang="en"`, me një shënim diskret "tekst në anglisht". Një test kontrollon barazinë e çelësave i18n dhe të zëvendësimeve `{…}` në 8 gjuhët.

## Privatësia dhe rrjeti

- Zero kërkesa rrjeti: CSP i rreptë `default-src 'none'`, `script-src` vetëm me hash sha256 (3 skriptë inline), `style-src 'unsafe-inline'` (e nevojshme për stilet e caktuara nga ndërfaqja), `img-src data:`, pa `connect-src`. Nuk ka `fetch`, `eval` apo `innerHTML` (kontrolluar duke kërkuar në skedarin e dorëzuar).
- `localStorage` vetëm brenda `try/catch` (gjuha, animacioni, seed, statistikat, historiku i simulatorit — 50 hedhjet e fundit; fshihet nga Cilësimet); aplikacioni funksionon edhe pa të.
- Lidhjet e vetme të jashtme janë në fund/cep të faqes: Buy Me a Coffee dhe GitHub, me `rel="noopener"`.
- Pa llogari, pa cookie, pa analitikë.

## Kufizime dhe paralajmërime

- Nuk është lojë bixhozi me para reale; zhetonët në Craps janë virtualë.
- Emrat tregtarë të cituar (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) u përkasin pronarëve të tyre; aplikacioni nuk është i lidhur me ta. Titujt përdorin emra tradicionalë/gjenerikë; "Perudo" dhe "Farkle" përdoren megjithatë edhe komercialisht nga prodhues të tjerë (mbajtja e tyre në titull është vendim i autorit).
- Variantet e shënuara me ⚠ janë përafrime ose zgjedhje të dokumentuara, jo "rregulli zyrtar".
- Pig: llogaritja e politikës optimale zgjat disa sekonda në telefona të ngadaltë.
- Nuk është implementuar: simbole alternative për daltonizmin (zaret përdorin pika, jo ngjyra, për vlerën), një mënyrë "shfaq zaret e IA-së".
- Testet e automatizuara ndodhen në hapësirën e punës së autorit, jo në paketë (shihni raportin).

## Burimet

- Rregullat e Yahtzee/Generala (kategoritë, bonusi 35, bonusi 100, rregulli zyrtar i xhokerit): Wikipedia, "Yahtzee" (kontrolluar në këtë seancë) dhe rregullat e publikuara nga prodhuesi (nga kujtesa; nuk janë krahasuar me tekstin zyrtar).
- Pig optimal (≈ 53,06% për lojtarin e parë në 100): artikulli "Optimal Play of the Dice Game Pig" (The UMAP Journal, 2004); vlera u riprodhua me llogaritjen tonë në teste (brenda një tolerance prej 0,0006).
- Zare gënjeshtarësh / Perudo, Mia, Pig, Craps, Shut the box, Farkle: artikujt përkatës të Wikipedia-s dhe përshkrimet e rregullave të lojës; rregullat e sakta ndryshojnë dhe variantet e zgjedhura janë renditur më sipër.
- Craps: probabiliteti i pass-line 244/495 i verifikuar me llogaritje të saktë dhe simulim; kuotat e vërteta 2:1 / 3:2 / 6:5 (dhe 1:2 / 2:3 / 5:6 për "lay") dhe 3-4-5× sipas Wikipedia-s, "Craps".
- Perudo/Dudo (rendi i ofertave, 1-sha si xhokerë, palifico, calza, hapja): Wikipedia, "Dudo"; rregullat e Perudo të publikuara në rulespal.com.
- Mia: Wikipedia, "Mia (game)" (rendi 31 … 65, 11 … 66, 21; një Mia e sfiduar drejt = 2 jetë). Këtu njoftimi duhet të jetë *rreptësisht* më i madh se i mëparshmi (disa burime pranojnë "i barabartë ose më i madh").
- Big Pig (një 1 i vetëm = humbet radhën, 1 dyshe = 25, dyshe të tjera = dyfishi i shumës): një përshkrim didaktik i përdorur në kurse programimi; nuk ka rregull kanonik.
- Generala ibero-amerikane (vlerat e cituara në atlas): Wikipedia, "Generala".
- Auditim i pavarur: rregullat e mësipërme u rilexuan nga një agjent i dytë;.

## Ekzekutimi lokal

Nuk kërkon ndërtim, server apo instalim: hapni `index.html` në një shfletues modern.

## Historiku / Changelog

### 1.2.8 — 2026-10-23
- Hungarisht: mesazhi "Liar’s dice" tani tregon sa jetë humben (më parë thoshte gjithmonë një).
- Gjendja lokale: një rezultat më i mirë jo i fundëm në një kopje të ruajtur/importuar lexohet si 0.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: gjendja e ruajtur (gjuha, animacioni, seed, statistikat, historiku i hedhjeve) tani ruhet nën `zaruri-fara-frontiere.state`; çelësi i vjetër `zff` migrohet automatikisht në nisje (edhe pas importimit të një kopjeje rezervë të vjetër .fff.json), kështu që statistikat dhe historiku ekzistues ruhen.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking.

### 1.2.3 — 2026-10-22
- Të gjitha nëntitujt e mbetur të kartave vetëm në anglisht (Poker dice, Greed (variant), Liar’s dice (classic), Non-transitive dice, Generala (Argentine), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) tani janë në fjalorin e gjuhëve për të 8 gjuhët.

### 1.2.2 — 2026-10-22
- U lokalizuan etiketat e kartave vetëm në anglisht "Generala (five-dice game)" dhe "Role-playing dice (d4–d100)" në të 8 gjuhët; ndërfaqja angleze tani shfaq tituj kartash në anglisht.

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 — versioni 1.0.0
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (kalimi i tretë)
- Simulatori: rezultati i detajuar është i qartë (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; konstantet nuk shfaqen më si "= 2"); historiku i hedhjeve ruhet lokalisht mes seancave (50 të fundit, të vlerësuara gjatë leximit, fshihen nga Cilësimet → të dhënat). CSP: hash-et u rillogaritën.

### 11 tetor 2026 (kalimi i dytë)
- Simulatori: probabiliteti `P(S ≥/≤/= v)` nga shpërndarja e saktë, simulim i 10 000 hedhjeve me krahasim të vërejtur/të saktë, kopjim i historikut (tekste të reja në 7 gjuhë); titujt e shpërndarjes u zhvendosën në `h3` (rend i saktë i titujve); CSP: hash-et u rillogaritën.

### 11 tetor 2026
- Qasshmëria: widget-i i mbështetjes Buy Me a Coffee tani ka rol landmark (`complementary`); axe-core raporton 0 shkelje në 1280 dhe 360 px. Skriptet dhe hash-et CSP nuk u modifikuan.

## Gjendja

Stabil, versioni 2.2.0 (2026-10-27). 12 lojëra mund të luhen kundër IA-së lokale dhe 14 janë vetëm në atlas; simulatori jep shpërndarje të sakta dhe pyetje probabiliteti, mësimi i probabilitetit i vizaton ato si histogram, dhe fletë pune të printueshme (të pavërtetuara didaktikisht) gjenerohen nga një seed. Një mënyrë e unifikuar lojtarësh të shumtë lokalë është e planifikuar, e paimplementuar. Ndryshimet: `CHANGELOG.md`.

## Jashtë linje

Një skedar i vetëm, `index.html`: pa CDN, pa shkronja apo skriptë të jashtëm, pa gjurmim, pa llogari. Një CSP e rreptë bllokon lidhjet e rrjetit; një service worker e ruan aplikacionin në cache për nisje jashtë linje. Mësimi i probabilitetit llogaritet lokalisht në faqe.

## Licenca

MIT — shihni skedarin LICENSE.

## Autori

Alexandru-Ionuț Chiuță (Alexio).

## Përmbledhje

Një atlas lojërash me zare me një skedar të vetëm, jashtë linje, me 26 zëra; 12 mund të luhen kundër një IA lokale, jo-LLM (Generala, 10000/Farkle, varianti Greed, Perudo, zare gënjeshtarësh klasike, Mia, Craps me zhetonë virtualë, Pig, Big Pig, Chicago, Shut the box, Poker dice) dhe pjesa tjetër janë vetëm në atlas. Zaret përdorin `crypto.getRandomValues` me rejection sampling (seed opsional). Pa rrjet (CSP i rreptë), pa telemetri, jo bixhoz me para reale. Ndërfaqe në 8 gjuhë; tekstet e gjata të rregullave ekzistojnë vetëm në rumanisht dhe anglisht (gjuhët e tjera shfaqin anglisht). IA nuk mashtron. Variantet e shënuara me ⚠ janë përafrime ose zgjedhje shtëpie të dokumentuara. Licenca: MIT (shihni LICENSE).
