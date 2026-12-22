# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas gier w kości i pojedynków z lokalną sztuczną inteligencją — jeden plik HTML, offline, bez zależności i bez telemetrii.

**Na żywo:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Zrzut ekranu: trwająca partia Generali](screenshot.en.png)

**Nowość w wersji 2.2.0:** *Drukowane arkusze ćwiczeń* w zakładce Symulator (zadania generowane deterministycznie z numeru ziarna + poziomu, odpowiedzi obliczane dokładnie, opcjonalna strona z kluczem odpowiedzi; **niezweryfikowane dydaktycznie**). 

**Nowość w wersji 2.1.0:** *Lekcja prawdopodobieństwa* w zakładce Symulator: dokładny histogram SVG sumy n kości o s ściankach (zliczanie na liczbach całkowitych, przetestowane względem pełnego przeglądu), średnia, odchylenie standardowe, P(suma ≥ v) jako ułamek, tabela oraz porównanie obserwowanych i dokładnych częstości dla 10 000 rzutów. Zob. `CHANGELOG.md`.

## Czym to jest

Atlas 26 haseł gier w kości, z których **12 jest grywalnych** przeciwko lokalnej sztucznej inteligencji (silnik dydaktyczny, nie model językowy), a 14 jest **tylko w atlasie** (opisane, niezaimplementowane). Do tego ogólny symulator kości. Wszystko działa w przeglądarce, z jednego pliku `index.html`.

To **nie jest aplikacja do hazardu na prawdziwe pieniądze**: nie ma prawdziwych stawek, wpłat ani wygranych. Craps używa wyłącznie wirtualnych żetonów.

## Funkcje (zweryfikowane w kodzie i w testach)

- **Kości**: `crypto.getRandomValues` z *rejection sampling* (bez obciążenia modulo). Opcjonalnie *ziarno* (mulberry32) dla powtarzalnych gier — wtedy kości są przewidywalne, a aplikacja o tym informuje.
- **Duże kości SVG** z oczkami i `aria-label` z wartością; animacja rzutu respektuje `prefers-reduced-motion` oraz przełącznik w Ustawieniach.
- **Interfejs w 8 językach** (RO/EN/FR/IT/ES/PT/DE/HU) z przełącznikiem i autodetekcją z `navigator.languages`; `lang` aktualizowany dynamicznie.
- **Klawiatura**: wszystkie akcje mają przyciski dostępne klawiszami Tab/Enter/Space; skróty dla kości (R = rzut, 1–5 = zachowaj) tam, gdzie to stosowne; cele dotykowe ≥ 44 px; widoczny fokus; komunikaty `aria-live`; układ bez przewijania poziomego przy 390 px.
- **Statystyki lokalne** (wygrane/przegrane/remisy) w `localStorage`, tylko jeśli jest dostępny; można je usunąć w Ustawieniach.
- **Symulator**: zapis `NdM`, `+/−`, stałe (do 1 000 000 000), `d%`, zachowaj/odrzuć najwyższe/najniższe (`kh/kl/dh/dl`), limity 100 kości / 1000 ścianek / 12 składników, historia (ostatnie 50 rzutów, przechowywana lokalnie). Dokładny rozkład jest obliczany tylko dla wyrażeń o zakresie ≤ 400 wartości i niskim koszcie (w przeciwnym razie wyświetlana jest uwaga, zakładka nie jest blokowana).
- **Analiza w symulatorze** (wyrażenia z dokładnym rozkładem): zapytanie o prawdopodobieństwo `P(S ≥ / ≤ / = v)` obliczane z dokładnego rozkładu (z przybliżonym stosunkiem 1 : x); przycisk „Symuluj 10 000 rzutów”, który porównuje obserwowaną średnią i częstości z dokładnymi; „Kopiuj historię”.
- Poprawna **odmiana liczebnikowa** w komunikatach z liczbami (np. „1 rzut” / „2 rzuty”) w 8 językach.

## Warianty

| Wariant | Grywalny? | ⚠ Przybliżenia / czego brakuje |
|---|---|---|
| Generala (zasady typu „Yahtzee®”, znak towarowy firmy Hasbro) | tak, 2–4 graczy | ⚠ Nazwa „Generala” oznacza także grę iberoamerykańską, z inną punktacją (strit 20, full 30, poker 40, generala 50; osobne hasło, tylko w atlasie). Tutaj: punktacja typu Yahtzee, premia 35 przy ≥ 63, premia 100 tylko jeśli „Generala” = 50, oficjalna reguła jokera (wymuszona). Brak wariantów regionalnych. |
| 10000 (Farkle) | tak, 2–4 | Nie ma zasad kanonicznych: ustawienie „klasyczne” (tylko jedynki, piątki, trójki; cztery/pięć/sześć jednakowych podwaja), konfigurowalny próg wejścia i cel, opcjonalna tura końcowa. |
| Greed (wariant) | tak | Tylko ustawienie „kombinacje” (strit 1–6 i trzy pary = 1500); to NIE jest kanoniczna zasada „Greed”. |
| Perudo (kości kłamcy) | tak, 2–5 | Udokumentowane wybory: palifico tylko przy ≥ 3 graczach, calza dozwolona, rozpoczynanie rundy jedynkami (jokerami) zabronione (z wyjątkiem palifico lub pojedynczej kości), przegrany rozpoczyna następną rundę (po „calza” rozpoczyna ten, kto ją zawołał). |
| Kości kłamcy (klasyczne) | tak, 2–5 | Wariant minimalny: bez jokerów, bez calza, bez palifico. |
| Mia (Meyer) | tak, 2–4 | Zasady domowe się różnią; wariant „przekazujesz niesprawdzony kubek” NIE jest zaimplementowany; zapowiedzi ściśle rosnące; słusznie zakwestionowana Mia kosztuje 2 życia. |
| Craps | tak, 1 gracz | Pass / Don't pass / Come / Don't come oraz odds po prawdziwych kursach (limity 1×, 2×, 3×, 5×, 10×, 3-4-5×). BRAK: Place, Field, Hardways, zakładów propozycyjnych; zakładów nie można zdjąć; odds na Come są wyłączone przy come-out; 12 = push na Don't. |
| Pig | tak | — (optymalna SI obliczona lokalnie, Pig do 100) |
| Big Pig | tak | Wariant: pojedyncza 1 = tracisz turę; podwójna 1 = 25; inne dublety = podwójna suma. Nie ma wariantu kanonicznego. |
| Chicago | tak, 2–4 | Tylko prosty wariant (11 rund, cel 2–12); brak wersji ze stawkami. Czysta gra losowa. |
| Shut the box | tak, ty przeciwko SI | Runda = jedna tura; 3/5/7 rund, pozostałe płytki są sumowane; zasada „jednej kości” opcjonalna/obowiązkowa/nigdy. |
| Poker w kości | tak, ty przeciwko SI | Układy 9–A, do 3 rzutów; rozstrzyganie remisów według typu, potem według oczek grup; równe = remis. |
| Argentyńska Generala, Yacht, Yatzy | tylko w atlasie | Wartości nie mają jednoznacznych źródeł; zasady się różnią. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, kości nieprzechodnie, kości do gier fabularnych | tylko w atlasie | Streszczenia; „Pass the Pigs” nie da się symulować bez zmierzonych prawdopodobieństw; Barbut ma niepewne zasady. |

## SI — czym jest, a czym nie jest

To nie jest model językowy. To silniki dydaktyczne, każdy uczciwie opisany w haśle gry:

- **Generala**: dokładny expectimax na 252 multizbiorach kości i tabelach ponownych rzutów, plus proste oszacowanie „kosztu alternatywnego” kategorii (parametry dobrane empirycznie: średni wynik ≈ 241,5 w ponad 300 grach SI przeciwko SI; nie jest optymalna).
- **10000/Greed**: heurystyka (szansa na Farkle i oczekiwany zysk przez wyliczenie, zapisuje punkty przy stałych progach). Nie jest optymalna.
- **Perudo/Kości kłamcy**: prawdopodobieństwa dwumianowe na podstawie własnych kości + łącznej liczby kości + historii licytacji, decyzja według wartości oczekiwanej. W testach nigdy nie wybiera „calza”.
- **Mia**: prosta heurystyka; potrafi kłamać.
- **Pig/Big Pig**: optymalna strategia obliczana w przeglądarce iteracją wartości (kilka sekund przy pierwszym uruchomieniu, z paskiem postępu).
- **Shut the box**: dokładne programowanie dynamiczne na 512 stanach płytek.
- **Poker w kości**: dokładna strategia za pomocą tabel przejść.
- **Chicago/Craps**: brak SI decyzyjnej (szczęście).

**SI nie oszukuje.** Nie widzi ukrytych kości innych (Perudo, Mia) i nie zna przyszłych rzutów. Dla Perudo istnieje test, który permutuje kości przeciwników i sprawdza, że decyzja SI pozostaje identyczna. Nie ma paska „trudności”: nie ma poziomów.

## Instrukcja użytkownika

1. Otwórz `index.html` (dwuklik lub ze strony Na żywo).
2. W **Atlasie** przeglądasz hasła; filtry i wyszukiwanie zawężają listę. „Zasady i uwagi” otwiera się przy haśle.
3. Naciśnij **▶ Graj** przy grywalnym haśle (lub wybierz z zakładki **Graj**), ustaw opcje i naciśnij **Start**.
4. W swojej turze: rzuć (R), wybierz kości do zachowania (1–5) oraz kategorię/akcję. Komunikat `aria-live` ogłasza, co się stało.
5. **Symulator**: wpisz `2d6+3` i naciśnij Rzuć.
6. **Ustawienia**: animacja, ziarno (opcjonalne), usuwanie danych lokalnych.

Uwaga: zmiana języka w trakcie gry **restartuje** bieżącą grę.

## Języki

Elementy interfejsu (przyciski, komunikaty, menu, krótkie zasady każdej gry) są we wszystkich 8 językach. **Długie teksty w atlasie (zasady, pochodzenie, uwagi ⚠, opis SI, sekcja O aplikacji) istnieją tylko po rumuńsku i angielsku**; w FR/IT/ES/PT/DE/HU tekst jest wyświetlany po angielsku, oznaczony `lang="en"`, z dyskretną adnotacją „tekst po angielsku”. Test sprawdza zgodność kluczy i18n oraz podstawień `{…}` we wszystkich 8 językach.

## Prywatność i sieć

- Zero żądań sieciowych: ścisła CSP `default-src 'none'`, `script-src` wyłącznie przez skrót sha256 (3 skrypty wbudowane), `style-src 'unsafe-inline'` (potrzebne dla stylów ustawianych z interfejsu), `img-src data:`, brak `connect-src`. Nie ma `fetch`, `eval` ani `innerHTML` (sprawdzone przez przeszukanie dostarczonego pliku).
- `localStorage` tylko wewnątrz `try/catch` (język, animacja, ziarno, statystyki, historia symulatora — ostatnie 50 rzutów; usuwane z Ustawień); aplikacja działa także bez niego.
- Jedyne linki zewnętrzne znajdują się w stopce/rogu strony: Buy Me a Coffee i GitHub, z `rel="noopener"`.
- Bez konta, bez plików cookie, bez analityki.

## Ograniczenia i ostrzeżenia

- To nie jest gra hazardowa na prawdziwe pieniądze; żetony w Crapsie są wirtualne.
- Cytowane nazwy handlowe (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) należą do ich właścicieli; aplikacja nie jest z nimi związana. Tytuły używają nazw tradycyjnych/ogólnych; „Perudo” i „Farkle” są jednak używane komercyjnie także przez innych producentów (pozostawienie ich w tytule jest decyzją autora).
- Warianty oznaczone ⚠ są przybliżeniami lub udokumentowanymi wyborami, a nie „oficjalną zasadą”.
- Pig: obliczenie optymalnej strategii zajmuje kilka sekund na wolnych telefonach.
- Niezaimplementowane: alternatywne symbole dla daltonistów (kości używają oczek, a nie kolorów, do oznaczenia wartości), tryb „pokaż kości SI”.
- Testy automatyczne znajdują się w przestrzeni roboczej autora, a nie w pakiecie (zob. raport).

## Źródła

- Zasady Yahtzee/Generali (kategorie, premia 35, premia 100, oficjalna reguła jokera): Wikipedia, „Yahtzee” (sprawdzone w tej sesji) oraz zasady opublikowane przez producenta (z pamięci; nie porównane z oficjalnym tekstem).
- Optymalny Pig (≈ 53,06% dla pierwszego gracza przy 100): artykuł „Optimal Play of the Dice Game Pig” (The UMAP Journal, 2004); wartość została odtworzona własnym obliczeniem w testach (z tolerancją 0,0006).
- Kości kłamcy / Perudo, Mia, Pig, Craps, Shut the box, Farkle: odpowiednie artykuły z Wikipedii i opisy zasad gier; dokładne zasady się różnią, a wybrane warianty są wymienione powyżej.
- Craps: prawdopodobieństwo pass line 244/495 zweryfikowane dokładnym obliczeniem i symulacją; prawdziwe kursy 2:1 / 3:2 / 6:5 (oraz 1:2 / 2:3 / 5:6 dla „lay”) i 3-4-5× według Wikipedii, „Craps”.
- Perudo/Dudo (kolejność licytacji, jedynki jako jokery, palifico, calza, rozpoczęcie): Wikipedia, „Dudo”; zasady Perudo opublikowane na rulespal.com.
- Mia: Wikipedia, „Mia (game)” (kolejność 31 … 65, 11 … 66, 21; słusznie zakwestionowana Mia = 2 życia). Tutaj zapowiedź musi być *ściśle* wyższa od poprzedniej (niektóre źródła dopuszczają „równa lub wyższa”).
- Big Pig (pojedyncza 1 = tracisz turę, podwójna 1 = 25, inne dublety = podwójna suma): opis dydaktyczny używany na kursach programowania; nie ma zasady kanonicznej.
- Iberoamerykańska Generala (wartości cytowane w atlasie): Wikipedia, „Generala”.
- Niezależny audyt: powyższe zasady zostały ponownie przeczytane przez drugiego agenta;.

## Uruchamianie lokalne

Nie wymaga budowania, serwera ani instalacji: otwórz `index.html` we współczesnej przeglądarce.

## Historia / Changelog

### 1.2.8 — 2026-10-23
- Węgierski: komunikat „Kości kłamcy” pokazuje teraz, ile żyć się traci (wcześniej zawsze podawał jedno).
- Stan lokalny: skończony najlepszy wynik w zapisanej/zaimportowanej kopii jest odczytywany jako 0.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: zapisany stan (język, animacja, ziarno, statystyki, historia rzutów) jest teraz przechowywany pod `zaruri-fara-frontiere.state`; stary klucz `zff` jest automatycznie migrowany przy uruchomieniu (także po zaimportowaniu starej kopii .fff.json), więc istniejące statystyki i historia są zachowane.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.3 — 2026-10-22
- Wszystkie pozostałe podtytuły kart tylko po angielsku (Poker w kości, Greed (wariant), Kości kłamcy (klasyczne), Kości nieprzechodnie, Generala (argentyńska), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) są teraz w słowniku językowym dla wszystkich 8 języków.

### 1.2.2 — 2026-10-22
- Zlokalizowano etykiety kart tylko po angielsku „Generala (five-dice game)” i „Role-playing dice (d4–d100)” we wszystkich 8 językach; angielski interfejs pokazuje teraz angielskie tytuły kart.

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 — wersja 1.0.0
- 1.0.0 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji

### 11 października 2026 (trzecie przejście)
- Symulator: szczegółowy wynik jest jednoznaczny (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; stałe nie pojawiają się już jako „= 2”); historia rzutów jest przechowywana lokalnie między sesjami (ostatnie 50, walidowane przy odczycie, usuwane z Ustawienia → dane). CSP: skróty przeliczone ponownie.

### 11 października 2026 (drugie przejście)
- Symulator: prawdopodobieństwo `P(S ≥/≤/= v)` z dokładnego rozkładu, symulacja 10 000 rzutów z porównaniem obserwowanego/dokładnego, kopiowanie historii (nowe teksty w 7 językach); nagłówki rozkładu przeniesione do `h3` (poprawna kolejność nagłówków); CSP: skróty przeliczone ponownie.

### 11 października 2026
- Dostępność: widżet wsparcia Buy Me a Coffee ma teraz rolę landmarku (`complementary`); axe-core zgłasza 0 naruszeń przy 1280 i 360 px. Skrypty i skróty CSP nie zostały zmodyfikowane.

## Status

Stabilna, wersja 2.2.0 (2026-10-27). 12 gier jest grywalnych przeciwko lokalnej SI, a 14 jest tylko w atlasie; symulator podaje dokładne rozkłady i zapytania o prawdopodobieństwo, lekcja prawdopodobieństwa rysuje je jako histogram, a z ziarna generowane są drukowane arkusze ćwiczeń (niezweryfikowane dydaktycznie). Ujednolicony lokalny tryb wieloosobowy jest planowany, niezaimplementowany. Zmiany: `CHANGELOG.md`.

## Offline

Jeden plik `index.html`: bez CDN, bez zewnętrznych czcionek ani skryptów, bez śledzenia, bez kont. Ścisła CSP blokuje połączenia sieciowe; service worker buforuje aplikację na potrzeby uruchamiania offline. Lekcja prawdopodobieństwa jest obliczana lokalnie na stronie.

## Licencja

MIT — zob. plik LICENSE.

## Autor

Alexandru-Ionuț Chiuță (Alexio).

## Podsumowanie

Jednoplikowy atlas gier w kości działający offline, z 26 hasłami; 12 jest grywalnych przeciwko lokalnej SI niebędącej LLM (Generala, 10000/Farkle, wariant Greed, Perudo, klasyczne Kości kłamcy, Mia, Craps z wirtualnymi żetonami, Pig, Big Pig, Chicago, Shut the box, Poker w kości), a pozostałe są tylko w atlasie. Kości używają `crypto.getRandomValues` z rejection sampling (opcjonalne ziarno). Bez sieci (ścisła CSP), bez telemetrii, nie jest to hazard na prawdziwe pieniądze. Interfejs w 8 językach; długie teksty zasad istnieją tylko po rumuńsku i angielsku (pozostałe języki pokazują angielski). SI nie oszukuje. Warianty oznaczone ⚠ są przybliżeniami lub udokumentowanymi wyborami domowymi. Licencja: MIT (zob. LICENSE).
