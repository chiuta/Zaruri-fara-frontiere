# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 2026-11-22

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas hazardních her s kostkami a zápasů proti lokální umělé inteligenci — jediný soubor HTML, offline, bez závislostí a bez telemetrie.

**Živě:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Snímek obrazovky: probíhající hra Generala](screenshot.en.png)

**Novinka ve verzi 2.2.0:** *Tisknutelné pracovní listy* na kartě Simulátor (úlohy generované deterministicky z čísla semínka + úrovně, odpovědi vypočtené přesně, volitelná stránka s klíčem řešení; **didakticky neověřeno**). 

**Novinka ve verzi 2.1.0:** *Lekce pravděpodobnosti* na kartě Simulátor: přesný SVG histogram součtu n kostek o s stěnách (celočíselné počítání, otestované proti hrubé síle), průměr, směrodatná odchylka, P(součet ≥ v) jako zlomek, tabulka a porovnání pozorovaných a přesných četností při 10 000 hodech. Viz `CHANGELOG.md`.

## Co to je

Atlas o 26 heslech her s kostkami, z nichž **12 lze hrát** proti lokální umělé inteligenci (didaktický algoritmus, nikoli jazykový model) a 14 je **pouze v atlasu** (popsáno, neimplementováno). K tomu obecný simulátor kostek. Vše běží v prohlížeči z jediného souboru `index.html`.

Toto **není aplikace pro hazard o skutečné peníze**: neexistují skutečné sázky, vklady ani výhry. Craps používá pouze virtuální žetony.

## Funkce (ověřeno v kódu a v testech)

- **Kostky**: `crypto.getRandomValues` s *rejection sampling* (bez zkreslení modulem). Volitelně *semínko* (mulberry32) pro reprodukovatelné hry — v takovém případě jsou kostky předvídatelné a aplikace na to upozorní.
- **Velké SVG kostky** s puntíky a `aria-label` s hodnotou; animace hodu respektuje `prefers-reduced-motion` a přepínač v Nastavení.
- **Rozhraní v 8 jazycích** (RO/EN/FR/IT/ES/PT/DE/HU) s přepínačem a automatickým rozpoznáním z `navigator.languages`; `lang` se aktualizuje dynamicky.
- **Klávesnice**: všechny akce mají tlačítka dosažitelná klávesami Tab/Enter/Space; zkratky pro kostky (R = hodit, 1–5 = ponechat), kde je to relevantní; dotykové cíle ≥ 44 px; viditelné zaměření; zprávy `aria-live`; rozvržení bez vodorovného posouvání při 390 px.
- **Lokální statistiky** (výhry/prohry/remízy) v `localStorage`, pouze pokud je k dispozici; lze je smazat v Nastavení.
- **Simulátor**: zápis `NdM`, `+/−`, konstanty (až 1 000 000 000), `d%`, ponechání/zahození nejvyšších/nejnižších (`kh/kl/dh/dl`), limity 100 kostek / 1000 stěn / 12 členů, historie (posledních 50 hodů, uchovaná lokálně). Přesné rozdělení se počítá pouze pro výrazy s rozsahem ≤ 400 hodnot a nízkou náročností (jinak se zobrazí poznámka, karta se nezablokuje).
- **Analýza v simulátoru** (výrazy s přesným rozdělením): dotaz na pravděpodobnost `P(S ≥ / ≤ / = v)` vypočtený z přesného rozdělení (s přibližným poměrem 1 : x); tlačítko „Simulovat 10 000 hodů“, které porovná pozorovaný průměr a četnosti s přesnými; „Kopírovat historii“.
- Správné **skloňování podle čísla** ve zprávách s čísly (např. „1 hod“ / „2 hody“) v 8 jazycích.

## Varianty

| Varianta | Hratelná? | ⚠ Aproximace / co chybí |
|---|---|---|
| Generala (pravidla typu „Yahtzee®“, ochranná známka společnosti Hasbro) | ano, 2–4 hráči | ⚠ Název „Generala“ označuje také iberoamerickou hru s jiným bodováním (postupka 20, full house 30, poker 40, generala 50; samostatné heslo, pouze v atlasu). Zde: bodování typu Yahtzee, bonus 35 při ≥ 63, bonus 100 pouze pokud „Generala“ = 50, oficiální pravidlo žolíka (povinné). Žádné regionální varianty. |
| 10000 (Farkle) | ano, 2–4 | Neexistují kanonická pravidla: předvolba „klasická“ (pouze jedničky, pětky, trojice; čtyři/pět/šest stejných zdvojnásobuje), konfigurovatelný vstupní práh a cíl, volitelné závěrečné kolo. |
| Greed (varianta) | ano | Pouze předvolba „kombinace“ (postupka 1–6 a tři páry = 1500); toto NENÍ kanonické pravidlo hry „Greed“. |
| Perudo (hra na lháře s kostkami) | ano, 2–5 | Zdokumentované volby: palifico pouze s ≥ 3 hráči, calza povolena, zahájení kola jedničkami (žolíky) zakázáno (kromě palifica nebo jediné kostky), poražený zahajuje další kolo (po „calza“ zahajuje ten, kdo ji vyhlásil). |
| Hra na lháře s kostkami (klasická) | ano, 2–5 | Minimální varianta: bez žolíků, bez calza, bez palifica. |
| Mia (Meyer) | ano, 2–4 | Domácí pravidla se liší; varianta „předáváte nezkontrolovaný kelímek“ NENÍ implementována; oznámení se musí striktně zvyšovat; správně zpochybněná Mia stojí 2 životy. |
| Craps | ano, 1 hráč | Pass / Don't pass / Come / Don't come a odds za pravé kurzy (limity 1×, 2×, 3×, 5×, 10×, 3-4-5×). NIKOLI: Place, Field, Hardways, propozicní sázky; sázky nelze stáhnout; odds na Come jsou při come-out vypnuty; 12 = push na Don't. |
| Pig | ano | — (optimální AI vypočtená lokálně, Pig do 100) |
| Big Pig | ano | Varianta: jediná 1 = ztratíte kolo; dvojitá 1 = 25; ostatní dvojice = dvojnásobek součtu. Kanonická varianta neexistuje. |
| Chicago | ano, 2–4 | Pouze jednoduchá varianta (11 kol, cíl 2–12); žádné verze se sázkami. Čistá hra náhody. |
| Shut the box | ano, vy proti AI | Kolo = jeden tah; 3/5/7 kol, zbývající destičky se sečtou; pravidlo „jedné kostky“ volitelné/povinné/nikdy. |
| Pokerové kostky | ano, vy proti AI | Kombinace 9–A, až 3 hody; rozhodnutí remízy podle typu, poté podle hodnot skupin; stejné = remíza. |
| Argentinská Generala, Yacht, Yatzy | pouze v atlasu | Hodnoty nejsou jednoznačně doloženy; pravidla se liší. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, netranzitivní kostky, kostky pro hry na hrdiny | pouze v atlasu | Shrnutí; „Pass the Pigs“ nelze simulovat bez naměřených pravděpodobností; Barbut má nejistá pravidla. |

## AI — co to je a co není

Není to jazykový model. Jsou to didaktické algoritmy, každý z nich čestně popsaný v hesle hry:

- **Generala**: přesný expectimax nad 252 multimnožinami kostek a tabulkami opakovaných hodů plus jednoduchý odhad „nákladů obětované příležitosti“ kategorie (empiricky laděné parametry: průměrné skóre ≈ 241,5 z více než 300 her AI proti AI; není optimální).
- **10000/Greed**: heuristika (pravděpodobnost Farkle a očekávaný zisk výčtem, ukládá body při pevných prazích). Není optimální.
- **Perudo/Hra na lháře**: binomické pravděpodobnosti z vlastních kostek + celkového počtu kostek + historie nabídek, rozhodnutí podle očekávané hodnoty. V testech nikdy nevolí „calza“.
- **Mia**: jednoduchá heuristika; umí lhát.
- **Pig/Big Pig**: optimální strategie vypočtená v prohlížeči iterací hodnot (několik sekund při prvním spuštění, s ukazatelem průběhu).
- **Shut the box**: přesné dynamické programování nad 512 stavy destiček.
- **Pokerové kostky**: přesná strategie pomocí přechodových tabulek.
- **Chicago/Craps**: žádná rozhodovací AI (štěstí).

**AI nepodvádí.** Nevidí skryté kostky ostatních (Perudo, Mia) a nezná budoucí hody. Pro Perudo existuje test, který zamíchá kostky soupeřů a ověří, že rozhodnutí AI zůstává totožné. Neexistuje ukazatel „obtížnosti“: úrovně neexistují.

## Uživatelská příručka

1. Otevřete `index.html` (dvojklikem nebo ze stránky Živě).
2. V **Atlasu** procházíte hesla; filtry a vyhledávání zužují seznam. „Pravidla a poznámky“ se otevřou u hesla.
3. U hratelného hesla stiskněte **▶ Hrát** (nebo vyberte z karty **Hrát**), nastavte volby a stiskněte **Start**.
4. Na vašem tahu: hoďte (R), vyberte kostky k ponechání (1–5) a kategorii/akci. Zpráva `aria-live` oznámí, co se stalo.
5. **Simulátor**: napište `2d6+3` a stiskněte Hodit.
6. **Nastavení**: animace, semínko (volitelné), mazání lokálních dat.

Poznámka: změna jazyka během hry **restartuje** aktuální hru.

## Jazyky

Prvky rozhraní (tlačítka, zprávy, nabídky, krátká pravidla každé hry) jsou ve všech 8 jazycích. **Dlouhé texty v atlasu (pravidla, původ, poznámky ⚠, popis AI, sekce O aplikaci) existují pouze v rumunštině a angličtině**; ve FR/IT/ES/PT/DE/HU se text zobrazuje anglicky, označený `lang="en"`, s nenápadnou poznámkou „text v angličtině“. Test kontroluje shodu klíčů i18n a substitucí `{…}` napříč 8 jazyky.

## Soukromí a síť

- Žádné síťové požadavky: přísná CSP `default-src 'none'`, `script-src` pouze přes otisk sha256 (3 vložené skripty), `style-src 'unsafe-inline'` (nutné pro styly nastavované z rozhraní), `img-src data:`, žádné `connect-src`. Neexistuje `fetch`, `eval` ani `innerHTML` (ověřeno prohledáním dodaného souboru).
- `localStorage` pouze uvnitř `try/catch` (jazyk, animace, semínko, statistiky, historie simulátoru — posledních 50 hodů; mazáno z Nastavení); aplikace funguje i bez něj.
- Jediné externí odkazy jsou v zápatí/rohu stránky: Buy Me a Coffee a GitHub, s `rel="noopener"`.
- Žádný účet, žádné cookies, žádná analytika.

## Omezení a upozornění

- Není to hazardní hra o skutečné peníze; žetony v Crapsu jsou virtuální.
- Citované obchodní názvy (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) patří jejich vlastníkům; aplikace s nimi není nijak spojena. Názvy používají tradiční/obecná jména; „Perudo“ a „Farkle“ však používají komerčně i jiní výrobci (ponechání v názvu je rozhodnutím autora).
- Varianty označené ⚠ jsou aproximace nebo zdokumentované volby, nikoli „oficiální pravidlo“.
- Pig: výpočet optimální strategie trvá na pomalých telefonech několik sekund.
- Neimplementováno: alternativní symboly pro barvoslepost (kostky používají pro hodnotu puntíky, nikoli barvy), režim „ukázat kostky AI“.
- Automatizované testy jsou v pracovním prostoru autora, nikoli v balíčku (viz zpráva).

## Zdroje

- Pravidla Yahtzee/Generala (kategorie, bonus 35, bonus 100, oficiální pravidlo žolíka): Wikipedie, „Yahtzee“ (ověřeno v této relaci) a pravidla zveřejněná výrobcem (z paměti; nesrovnáno s oficiálním textem).
- Optimální Pig (≈ 53,06 % pro prvního hráče při 100): článek „Optimal Play of the Dice Game Pig“ (The UMAP Journal, 2004); hodnota byla reprodukována vlastním výpočtem v testech (v toleranci 0,0006).
- Hra na lháře s kostkami / Perudo, Mia, Pig, Craps, Shut the box, Farkle: příslušné články na Wikipedii a popisy pravidel her; přesná pravidla se liší a zvolené varianty jsou uvedeny výše.
- Craps: pravděpodobnost pass line 244/495 ověřená přesným výpočtem a simulací; pravé kurzy 2:1 / 3:2 / 6:5 (a 1:2 / 2:3 / 5:6 pro „lay“) a 3-4-5× podle Wikipedie, „Craps“.
- Perudo/Dudo (pořadí nabídek, jedničky jako žolíky, palifico, calza, zahájení): Wikipedie, „Dudo“; pravidla Perudo zveřejněná na rulespal.com.
- Mia: Wikipedie, „Mia (game)“ (pořadí 31 … 65, 11 … 66, 21; správně zpochybněná Mia = 2 životy). Zde musí být oznámení *striktně* vyšší než předchozí (některé zdroje připouštějí „stejné nebo vyšší“).
- Big Pig (jediná 1 = ztrácíte kolo, dvojitá 1 = 25, ostatní dvojice = dvojnásobek součtu): didaktický popis používaný v kurzech programování; kanonické pravidlo neexistuje.
- Iberoamerická Generala (hodnoty citované v atlasu): Wikipedie, „Generala“.
- Nezávislý audit: výše uvedená pravidla znovu přečetl druhý agent;.

## Spuštění lokálně

Nepotřebuje žádné sestavení, server ani instalaci: otevřete `index.html` v moderním prohlížeči.

## Historie / Changelog

### 1.2.8 — 2026-10-23
- Maďarština: zpráva „Hra na lháře“ nyní ukazuje, kolik životů se ztrácí (dříve vždy uváděla jeden).
- Lokální stav: nekonečné nejlepší skóre v uložené/importované kopii se čte jako 0.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: uložený stav (jazyk, animace, semínko, statistiky, historie hodů) je nyní uložen pod `zaruri-fara-frontiere.state`; starý klíč `zff` se při spuštění automaticky migruje (také po importu staré zálohy .fff.json), takže stávající statistiky a historie zůstanou zachovány.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu.

### 1.2.3 — 2026-10-22
- Všechny zbývající podtitulky karet pouze v angličtině (Pokerové kostky, Greed (varianta), Hra na lháře (klasická), Netranzitivní kostky, Generala (argentinská), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) jsou nyní ve slovníku jazyků pro všech 8 jazyků.

### 1.2.2 — 2026-10-22
- Lokalizovány popisky karet pouze v angličtině „Generala (five-dice game)“ a „Role-playing dice (d4–d100)“ ve všech 8 jazycích; anglické rozhraní nyní zobrazuje anglické názvy karet.

### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 12. října 2026 — verze 1.0.0
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026 (třetí průchod)
- Simulátor: podrobný výsledek je jednoznačný (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; konstanty se již nezobrazují jako „= 2“); historie hodů se uchovává lokálně mezi relacemi (posledních 50, ověřovaných při čtení, mazaných z Nastavení → data). CSP: otisky přepočítány.

### 11. října 2026 (druhý průchod)
- Simulátor: pravděpodobnost `P(S ≥/≤/= v)` z přesného rozdělení, simulace 10 000 hodů s porovnáním pozorovaného/přesného, kopírování historie (nové texty v 7 jazycích); nadpisy rozdělení přesunuty na `h3` (správné pořadí nadpisů); CSP: otisky přepočítány.

### 11. října 2026
- Přístupnost: widget podpory Buy Me a Coffee má nyní roli landmarku (`complementary`); axe-core hlásí 0 porušení při 1280 a 360 px. Skripty a otisky CSP nebyly změněny.

## Stav

Stabilní, verze 2.2.0 (2026-10-27). 12 her lze hrát proti lokální AI a 14 je pouze v atlasu; simulátor poskytuje přesná rozdělení a dotazy na pravděpodobnost, lekce pravděpodobnosti je vykresluje jako histogram a z semínka se generují tisknutelné pracovní listy (didakticky neověřeno). Jednotný lokální režim pro více hráčů je plánován, neimplementován. Změny: `CHANGELOG.md`.

## Offline

Jediný soubor `index.html`: žádné CDN, žádné externí fonty ani skripty, žádné sledování, žádné účty. Přísná CSP blokuje síťová připojení; service worker ukládá aplikaci do mezipaměti pro offline spuštění. Lekce pravděpodobnosti se počítá lokálně na stránce.

## Licence

MIT — viz soubor LICENSE.

## Autor

Alexandru-Ionuț Chiuță (Alexio).

## Souhrn

Atlas her s kostkami v jediném souboru, offline, o 26 heslech; 12 lze hrát proti lokální AI, která není LLM (Generala, 10000/Farkle, varianta Greed, Perudo, klasická Hra na lháře, Mia, Craps s virtuálními žetony, Pig, Big Pig, Chicago, Shut the box, Pokerové kostky) a ostatní jsou pouze v atlasu. Kostky používají `crypto.getRandomValues` s rejection sampling (volitelné semínko). Žádná síť (přísná CSP), žádná telemetrie, není to hazard o skutečné peníze. Rozhraní v 8 jazycích; dlouhé texty pravidel existují pouze v rumunštině a angličtině (ostatní jazyky zobrazují angličtinu). AI nepodvádí. Varianty označené ⚠ jsou aproximace nebo zdokumentované domácí volby. Licence: MIT (viz LICENSE).
