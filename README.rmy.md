# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni aktualizarea:** 2026-11-22

Čhiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atlas e zaruvengere ćhelimata thaj e meçurenge mamuj jekh lokalno AI — jekh HTML fișiero, bi internetosko, bi dependenții thaj bi telemetria.

**Live:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Screenshot: jekh ćhelimos e Generalaki ćhelel](screenshot.en.png)

**Neves ande 2.2.0:** *Fișe za printisaripen* ando tab Simulator (exercițiuri generime deterministic dendar jekh număr-seed + nivelo, ćacipnaske arakhle exact, opțional jekh pagină e răspunsurenca; **na verificime didactic**). 

**Neves ande 2.1.0:** jekh *lecția e probabilitatea* ando tab Simulator: jekh exact SVG histogramă e sumake e n zaruvengiri e s fețencar (numărătoare e intregurengiri, testime mamuj brute force), medie, abatere standard, P(suma ≥ v) sar frakție, jekh tabelă thaj jekh paratunipen e 10.000 shutimaske e dikhle thaj exact frekvențenge. Dikh `CHANGELOG.md`.

## So si

Jekh atlas e 26 intrărilen e zaruvengere ćhelimatenge, kotar save **12 si ćhelibaske** mamuj jekh lokalno AI (jekh didactic motor, na jekh modelo e čhibakoro), thaj 14 si **numai ando atlas** (zuvinde, na implementime). Thaj jekh generic simulator e zaruvengo. Sa ćhelel ando browser, dendar jekh `index.html`.

Kado **na si aplicația e jocurenge pe bare ćaćes**: nane ćaće mize, depozite vaj câștiguri. Ando Craps si numai virtuale žetoane.

## Funcții (verificime ando kod thaj ando teste)

- **Zarurya**: `crypto.getRandomValues` e *rejection sampling* (bi modulo bias). Opțional, jekh *seed* (mulberry32) vaš reproducibile ćhelimata — atunči e zarurya si predictibile, thaj e aplicația phenel kodja.
- **Bară SVG zarurya**, e punctencar thaj jekh `aria-label` e valoareasa; e animația e shutimaski respectil `prefers-reduced-motion` thaj jekh comutator ando Setări.
- **Interface ande 8 čhiba** (RO/EN/FR/IT/ES/PT/DE/HU) jekh comutatorosa thaj autodetectare dendar `navigator.languages`; `lang` aktualizime dinamic.
- **Tastatura**: sa e akțiuni si e butoanenca ašunde e Tab/Enter/Space; shortcut-uri vaš zarurya (R = shut, 1–5 = ričar) kaj si nevoia; ținte tactile ≥ 44 px; focus vizibil; mesaje `aria-live`; layout bi horizontalno scroll pe 390 px.
- **Lokale statistici** (câștiguri/pierderi/egale) ando `localStorage`, numai te si; šaj te mekhen khelde andar e Setări.
- **Simulator**: notația `NdM`, `+/−`, konstante (dži ki 1.000.000.000), `d%`, keep/drop highest/lowest (`kh/kl/dh/dl`), limite e 100 zaruvengiri / 1000 fețenge / 12 termenengiri, istoria (e palutne 50 shutimata, ričarde lokal). E exact distribuția si kalkulime numai vaš expresii e rangosa ≤ 400 valori thaj e tikni cena (aver ćhivel pe jekh notă, o tab na si blokime).
- **Analiza ando simulator** (expresii e exact distribuțiasa): probabilitatea query `P(S ≥ / ≤ / = v)` kalkulime andar e exact distribuția (e aproximativo raport 1 : x); jekh buton "Simulează 10.000 shutimata" so paratunel e dikhli medie thaj frekvențe e exactenca; "Kopiaris istoria".
- Korekto **plural** ando mesaje e numerenca (ex. "1 roll" / "2 rolls") ande 8 čhiba.

## Variante

| Varianta | Ćhelibaske? | ⚠ Aproximări / so našti si |
|---|---|---|
| Generala (regule e tiposke "Yahtzee®", jekh Hasbro trademark) | va, 2–4 ćhelenge | ⚠ O nav "Generala" sikavel vi e iberoamerikano ćhelimos, aver punctajesa (scară 20, full house 30, poker 40, generala 50; jekh alag intrare, numai ando atlas). Kathe: punctaj e tiposke Yahtzee, bonus 35 la ≥ 63, bonus 100 numai te "Generala" = 50, oficialno regula e jokeroski (obligatorio). Bi regionale variante. |
| 10000 (Farkle) | va, 2–4 | Nane kanonice regule: preset "classic" (numai 1, 5, trei e jekhe; 4/5/6 e jekhe duplisaren), konfigurabilo prag e intrareske thaj ținta, opțional jekh palutno ture. |
| Greed (varianta) | va | Numai o preset "combinații" (scară 1–6 thaj trin perechi = 1500); kado NA si kanonico regula e "Greed". |
| Perudo (liar's dice) | va, 2–5 | Dokumentime alegeri: palifico numai le ≥ 3 ćhelenca, calza ašundi, te pharavel o raund e 1-encar (jokeri) si zabranime (ćhaj palifico vaj jekh zaro), o xasardo pharavel o aver raund (palal jekh "calza" pharavel kon phendas la). |
| Liar's dice (classic) | va, 2–5 | O minimalo varianta: bi jokeri, bi calza, bi palifico. |
| Mia (Meyer) | va, 2–4 | E regule e khereske si alaga; e varianta "dines o na dikhlo pahar" NA si implementime; anunțuri strict kreskinde; jekh Mia ćaćes kontestime kerel 2 džuvdipe. |
| Craps | va, 1 ćhelno | Pass / Don't pass / Come / Don't come thaj odds e ćaće odds (limite 1×, 2×, 3×, 5×, 10×, 3-4-5×). NA: Place, Field, Hardways, proposition bets; e mize našti te ličaren palpale; e Come odds si off ando come-out; 12 = push pe Don't. |
| Pig | va | — (optimalno AI kalkulime lokal, Pig dži ki 100) |
| Big Pig | va | Varianta: jekh 1 = xasares o ture; dupli 1 = 25; aver dupli = dupli suma. Nane kanonico varianta. |
| Chicago | va, 2–4 | Numai e simpli varianta (11 raunduri, ținta 2–12); bi versii e mizenca. Čisto ćhelimos e bahtako. |
| Shut the box | va, tu mamuj o AI | Jekh raund = jekh ture; 3/5/7 raunduri, e ristune plăci si adunime; e regula "jekh zaro" opțional/obligatorio/ni kana. |
| Poker dice | va, tu mamuj o AI | Mâini 9–A, dži ki 3 shutimata; egalitate rezolvime e tipoha, pale e fețenca e grupurenge; egal = remiză. |
| Argentine Generala, Yacht, Yatzy | numai ando atlas | E valori na si jekhe sursasa; e regule si alaga. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, zarurya netranzitive, zarurya vaš role-playing | numai ando atlas | Rezumate; "Pass the Pigs" našti te simulil bi măsurime probabilități; Barbut si le nesigure regule. |

## AI — so si thaj so na si

Na si jekh modelo e čhibakoro. Si didactic motora, kathe jekh ćaćes zuvindo ando intrare e ćhelimaske:

- **Generala**: exact expectimax pe e 252 multiseturi e zaruvengere thaj e tabele e pale-shutimaske, thaj jekh simplo estimare e "cena e okaziaki" e kategoriake (empiric reglime parametri: medio punctaj ≈ 241,5 pe 300+ ćhelimata AI vs AI; na si optimalno).
- **10000/Greed**: euristika (šansa e Farkleske thaj o așteptato câștig dendar enumerare, ričarel pe fikse praguri). Na si optimalno.
- **Perudo/Liar's dice**: binomiale probabilități dendar peske zarurya + o total număr e zaruvengo + e istoria e licitațiengiri, decizia dendar e așteptata valoare. Ando teste na alegel ni kana "calza".
- **Mia**: simplo euristika; šaj te vorbil e xoxaipen.
- **Pig/Big Pig**: optimalo politika kalkulime ando browser dendar value iteration (nekobor sekunde ko ișto start, jekh progres bară).
- **Shut the box**: exact dinamično programare pe e 512 stări e plăcengiri.
- **Poker dice**: exact politika e tranziție tabelenca.
- **Chicago/Craps**: nane AI vaš decizie (bacht).

**O AI na xoxavel.** Na dikhel e garude zarurya e averenge (Perudo, Mia) thaj na džanel e avutne shutimata. Vaš o Perudo si jekh test so permutil e zarurya e protivnikengere thaj verifikil kaj e decizia e AI-ski ačhel identična. Nane bară e „greutatiake": nane nivelurya.

## Ghid e xasnaritorengo

1. Phare `index.html` (dupli klik vaj andar e pagina Live).
2. Ando **Atlas** dikhes e intrări; e filtre thaj e xutipen kuruvde e lista. "Regule thaj note" phravel pe e intrare.
3. Našav **▶ Ćhel** pe jekh ćhelibaski intrare (vaj alegis andar e tab **Ćhel**), keres e opțiuni thaj našav **Start**.
4. Pe tiro ture: shut (R), alegis e zarurya so ričares (1–5) thaj e kategoria/akțiunea. Jekh mesaj `aria-live` phenel so phirdilo.
5. **Simulator**: ćhiv `2d6+3` thaj našav Shut.
6. **Setări**: animația, seed (opțional), mekhimos e lokale datenge.

Notă: te ruvles e čhiba ando ćhelimos, o ćhelimos kotar akana **počinil pale**.

## Čhiba

E elementi e interfaceske (butoane, mesaje, meniuri, e cine regule e kathe ćhelimaske) si ande sa e 8 čhiba. **E lunge teksturi ando atlas (regule, originile, ⚠ note, e AI zuvindi, e sekția Despre) si numai ando Română thaj English**; ande FR/IT/ES/PT/DE/HU o tekst sikavel pe ando English, marcime `lang="en"`, jekh diskret notă „tekst ando English". Jekh test verifikil e paritatea e i18n cheiengiri thaj e `{…}` substituțiengiri ande 8 čhiba.

## Privatnost thaj rețeaua

- Zero rețea cereri: strict CSP `default-src 'none'`, `script-src` numai dendar sha256 hash (3 inline skripturi), `style-src 'unsafe-inline'` (trebul vaš e stiluri e interfaceske), `img-src data:`, bi `connect-src`. Nane `fetch`, `eval` vaš `innerHTML` (verificime xutipnaha ando livrime fișiero).
- `localStorage` numai andre `try/catch` (čhiba, animația, seed, statistici, e simulatoreski istoria — e palutne 50 shutimata; mekhle khelde andar e Setări); e aplicația kerel buti vi bi leste.
- E dujne eksterne linkuri si numai ando footer/kuntos e paginaki: Buy Me a Coffee thaj GitHub, `rel="noopener"`-sa.
- Bi kont, bi cookies, bi analitika.

## Limite thaj upozorenja

- Na si ćhelimos e bare ćaće mizenca; e žetoane ando Craps si virtuale.
- E komerciale nava (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) si le lengere pačivale; e aplicația na si afilime. E titluri xasnaren e traditionale/generice nava; "Perudo" thaj "Farkle" si ola, ađahar, xasnarde komercial vi katar aver producători (te ričaren len ando titlu si o autoriskoro odlučimos).
- E variante marcime ⚠ si aproximări vaj dokumentime alegeri, na „o oficialno regula".
- Pig: e kalkularea e optimalo politikako len nekobor sekunde pe cine telefoni.
- Na implementime: alternative simboluri vaš daltonizm (e zarurya xasnaren punkte, na kolori, vaš e valoare), jekh modo „sikav e AI-ske zarurya".
- E automatizime teste si ando buti-spațiu e autoreski, na ando paketo (dikh o raport).

## Surse

- Regule e Yahtzee/Generalake (kategorii, bonus 35, bonus 100, oficialno regula e jokeroski): Wikipedia, "Yahtzee" (verificime ande kadi sesiune) thaj e regule publikime katar o producător (andar e yad; na paratunime e oficialno teksteha).
- Optimalo Pig (≈ 53,06% vaš o dujto ćhelno ki 100): o articolo "Optimal Play of the Dice Game Pig" (The UMAP Journal, 2004); e valoare si reproducime amare kalkularea ando teste (ande jekh toleranță e 0,0006).
- Liar's dice / Perudo, Mia, Pig, Craps, Shut the box, Farkle: e respektivne Wikipedia articole thaj e ćhelimatengere regule zuvindimata; e exacte regule si alaga thaj e alese variante si lista opral.
- Craps: e pass-line probabilitatea 244/495 verificime e exact kalkularea thaj simulare; ćaće odds 2:1 / 3:2 / 6:5 (thaj 1:2 / 2:3 / 5:6 vaš "lay") thaj 3-4-5× pe Wikipedia, "Craps".
- Perudo/Dudo (rendo e licitațiengo, 1 sar jokeri, palifico, calza, pharavipen): Wikipedia, "Dudo"; Perudo regule publikime pe rulespal.com.
- Mia: Wikipedia, "Mia (game)" (rendo 31 … 65, 11 … 66, 21; jekh Mia ćaćes kontestime = 2 džuvdipe). Kathe e anunțo trebul te si *strict* maj baro sar o anglune (nekobor surse ašunen "egal vaj maj baro").
- Big Pig (jekh 1 = xasares o ture, dupli 1 = 25, aver dupli = dupli suma): jekh didactic zuvindipen xasnardo ando kursuri e programarengere; nane kanonico regula.
- Iberoamericano Generala (valori anle ando atlas): Wikipedia, "Generala".
- Nezavisimo audit: e regule opral phirde pale e dujto agent;.

## Te phirel lokal

Na trebul build, server vaš instalare: phare `index.html` ande jekh moderno browser.

## Istoria / Changelog

### 1.2.8 — 2026-10-23
- Magyar: o mesaj "Liar’s dice" akana sikavel sode džuvdipe xasaren pe (sa phenelas jekh).
- Lokalo stare: jekh non-finite maj lačho rezultat ande jekh ričardo/importime kopia si cititno sar 0.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: e ričarde stare (čhiba, animația, seed, statistici, istoria e shutimatengiri) akana ričarel pe tale `zaruri-fara-frontiere.state`; o purano `zff` ključ si migrime automatično ko start (vi palal importo e puraneskere .fff.json backup-eski), aj e egzistente statistici thaj istoria ačhen.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: tactile ținte thaj minimo teksturesko baripen

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterații, protecția anti-clickjacking.

### 1.2.3 — 2026-10-22
- Sa e aver numai-English kartiengere podtitluri (Poker dice, Greed (variant), Liar’s dice (classic), Non-transitive dice, Generala (Argentine), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) si akana ando čhibako dicționar vaš sa e 8 čhiba.

### 1.2.2 — 2026-10-22
- Lokalizime e numai-English kartiengere etikete "Generala (five-dice game)" thaj "Role-playing dice (d4–d100)" ande sa e 8 čhiba; o English UI akana sikavel English kartiengere titluri.

### 1.1.0 — 2026-10-14
- Backup thaj etichetare e datenge (fff-kit).

### 12 oktombro 2026 — versia 1.0.0
- 1.0.0 — 2026-10-12: e versia thaj e data e palutne aktualizarea si sikade ando aplicația

### 11 oktombro 2026 (e trito pass)
- Simulator: o detaliro rezultat si bi dujeneskoro (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; e konstante na sikavena pe maj ni sar "= 2"); e shutimatengiri istoria ričarel pe lokal maškar sesiuni (e palutne 50, validime ando čitipen, mekhle khelde andar e Setări → datele). CSP: hash-uri pale kalkulime.

### 11 oktombro 2026 (o dujto pass)
- Simulator: probabilitatea `P(S ≥/≤/= v)` andar e exact distribuția, simulare e 10.000 shutimatengiri e dikhle/exact paratunipnaha, kopiarimos e istoriako (neve teksturi ande 7 čhiba); e distribuțiengere titluri mutime pe `h3` (korekto rendo e titlurengo); CSP: hash-uri pale kalkulime.

### 11 oktombro 2026
- Accesibilitate: o Buy Me a Coffee support widget akana si le landmark rola (`complementary`); axe-core phenel 0 violări pe 1280 thaj 360 px. E skripturi thaj e CSP hash-uri na sas ruvde.

## Statusi

Stabil, versia 2.2.0 (2026-10-27). 12 ćhelimata si ćhelibaske mamuj o lokalo AI thaj 14 si numai ando atlas; o simulator del exacte distribuții thaj probabilitatea query, thaj e lecția e probabilitatiaki ćhinel len sar histogramă, thaj e printisaribaske fișe (na verificime didactic) si generime dendar jekh seed. Jekh unificime lokalo multiplayer modo si planuime, na implementime. Ruvdimata: `CHANGELOG.md`.

## Bi internetosko

Jekh fișiero, `index.html`: bi CDN, bi eksterne fonturi vaš skripturi, bi pogonipen, bi konturi. Jekh strict CSP phandel e rețeako zumavipen; jekh service worker ričarel e aplicația vaš e bi internetoski start. E lecția e probabilitatiaki si kalkulime lokal ando pagina.

## Licenca

MIT — dikh o fișiero LICENSE.

## Autori

Alexandru-Ionuț Chiuță (Alexio).

## Rezumat

Jekh atlas e zaruvengere ćhelimatenge ande jekh fișiero, bi internetosko, e 26 intrărenca; 12 si ćhelibaske mamuj jekh lokalno AI, na-LLM (Generala, 10000/Farkle, Greed variant, Perudo, classic Liar's dice, Mia, Craps e virtuale žetoanenca, Pig, Big Pig, Chicago, Shut the box, Poker dice) thaj e aver si numai ando atlas. E zarurya xasnaren `crypto.getRandomValues` e rejection sampling (opțional seed). Bi rețea (strict CSP), bi telemetria, na ćhelimos e bare ćaće mizenca. UI ande 8 čhiba; e lunge regulenge teksturi si numai ando Română thaj English (e aver čhiba sikaven English). O AI na xoxavel. E variante marcime ⚠ si aproximări vaj dokumentime khereske alegeri. Licenca: MIT (dikh LICENSE).
