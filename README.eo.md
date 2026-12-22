# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 22 novembro 2026

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlaso de ludoj per ĵetkuboj kaj matĉoj kontraŭ loka artefarita inteligento — unu sola HTML-dosiero, senrete, sen dependecoj kaj sen telemetrio.

**Live:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Ekrankopio: partio de Generala survoje](screenshot.en.png)

**Nova en 2.2.0:** *Printeblaj laborfolioj* en la langeto Simulator (ekzercoj generitaj determinisme el startnombro (seed) + nivelo, respondoj kalkulitaj precize, laŭvola paĝo kun respondoklavo; **didaktike nekontrolitaj**). 

**Nova en 2.1.0:** *leciono pri probablo* en la langeto Simulator: preciza SVG-histogramo de la sumo de n ĵetkuboj kun s facoj (entjera kalkulado, testita kontraŭ krudforto), meznombro, norma devio, P(sumo ≥ v) kiel frakcio, tabelo, kaj komparo de observitaj kaj precizaj frekvencoj sur 10 000 ĵetoj. Vidu `CHANGELOG.md`.

## Kio ĝi estas

Atlaso kun 26 eroj pri ĵetkubaj ludoj, el kiuj **12 estas ludeblaj** kontraŭ loka artefarita inteligento (didaktika motoro, ne lingva modelo) kaj 14 estas **nur en la atlaso** (priskribitaj, ne realigitaj). Plie ĝenerala simulilo de ĵetkuboj. Ĉio funkcias en la retumilo, el unu sola `index.html`.

Ĉi tio **ne** estas aplikaĵo pri hazardludo kun reala mono: ne ekzistas realaj vetoj, enpagoj aŭ gajnoj. Craps uzas nur virtualajn ĵetonojn.

## Funkcioj (kontrolitaj en la kodo kaj en testoj)

- **Ĵetkuboj**: `crypto.getRandomValues` kun *rejection sampling* (sen modula biaso). Laŭvole, *seed* (mulberry32) por reprodukteblaj ludoj — tiam la ĵetkuboj estas antaŭvideblaj, kaj la aplikaĵo diras tion.
- **Grandaj SVG-ĵetkuboj**, kun punktoj kaj `aria-label` kun la valoro; la ĵeta animacio respektas `prefers-reduced-motion` kaj ŝaltilon en Agordoj.
- **Interfaco en 8 lingvoj** (RO/EN/FR/IT/ES/PT/DE/HU) kun ŝaltilo kaj aŭtomata detekto el `navigator.languages`; `lang` ĝisdatiĝas dinamike.
- **Klavaro**: ĉiuj agoj havas butonojn atingeblajn per Tab/Enter/Space; fulmklavoj por ĵetkuboj (R = ĵeti, 1–5 = teni) kie aplikeble; tuŝceloj ≥ 44 px; videbla fokuso; mesaĝoj `aria-live`; aranĝo sen horizontala ruliĝo ĉe 390 px.
- **Lokaj statistikoj** (venkoj/malvenkoj/egalaĵoj) en `localStorage`, nur se ĝi disponeblas; ili forigeblas el Agordoj.
- **Simulilo**: notacio `NdM`, `+/−`, konstantoj (ĝis 1 000 000 000), `d%`, teni/forĵeti plej altajn/plej malaltajn (`kh/kl/dh/dl`), limoj de 100 ĵetkuboj / 1000 facoj / 12 termoj, historio (la lastaj 50 ĵetoj, konservitaj loke). La preciza distribuo estas kalkulata nur por esprimoj kun amplekso ≤ 400 valoroj kaj malalta kosto (alie montriĝas noto, la langeto ne blokiĝas).
- **Analizo en la simulilo** (esprimoj kun preciza distribuo): probabla demando `P(S ≥ / ≤ / = v)` kalkulita el la preciza distribuo (kun proksimuma proporcio 1 : x); butono "Simuli 10 000 ĵetojn" kiu komparas la observitan meznombron kaj frekvencojn kun la precizaj; "Kopii historion".
- Ĝusta **pluralo** en mesaĝoj kun nombroj (ekz. "1 ĵeto" / "2 ĵetoj") en la 8 lingvoj.

## Variantoj

| Varianto | Ĉu ludebla? | ⚠ Proksimumoj / kio mankas |
|---|---|---|
| Generala (reguloj de speco "Yahtzee®", varmarko de Hasbro) | jes, 2–4 ludantoj | ⚠ La nomo "Generala" signifas ankaŭ la iberamerikan ludon, kun alia poentado (vico 20, plena domo 30, pokero 40, generala 50; aparta ero, nur en la atlaso). Ĉi tie: poentado de speco Yahtzee, bonuso 35 ĉe ≥ 63, bonuso 100 nur se "Generala" = 50, oficiala ĵokera regulo (deviga). Neniuj regionaj variantoj. |
| 10000 (Farkle) | jes, 2–4 | Ne ekzistas kanonaj reguloj: "klasika" antaŭagordo (nur 1-oj, 5-oj, trioj; kvaropoj/kvinopoj/sesopoj duobligas), agordebla enira sojlo kaj celo, laŭvola fina ĵeto. |
| Greed (varianto) | jes | Nur la antaŭagordo "kombinoj" (vico 1–6 kaj tri paroj = 1500); ĉi tio NE estas kanona regulo de "Greed". |
| Perudo (ĵetkuboj de mensogantoj) | jes, 2–5 | Dokumentitaj elektoj: palifico nur kun ≥ 3 ludantoj, calza permesita, malfermo de raŭndo per 1-oj (ĵokeroj) malpermesita (krom palifico aŭ unu sola ĵetkubo), la malgajninto malfermas la sekvan raŭndon (post "calza" malfermas tiu, kiu ĝin vokis). |
| Ĵetkuboj de mensogantoj (klasika) | jes, 2–5 | La minimuma varianto: neniuj ĵokeroj, neniu calza, neniu palifico. |
| Mia (Meyer) | jes, 2–4 | Domaj reguloj varias; la varianto "vi pasigas la nevidatan pokalon" NE estas realigita; anoncoj severe kreskantaj; ĝuste defiita Mia kostas 2 vivojn. |
| Craps | jes, 1 ludanto | Pass / Don't pass / Come / Don't come kaj odds laŭ veraj kvotoj (limoj 1×, 2×, 3×, 5×, 10×, 3-4-5×). NE: Place, Field, Hardways, proposition-vetoj; vetoj ne povas esti reprenitaj; odds de Come estas malŝaltitaj en la come-out; 12 = push ĉe Don't. |
| Pig | jes | — (optimuma AI kalkulita loke, Pig ĝis 100) |
| Big Pig | jes | Varianto: unu sola 1 = vi perdas la vicon; duopa 1 = 25; aliaj duopoj = duoblo de la sumo. Ne ekzistas kanona varianto. |
| Chicago | jes, 2–4 | Nur la simpla varianto (11 raŭndoj, celo 2–12); neniuj versioj kun vetoj. Pura hazardludo. |
| Shut the box | jes, vi kontraŭ la AI | Unu raŭndo = unu vico; 3/5/7 raŭndoj, la restantaj tabuletoj estas sumataj; la regulo "unu ĵetkubo" laŭvola/deviga/neniam. |
| Poker dice | jes, vi kontraŭ la AI | Manoj 9–A, ĝis 3 ĵetoj; egalaĵo decidiĝas laŭ speco, poste laŭ la facoj de la grupoj; egale = egalaĵo. |
| Argentina Generala, Yacht, Yatzy | nur en la atlaso | Valoroj ne havas unu solan fonton; la reguloj varias. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, netransitivaj ĵetkuboj, rolludaj ĵetkuboj | nur en la atlaso | Resumoj; "Pass the Pigs" ne simuleblas sen mezuritaj probabloj; Barbut havas necertajn regulojn. |

## AI — kio ĝi estas kaj kio ĝi ne estas

Ĝi ne estas lingva modelo. Ili estas didaktikaj motoroj, ĉiu honeste priskribita en la ero de la ludo:

- **Generala**: preciza expectimax super la 252 multaroj de ĵetkuboj kaj la tabeloj de reĵetado, plie simpla takso de la "okazaĵa kosto" de la kategorio (empirie agorditaj parametroj: averaĝa poentaro ≈ 241,5 en pli ol 300 ludoj AI kontraŭ AI; ĝi ne estas optimuma).
- **10000/Greed**: heŭristiko (la ŝanco de Farkle kaj la atendata gajno per enumerado, bankas ĉe fiksaj sojloj). Ĝi ne estas optimuma.
- **Perudo/Ĵetkuboj de mensogantoj**: binomaj probabloj el siaj propraj ĵetkuboj + la tuta nombro de ĵetkuboj + la historio de proponoj, decido laŭ atendata valoro. En testoj ĝi neniam elektas "calza".
- **Mia**: simpla heŭristiko; ĝi povas mensogi.
- **Pig/Big Pig**: optimuma strategio kalkulita en la retumilo per valoriterado (kelkaj sekundoj ĉe la unua starto, kun progresstrio).
- **Shut the box**: preciza dinamika programado super la 512 statoj de la tabuletoj.
- **Poker dice**: preciza strategio per transiraj tabeloj.
- **Chicago/Craps**: neniu decida AI (ŝanco).

**La AI ne trompas.** Ĝi ne vidas la kaŝitajn ĵetkubojn de aliaj (Perudo, Mia) kaj ne konas estontajn ĵetojn. Por Perudo ekzistas testo, kiu permutas la ĵetkubojn de la kontraŭuloj kaj kontrolas, ke la decido de la AI restas identa. Ne ekzistas "malfacileca" strio: ne ekzistas niveloj.

## Uzogvidilo

1. Malfermu `index.html` (duobla klako aŭ el la paĝo Live).
2. En **Atlas** vi foliumas la erojn; la filtriloj kaj la serĉo mallarĝigas la liston. "Reguloj kaj notoj" malfermiĝas ĉe la ero.
3. Premu **▶ Ludi** ĉe ludebla ero (aŭ elektu el la langeto **Ludi**), starigu la opciojn kaj premu **Starti**.
4. En via vico: ĵetu (R), elektu la ĵetkubojn por teni (1–5) kaj la kategorion/agon. Mesaĝo `aria-live` anoncas kio okazis.
5. **Simulator**: tajpu `2d6+3` kaj premu Ĵeti.
6. **Agordoj**: animacio, seed (laŭvole), forigo de lokaj datumoj.

Noto: ŝanĝo de lingvo dum ludo **restartigas** la nunan ludon.

## Lingvoj

La interfacaj elementoj (butonoj, mesaĝoj, menuoj, la mallongaj reguloj de ĉiu ludo) estas en ĉiuj 8 lingvoj. **La longaj tekstoj en la atlaso (reguloj, originoj, notoj ⚠, priskribo de la AI, sekcio Pri) ekzistas nur en la rumana kaj la angla**; en FR/IT/ES/PT/DE/HU la teksto montriĝas en la angla, markita `lang="en"`, kun diskreta noto "teksto en la angla". Testo kontrolas la egalecon de la i18n-ŝlosiloj kaj de la anstataŭigoj `{…}` tra la 8 lingvoj.

## Privateco kaj reto

- Nul retaj petoj: strikta CSP `default-src 'none'`, `script-src` nur per sha256-haŝo (3 enliniaj skriptoj), `style-src 'unsafe-inline'` (necesa por stiloj agorditaj de la interfaco), `img-src data:`, neniu `connect-src`. Ne ekzistas `fetch`, `eval` aŭ `innerHTML` (kontrolite per serĉo en la liverita dosiero).
- `localStorage` nur ene de `try/catch` (lingvo, animacio, seed, statistikoj, historio de la simulilo — la lastaj 50 ĵetoj; forigita el Agordoj); la aplikaĵo funkcias ankaŭ sen ĝi.
- La solaj eksteraj ligiloj estas en la piedo/angulo de la paĝo: Buy Me a Coffee kaj GitHub, kun `rel="noopener"`.
- Neniu konto, neniuj kuketoj, neniu analizo.

## Limoj kaj avertoj

- Ĝi ne estas hazardludo kun reala mono; la ĵetonoj en Craps estas virtualaj.
- La citataj komercaj nomoj (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) apartenas al siaj posedantoj; la aplikaĵo ne estas aligita al ili. La titoloj uzas tradiciajn/ĝeneralajn nomojn; "Perudo" kaj "Farkle" tamen estas uzataj ankaŭ komerce de aliaj produktantoj (konservi ilin en la titolo estas decido de la aŭtoro).
- Variantoj markitaj per ⚠ estas proksimumoj aŭ dokumentitaj elektoj, ne "la oficiala regulo".
- Pig: la kalkulo de la optimuma strategio daŭras kelkajn sekundojn en malrapidaj telefonoj.
- Ne realigita: alternativaj simboloj por daltonismo (la ĵetkuboj uzas punktojn, ne kolorojn, por la valoro), reĝimo "montri la ĵetkubojn de la AI".
- La aŭtomataj testoj estas en la laborspaco de la aŭtoro, ne en la pakaĵo (vidu la raporton).

## Fontoj

- Reguloj de Yahtzee/Generala (kategorioj, bonuso 35, bonuso 100, oficiala ĵokera regulo): Vikipedio, "Yahtzee" (kontrolita en ĉi tiu seanco) kaj la reguloj publikigitaj de la fabrikanto (el memoro; ne komparitaj kun la oficiala teksto).
- Optimuma Pig (≈ 53,06% por la unua ludanto ĉe 100): la artikolo "Optimal Play of the Dice Game Pig" (The UMAP Journal, 2004); la valoro estis reproduktita per nia propra kalkulo en la testoj (ene de toleremo de 0,0006).
- Ĵetkuboj de mensogantoj / Perudo, Mia, Pig, Craps, Shut the box, Farkle: la respondaj Vikipediaj artikoloj kaj priskriboj de ludreguloj; la precizaj reguloj varias kaj la elektitaj variantoj estas listigitaj supre.
- Craps: la probablo de pass-line 244/495 kontrolita per preciza kalkulo kaj simulado; veraj kvotoj 2:1 / 3:2 / 6:5 (kaj 1:2 / 2:3 / 5:6 por "lay") kaj 3-4-5× laŭ Vikipedio, "Craps".
- Perudo/Dudo (ordo de proponoj, 1-oj kiel ĵokeroj, palifico, calza, malfermo): Vikipedio, "Dudo"; reguloj de Perudo publikigitaj en rulespal.com.
- Mia: Vikipedio, "Mia (game)" (ordo 31 … 65, 11 … 66, 21; ĝuste defiita Mia = 2 vivoj). Ĉi tie la anonco devas esti *severe* pli granda ol la antaŭa (kelkaj fontoj akceptas "egala aŭ pli granda").
- Big Pig (unu sola 1 = vi perdas la vicon, duopa 1 = 25, aliaj duopoj = duoblo de la sumo): didaktika priskribo uzata en programadaj kursoj; ne ekzistas kanona regulo.
- Iberamerika Generala (valoroj citataj en la atlaso): Vikipedio, "Generala".
- Sendependa kontrolo: la supraj reguloj estis relegitaj de dua agento;.

## Loka ruligo

Ĝi bezonas nek konstruadon, nek servilon, nek instaladon: malfermu `index.html` en moderna retumilo.

## Historio / Changelog

### 1.2.8 — 2026-10-23
- Hungara: la mesaĝo de "Liar’s dice" nun montras kiom da vivoj estas perditaj (ĝi ĉiam diris unu).
- Loka stato: nefinia plej bona poentaro en konservita/importita kopio estas legata kiel 0.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: la konservita stato (lingvo, animacio, seed, statistikoj, historio de ĵetoj) nun estas konservata sub `zaruri-fara-frontiere.state`; la malnova ŝlosilo `zff` migras aŭtomate je la starto (ankaŭ post importo de malnova rezerva kopio .fff.json), tiel ke ekzistantaj statistikoj kaj historio estas konservitaj.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.2.3 — 2026-10-22
- Ĉiuj ceteraj nur-anglaj subtitoloj de kartoj (Poker dice, Greed (variant), Liar’s dice (classic), Non-transitive dice, Generala (Argentine), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) nun estas en la lingva vortaro por ĉiuj 8 lingvoj.

### 1.2.2 — 2026-10-22
- Lokalizitaj la nur-anglaj kartetikedoj "Generala (five-dice game)" kaj "Role-playing dice (d4–d100)" en ĉiuj 8 lingvoj; la angla interfaco nun montras anglajn kartotitolojn.

### 1.1.0 — 2026-10-14
- Rezerva kopio kaj etikedado de datumoj (fff-kit).

### 12 oktobro 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo montriĝas en la aplikaĵo

### 11 oktobro 2026 (tria trairo)
- Simulilo: la detala rezulto estas senambigua (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; konstantoj ne plu aperas kiel "= 2"); la historio de ĵetoj estas konservata loke inter seancoj (la lastaj 50, validigitaj dum legado, forigitaj el Agordoj → datumoj). CSP: haŝoj rekalkulitaj.

### 11 oktobro 2026 (dua trairo)
- Simulilo: probablo `P(S ≥/≤/= v)` el la preciza distribuo, simulado de 10 000 ĵetoj kun komparo observite/precize, kopio de historio (novaj tekstoj en 7 lingvoj); la titoloj de distribuo translokiĝis al `h3` (ĝusta ordo de titoloj); CSP: haŝoj rekalkulitaj.

### 11 oktobro 2026
- Alirebleco: la subtena fenestraĵo Buy Me a Coffee nun havas orientigan rolon (`complementary`); axe-core raportas 0 malobservojn ĉe 1280 kaj 360 px. La skriptoj kaj la CSP-haŝoj ne estis modifitaj.

## Stato

Stabila, versio 2.2.0 (2026-10-27). 12 ludoj estas ludeblaj kontraŭ la loka AI kaj 14 estas nur en la atlaso; la simulilo donas precizajn distribuojn kaj probablajn demandojn, la leciono pri probablo desegnas ilin kiel histogramon, kaj printeblaj laborfolioj (didaktike nekontrolitaj) estas generataj el seed. Unuigita loka plurludanta reĝimo estas planita, ne realigita. Ŝanĝoj: `CHANGELOG.md`.

## Senrete

Unu sola dosiero, `index.html`: neniu CDN, neniuj eksteraj tiparoj aŭ skriptoj, neniu spurado, neniuj kontoj. Strikta CSP blokas retajn konektojn; service worker kaŝmemoras la aplikaĵon por senreta starto. La leciono pri probablo estas kalkulata loke en la paĝo.

## Licenco

MIT — vidu la dosieron LICENSE.

## Aŭtoro

Alexandru-Ionuț Chiuță (Alexio).

## Resumo

Unudosiera, senreta atlaso de ĵetkubaj ludoj kun 26 eroj; 12 estas ludeblaj kontraŭ loka, ne-LLM AI (Generala, 10000/Farkle, varianto Greed, Perudo, klasikaj ĵetkuboj de mensogantoj, Mia, Craps kun virtualaj ĵetonoj, Pig, Big Pig, Chicago, Shut the box, Poker dice) kaj la ceteraj estas nur en la atlaso. Ĵetkuboj uzas `crypto.getRandomValues` kun rejection sampling (laŭvola seed). Neniu reto (strikta CSP), neniu telemetrio, ne hazardludo kun reala mono. Interfaco en 8 lingvoj; longaj reguloj ekzistas nur en la rumana kaj la angla (aliaj lingvoj montras la anglan). La AI ne trompas. Variantoj markitaj per ⚠ estas proksimumoj aŭ dokumentitaj domaj elektoj. Licenco: MIT (vidu LICENSE).
