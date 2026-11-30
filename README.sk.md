# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas hier s kockami a zápasov proti lokálnej umelej inteligencii — jeden súbor HTML, offline, bez závislostí a bez telemetrie.

**Naživo:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Snímka obrazovky: prebiehajúca partia hry Generala](screenshot.en.png)

**Novinka vo verzii 2.2.0:** *Tlačiteľné pracovné listy* na karte Simulátor (úlohy sa generujú deterministicky z čísla seed a úrovne, odpovede sa počítajú presne, s voliteľnou stranou s riešeniami; **didakticky neoverené**). 

**Novinka vo verzii 2.1.0:** *Lekcia pravdepodobnosti* na karte Simulátor: presný SVG histogram súčtu n kociek so s stranami (celočíselné počítanie, testované voči úplnému prehľadávaniu), stredná hodnota, smerodajná odchýlka, P(súčet ≥ v) ako zlomok, tabuľka a porovnanie pozorovaných a presných frekvencií pri 10 000 hodoch. Pozri `CHANGELOG.md`.

## Čo to je

Atlas 26 záznamov o hrách s kockami, z ktorých **12 je hrateľných** proti lokálnej umelej inteligencii (didaktický algoritmus, nie jazykový model) a 14 je **iba v atlase** (opísané, neimplementované). K tomu všeobecný simulátor kociek. Všetko beží v prehliadači z jediného súboru `index.html`.

Toto **nie je aplikácia na hazardné hry o skutočné peniaze**: nie sú tu skutočné stávky, vklady ani výhry. Craps používa iba virtuálne žetóny.

## Funkcie (overené v kóde a v testoch)

- **Kocky**: `crypto.getRandomValues` s *odmietacím vzorkovaním* (rejection sampling), bez skreslenia modulom. Voliteľne *seed* (mulberry32) pre reprodukovateľné partie — vtedy sú kocky predvídateľné a aplikácia to uvádza.
- **Veľké SVG kocky** s bodkami a `aria-label` s hodnotou; animácia hodu rešpektuje `prefers-reduced-motion` a prepínač v Nastaveniach.
- **Rozhranie v 8 jazykoch** (RO/EN/FR/IT/ES/PT/DE/HU) s prepínačom a automatickým rozpoznaním z `navigator.languages`; `lang` sa aktualizuje dynamicky.
- **Klávesnica**: všetky akcie majú tlačidlá dostupné cez Tab/Enter/Space; skratky pre kocky (R = hod, 1–5 = ponechať) tam, kde je to vhodné; dotykové plochy ≥ 44 px; viditeľné zameranie; správy `aria-live`; rozloženie bez vodorovného posúvania pri 390 px.
- **Lokálne štatistiky** (výhry/prehry/remízy) v `localStorage`, iba ak je dostupné; dajú sa vymazať v Nastaveniach.
- **Simulátor**: zápis `NdM`, `+/−`, konštanty (do 1 000 000 000), `d%`, ponechať/zahodiť najvyššie/najnižšie (`kh/kl/dh/dl`), limity 100 kociek / 1000 strán / 12 členov, história (posledných 50 hodov, uchovaná lokálne). Presné rozdelenie sa počíta iba pre výrazy s rozsahom ≤ 400 hodnôt a nízkou náročnosťou (inak sa zobrazí poznámka, karta sa neblokuje).
- **Analýza v simulátore** (výrazy s presným rozdelením): dopyt na pravdepodobnosť `P(S ≥ / ≤ / = v)` vypočítaný z presného rozdelenia (s približným pomerom 1 : x); tlačidlo „Simulovať 10 000 hodov“, ktoré porovnáva pozorovaný priemer a frekvencie s presnými; „Kopírovať históriu“.
- Správne **skloňovanie podľa počtu** v správach s číslami (napr. „1 hod“ / „2 hody“) v 8 jazykoch.

## Varianty

| Variant | Hrateľný? | ⚠ Aproximácie / čo chýba |
|---|---|---|
| Generala (pravidlá typu „Yahtzee®“, ochranná známka firmy Hasbro) | áno, 2–4 hráči | ⚠ Názov „Generala“ označuje aj iberoamerickú hru s iným bodovaním (postupka 20, full house 30, poker 40, generala 50; samostatný záznam, iba v atlase). Tu: bodovanie typu Yahtzee, bonus 35 pri ≥ 63, bonus 100 iba ak „Generala“ = 50, oficiálne pravidlo žolíka (povinné). Žiadne regionálne varianty. |
| 10000 (Farkle) | áno, 2–4 | Neexistujú kanonické pravidlá: „klasické“ predvoľby (iba jednotky, päťky, trojice; 4/5/6 rovnakých zdvojnásobuje), konfigurovateľný vstupný prah a cieľ, voliteľné záverečné kolo. |
| Greed (variant) | áno | Iba predvoľba „kombinácie“ (postupka 1–6 a tri páry = 1500); toto NIE JE kanonické pravidlo „Greed“. |
| Perudo (klamárske kocky) | áno, 2–5 | Zdokumentované voľby: palifico iba pri ≥ 3 hráčoch, calza povolená, otvorenie kola jednotkami (žolíkmi) zakázané (okrem palifica alebo jedinej kocky), porazený otvára ďalšie kolo (po „calza“ otvára ten, kto ju vyhlásil). |
| Klamárske kocky (klasické) | áno, 2–5 | Minimálny variant: bez žolíkov, bez calzy, bez palifica. |
| Mia (Meyer) | áno, 2–4 | Domáce pravidlá sa líšia; variant „posúvaš neotvorený téglik“ NIE JE implementovaný; oznámenia musia striktne rásť; oprávnene spochybnená Mia stojí 2 životy. |
| Craps | áno, 1 hráč | Pass / Don't pass / Come / Don't come a stávky s kurzom (odds) podľa skutočných šancí (limity 1×, 2×, 3×, 5×, 10×, 3-4-5×). NIE: Place, Field, Hardways, propozičné stávky; stávky sa nedajú stiahnuť; Come odds sú pri come-out vypnuté; 12 = remíza pri Don't. |
| Pig | áno | — (optimálna umelá inteligencia vypočítaná lokálne, Pig do 100) |
| Big Pig | áno | Variant: jediná jednotka = strácaš kolo; dvojitá jednotka = 25; ostatné dvojice = dvojnásobok súčtu. Neexistuje kanonický variant. |
| Chicago | áno, 2–4 | Iba jednoduchý variant (11 kôl, cieľ 2–12); bez verzií so stávkami. Čistá hra náhody. |
| Shut the box | áno, ty proti umelej inteligencii | Runda = jedno kolo; 3/5/7 rúnd, zostávajúce dlaždice sa sčítajú; pravidlo „jednej kocky“ voliteľné/povinné/nikdy. |
| Poker dice | áno, ty proti umelej inteligencii | Kombinácie 9–A, až 3 hody; rozhodnutie remízy podľa typu, potom podľa strán skupín; rovnosť = remíza. |
| Argentine Generala, Yacht, Yatzy | iba v atlase | Hodnoty nie sú jednoznačne doložené zdrojmi; pravidlá sa líšia. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, netranzitívne kocky, kocky na hranie rolí | iba v atlase | Zhrnutia; „Pass the Pigs“ sa nedá simulovať bez nameraných pravdepodobností; Barbut má neisté pravidlá. |

## Umelá inteligencia — čo to je a čo nie

Nie je to jazykový model. Sú to didaktické algoritmy, každý čestne opísaný v zázname hry:

- **Generala**: presný expectimax nad 252 multimnožinami kociek a tabuľkami opakovaných hodov, plus jednoduchý odhad „nákladov obetovanej príležitosti“ kategórie (empiricky naladené parametre: priemerné skóre ≈ 241,5 v 300+ partiách UI proti UI; nie je optimálne).
- **10000/Greed**: heuristika (šanca na Farkle a očakávaný zisk enumeráciou, ukladá pri pevných prahoch). Nie je optimálna.
- **Perudo/Klamárske kocky**: binomické pravdepodobnosti z vlastných kociek + celkový počet kociek + história ponúk, rozhodnutie podľa očakávanej hodnoty. V testoch nikdy nevolí „calza“.
- **Mia**: jednoduchá heuristika; vie klamať.
- **Pig/Big Pig**: optimálna stratégia vypočítaná v prehliadači iteráciou hodnôt (niekoľko sekúnd pri prvom spustení, s ukazovateľom priebehu).
- **Shut the box**: presné dynamické programovanie nad 512 stavmi dlaždíc.
- **Poker dice**: presná stratégia cez tabuľky prechodov.
- **Chicago/Craps**: žiadna rozhodovacia UI (šťastie).

**Umelá inteligencia nepodvádza.** Nevidí skryté kocky ostatných (Perudo, Mia) a nepozná budúce hody. Pre Perudo existuje test, ktorý permutuje kocky súperov a kontroluje, že rozhodnutie UI zostane rovnaké. Neexistuje lišta „obtiažnosť“: nie sú tu úrovne.

## Používateľská príručka

1. Otvorte `index.html` (dvojitým kliknutím alebo zo stránky Naživo).
2. V **Atlase** prehliadate záznamy; filtre a vyhľadávanie zužujú zoznam. „Pravidlá a poznámky“ sa otvoria pri zázname.
3. Stlačte **▶ Hrať** pri hrateľnom zázname (alebo vyberte z karty **Hrať**), nastavte voľby a stlačte **Štart**.
4. Na vašom ťahu: hoďte (R), vyberte kocky na ponechanie (1–5) a kategóriu/akciu. Správa `aria-live` oznámi, čo sa stalo.
5. **Simulátor**: napíšte `2d6+3` a stlačte Hodiť.
6. **Nastavenia**: animácia, seed (voliteľné), vymazanie lokálnych údajov.

Poznámka: zmena jazyka počas hry **reštartuje** aktuálnu hru.

## Jazyky

Prvky rozhrania (tlačidlá, správy, ponuky, stručné pravidlá každej hry) sú vo všetkých 8 jazykoch. **Dlhé texty v atlase (pravidlá, pôvod, poznámky ⚠, opis umelej inteligencie, sekcia O aplikácii) existujú iba v rumunčine a angličtine**; vo FR/IT/ES/PT/DE/HU sa text zobrazuje v angličtine, označený `lang="en"`, s nenápadnou poznámkou „text v angličtine“. Test kontroluje zhodu kľúčov i18n a substitúcií `{…}` vo všetkých 8 jazykoch.

## Súkromie a sieť

- Nula sieťových požiadaviek: prísne CSP `default-src 'none'`, `script-src` iba cez hash sha256 (3 vložené skripty), `style-src 'unsafe-inline'` (potrebné pre štýly nastavované z rozhrania), `img-src data:`, bez `connect-src`. Nie je tu `fetch`, `eval` ani `innerHTML` (overené vyhľadávaním v dodanom súbore).
- `localStorage` iba v rámci `try/catch` (jazyk, animácia, seed, štatistiky, história simulátora — posledných 50 hodov; maže sa v Nastaveniach); aplikácia funguje aj bez neho.
- Jediné externé odkazy sú v päte/rohu stránky: Buy Me a Coffee a GitHub, s `rel="noopener"`.
- Bez účtu, bez cookies, bez analytiky.

## Obmedzenia a upozornenia

- Nie je to hazardná hra o skutočné peniaze; žetóny v Crapse sú virtuálne.
- Uvedené obchodné názvy (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) patria ich vlastníkom; aplikácia s nimi nie je nijako spojená. Názvy používajú tradičné/všeobecné pomenovania; „Perudo“ a „Farkle“ však komerčne používajú aj iní výrobcovia (ponechanie v názve je rozhodnutie autora).
- Varianty označené ⚠ sú aproximácie alebo zdokumentované voľby, nie „oficiálne pravidlo“.
- Pig: výpočet optimálnej stratégie trvá na pomalých telefónoch niekoľko sekúnd.
- Neimplementované: alternatívne symboly pre farbosleposť (kocky používajú bodky, nie farby, na vyjadrenie hodnoty), režim „zobraziť kocky UI“.
- Automatizované testy sú v pracovnom priestore autora, nie v balíku (pozri správu).

## Zdroje

- Pravidlá Yahtzee/Generala (kategórie, bonus 35, bonus 100, oficiálne pravidlo žolíka): Wikipedia, „Yahtzee“ (overené v tejto relácii) a pravidlá zverejnené výrobcom (z pamäti; neporovnané s oficiálnym textom).
- Optimálny Pig (≈ 53,06 % pre prvého hráča pri 100): práca „Optimal Play of the Dice Game Pig“ (The UMAP Journal, 2004); hodnota bola reprodukovaná vlastným výpočtom v testoch (v rámci tolerancie 0,0006).
- Klamárske kocky / Perudo, Mia, Pig, Craps, Shut the box, Farkle: príslušné články na Wikipedii a opisy pravidiel hier; presné pravidlá sa líšia a zvolené varianty sú uvedené vyššie.
- Craps: pravdepodobnosť pass-line 244/495 overená presným výpočtom a simuláciou; skutočné kurzy 2:1 / 3:2 / 6:5 (a 1:2 / 2:3 / 5:6 pre „lay“) a 3-4-5× podľa Wikipedie, „Craps“.
- Perudo/Dudo (poradie ponúk, jednotky ako žolíky, palifico, calza, otvorenie): Wikipedia, „Dudo“; pravidlá Perudo zverejnené na rulespal.com.
- Mia: Wikipedia, „Mia (game)“ (poradie 31 … 65, 11 … 66, 21; oprávnene spochybnená Mia = 2 životy). Tu musí byť oznámenie *striktne* väčšie ako predchádzajúce (niektoré zdroje akceptujú „rovné alebo väčšie“).
- Big Pig (jediná jednotka = strácaš kolo, dvojitá jednotka = 25, ostatné dvojice = dvojnásobok súčtu): didaktický opis používaný na kurzoch programovania; neexistuje kanonické pravidlo.
- Iberoamerická Generala (hodnoty citované v atlase): Wikipedia, „Generala“.
- Nezávislý audit: vyššie uvedené pravidlá znova prečítal druhý agent;.

## Lokálne spustenie

Nepotrebuje zostavenie, server ani inštaláciu: otvorte `index.html` v modernom prehliadači.

## História / Zoznam zmien

### 1.2.8 — 2026-10-23
- Maďarčina: správa „Klamárske kocky“ teraz zobrazuje, koľko životov sa stráca (predtým vždy uvádzala jeden).
- Lokálny stav: nekonečné najlepšie skóre v uloženej/importovanej kópii sa číta ako 0.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: uložený stav (jazyk, animácia, seed, štatistiky, história hodov) sa teraz ukladá pod `zaruri-fara-frontiere.state`; starý kľúč `zff` sa pri štarte automaticky migruje (aj po importe starej zálohy .fff.json), takže existujúce štatistiky a história sa zachovajú.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.3 — 2026-10-22
- Všetky zostávajúce podtitulky kariet iba v angličtine (Poker dice, Greed (variant), Klamárske kocky (klasické), Netranzitívne kocky, Generala (argentínska), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) sú teraz v slovníku jazykov pre všetkých 8 jazykov.

### 1.2.2 — 2026-10-22
- Lokalizované popisky kariet iba v angličtine „Generala (five-dice game)“ a „Role-playing dice (d4–d100)“ vo všetkých 8 jazykoch; anglické rozhranie teraz zobrazuje anglické názvy kariet.

### 1.1.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 12. október 2026 — verzia 1.0.0
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. október 2026 (tretí prechod)
- Simulátor: podrobný výsledok je jednoznačný (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; konštanty sa už nezobrazujú ako „= 2“); história hodov sa uchováva lokálne medzi reláciami (posledných 50, overená pri čítaní, maže sa v Nastaveniach → údaje). CSP: hashe prepočítané.

### 11. október 2026 (druhý prechod)
- Simulátor: pravdepodobnosť `P(S ≥/≤/= v)` z presného rozdelenia, simulácia 10 000 hodov s porovnaním pozorované/presné, kopírovanie histórie (nové texty v 7 jazykoch); nadpisy rozdelení presunuté na `h3` (správne poradie nadpisov); CSP: hashe prepočítané.

### 11. október 2026
- Prístupnosť: podporný widget Buy Me a Coffee má teraz úlohu orientačného bodu (`complementary`); axe-core hlási 0 porušení pri 1280 a 360 px. Skripty a hashe CSP neboli upravené.

## Stav

Stabilná, verzia 2.2.0 (2026-10-27). 12 hier je hrateľných proti lokálnej umelej inteligencii a 14 je iba v atlase; simulátor poskytuje presné rozdelenia a dopyty na pravdepodobnosť, lekcia pravdepodobnosti ich vykresľuje ako histogram a z čísla seed sa generujú tlačiteľné pracovné listy (didakticky neoverené). Jednotný lokálny režim pre viacerých hráčov je plánovaný, nie implementovaný. Zmeny: `CHANGELOG.md`.

## Offline

Jediný súbor, `index.html`: bez CDN, bez externých písiem alebo skriptov, bez sledovania, bez účtov. Prísne CSP blokuje sieťové pripojenia; service worker ukladá aplikáciu do vyrovnávacej pamäte na offline štart. Lekcia pravdepodobnosti sa počíta lokálne na stránke.

## Licencia

MIT — pozri súbor LICENSE.

## Autor

Alexandru-Ionuț Chiuță (Alexio).

## Zhrnutie

Atlas hier s kockami v jedinom súbore, offline, s 26 záznamami; 12 je hrateľných proti lokálnej UI, ktorá nie je jazykovým modelom (Generala, 10000/Farkle, variant Greed, Perudo, klasické klamárske kocky, Mia, Craps s virtuálnymi žetónmi, Pig, Big Pig, Chicago, Shut the box, Poker dice) a ostatné sú iba v atlase. Kocky používajú `crypto.getRandomValues` s odmietacím vzorkovaním (voliteľný seed). Bez siete (prísne CSP), bez telemetrie, nie je to hazard o skutočné peniaze. Rozhranie v 8 jazykoch; dlhé texty pravidiel existujú iba v rumunčine a angličtine (ostatné jazyky zobrazujú angličtinu). UI nepodvádza. Varianty označené ⚠ sú aproximácie alebo zdokumentované domáce voľby. Licencia: MIT (pozri LICENSE).
