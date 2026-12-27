# Changelog — Zaruri fără frontiere

Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH. Istoricul versiunilor anterioare se află în secțiunea „Istoric / Changelog” din `README.ro.md`.

## 2.4.2 — 2026-12-27

- La reîncărcare rămâne presetarea aleasă, cu istoricul ei; istoricul respins se păstrează
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Data afișată lângă versiune (în pagină / în copia de siguranță) rămăsese la o lansare veche: aliniată cu `last-updated`.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.3.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.2.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-10-27

### Adăugat
- **Fișe de lucru tipăribile** (fila Simulator, sub „Lecție de probabilități”): număr de bază (0–999999), nivel (1–3) și număr de exerciții (1–30) → aceeași fișă pe orice dispozitiv (`ZFF.worksheet(seed, nivel, număr)`, PRNG mulberry32). Șapte tipuri de întrebări: rezultate posibile, în câte moduri se obține o sumă, P(S ≥ v) ca fracție, suma cea mai frecventă, media, P(cel puțin o dată fața maximă), P(toate zarurile identice). Răspunsurile se calculează exact; butoane „Tipărește fișa” și „Tipărește cu baremul” (barem pe a doua pagină, `@media print`, alb-negru).
- Textele sunt în 8 limbi (fr/it/es/pt/de/hu: traducere automată, neverificată nativ).
- Test nou `tests/worksheet.test.mjs` (18 verificări): determinism, **toate răspunsurile verificate prin enumerare brută independentă** (3 niveluri × 5 numere × 30 de exerciții), toate cele 7 tipuri, PDF A4 de 2 pagini, 8 limbi, mobil, 0 cereri de rețea.

### Marcaj onest
- Fișele **nu au fost revizuite de un cadru didactic** (neverificat didactic); sunt marcate astfel în aplicație și pe foaia tipărită. Corectitudinea matematică a răspunsurilor este verificată prin test; adecvarea pedagogică, nu.

### Neschimbat
- Offline, fără CDN/urmărire/conturi; hash-urile CSP recalculate. `tests/probability-lesson.test.mjs` (25) și `tests/rules-engine.test.mjs` (57) rămân verzi.
- „Mod multiplayer local unificat”: **planificat**, nu implementat.

## 2.1.0 — 2026-10-27

### Adăugat
- **Lecție de probabilități** (fila Simulator): histogramă SVG a sumei a *n* zaruri cu *s* fețe (n = 1–8, s ∈ {4, 6, 8, 10, 12, 20}), cu bara/barile cele mai frecvente evidențiate. Afișează numărul de combinații pentru fiecare sumă, media, abaterea standard, suma cea mai frecventă, **P(suma ≥ v)** ca fracție exactă (ex. 3d6, v = 10: 135 / 216 = 62,50 %) și un tabel (sumă, combinații, probabilitate) accesibil de la tastatură. Butonul „Aruncă de 10 000 de ori și compară” suprapune frecvențele observate peste barele exacte (legea numerelor mari).
- Calculul este **exact**: `ZFF.lessonCounts(n, s)` numără cu numere întregi (programare dinamică), fără aproximări; refuză parametrii care ar depăși precizia întreagă.
- Texte în cele 8 limbi (fr/it/es/pt/hu/de: traduceri automate, neverificate nativ).
- Test nou: `tests/probability-lesson.test.mjs` (25 de verificări): valori cunoscute (2d6, 3d6), enumerare completă pentru 3d4, 4d3, 2d8, 1d10, 5d4, suma = s^n, media și varianța analitice, concordanță cu `exactDistribution`, simetrie, interfață, 8 limbi, mobil, 0 cereri de rețea.

### Neschimbat
- Offline: un singur `index.html`, fără CDN, fără urmărire, fără conturi. Hash-urile CSP ale scripturilor inline au fost recalculate. `tests/rules-engine.test.mjs`: 57 ok / 0 fail, înainte și după.
- „Mod multiplayer local unificat”: **planificat**, nu implementat.

## 2.2.3 — 2026-11-08

- Simulatorul păstrează în starea salvată expresia și numărul de aruncări (reproducerea experimentelor); test `sim-parametri`.
