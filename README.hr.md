# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 2026-11-22

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas igara s kockicama i mečeva protiv lokalne umjetne inteligencije — jedna HTML datoteka, izvan mreže, bez ovisnosti i bez telemetrije.

**Uživo:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Snimka zaslona: partija igre Generala u tijeku](screenshot.en.png)

**Novo u verziji 2.2.0:** *Radni listovi za ispis* na kartici Simulator (zadaci se deterministički generiraju iz početnog broja (seed) i razine, odgovori se računaju točno, uz izborni list s rješenjima; **didaktički neprovjereno**). 

**Novo u verziji 2.1.0:** *Lekcija iz vjerojatnosti* na kartici Simulator: točan SVG histogram zbroja n kockica sa s strana (cjelobrojno brojanje, testirano prema potpunom pretraživanju), srednja vrijednost, standardna devijacija, P(zbroj ≥ v) kao razlomak, tablica i usporedba opaženih i točnih učestalosti na 10 000 bacanja. Vidi `CHANGELOG.md`.

## Što je to

Atlas od 26 unosa o igrama s kockicama, od kojih je **12 igrivo** protiv lokalne umjetne inteligencije (didaktički algoritam, a ne jezični model), a 14 je **samo u atlasu** (opisano, nije implementirano). Uz to opći simulator kockica. Sve radi u pregledniku, iz jedne datoteke `index.html`.

Ovo **nije aplikacija za klađenje novcem**: nema stvarnih uloga, uplata ni dobitaka. Craps koristi isključivo virtualne žetone.

## Značajke (provjereno u kodu i testovima)

- **Kockice**: `crypto.getRandomValues` s *odbacivanjem uzoraka* (rejection sampling), bez pristranosti modula. Izborno *početni broj* (seed, mulberry32) za ponovljive partije — tada su kockice predvidljive, a aplikacija to navodi.
- **Velike SVG kockice**, s točkama i `aria-label` s vrijednošću; animacija bacanja poštuje `prefers-reduced-motion` i prekidač u Postavkama.
- **Sučelje na 8 jezika** (RO/EN/FR/IT/ES/PT/DE/HU) s prekidačem i automatskim prepoznavanjem iz `navigator.languages`; `lang` se dinamički ažurira.
- **Tipkovnica**: sve radnje imaju gumbe dostupne putem Tab/Enter/Space; prečaci za kockice (R = baci, 1–5 = zadrži) gdje je primjenjivo; dodirne površine ≥ 44 px; vidljiv fokus; poruke `aria-live`; raspored bez vodoravnog pomicanja na 390 px.
- **Lokalna statistika** (pobjede/porazi/neriješeno) u `localStorage`, samo ako je dostupan; može se izbrisati u Postavkama.
- **Simulator**: notacija `NdM`, `+/−`, konstante (do 1 000 000 000), `d%`, zadrži/odbaci najviše/najniže (`kh/kl/dh/dl`), ograničenja od 100 kockica / 1000 strana / 12 članova, povijest (zadnjih 50 bacanja, čuva se lokalno). Točna raspodjela računa se samo za izraze s rasponom ≤ 400 vrijednosti i niskim troškom (inače se prikazuje napomena, kartica nije blokirana).
- **Analiza u simulatoru** (izrazi s točnom raspodjelom): upit o vjerojatnosti `P(S ≥ / ≤ / = v)` izračunat iz točne raspodjele (s približnim omjerom 1 : x); gumb „Simuliraj 10 000 bacanja“ koji uspoređuje opaženu srednju vrijednost i učestalosti s točnima; „Kopiraj povijest“.
- Ispravan **oblik množine** u porukama s brojevima (npr. „1 bacanje“ / „2 bacanja“) na 8 jezika.

## Varijante

| Varijanta | Igriva? | ⚠ Aproksimacije / što nedostaje |
|---|---|---|
| Generala (pravila tipa „Yahtzee®“, zaštitni znak tvrtke Hasbro) | da, 2–4 igrača | ⚠ Naziv „Generala“ označava i iberoameričku igru, s drukčijim bodovanjem (skala 20, full house 30, poker 40, generala 50; zaseban unos, samo u atlasu). Ovdje: bodovanje tipa Yahtzee, bonus 35 pri ≥ 63, bonus 100 samo ako je „Generala“ = 50, službeno pravilo jokera (obvezno). Bez regionalnih varijanti. |
| 10000 (Farkle) | da, 2–4 | Ne postoje kanonska pravila: „klasična“ postavka (samo jedinice, petice, trojke; 4/5/6 istih udvostručuje), podesivi prag ulaska i cilj, izborna završna runda. |
| Greed (varijanta) | da | Samo postavka „kombinacije“ (skala 1–6 i tri para = 1500); ovo NIJE kanonsko pravilo igre „Greed“. |
| Perudo (lažljivčeve kockice) | da, 2–5 | Dokumentirani izbori: palifico samo uz ≥ 3 igrača, calza je dopuštena, otvaranje runde jedinicama (jokerima) je zabranjeno (osim u palificu ili s jednom kockicom), gubitnik otvara sljedeću rundu (nakon „calze“ otvara onaj tko ju je pozvao). |
| Lažljivčeve kockice (klasične) | da, 2–5 | Minimalna varijanta: bez jokera, bez calze, bez palifica. |
| Mia (Meyer) | da, 2–4 | Kućna pravila se razlikuju; varijanta „prosljeđuješ neotvorenu čašu“ NIJE implementirana; najave moraju strogo rasti; opravdano osporena Mia košta 2 života. |
| Craps | da, 1 igrač | Pass / Don't pass / Come / Don't come i oklade (odds) po pravim kvotama (ograničenja 1×, 2×, 3×, 5×, 10×, 3-4-5×). NE postoje: Place, Field, Hardways, propozicijske oklade; oklade se ne mogu povući; Come odds isključene su pri come-outu; 12 = neriješeno kod Don't. |
| Pig | da | — (optimalna umjetna inteligencija izračunata lokalno, Pig do 100) |
| Big Pig | da | Varijanta: jedna jedinica = gubiš potez; dvostruke jedinice = 25; ostali dubleti = dvostruki zbroj. Ne postoji kanonska varijanta. |
| Chicago | da, 2–4 | Samo jednostavna varijanta (11 rundi, cilj 2–12); bez verzija s ulozima. Čista igra na sreću. |
| Shut the box | da, ti protiv umjetne inteligencije | Runda = jedan potez; 3/5/7 rundi, preostale pločice se zbrajaju; pravilo „jedne kockice“ izborno/obvezno/nikada. |
| Poker dice | da, ti protiv umjetne inteligencije | Ruke 9–A, do 3 bacanja; rješavanje neriješenog prema vrsti, zatim prema stranama skupina; jednako = neriješeno. |
| Argentine Generala, Yacht, Yatzy | samo u atlasu | Vrijednosti nisu jednoznačno potkrijepljene izvorima; pravila se razlikuju. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, netranzitivne kockice, kockice za igre uloga | samo u atlasu | Sažeci; „Pass the Pigs“ ne može se simulirati bez izmjerenih vjerojatnosti; Barbut ima nesigurna pravila. |

## Umjetna inteligencija — što jest, a što nije

Nije jezični model. To su didaktički algoritmi, svaki pošteno opisan u unosu igre:

- **Generala**: točan expectimax nad 252 multiskupa kockica i tablicama ponovnog bacanja, uz jednostavnu procjenu „oportunitetnog troška“ kategorije (empirijski podešeni parametri: prosječan rezultat ≈ 241,5 u 300+ partija UI protiv UI; nije optimalno).
- **10000/Greed**: heuristika (šansa za Farkle i očekivani dobitak nabrajanjem, banka pri fiksnim pragovima). Nije optimalno.
- **Perudo/Lažljivčeve kockice**: binomne vjerojatnosti iz vlastitih kockica + ukupan broj kockica + povijest ponuda, odluka prema očekivanoj vrijednosti. U testovima nikada ne bira „calzu“.
- **Mia**: jednostavna heuristika; može lagati.
- **Pig/Big Pig**: optimalna strategija izračunata u pregledniku iteracijom vrijednosti (nekoliko sekundi pri prvom pokretanju, s trakom napretka).
- **Shut the box**: točno dinamičko programiranje nad 512 stanja pločica.
- **Poker dice**: točna strategija putem tablica prijelaza.
- **Chicago/Craps**: nema odlučujuće umjetne inteligencije (sreća).

**Umjetna inteligencija ne vara.** Ne vidi skrivene kockice drugih (Perudo, Mia) i ne zna buduća bacanja. Za Perudo postoji test koji permutira kockice protivnika i provjerava da odluka UI ostaje ista. Nema trake „težina“: nema razina.

## Korisnički vodič

1. Otvorite `index.html` (dvostrukim klikom ili sa stranice Uživo).
2. U **Atlasu** pregledavate unose; filtri i pretraga sužavaju popis. „Pravila i bilješke“ otvaraju se na unosu.
3. Pritisnite **▶ Igraj** na igrivom unosu (ili odaberite na kartici **Igraj**), postavite opcije i pritisnite **Start**.
4. Na vašem potezu: bacite (R), odaberite kockice koje zadržavate (1–5) i kategoriju/radnju. Poruka `aria-live` objavljuje što se dogodilo.
5. **Simulator**: upišite `2d6+3` i pritisnite Baci.
6. **Postavke**: animacija, seed (izborno), brisanje lokalnih podataka.

Napomena: promjena jezika tijekom partije **ponovno pokreće** trenutačnu partiju.

## Jezici

Elementi sučelja (gumbi, poruke, izbornici, kratka pravila svake igre) na svih su 8 jezika. **Dugi tekstovi u atlasu (pravila, podrijetlo, napomene ⚠, opis umjetne inteligencije, odjeljak O aplikaciji) postoje samo na rumunjskom i engleskom**; na FR/IT/ES/PT/DE/HU tekst se prikazuje na engleskom, označen s `lang="en"`, uz diskretnu napomenu „tekst na engleskom“. Test provjerava paritet i18n ključeva i zamjena `{…}` na svih 8 jezika.

## Privatnost i mreža

- Nula mrežnih zahtjeva: strogi CSP `default-src 'none'`, `script-src` samo putem sha256 hasha (3 ugrađene skripte), `style-src 'unsafe-inline'` (potrebno za stilove postavljene iz sučelja), `img-src data:`, bez `connect-src`. Nema `fetch`, `eval` ni `innerHTML` (provjereno pretraživanjem isporučene datoteke).
- `localStorage` samo unutar `try/catch` (jezik, animacija, seed, statistika, povijest simulatora — zadnjih 50 bacanja; briše se u Postavkama); aplikacija radi i bez njega.
- Jedine vanjske veze nalaze se u podnožju/kutu stranice: Buy Me a Coffee i GitHub, s `rel="noopener"`.
- Bez računa, bez kolačića, bez analitike.

## Ograničenja i upozorenja

- Nije igra klađenja novcem; žetoni u Crapsu su virtualni.
- Navedeni komercijalni nazivi (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) pripadaju svojim vlasnicima; aplikacija nije povezana s njima. Naslovi koriste tradicionalne/opće nazive; „Perudo“ i „Farkle“ ipak komercijalno koriste i drugi proizvođači (zadržavanje u naslovu odluka je autora).
- Varijante označene s ⚠ aproksimacije su ili dokumentirani izbori, a ne „službeno pravilo“.
- Pig: izračun optimalne strategije traje nekoliko sekundi na sporim telefonima.
- Nije implementirano: alternativni simboli za daltonizam (kockice koriste točke, a ne boje, za vrijednost), način „prikaži kockice UI-ja“.
- Automatizirani testovi nalaze se u autorovu radnom prostoru, ne u paketu (vidi izvješće).

## Izvori

- Pravila Yahtzee/Generala (kategorije, bonus 35, bonus 100, službeno pravilo jokera): Wikipedia, „Yahtzee“ (provjereno u ovoj sesiji) i pravila koja je objavio proizvođač (po sjećanju; nisu uspoređena sa službenim tekstom).
- Optimalni Pig (≈ 53,06 % za prvog igrača na 100): rad „Optimal Play of the Dice Game Pig“ (The UMAP Journal, 2004); vrijednost je reproducirana vlastitim izračunom u testovima (unutar tolerancije od 0,0006).
- Lažljivčeve kockice / Perudo, Mia, Pig, Craps, Shut the box, Farkle: odgovarajući članci na Wikipediji i opisi pravila igara; točna pravila se razlikuju, a odabrane varijante navedene su gore.
- Craps: vjerojatnost pass-line 244/495 provjerena točnim izračunom i simulacijom; prave kvote 2:1 / 3:2 / 6:5 (i 1:2 / 2:3 / 5:6 za „lay“) i 3-4-5× prema Wikipediji, „Craps“.
- Perudo/Dudo (redoslijed ponuda, jedinice kao jokeri, palifico, calza, otvaranje): Wikipedia, „Dudo“; pravila Perudo objavljena na rulespal.com.
- Mia: Wikipedia, „Mia (game)“ (redoslijed 31 … 65, 11 … 66, 21; opravdano osporena Mia = 2 života). Ovdje najava mora biti *strogo* veća od prethodne (neki izvori prihvaćaju „jednaka ili veća“).
- Big Pig (jedna jedinica = gubiš potez, dvostruke jedinice = 25, ostali dubleti = dvostruki zbroj): didaktički opis koji se koristi na tečajevima programiranja; ne postoji kanonsko pravilo.
- Iberoamerička Generala (vrijednosti navedene u atlasu): Wikipedia, „Generala“.
- Neovisna revizija: gornja pravila ponovno je pročitao drugi agent;.

## Lokalno pokretanje

Ne treba izgradnju, poslužitelj ni instalaciju: otvorite `index.html` u modernom pregledniku.

## Povijest / Popis promjena

### 1.2.8 — 2026-10-23
- Mađarski: poruka „Lažljivčeve kockice“ sada prikazuje koliko se života gubi (prije je uvijek pisalo jedan).
- Lokalno stanje: nekonačan najbolji rezultat u spremljenoj/uvezenoj kopiji čita se kao 0.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: spremljeno stanje (jezik, animacija, seed, statistika, povijest bacanja) sada se pohranjuje pod `zaruri-fara-frontiere.state`; stari ključ `zff` automatski se migrira pri pokretanju (i nakon uvoza stare sigurnosne kopije .fff.json), pa se postojeća statistika i povijest zadržavaju.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i minimalna veličina teksta

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.3 — 2026-10-22
- Svi preostali podnaslovi kartica samo na engleskom (Poker dice, Greed (varijanta), Lažljivčeve kockice (klasične), Netranzitivne kockice, Generala (argentinska), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) sada su u rječniku jezika za svih 8 jezika.

### 1.2.2 — 2026-10-22
- Lokalizirane su oznake kartica samo na engleskom „Generala (five-dice game)“ i „Role-playing dice (d4–d100)“ na svih 8 jezika; englesko sučelje sada prikazuje engleske naslove kartica.

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026 — verzija 1.0.0
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026 (treći prolaz)
- Simulator: detaljni rezultat je nedvosmislen (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; konstante se više ne pojavljuju kao „= 2“); povijest bacanja čuva se lokalno između sesija (zadnjih 50, provjerava se pri čitanju, briše se u Postavke → podaci). CSP: hashevi ponovno izračunati.

### 11. listopada 2026 (drugi prolaz)
- Simulator: vjerojatnost `P(S ≥/≤/= v)` iz točne raspodjele, simulacija 10 000 bacanja s usporedbom opaženo/točno, kopiranje povijesti (novi tekstovi na 7 jezika); naslovi raspodjela premješteni na `h3` (ispravan redoslijed naslova); CSP: hashevi ponovno izračunati.

### 11. listopada 2026
- Pristupačnost: widget za podršku Buy Me a Coffee sada ima ulogu orijentira (`complementary`); axe-core prijavljuje 0 povreda na 1280 i 360 px. Skripte i CSP hashevi nisu mijenjani.

## Status

Stabilno, verzija 2.2.0 (2026-10-27). 12 igara je igrivo protiv lokalne umjetne inteligencije, a 14 je samo u atlasu; simulator daje točne raspodjele i upite o vjerojatnosti, lekcija iz vjerojatnosti crta ih kao histogram, a iz seeda se generiraju radni listovi za ispis (didaktički neprovjereni). Ujedinjeni lokalni način za više igrača planiran je, nije implementiran. Promjene: `CHANGELOG.md`.

## Izvan mreže

Jedna datoteka, `index.html`: bez CDN-a, bez vanjskih fontova ili skripti, bez praćenja, bez računa. Strogi CSP blokira mrežne veze; service worker sprema aplikaciju u predmemoriju za pokretanje izvan mreže. Lekcija iz vjerojatnosti računa se lokalno na stranici.

## Licencija

MIT — vidi datoteku LICENSE.

## Autor

Alexandru-Ionuț Chiuță (Alexio).

## Sažetak

Atlas igara s kockicama u jednoj datoteci, izvan mreže, s 26 unosa; 12 je igrivo protiv lokalne UI koja nije jezični model (Generala, 10000/Farkle, varijanta Greed, Perudo, klasične lažljivčeve kockice, Mia, Craps s virtualnim žetonima, Pig, Big Pig, Chicago, Shut the box, Poker dice), a ostalo je samo u atlasu. Kockice koriste `crypto.getRandomValues` s odbacivanjem uzoraka (izborni seed). Bez mreže (strogi CSP), bez telemetrije, nije klađenje novcem. Sučelje na 8 jezika; dugi tekstovi pravila postoje samo na rumunjskom i engleskom (ostali jezici prikazuju engleski). UI ne vara. Varijante označene s ⚠ aproksimacije su ili dokumentirani kućni izbori. Licencija: MIT (vidi LICENSE).
