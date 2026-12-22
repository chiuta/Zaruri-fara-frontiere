# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartuv:** 2026-11-22

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Zar oyunlarınıñ ve yerli bir suniy zekâga qarşı maçlarnıñ atlası — bir tek HTML dosyası, oflayn, bağlılıqsız ve telemetriyasız.

**Canlı:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Ekran körünişi: devam etken bir Generala oyunu](screenshot.en.png)

**2.2.0 versiyasındaki yañılıq:** Simulyator sekmesinde *basmağa yaraşqan çalışma yapraqları* (alıştırmalar bir tohum sanı + seviyeden deterministik olaraq yaratıla, cevaplar tam olaraq esaplana, ihtiyariy cevap anahtarı sayfası; **didaktik olaraq tekşerilmegen**). 

**2.1.0 versiyasındaki yañılıq:** Simulyator sekmesinde bir *İhtimal dersi*: s yüzlü n zarnıñ cem'ini tam bir SVG histogramı (bütün sanlarnen sayuv, qaba küç ile sınalğan), ortaça, standart sapma, kesir olaraq P(cem' ≥ v), bir cedvel ve közetilgen ile tam sıqlıqlarnıñ 10.000 atışlıq qıyaslavı. Bak: `CHANGELOG.md`.

## Bu nedir

26 zar oyunı yazısından ibaret bir atlas; olardan **12-si** yerli bir suniy zekâga (til modeli degil, didaktik bir motor) qarşı **oynalmağa yaraşqan**, 14-i ise **ancaq atlastadır** (tasvirlengen, tatbiq etilmegen). Bundan ğayrı, umumiy bir zar simulyatorı. Er şey brauzerde, bir tek `index.html` dosyasından çalışa.

Bu, **real pul ile qumar aplikatsiyası degildir**: real bahis, pul qoyuv yaki qazanç yoqtır. Craps ancaq sanal fişler qullana.

## İmkânlar (kodda ve testlerde tekşerilgen)

- **Zarlar**: *ret etüvli nümune alma* (rejection sampling) ile `crypto.getRandomValues` (mod yanlılığı yoq). İhtiyariy olaraq, tekrarlanabilir oyunlar içün bir *tohum* (mulberry32) — bu halda zarlar tahmin etilebilir olalar ve aplikatsiya bunı bildire.
- Noqtalı ve qıymetni bergen `aria-label` olğan **büyük SVG zarlar**; atış animatsiyası `prefers-reduced-motion` tercihine ve Sazlamalardaki bir açqıçqa uya.
- Bir açqıç ve `navigator.languages` vasıtasınen avtomatik añlama ile **8 tilde interfeys** (RO/EN/FR/IT/ES/PT/DE/HU); `lang` dinamik olaraq yañartıla.
- **Klaviatura**: bütün areketler Tab/Enter/Space ile yetişilgen düymelerge saiptir; kerek yerlerde zar qısqa yolları (R = at, 1–5 = tut); tokunuv ğayeleri ≥ 44 px; körünüvli fokus; `aria-live` haberleri; 390 px da gorizontal çevirmesiz yerleşim.
- `localStorage` içinde **yerli statistika** (utuşlar/yeñilgiler/beraberlikler), ancaq mevcut olsa; Sazlamalardan silinip olur.
- **Simulyator**: `NdM` yazuvı, `+/−`, sabitler (1.000.000.000 ğa qadar), `d%`, eñ yuqarını/eñ aşağını tut/at (`kh/kl/dh/dl`), 100 zar / 1000 yüz / 12 terim ğadleri, tarih (soñki 50 atış, yerli olaraq saqlana). Tam taqsimat ancaq aralığı ≤ 400 qıymet olğan ve çıqımı az olğan ifadeler içün esaplana (aksi halde bir not köstere, sekme bloklanmay).
- **Simulyatorda tahlil** (tam taqsimatlı ifadeler): tam taqsimattan esaplanğan `P(S ≥ / ≤ / = v)` ihtimal soruvı (yaqın 1 : x nisbeti ile); közetilgen ortaça ve sıqlıqlarnı tam olğanlarnen qıyaslağan "10.000 atışnı simulyatsiya et" düymesi; "Tarihni kopiyala".
- 8 tilde sanlı haberlerde duzgün **çoqlıq** şekli (meselâ "1 roll" / "2 rolls").

## Variantlar

| Variant | Oynalmağa yaraşqanmı? | ⚠ Yaqınlaştırmalar / yetmegenler |
|---|---|---|
| Generala ("Yahtzee®" tipli qaideler, Hasbro'nıñ marqası) | ebet, 2–4 oyunçı | ⚠ "Generala" ismi başqa sanavlı İberiya-Amerika oyununı da bildire (straight 20, full house 30, poker 40, generala 50; ayrı bir yazı, ancaq atlas). Bu yerde: Yahtzee tipli sanav, ≥ 63 içün 35 bonus, ancaq "Generala" = 50 olsa 100 bonus, resmiy joker qaidesi (mecburiy). Bölgeviy variant yoq. |
| 10000 (Farkle) | ebet, 2–4 | Kanonik qaide yoqtır: "klassik" ögünden sazlama (ancaq 1'ler, 5'ler, üçlüler; 4/5/6'lı toplamlar eki mislge çıqara), sazlanabilir kirüv eşigi ve ğaye, ihtiyariy soñki tur. |
| Greed (variant) | ebet | Ancaq "kombinatsiyalar" ögünden sazlaması (1–6 straight ve üç çift = 1500); bu kanonik "Greed" qaidesi DEGİL. |
| Perudo (yalancı zarları) | ebet, 2–5 | Vesiqalanğan saylavlar: palifico ancaq ≥ 3 oyunçı ile, calza ruhsetli, turnı 1'ler (jokerler) ile açmaq yasaq (palifico yaki bir tek zar mustesna), yeñilgen soñki turnı aça ("calza"dan soñ onı çağırğan aça). |
| Liar's dice (klassik) | ebet, 2–5 | Eñ az variant: jokerler yoq, calza yoq, palifico yoq. |
| Mia (Meyer) | ebet, 2–4 | Ev qaideleri başqa-başqadır; "körünmegen stakannı berersiñ" varianti tatbiq etilmegen; bildirüvler qatiy artqan olmalı; doğru itiraz etilgen Mia 2 can ziyan ete. |
| Craps | ebet, 1 oyunçı | Pass / Don't pass / Come / Don't come ve aqiqiy oranlarda odds (ğadler 1×, 2×, 3×, 5×, 10×, 3-4-5×). YOQ: Place, Field, Hardways, proposition bahisleri; bahisler keri alınıp olmaz; Come odds come-out'ta qapalıdır; Don't'ta 12 = push. |
| Pig | ebet | — (yerli esaplanğan eñ yahşı suniy zekâ, 100'ge qadar Pig) |
| Big Pig | ebet | Variant: bir tek 1 = turnı ziyan etersiñ; çift 1 = 25; ğayrı çiftler = cem'niñ eki katı. Kanonik variant yoqtır. |
| Chicago | ebet, 2–4 | Ancaq basit variant (11 tur, ğaye 2–12); bahisli versiyalar yoq. Sırf bahıt oyunı. |
| Shut the box | ebet, siz suniy zekâga qarşı | Bir tur = bir kezek; 3/5/7 tur, qalğan taxtalar toplana; "bir zar" qaidesi ihtiyariy/mecburiy/asla. |
| Poker dice | ebet, siz suniy zekâga qarşı | 9–A elleri, 3 atışqa qadar; beraberlik evel tipke, soñra gruppalarnıñ yüzlerine köre çezile; teñ = beraberlik. |
| Argentine Generala, Yacht, Yatzy | ancaq atlas | Qıymetler bir tek menba ile kösterilmegen; qaideler başqa-başqadır. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, nontransitiv zarlar, rol oyunı zarları | ancaq atlas | Hulâsalar; "Pass the Pigs" ölçülgen ihtimallarsız simulyatsiya etilip olmaz; Barbut'nıñ qaideleri belgisizdir. |

## Suniy zekâ — o nedir ve ne degil

O til modeli degil. Bunlar didaktik motorlardır, er biri oyunnıñ yazısında samimiy tasvirlengen:

- **Generala**: 252 zar çoqlamasınıñ ve tekrar atış cedvellerinin üstünde tam expectimax, ve kategoriyanıñ "fırsat bedeliniñ" basit bir tahmini (empirik olaraq sazlanğan parametrler: 300+ SZ-SZ oyununda ortaça sanav ≈ 241,5; eñ yahşı degil).
- **10000/Greed**: evristika (Farkle ihtimalı ve sayuv ile beklenilgen qazanç, sabit eşiklerde bankaga qoya). Eñ yahşı degil.
- **Perudo/Liar's dice**: öz zarlarından + zarlarnıñ umumiy sanından + teklif tarihinden binomial ihtimallar, beklenilgen qıymet ile qarar. Testlerde asla "calza" saylamay.
- **Mia**: basit evristika; yalan aytıp ola.
- **Pig/Big Pig**: brauzerde qıymet iteratsiyası ile esaplanğan eñ yahşı siyaset (ilk açılışta bir qaç saniye, ilerleyiş çubuğı ile).
- **Shut the box**: 512 taxta alı üstünde tam dinamik programlaştırma.
- **Poker dice**: keçiş cedvelleri vasıtasınen tam siyaset.
- **Chicago/Craps**: qarar beren suniy zekâ yoq (bahıt).

**Suniy zekâ aldamay.** Başqalarınıñ gizli zarlarını (Perudo, Mia) körmey ve kelecek atışlarnı bilmey. Perudo içün, qarşıdaşlarnıñ zarlarını permutatsiya etken ve suniy zekânıñ qararınıñ o saylı qalğanını tekşergen bir test bar. "Zorluq" çubuğı yoqtır: seviyeler yoqtır.

## Qullanıcı rehberi

1. `index.html` dosyasını açıñız (çift basuv ile yaki Canlı sayfadan).
2. **Atlas**'ta yazılarnı közden keçirirsiñiz; süzgüçler ve qıdıruv cedvelni daraltalar. "Qaideler ve notlar" yazıda açıla.
3. Oynalmağa yaraşqan yazıda **▶ Oyna** düymesini basıñız (yaki **Oyna** sekmesinden saylañız), sazlamalarnı qoyuñız ve **Başla**'nı basıñız.
4. Sizniñ kezegiñizde: atıñız (R), tutulacaq zarlarnı (1–5) ve kategoriyanı/areketni saylañız. Bir `aria-live` haberi ne olğanını bildire.
5. **Simulyator**: `2d6+3` yazıñız ve At'nı basıñız.
6. **Sazlamalar**: animatsiya, tohum (ihtiyariy), yerli malümatnı silüv.

Not: Oyun vaqtında tilni deñiştirüv cari oyunnı **yañıdan başlata**.

## Tiller

Interfeys unsurları (düymeler, haberler, menyular, er oyunnıñ qısqa qaideleri) bütün 8 tilde. **Atlastaki uzun metinler (qaideler, menşe, ⚠ notları, suniy zekâ tasviri, Aqqında bölüği) ancaq rumen ve ingliz tillerinde bar**; FR/IT/ES/PT/DE/HU tillerinde metin ingliz tilinde köstere, `lang="en"` ile işaretlengen ve ihtiyatlı "metin ingliz tilindedir" notu ile. Bir test 8 tilde i18n açqıçlarınıñ ve `{…}` deñiştirmeleriniñ paritetini tekşere.

## Mahremlik ve ağ

- Sıfır ağ soruvı: qatiy CSP `default-src 'none'`, `script-src` ancaq sha256 hash ile (3 inline skript), `style-src 'unsafe-inline'` (interfeysten qoyulğan stiller içün kerek), `img-src data:`, `connect-src` yoq. `fetch`, `eval` yaki `innerHTML` yoqtır (yetkizilgen dosyada qıdıruv ile tekşerildi).
- `localStorage` ancaq `try/catch` içinde (til, animatsiya, tohum, statistika, simulyator tarihi — soñki 50 atış; Sazlamalardan siline); aplikatsiya onsız da çalışa.
- Yalğız tışqı bağlantılar sayfanıñ aşağı kısmında/bucağında: Buy Me a Coffee ve GitHub, `rel="noopener"` ile.
- Hesap yoq, cookie yoq, analitika yoq.

## Ğadler ve tenbiler

- Real pul ile qumar oyunı degil; Craps'taki fişler sanaldır.
- Zikir etilgen ticariy isimler (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) saiplerine aittir; aplikatsiya olarnen bağlı degil. Serlevalar an'aneviy/umumiy isimlerni qullana; lâkin "Perudo" ve "Farkle" ğayrı istihsalcılar tarafından da ticariy olaraq qullanıla (serlevada qaldırılmaları muharrirniñ qararıdır).
- ⚠ ile işaretlengen variantlar "resmiy qaide" degil, yaqınlaştırmalar yaki vesiqalanğan saylavlardır.
- Pig: eñ yahşı siyasetniñ esaplanuvı yavaş telefonlarda bir qaç saniye ala.
- Tatbiq etilmegenler: renk körlüği içün alternativ simvoller (zarlar qıymet içün renk degil, noqtalar qullana), "suniy zekânıñ zarlarını köster" rejimi.
- Avtomatik testler pakette degil, muharrirniñ çalışma maydanındadır (raportqa bakıñız).

## Menbalar

- Yahtzee/Generala qaideleri (kategoriyalar, 35 bonus, 100 bonus, resmiy joker qaidesi): Wikipedia, "Yahtzee" (bu oturımda tekşerildi) ve istihsalcı yayımlağan qaideler (esten; resmiy metin ile qıyaslanmadı).
- Eñ yahşı Pig (100'de birinci oyunçı içün ≈ 53,06%): "Optimal Play of the Dice Game Pig" makalesi (The UMAP Journal, 2004); qıymet testlerde öz esaplamamız ile tekrarlandı (0,0006 toleransı içinde).
- Liar's dice / Perudo, Mia, Pig, Craps, Shut the box, Farkle: müvafıq Wikipedia makaleleri ve oyun qaideleri tasvirleri; aniq qaideler başqa-başqadır ve saylanğan variantlar yuqarıda sanalğan.
- Craps: pass-line ihtimalı 244/495 tam esaplama ve simulyatsiya ile tekşerildi; aqiqiy oranlar 2:1 / 3:2 / 6:5 ("lay" içün 1:2 / 2:3 / 5:6) ve 3-4-5×, Wikipedia, "Craps"qa köre.
- Perudo/Dudo (teklif tertibi, joker olaraq 1'ler, palifico, calza, açılış): Wikipedia, "Dudo"; rulespal.com'da yayımlanğan Perudo qaideleri.
- Mia: Wikipedia, "Mia (game)" (tertip 31 … 65, 11 … 66, 21; doğru itiraz etilgen Mia = 2 can). Bu yerde bildirüv evelkisinden *qatiy* büyük olmalı (bazı menbalar "teñ yaki büyük"ni qabul eteler).
- Big Pig (bir tek 1 = turnı ziyan etersiñiz, çift 1 = 25, ğayrı çiftler = cem'niñ eki katı): programlaştırma kurslarında qullanılğan didaktik tasvir; kanonik qaide yoqtır.
- İberiya-Amerika Generala (atlasta zikir etilgen qıymetler): Wikipedia, "Generala".
- Mustaqil denetleme: yuqarıdaki qaideler ekinci bir agent tarafından tekrar oqulğan;.

## Yerli çalıştıruv

Qurmağa, serverge yaki yüklemege ihtiyaç yoq: `index.html` dosyasını zamanaviy bir brauzerde açıñız.

## Tarih / Deñişiklikler jurnalı

### 1.2.8 — 2026-10-23
- Macar tili: "Liar’s dice" haberi endi qaç can ziyan olğanını köstere (er vaqıt bir diye edi).
- Yerli alet: saqlanğan/ithal etilgen nusqadaki sonsuz olmağan eñ yahşı sanav 0 olaraq oquna.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: saqlanğan alet (til, animatsiya, tohum, statistika, atış tarihi) endi `zaruri-fara-frontiere.state` altında saqlana; eski `zff` açqıçı başlağanda avtomatik köçürile (eski .fff.json yedegi ithal etilgennen soñ da), şunıñ içün mevcut statistika ve tarih saqlana.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: tokunuv ğayeleri ve eñ az metin ölçüsi

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteratsiya, clickjacking'ke qarşı qorçalav.

### 1.2.3 — 2026-10-22
- Qalğan ancaq ingliz tilindeki bütün kartoçqa altserlevaları (Poker dice, Greed (variant), Liar’s dice (classic), Non-transitive dice, Generala (Argentine), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) endi bütün 8 til içün til lugatında.

### 1.2.2 — 2026-10-22
- Ancaq ingliz tilindeki "Generala (five-dice game)" ve "Role-playing dice (d4–d100)" kartoçqa etiketleri 8 tilniñ cümlesine yerlileştirildi; ingliz interfeysi endi ingliz kartoçqa serlevalarını köstere.

### 1.1.0 — 2026-10-14
- Yedek ve malümatnı etiketlev (fff-kit).

### 12 oktyabr 2026 — versiya 1.0.0
- 1.0.0 — 2026-10-12: versiya ve soñki yañartuv tarihi aplikatsiyada kösterile

### 11 oktyabr 2026 (üçünci keçiş)
- Simulyator: tafsilâtlı netice añlaşılır (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; sabitler endi "= 2" olaraq körünmey); atış tarihi oturımlar arasında yerli olaraq saqlana (soñki 50, oquğanda tasdiqlana, Sazlamalar → malümat'tan siline). CSP: hashler tekrar esaplandı.

### 11 oktyabr 2026 (ekinci keçiş)
- Simulyator: tam taqsimattan `P(S ≥/≤/= v)` ihtimalı, közetilgen/tam qıyaslavı ile 10.000 atışlıq simulyatsiya, tarihni kopiyalav (7 tilde yañı metinler); taqsimat serlevaları `h3`'ke köçürildi (duzgün serleva tertibi); CSP: hashler tekrar esaplandı.

### 11 oktyabr 2026
- Erişilebilirlik: Buy Me a Coffee destek vidjeti endi landmark rolüne (`complementary`) saip; axe-core 1280 ve 360 px da 0 qaidebozuv bildire. Skriptler ve CSP hashleri deñiştirilmedi.

## Vaziyet

Qarar, versiya 2.2.0 (2026-10-27). 12 oyun yerli suniy zekâga qarşı oynalmağa yaraşqan ve 14-i ancaq atlastadır; simulyator tam taqsimatlar ve ihtimal soruvlarını bere, ihtimal dersi olarnı histogram olaraq çize, ve basmağa yaraşqan çalışma yapraqları (didaktik olaraq tekşerilmegen) bir tohumdan yaratıla. Birleşik yerli çoq oyunçılı rejim planlanğan, tatbiq etilmegen. Deñişiklikler: `CHANGELOG.md`.

## Oflayn

Bir tek dosya, `index.html`: CDN yoq, tışqı şriftler yaki skriptler yoq, izlev yoq, hesaplar yoq. Qatiy CSP ağ bağlantılarını bloklay; service worker aplikatsiyanı oflayn başlav içün keşte saqlay. İhtimal dersi sayfada yerli olaraq esaplana.

## Litsenziya

MIT — LICENSE dosyasına bakıñız.

## Muharrir

Alexandru-Ionuț Chiuță (Alexio).

## Hulâsa

26 yazılı, bir dosyalı, oflayn zar oyunları atlası; 12-si LLM olmağan yerli bir suniy zekâga qarşı oynalmağa yaraşqan (Generala, 10000/Farkle, Greed varianti, Perudo, klassik Liar's dice, Mia, sanal fişli Craps, Pig, Big Pig, Chicago, Shut the box, Poker dice), qalğanı ancaq atlastadır. Zarlar ret etüvli nümune alma ile `crypto.getRandomValues` qullana (ihtiyariy tohum). Ağ yoq (qatiy CSP), telemetriya yoq, real pul ile qumar degil. 8 tilde interfeys; uzun qaide metinleri ancaq rumen ve ingliz tillerinde bar (ğayrı tillerde ingliz tili kösterile). Suniy zekâ aldamay. ⚠ ile işaretlengen variantlar yaqınlaştırmalar yaki vesiqalanğan ev saylavlarıdır. Litsenziya: MIT (bakıñız LICENSE).
