# Zaruri fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Zar oyunları ve yerel bir yapay zekâya karşı maçlardan oluşan bir atlas — tek bir HTML dosyası, çevrimdışı, bağımlılıksız ve telemetrisiz.

**Canlı:** https://chiuta.github.io/Zaruri-fara-frontiere/

![Ekran görüntüsü: devam eden bir Generala oyunu](screenshot.en.png)

**2.2.0 sürümündeki yenilik:** Simülatör sekmesinde *yazdırılabilir çalışma kâğıtları* (alıştırmalar bir tohum sayısı + seviyeden deterministik olarak üretilir, yanıtlar tam olarak hesaplanır, isteğe bağlı yanıt anahtarı sayfası; **didaktik olarak doğrulanmamıştır**). 

**2.1.0 sürümündeki yenilik:** Simülatör sekmesinde bir *Olasılık dersi*: s yüzlü n zarın toplamının tam bir SVG histogramı (tamsayı sayımı, kaba kuvvetle sınanmış), ortalama, standart sapma, kesir olarak P(toplam ≥ v), bir tablo ve gözlenen ile tam frekansların 10.000 atışlık karşılaştırması. Bkz. `CHANGELOG.md`.

## Nedir

26 zar oyunu girdisinden oluşan bir atlas; bunların **12'si** yerel bir yapay zekâya (bir dil modeli değil, didaktik bir motor) karşı **oynanabilir**, 14'ü ise **yalnızca atlastadır** (anlatılmış, uygulanmamış). Ayrıca genel amaçlı bir zar simülatörü. Her şey tarayıcıda, tek bir `index.html` dosyasından çalışır.

Bu, **gerçek paralı bir kumar uygulaması değildir**: gerçek bahis, para yatırma veya kazanç yoktur. Craps yalnızca sanal fişler kullanır.

## Özellikler (kodda ve testlerde doğrulanmıştır)

- **Zarlar**: *reddetmeli örnekleme* (rejection sampling) ile `crypto.getRandomValues` (mod yanlılığı yok). İsteğe bağlı olarak, tekrarlanabilir oyunlar için bir *tohum* (mulberry32) — bu durumda zarlar öngörülebilir olur ve uygulama bunu belirtir.
- Noktalı ve değeri veren bir `aria-label` taşıyan **büyük SVG zarlar**; atış animasyonu `prefers-reduced-motion` tercihine ve Ayarlar'daki bir anahtara uyar.
- Bir anahtar ve `navigator.languages` üzerinden otomatik algılama ile **8 dilde arayüz** (RO/EN/FR/IT/ES/PT/DE/HU); `lang` dinamik olarak güncellenir.
- **Klavye**: tüm eylemler Tab/Enter/Space ile erişilebilen düğmelere sahiptir; uygun yerlerde zar kısayolları (R = at, 1–5 = tut); dokunma hedefleri ≥ 44 px; görünür odak; `aria-live` iletileri; 390 px'te yatay kaydırmasız düzen.
- `localStorage` içinde **yerel istatistikler** (galibiyet/mağlubiyet/beraberlik), yalnızca kullanılabilirse; Ayarlar'dan silinebilir.
- **Simülatör**: `NdM` gösterimi, `+/−`, sabitler (1.000.000.000'a kadar), `d%`, en yükseği/en düşüğü tut/at (`kh/kl/dh/dl`), 100 zar / 1000 yüz / 12 terim sınırları, geçmiş (son 50 atış, yerel olarak saklanır). Tam dağılım yalnızca aralığı ≤ 400 değer olan ve maliyeti düşük ifadeler için hesaplanır (aksi halde bir not gösterilir, sekme engellenmez).
- **Simülatörde analiz** (tam dağılımı olan ifadeler): tam dağılımdan hesaplanan `P(S ≥ / ≤ / = v)` olasılık sorgusu (yaklaşık 1 : x oranıyla); gözlenen ortalama ve frekansları tam olanlarla karşılaştıran "10.000 atışı simüle et" düğmesi; "Geçmişi kopyala".
- 8 dilde sayı içeren iletilerde doğru **çoğul** biçimi (ör. "1 roll" / "2 rolls").

## Varyantlar

| Varyant | Oynanabilir mi? | ⚠ Yaklaşıklıklar / eksikler |
|---|---|---|
| Generala ("Yahtzee®" türü kurallar, bir Hasbro ticari markası) | evet, 2–4 oyuncu | ⚠ "Generala" adı, farklı puanlamaya sahip İber-Amerikan oyununu da belirtir (kent 20, full house 30, poker 40, generala 50; ayrı bir girdi, yalnızca atlas). Burada: Yahtzee türü puanlama, ≥ 63 için 35 bonus, yalnızca "Generala" = 50 ise 100 bonus, resmî joker kuralı (zorunlu). Bölgesel varyant yok. |
| 10000 (Farkle) | evet, 2–4 | Kanonik kural yoktur: "klasik" ön ayar (yalnızca 1'ler, 5'ler, üçlüler; 4/5/6'lı takımlar ikiye katlar), yapılandırılabilir giriş eşiği ve hedef, isteğe bağlı son tur. |
| Greed (varyant) | evet | Yalnızca "kombinasyonlar" ön ayarı (1–6 kent ve üç çift = 1500); bu kanonik bir "Greed" kuralı DEĞİLDİR. |
| Perudo (yalancı zarı) | evet, 2–5 | Belgelenmiş seçimler: palifico yalnızca ≥ 3 oyuncuyla, calza serbest, bir turu 1'lerle (jokerler) açmak yasak (palifico veya tek zar hariç), kaybeden sonraki turu açar ("calza"dan sonra onu çağıran açar). |
| Liar's dice (klasik) | evet, 2–5 | Asgari varyant: joker yok, calza yok, palifico yok. |
| Mia (Meyer) | evet, 2–4 | Ev kuralları değişir; "görülmemiş bardağı pas verirsiniz" varyantı uygulanmamıştır; duyurular kesinlikle artan olmalıdır; doğru itiraz edilen bir Mia 2 can kaybettirir. |
| Craps | evet, 1 oyuncu | Pass / Don't pass / Come / Don't come ve gerçek oranlarda odds (sınırlar 1×, 2×, 3×, 5×, 10×, 3-4-5×). YOK: Place, Field, Hardways, proposition bahisleri; bahisler geri çekilemez; Come odds come-out'ta kapalıdır; Don't'ta 12 = push. |
| Pig | evet | — (yerel olarak hesaplanan en iyi yapay zekâ, 100'e kadar Pig) |
| Big Pig | evet | Varyant: tek bir 1 = turu kaybedersiniz; çift 1 = 25; diğer çiftler = toplamın iki katı. Kanonik bir varyant yoktur. |
| Chicago | evet, 2–4 | Yalnızca basit varyant (11 tur, hedef 2–12); bahisli sürümler yok. Salt şans oyunu. |
| Shut the box | evet, siz yapay zekâya karşı | Bir tur = bir el; 3/5/7 tur, kalan taşlar toplanır; "tek zar" kuralı isteğe bağlı/zorunlu/hiçbir zaman. |
| Poker dice | evet, siz yapay zekâya karşı | 9–A elleri, en fazla 3 atış; beraberlik önce türe, sonra grupların yüzlerine göre çözülür; eşit = berabere. |
| Argentine Generala, Yacht, Yatzy | yalnızca atlas | Değerler tek bir kaynağa dayanmaz; kurallar değişir. |
| Hazard, Sic Bo, Cee-lo, Ship-Captain-Crew, Crown & Anchor, Bunco, Barbut, Skunk, Pass the Pigs, geçişsiz zarlar, rol yapma zarları | yalnızca atlas | Özetler; "Pass the Pigs" ölçülmüş olasılıklar olmadan simüle edilemez; Barbut'un kuralları belirsizdir. |

## Yapay zekâ — nedir ve ne değildir

Bir dil modeli değildir. Her biri oyunun girdisinde dürüstçe anlatılan didaktik motorlardır:

- **Generala**: 252 zar çoklu kümesi ve yeniden atış tabloları üzerinde tam expectimax, artı kategorinin "fırsat maliyetinin" basit bir tahmini (ampirik olarak ayarlanmış parametreler: 300'den fazla YZ-YZ oyununda ortalama puan ≈ 241,5; en iyi değildir).
- **10000/Greed**: sezgisel (Farkle şansı ve sayım yoluyla beklenen kazanç, sabit eşiklerde banka). En iyi değildir.
- **Perudo/Liar's dice**: kendi zarlarından + toplam zar sayısından + teklif geçmişinden iki terimli olasılıklar, beklenen değerle karar. Testlerde asla "calza" seçmez.
- **Mia**: basit sezgisel; yalan söyleyebilir.
- **Pig/Big Pig**: tarayıcıda değer yinelemesiyle hesaplanan en iyi politika (ilk açılışta birkaç saniye, bir ilerleme çubuğuyla).
- **Shut the box**: 512 taş durumu üzerinde tam dinamik programlama.
- **Poker dice**: geçiş tabloları aracılığıyla tam politika.
- **Chicago/Craps**: karar veren yapay zekâ yok (şans).

**Yapay zekâ hile yapmaz.** Başkalarının gizli zarlarını (Perudo, Mia) görmez ve gelecekteki atışları bilmez. Perudo için, rakiplerin zarlarını permüte eden ve yapay zekânın kararının aynı kaldığını denetleyen bir test vardır. Bir "zorluk" çubuğu yoktur: seviye yoktur.

## Kullanım kılavuzu

1. `index.html` dosyasını açın (çift tıklayarak veya Canlı sayfadan).
2. **Atlas**'ta girdilere göz atarsınız; filtreler ve arama listeyi daraltır. "Kurallar ve notlar" girdide açılır.
3. Oynanabilir bir girdide **▶ Oyna** düğmesine basın (veya **Oyna** sekmesinden seçin), seçenekleri ayarlayın ve **Başlat**'a basın.
4. Sıranızda: atın (R), tutulacak zarları (1–5) ve kategoriyi/eylemi seçin. Bir `aria-live` iletisi olanı duyurur.
5. **Simülatör**: `2d6+3` yazın ve At'a basın.
6. **Ayarlar**: animasyon, tohum (isteğe bağlı), yerel verilerin silinmesi.

Not: Oyun sırasında dili değiştirmek mevcut oyunu **yeniden başlatır**.

## Diller

Arayüz öğeleri (düğmeler, iletiler, menüler, her oyunun kısa kuralları) 8 dilin hepsindedir. **Atlastaki uzun metinler (kurallar, kökenler, ⚠ notları, yapay zekâ açıklaması, Hakkında bölümü) yalnızca Rumence ve İngilizcedir**; FR/IT/ES/PT/DE/HU dillerinde metin, `lang="en"` ile işaretlenerek ve ihtiyatlı bir "metin İngilizcedir" notuyla İngilizce gösterilir. Bir test, 8 dilde i18n anahtarlarının ve `{…}` yer değiştirmelerinin eşitliğini denetler.

## Gizlilik ve ağ

- Sıfır ağ isteği: katı CSP `default-src 'none'`, `script-src` yalnızca sha256 özeti ile (3 satır içi betik), `style-src 'unsafe-inline'` (arayüzden ayarlanan stiller için gerekli), `img-src data:`, `connect-src` yok. `fetch`, `eval` veya `innerHTML` yoktur (teslim edilen dosyada arama yapılarak denetlendi).
- `localStorage` yalnızca `try/catch` içinde (dil, animasyon, tohum, istatistikler, simülatör geçmişi — son 50 atış; Ayarlar'dan silinir); uygulama onsuz da çalışır.
- Tek harici bağlantılar sayfanın alt bilgisinde/köşesindedir: Buy Me a Coffee ve GitHub, `rel="noopener"` ile.
- Hesap yok, çerez yok, analitik yok.

## Sınırlar ve uyarılar

- Gerçek paralı bir kumar oyunu değildir; Craps'taki fişler sanaldır.
- Anılan ticari adlar (Yahtzee®, Perudo®, Pass the Pigs®, Kniffel®) sahiplerine aittir; uygulama bunlarla bağlantılı değildir. Başlıklar geleneksel/genel adları kullanır; ancak "Perudo" ve "Farkle" başka üreticiler tarafından da ticari olarak kullanılmaktadır (başlıkta tutulmaları yazarın kararıdır).
- ⚠ ile işaretlenen varyantlar, "resmî kural" değil, yaklaşıklıklar veya belgelenmiş seçimlerdir.
- Pig: en iyi politikanın hesaplanması yavaş telefonlarda birkaç saniye sürer.
- Uygulanmayanlar: renk körlüğü için alternatif semboller (zarlar değer için renk değil noktalar kullanır), "yapay zekânın zarlarını göster" modu.
- Otomatik testler pakette değil, yazarın çalışma alanındadır (rapora bakın).

## Kaynaklar

- Yahtzee/Generala kuralları (kategoriler, 35 bonus, 100 bonus, resmî joker kuralı): Wikipedia, "Yahtzee" (bu oturumda denetlendi) ve üreticinin yayımladığı kurallar (hafızadan; resmî metinle karşılaştırılmadı).
- En iyi Pig (100'de ilk oyuncu için ≈ %53,06): "Optimal Play of the Dice Game Pig" makalesi (The UMAP Journal, 2004); değer, testlerde kendi hesabımızla yeniden üretildi (0,0006 toleransı içinde).
- Liar's dice / Perudo, Mia, Pig, Craps, Shut the box, Farkle: ilgili Wikipedia makaleleri ve oyun kuralı açıklamaları; kesin kurallar değişir ve seçilen varyantlar yukarıda listelenmiştir.
- Craps: pass-line olasılığı 244/495 tam hesap ve simülasyonla doğrulandı; gerçek oranlar 2:1 / 3:2 / 6:5 ("lay" için 1:2 / 2:3 / 5:6) ve 3-4-5×, Wikipedia, "Craps"a göre.
- Perudo/Dudo (teklif sırası, joker olarak 1'ler, palifico, calza, açılış): Wikipedia, "Dudo"; rulespal.com'da yayımlanan Perudo kuralları.
- Mia: Wikipedia, "Mia (game)" (sıra 31 … 65, 11 … 66, 21; doğru itiraz edilen bir Mia = 2 can). Burada duyuru öncekinden *kesinlikle* büyük olmalıdır (bazı kaynaklar "eşit veya büyük"ü kabul eder).
- Big Pig (tek bir 1 = turu kaybedersiniz, çift 1 = 25, diğer çiftler = toplamın iki katı): programlama derslerinde kullanılan didaktik bir tanım; kanonik kural yoktur.
- İber-Amerikan Generala (atlasta anılan değerler): Wikipedia, "Generala".
- Bağımsız denetim: yukarıdaki kurallar ikinci bir ajan tarafından yeniden okundu;.

## Yerel çalıştırma

Derleme, sunucu veya kurulum gerektirmez: `index.html` dosyasını modern bir tarayıcıda açın.

## Geçmiş / Değişiklik günlüğü

### 1.2.8 — 2026-10-23
- Macarca: "Liar’s dice" iletisi artık kaç can kaybedildiğini gösteriyor (her zaman bir diyordu).
- Yerel durum: saklanan/içe aktarılan bir kopyadaki sonlu olmayan en iyi puan 0 olarak okunur.

### 1.2.7 — 2026-10-23
- fff-kit 1.2.0: kayıtlı durum (dil, animasyon, tohum, istatistikler, atış geçmişi) artık `zaruri-fara-frontiere.state` altında saklanır; eski `zff` anahtarı açılışta otomatik olarak taşınır (eski bir .fff.json yedeği içe aktarıldıktan sonra da), böylece mevcut istatistikler ve geçmiş korunur.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama saldırısı (clickjacking) koruması.

### 1.2.3 — 2026-10-22
- Yalnızca İngilizce kalan tüm kart alt başlıkları (Poker dice, Greed (variant), Liar’s dice (classic), Non-transitive dice, Generala (Argentine), Perudo, 10000 / Farkle, Shut the box, Pass the Pigs) artık 8 dilin tümü için dil sözlüğündedir.

### 1.2.2 — 2026-10-22
- Yalnızca İngilizce olan "Generala (five-dice game)" ve "Role-playing dice (d4–d100)" kart etiketleri 8 dilin tümüne yerelleştirildi; İngilizce arayüz artık İngilizce kart başlıklarını gösteriyor.

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 — sürüm 1.0.0
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor

### 11 Ekim 2026 (üçüncü geçiş)
- Simülatör: ayrıntılı sonuç belirsizlik taşımaz (`4d6kh3 [2, 4, 3, 4] → [3, 4, 4] = 11  ·  + 2`; sabitler artık "= 2" olarak görünmez); atış geçmişi oturumlar arasında yerel olarak saklanır (son 50, okunurken doğrulanır, Ayarlar → veriler'den silinir). CSP: özetler yeniden hesaplandı.

### 11 Ekim 2026 (ikinci geçiş)
- Simülatör: tam dağılımdan `P(S ≥/≤/= v)` olasılığı, gözlenen/tam karşılaştırmalı 10.000 atışlık simülasyon, geçmişi kopyalama (7 dilde yeni metinler); dağılım başlıkları `h3`'e taşındı (doğru başlık sırası); CSP: özetler yeniden hesaplandı.

### 11 Ekim 2026
- Erişilebilirlik: Buy Me a Coffee destek bileşeni artık bir landmark rolüne (`complementary`) sahip; axe-core 1280 ve 360 px'te 0 ihlal bildiriyor. Betikler ve CSP özetleri değiştirilmedi.

## Durum

Kararlı, sürüm 2.2.0 (2026-10-27). 12 oyun yerel yapay zekâya karşı oynanabilir, 14'ü yalnızca atlastadır; simülatör tam dağılımlar ve olasılık sorguları verir, olasılık dersi bunları histogram olarak çizer ve yazdırılabilir çalışma kâğıtları (didaktik olarak doğrulanmamış) bir tohumdan üretilir. Birleşik bir yerel çok oyunculu mod planlanmıştır, uygulanmamıştır. Değişiklikler: `CHANGELOG.md`.

## Çevrimdışı

Tek bir dosya, `index.html`: CDN yok, harici yazı tipi veya betik yok, izleme yok, hesap yok. Katı bir CSP ağ bağlantılarını engeller; bir service worker uygulamayı çevrimdışı başlatma için önbelleğe alır. Olasılık dersi sayfada yerel olarak hesaplanır.

## Lisans

MIT — LICENSE dosyasına bakın.

## Yazar

Alexandru-Ionuț Chiuță (Alexio).

## Özet

26 girdili, tek dosyalı, çevrimdışı bir zar oyunu atlası; 12'si LLM olmayan yerel bir yapay zekâya karşı oynanabilir (Generala, 10000/Farkle, Greed varyantı, Perudo, klasik Liar's dice, Mia, sanal fişli Craps, Pig, Big Pig, Chicago, Shut the box, Poker dice), geri kalanı yalnızca atlastadır. Zarlar reddetmeli örnekleme ile `crypto.getRandomValues` kullanır (isteğe bağlı tohum). Ağ yok (katı CSP), telemetri yok, gerçek paralı kumar değildir. 8 dilde arayüz; uzun kural metinleri yalnızca Rumence ve İngilizcedir (diğer dillerde İngilizce gösterilir). Yapay zekâ hile yapmaz. ⚠ ile işaretlenen varyantlar yaklaşıklıklar veya belgelenmiş ev seçimleridir. Lisans: MIT (bkz. LICENSE).
