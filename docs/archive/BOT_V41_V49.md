# Bot geliştirme geçmişi — V41–V49

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/BOT_AI_V41_US_KAPISI_NAVIGASYON_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V41_US_KAPISI_NAVIGASYON_TR.md)

# FRONT OPERATION — V41: Üs Geçiş Rotaları ve Fiziksel Çarpışma Düzeltmesi

**Tarih:** 23 Kasım 2026  
**Başlangıç:** `ai/v40-bot-telemetry-balance`  
**Geliştirme:** `ai/v41-gate-navigation-fix`  
**PR:** https://github.com/zxc28tarik/FRONT-OPERATION/pull/3

## V40 teşhisi

İkinci bağımsız 600 **simüle saniyelik** bot motoru stresinde toplam 754 sıkışma kurtarma görüldü. Bunların 264'ü 39 numaralı kırmızı üs kapısı ve 259'u 3 numaralı mavi üs kapısı düğümünde gerçekleşti (523/754, yaklaşık %69,4).

Bu iki nokta yalnızca taktik açısından dar değildi: **yol noktaları fiziksel bariyerin içindeydi**. V40 navigasyon düğümleri `(0,0,+45)` ve `(0,0,-45)` konumundaydı. Gerçek oyun haritasında z=+44,5 ve -44,5'te orta bariyerler `6,5 x 1,3 x 1,2 m` olarak oluşturulmuştu. Bu iki nokta A* grafiğinde var ama `resolveHorizontalCollision` açısından erişilemezdi. Ek olarak üs yan duvarları z=±42'de geçişleri kısıtlıyordu.

## V41 çözümü

- Düğüm **3** mavi üste batı yan geçidine `(-26, 0, +44)` konumuna taşındı; etiketi `blue_west_exit`.
- Düğüm **39** kırmızı üste batı yan geçidine `(-26, 0, -44)` konumuna taşındı; etiketi `red_west_exit`.
- Yandaki katı üssü delen `3–15` ve `25–39` kenarları çıkarıldı.
- Yeni **3–4** ve **13–39** kenarları açık batı yolu üzerinden bağlandı.
- 50 mevcut navigasyon düğümü korundu; diğer rota kenarları, çarpışma geometrisi, tüm görsel modeller, silah ve takım kuralları değiştirilmedi.

## Testler

`tests/bot_ai_v41_regression.cjs` ile **82 deterministik kontrol**:

- Eski altı üs duvarı/bariyer `addSolidBox` geometrilerinden doğrulanır.
- Bot yatay çarpışma yarıçapı 0,42 metre kabul edilir.
- Yeni çıkış noktaları ve bağlantı segmentleri 0,2 m aralıklarla örneklenerek fiziksel bariyerleri kesmedikleri doğrulanır.
- Her iki takımın üçer doğuş noktasından orta alandaki üçer hedefe geçerli A* yolu aranır.
- Engellenen 3 veya 39 nolu düğümde alternatif yolların bulunabildiği doğrulanır.
- V40 telemetri, 3 Normal + 2 Zor, her 15 doğuşta Uzman ve 0,34 sn nişan korunur.

Başlangıçtaki 82/82 kontrol yerel JavaScript değerlendirme motorunda başarılı; GitHub CI `check.yml` içine V41 testi de eklendi. CI sonucu koşu sayfalarında ayrıca izlenir.

## Gerçek tarayıcı ve 600s sınırları

- `browser-webgl.yml` 6v6 Chromium/WebGL oyunu, asker modellerini ve oynanışı sınar.
- `bot-ai-stress.yml` gerçekten `updateBots()`, `droneSystem.update()` ve `updateEntitiesAndFX()` işlevlerini 600 simüle oyun saniyesi ilerletir.
- Bu test **600 saniye boyunca gerçek zamanlı, aktif oyunculu/render edilen maç** değildir.
- Rastgele bot sınıfları, taktik seçimleri ve hedefler nedeniyle tek koşu V40 karşısında istatistiksel denge garantisi vermez; sonuçlar koşu bağlantısı ve sayılarla ayrıca belirtilmelidir.

## Koruma kuralları

**Değiştirilmeyenler:** KISS HUD/menü, V5–V25 onaylı asker/silah görselleri, hasar/RPM, 6v6, beş sınıf, bot zorluk döngüsü, 0,34s nişan, drone, V32–V40 davranış ve telemetri. `main` dalına birleştirme yapılmaz.


---

## Kaynak: [docs/BOT_AI_V42_FIZIKSEL_ENGEL_NAV_DOGRULAMA_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V42_FIZIKSEL_ENGEL_NAV_DOGRULAMA_TR.md)

# FRONT OPERATION — V42: Fiziksel Engelleri Dikkate Alan A* Bağlantıları

**24 Kasım 2026.** Başlangıç: `ai/v41-gate-navigation-fix`; geliştirme: `ai/v42-collider-aware-nav-edges`.

## Bulgular ve önceki sonuç

V40 ikinci 600 simüle saniyelik motor koşusu: **754** sıkışma kurtarma; düğüm 3 **259**, düğüm 39 **264**, Ağır sınıf **461**.

V41 `45253614384` başarılı 600 simüle saniyelik motor koşusu: **191** sıkışma kurtarma (V40'a kıyasla **%74,7 daha az**), düğüm 3 ve 39'da **0**, Ağır sınıf **54**; bot atışları **3.496**, isabet **428**. Bu ölçümler farklı rastgele koşulardan gelmektedir; kontrollü istatistiksel A/B testi değildir. V41'in yeni sıcak noktaları: 34 (**83**), 9 (**37**), 30 (**20**), 20 (**13**).

V41 ile 3/39 çıkışları düzeltildi. V42 incelemesinde ise daha genel bir sorun bulundu: A* grafiği harita çarpışma geometrisinden bağımsız kuruluyordu ve bazı **kenarlar** fiziksel olarak yürünemeyen nesnelerin içinden geçiyordu. Bir düğümün kendi merkezi yürünebilir olsa bile ona gelen bağlantı duvarı kesebiliyor.

Örnekler:

- `34–35`: doğu avludaki (24,-13) beton engelin içinden.
- `20–34`: doğu-orta hattındaki x=18 duvarına çok yakın/temas eden rota.
- `7–9`, `9–11`: batı depo hattında (−24,±8) kasa/konteyner engellerinden geçen kısayollar.
- Başka merkez ve doğu bağlantıları da aynı nedenle incelendi.

## Uygulama

`index.html` içinde `validateGroundNavEdges()`:

1. Harita `buildMarienCQCMap()` ile çizilip `mapColliders` kurulduktan sonra, bot doğuşundan önce bir kere çalışır.
2. **Sadece zemin katının** her iki ucu `y===0` olan A* kenarını en çok **0,22 m** aralıklarla örnekler.
3. Her örneği hareket motorunun aynı `isPositionWalkable` testi ve **0,42 m yarıçaplı** çarpışma hesabıyla denetler.
4. Geçersizse kenarı A* komşuluk grafiğinin **iki yönünden** kaldırır; orijinal harita çizimleri, fizik ve NAV_NODES değişmez.
5. Yeniden hesaplanan aktif/engellenen kenar sayıları ile BFS üzerinden **erişilebilir düğüm sayısı** salt okunur ve yalnız localhost QA arayüzünde görünür.
6. Rampalar ve üst kat bağlantıları zemin geometrisiyle yanlış elenmesin diye korundu.

Bu seçim, görsel bariyerleri kaldırmak veya botların duvar içinden geçmesine izin vermek yerine harita geometrisine uygun rotalar üretir.

## Regresyon ve kabul

- V32–V41 regresyonları korunur; V42 için **44 yeni deterministik kontrol** eklendi.
- `tests/bot_ai_v42_regression.cjs` gerçek navigasyon kodunu izole ederek yüklenebilir; sentetik test sahnesinde fiziksel beton/kasa/üs duvarı çarpışmalarını içerir.
- V42 testi bozuk 7–9, 9–11, 20–34 ve 34–35 bağlantılarının her iki yönde kaldırıldığını; geçerli üs yollarının korunduğunu; A* rota bütünlüğünü ve **50 düğümün tamamına erişim** şartını doğrular.
- `scripts/browser-bot-ai-stress.mjs`, gerçek Chromium oyunu üzerinde 600 hızlandırılmış simüle saniye ve gerçek `navValidation` anlık görüntüsü alır. Gerçek haritada 50 düğüme erişilebilirlik sağlanmadığında test başarısız olur.
- `browser-webgl.yml` gerçek 6v6 Chromium/WebGL kabulü için korunur.
- HUD/KISS, 5 asker sınıfı, 3 Normal + 2 Zor / her 15 doğuşta 1 Uzman, **0,34 saniye nişan**, silahların atış hızı ve hasarı, çizimler, drone, V32–V41 davranışları korunur.

**Sınır:** 600 simüle saniye; 10 dakika gerçek zamanlı oynanan ve görüntülenen bir maç ya da gerçek GPU FPS testi değildir. Son ölçüm olmadan yeni iyileşme yüzdesi iddia edilmez.

## Linkler

- V41 karşılaştırma: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45253614384
- V42 dal: https://github.com/zxc28tarik/FRONT-OPERATION/tree/ai/v42-collider-aware-nav-edges

`main` dalına birleştirme izinsiz yapılmaz.

## 24 Kasım 2026 — gerçek V42 stres tekrarları

İlk doğrulanmış üç bağımsız V42 600 simüle saniyelik Chromium oyun motoru koşusunda:

| Çalıştırma | Sıkışma kurtarma | Öne çıkan düğüm | A* filtreleme |
|---|---:|---|---|
| [45370473412](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45370473412) | **54** | 11 ve 32: 5'er | 16 fiziksel engelli kenar elendi |
| [45370596634](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45370596634) | **56** | 9: 14 | 16 kenar; 50/50 düğüm erişilebilir |
| [45370619688](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45370619688) | **149** | 9: 110 (108 kırmızı Sıhhiye) | 16 kenar; 50/50 düğüm erişilebilir |

Üç koşu da başarılı ve V41'in 191 kurtarmasından düşüktür; fakat 54-149 arası fark yüksek. V42'nin her maçta %71,7 iyileşme garantilediği **iddia edilemez**. 149 olaylı koşunun **113'ü yalnız kırmızı Sıhhiye botunda (red_1)** gerçekleşti; araştırılması gereken kalan odak budur. Bu bilgi olmadan bot hızını veya nişan dengelerini değiştirmek doğru olmaz.

Ölçümler *farklı rastgele maçlar* olduğundan kontrollü sabit tohumlu A/B denemesi değildir; gelecekte aynı başlangıç koşullarıyla tekrarlanabilir örnekler hazırlanmalıdır.


---

## Kaynak: [docs/BOT_AI_V43_TIKANMA_BAGLAM_TEHIS_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V43_TIKANMA_BAGLAM_TEHIS_TR.md)

# FRONT OPERATION — V43 Sıkışma Bağlamı Teşhis Sistemi

**24 Kasım 2026** — V42 `ai/v42-collider-aware-nav-edges` üzerine.

## Neden?

V42, fiziksel olarak geçilemeyen 16 A* kenarını çıkarıp 50/50 düğüm bağlantısını korudu. Ancak 600 simüle saniyelik üç bağımsız Chromium motoru testi 54, 56 ve 149 sıkışma kurtarma üretti. En yüksek koşuda kırmızı Sıhhiye botu `red_1` 113 kurtarmaya neden oldu, 108'i 9 numaralı batı-depo düğümüne atfedildi. Sadece V40 telemetrisindeki 'düğüm 9' etiketi botun gerçek zamanlı hareket komutunun düğüm 9'a yönelik olduğunu **kanıtlamaz**.

## V43 eklemesi

Bot sıkışma kurtarma anında `recordBotStuckContext(bot, moveTargetPos, obstructedWp, nowSec)` çağrısıyla **gerçek hareket hedefi**, pozisyon, A* işaretlenen düğüm, davranış `state`, `coverPhase`, hedef/yardım/rally/siper düğümü, görüş/duyma ve kurtarma/yana kaçma durumu kaydedilir. İlk 4 olay ve ardından her 4. olay örneklenir, toplam tampon **100 kayıtla sınırlandırılmıştır**.

Gerçek aktör konumundan hareket hedefi yönünde **ilk 8 metre**, `isPositionWalkable` kullanılarak 0,25 m aralıklı fiziksel engel kontrolleriyle `probeClear` ölçülür. Bu, 'duvara yürümeye mi çalışıyor, yoksa tıkanma sebebi aktör çarpışması / taktik değişimi mi?' sorusuna pratik bir ayrım sağlar.

Veri yalnız maç içi RAM'de tutulur, oyuncu HUD'ına eklenmez ve localhost dışında QA dışa aktarımı yapılmaz; kalıcı depolama veya ağ aktarımı yoktur.

## Doğrulama ve sınırlamalar

- `tests/bot_ai_v43_regression.cjs`: **16 yeni deterministik kontrol**; örnekleme, 100 olaylık tampon, gerçek hedef/rota ayrımı, bellek sıfırlaması, snapshot savunmacı kopyası.
- Önceki V32–V42 kontrolleri korunur.
- Gerçek Chromium `browser-bot-ai-stress.mjs` çıktısına `stuckContextSamples` eklenmiştir; kontrol edilecek veri görüntülenir.
- V43 **henüz bir botun oynanış davranışını değiştirmez**. Yeni hız, hasar, nişan ayarı veya görsel uygulanmaz; tanı aşamasıdır.
- Test yine 600 saniyelik hızlandırılmış gerçek bot motoru simülasyonudur; 10 dakikalık interaktif oynanış değildir.

Bir sonraki karar: Kırmızı Sıhhiye botunun 9 numaralı düğümdeki kayıtlarından hareket hedefinin gerçekten yürünebilir olup olmadığını belirleyip yalnız doğrulanan mekanizmayı düzeltmek.

`main` dalına merge yapılmaz.


---

## Kaynak: [docs/BOT_AI_V44_SIHHIYE_ERISILEBILIR_DESTEK_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V44_SIHHIYE_ERISILEBILIR_DESTEK_TR.md)

# FRONT OPERATION — V44: Sıhhiye Botlarının Geçilebilir Yardım Rotaları

**24 Kasım 2026**  
Taban: `ai/v43-stuck-context-diagnostics`  
Dal: `ai/v44-medic-walkable-support`

## Sorun

V42 sonrası farklı 600 simüle saniyelik Chromium stres koşularında 54, 56 ve 149 tıkanma kurtarma olayı kaydedildi. En kötü koşuda `red_1` Sıhhiye botu 113 olaya sebep oldu.

V43 tanı kayıtları Sıhhiye davranışının neden bazen yanıltıcı olabildiğini gösterdi. Örnek: `red_1`, `SUPPORT_ALLY` durumundayken `(-2.09,-15.93)` konumundan `(6,-19.72)` hedefine yönlendi. Hedefe yaklaşık 8.93 m mesafe olmasına rağmen, hedefe doğru **ilk 8 metrelik fiziki güzergâh testi engelli** çıktı (`probeClear: false`). Bu hareket komutu canlı `moveTargetPos` üzerinden kaydedildi; eski 9 numaralı düğüm atfına dayanmıyor.

V43 öncesinde Sıhhiye botu yardım edeceği arkadaşını *görebildiğinde*, bunu doğrudan yürünebilir yol sayabiliyordu. Göz hizasındaki görüş doğrusu ile bedenin fiziksel geçişi aynı şey değildir.

## Kod düzeltmesi

`isBotDirectWalkingLineClear(from,to)` yalnızca aynı kat için, her 0,22 metrede `isPositionWalkable` ile asker bedenine uygun geçişi denetler.

Artık doğrudan yaralıya gidebilmek için **hem** `hasLineOfSight(medicEye,allyEye)` **hem** `isBotDirectWalkingLineClear(bot.pos,injuredAlly.pos)` true olmalı. Kapalı yol durumunda önceki A* yol bulma/sıhhiye destek düzeni aynen kullanılır. Kısa mesafede medkit kullanma koşulu da yalnızca gerçekten erişilebilir hedefe bağlı kalır.

Bu, Sıhhiye hedef seçimini, tedavi değerlerini, cooldown'ları veya takımların koordinasyonunu değiştirmez. Diğer bot sınıflarının hareket kararı aynı kalır.

## Doğrulama

- `tests/bot_ai_v44_regression.cjs`: 18 yeni deterministik kontrol; iki yönlü engel tespiti, açık yoldan geçiş, farklı katta doğrudan yürüyüş reddi, hedef uç noktası, canlı yardım akışı, önceki davranış ve nişan sabitleri.
- V32–V43 regresyonları korunur.
- Gerçek Chromium/WebGL 6v6 kabulü ve 600 simüle saniyelik bot motoru stres testi GitHub CI'a bağlandı.
- V43 bağlam tanılama sistemi sürüyor, böylece iyileşme tekrar sınanabilir.
- Oyuncu HUD'ı, grafik, silah hasar/RPM, 6v6, beş sınıf, zorluk döngüsü ve 0.34 sn orta nişan sabit.

**Doğrulama sınırı:** farklı rastgele bot maçlarından çıkan tek bir koşu yüzdesi genel iyileşme garantisi değildir. Sonuçların değişkenliğine dikkat edilmelidir.

Ana dal `main` kullanıcı onayı olmadan değiştirilmez.


---

## Kaynak: [docs/BOT_AI_V45_ERISILEBILIR_NAV_BASLANGICI_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V45_ERISILEBILIR_NAV_BASLANGICI_TR.md)

# FRONT OPERATION — V45: Erişilebilir A* Başlangıç Düğümü

**24 Kasım 2026**, temel `ai/v44-medic-walkable-support`, geliştirme dalı `ai/v45-reachable-nav-origin`.

## V43/V44 ölçümüyle ortaya çıkan hata

V44 stres çalışmasında `red_4` Ağır botunun `(-16.98, 0)` koordinatında, depo duvarının **dışında** olduğu hâlde `9` numaralı `(-24,0)` depo-içi düğümü A* başlangıcı seçildi. Tanılama `probeClear: false` gösterdi. Aradaki `x=-18` depo duvarı asker için geçilmez. Bu olay `TAKE_COVER`, `ADVANCE` ve `INVESTIGATE` davranışlarında aynı hedefi tekrar tekrar denemesine yol açmıştı; bir V44 koşusunda `red_4` için 64 kurtarma, düğüm 9 için 70 kaydedildi.

Sorun *kenar değil, aktörün A* grafiğine girişidir*: V42, grafiğin 16 geçersiz düğüm bağlantısını engellemişti ancak aktör başlangıçta duvarın karşı tarafındaki en yakın düğümü seçebiliyordu.

## V45 değişikliği

`findNearestNavNode(pos, verifyApproach=false)`:

- Varsayılan çağrılar eski en yakın düğüm davranışını **korur**; hedef/telemetri sorguları değişmez.
- A* **botun mevcut konumundan** oluşturuluyorsa `verifyApproach=true` kullanılır (oyun içindeki 11 aktör başlangıç çağrısı).
- Zemin katta (yükseklik ≤ 0,65 m) ilk adayın fiziksel geçişi aynı `isPositionWalkable` üzerinden **0,25 m** aralıklarla sınanır.
- İlk aday duvar arkasındaysa, fiziksel erişilebilir alternatiflerden en yakını seçilir; tüm adaylar kapalıysa eski adayla orijinal kurtarma mekanizması korunur.
- Üst kat/rampa başlangıçları eski yol seçim kurallarında bırakılır.

Bu yalnız A* rota başlangıç kararını iyileştirir; görsel mesafe/hitbox, bot hızları, silahlar, HUD veya zorluk kuralları değiştirilmedi.

## Koruma ve test

`tests/bot_ai_v45_regression.cjs` **21 yeni deterministik kontrol**: orijinal depo cephesi, gerçek duvar ölçüsü, açık taraftan 19 numaralı düğümün seçilmesi, depo içinden 9 numaralı düğümün korunması, alternatif yolun A* grafiğinde bulunması, zemin/üst kat ayrımı, V42/V43/V44 kurallarının korunması.

`scripts/check-best-components.mjs` koruma testi V22'nin `assignBotTacticalGoal` fonksiyonunda yalnızca **tek açıkça izin verilen** `findNearestNavNode(bot.pos)` → `findNearestNavNode(bot.pos,true)` değişikliğini kabul eder; diğer kod hâlâ birebir referansla karşılaştırılır.

## İlk gerçek motor stres testleri

Her biri gerçek Chromium altında **600 hızlandırılmış simüle oyun saniyesi**:

| GitHub çalıştırması | Kurtarma | Kırmızı Ağır bot (`red_4`) | Açıklama |
|---|---:|---:|---|
| [45372462626](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45372462626) | **50** | **2** | V45 başlangıç düzeltmesi |
| [45372484519](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45372484519) | **50** | **2** | Başka bağımsız koşu; 50/50 düğüm erişilebilir |

Her iki koşuda önceki `red_4` duvar dışı kilitlenmesi görünmüyor. Yine de bunlar rastgele testlerdir ve 10 dakika boyunca oyuncunun oynadığı/render edilen maç anlamına gelmez; daha çok tekrar ve insan oynanışı QA gerekir.

Önceki skorlar bağlam olarak: V40 754; V41 191; V42 54,56,149; V44 72,108. Test koşulları aynı rastgele tohuma sabitlenmediğinden yüzdeler kesin istatistiksel A/B bulgusu olarak sunulmaz.

`main` dalına kullanıcı izni olmadan birleştirme yapılmaz.


---

## Kaynak: [docs/BOT_AI_V46_HEDEF_SIPER_TUTARLILIK_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V46_HEDEF_SIPER_TUTARLILIK_TR.md)

# FRONT OPERATION — V46: Bot hedef, siper ve takım odağı tutarlılık ölçümü

**24 Kasım 2026** — Taban: `ai/v45-reachable-nav-origin`; dal: `ai/v46-target-cover-consistency`.

## Kapsam

V45 ile depo dışındaki Ağır botun duvar arkasında kalan en yakın A* düğümüne kilitlenmesi düzeltildi. İki V45 hızlandırılmış 600 saniyelik Chromium bot motoru testinde sıkışma kurtarma 50 ve 50 oldu.

V46 **yeni davranış veya yapay zeka zorluğu getirmez**; mevcut botların hedefi ne sıklıkla değiştirdiğini, sipere gidip orada ne kadar kaldığını, gerçekten yürüdüğü zamanı ve aynı görünen hedefe kaç askerin odaklandığını ölçer. Tüm veriler oyun belleğindedir; localhost QA dışındaki oyuncuların HUD'ı değişmez.

### Yeni test sayaçları

- **targetAcquisitions**: Görünür hedef yokken ilk kez görünür düşman edinme (null → enemy)
- **targetSwitches**: Hâlen görünen bir düşmandan diğerine geçiş (enemy A → enemy B)
- **targetLosses**: Görünen hedefi kaybetme (enemy → null)
- **coverApproachSeconds**: Her saniyelik örneklemde `coverPhase === MOVE_TO_COVER`
- **coverHoldSeconds**: `PEEK_FIRE` veya `CROUCH_HOLD` evresinde geçirilen bot-saniyeler
- **movingSeconds**: Botun mevcut X/Z hızının 0,75 birim/s üzerinde olduğu bot-saniyeler
- **meanLargestFocus**: Gözle görünür düşmana en çok odaklanan asker sayısının hedef görülen saniyeler üzerindeki takım ortalaması (hedef görülmeyen saniyeler paydadan çıkarılır)

Bu sayılar oyunculu gerçek maçtaki FPS, kararlılık ya da isabet dengesini tek başına açıklamaz.

### İlk 600 saniyelik gerçek bot motoru testi

[GitHub run #45373944211](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45373944211) PASS:

| Ölçüm | Sonuç |
|---|---:|
| Sıkışma kurtarma | **48** |
| Gerçek bot atışı | 1.979 |
| Gerçek isabet | 318 |
| Yeni görünür hedef edinme | 1.509 |
| Görünür hedefler arasında geçiş | **131** |
| Hedefi kaybetme | 1.456 |
| Sipere yaklaşma | **2.518 bot-saniye** |
| Siperde tutunma / ateş | **243 bot-saniye** |
| Gerçek yürüyüş | 5.051 bot-saniye |
| Görünür düşmanla meşgul zaman | 1.352 bot-saniye |
| Mavi takım, en yoğun ortak hedef | 1,24 ortalama asker |
| Kırmızı takım, en yoğun ortak hedef | 1,31 ortalama asker |
| Mavi takım, yakın mesafeli çift | 0,32 ortalama |
| Kırmızı takım, yakın mesafeli çift | 0,23 ortalama |

**Önemli bulgu:** Sipere yaklaşma süresi, siperde kalma süresinin yaklaşık **10,4 katı**. Bunun nedeni yalnız siperin ulaşılamaz olması olmayabilir; bot çok sık düşmanı kaybediyor, hareket halindeyken yeni sipere yöneliyor veya siper ihtiyacı çatışma sırasında iptal ediliyor olabilir. V47'de *siper seçme → sipere ulaşma → siperden ayrılma nedeni* olaylarını ayrı ölçmeden daha fazla siper davranışı değiştirilmemeli.

Bir diğer bulgu: 1.509 edinme / 1.456 kaybetme ve sadece 131 doğrudan hedef geçişi. Hedef kalıcılığı ve görüş çizgisi kararları için araştırılmaya değer, ancak görüşün fiziksel engelle kapanması gerçekçi olabilir; körlemesine hedef kilitleme süresi uzatılmamalı.

## Koruma ve test

- `tests/bot_ai_v46_regression.cjs`: **25 yeni deterministik kontrol**.
- V32–V45 testleri, V22 taktik fonksiyonu ve önceki onaylı V5–V25 görsel/silah referansları korunur.
- V35'in yalnız nişan süresini sınayan izole test ortamına V46 yeni sayaç fonksiyonu için *etkisiz mock* ve geçmiş hedef değişkeni eklendi; oyunun nişan fonksiyonu değiştirilmedi.
- `scripts/browser-webgl-smoke.mjs` yeni telemetri şeması `version:46` için güncellendi. Eski kaynak koruma testleri hâlâ sürüyor.
- `scripts/browser-bot-ai-stress.mjs` telemetri için invariant doğrular: her botta `sightings = acquisitions + switches`, siper veya hareket zamanı canlı süreden fazla olamaz.
- Kullanıcı kararı: **3 Normal + 2 Zor**, her 15. doğuşta 1 Uzman; herkes için **0,34 s nişan oturma** sabit.
- Asker çizimleri, ses, harita, silah hasarı, RPM, HUD ve drone değiştirilmedi.

**Sınırlama:** Bu test 600 saniye hızlandırılmış `updateBots` motor simülasyonudur; 10 dakikalık gerçek zamanlı/render edilmiş insan maçına karşılık gelmez. Sonuçlar farklı rastgele maç koşuları arasında birebir A/B değildir.

**Sonraki önerilen hedef:** V47 siper davranışı kararlılığı. Kısa sürede çok sayıda siper seçimini ve sipere varmadan terk etme nedenini ölçecek ayrı olaylar; ardından sadece doğrulanan nedene müdahale.

`main` dalına merge yapılmaz.


---

## Kaynak: [docs/BOT_AI_V47_SIPER_KARAR_KARARLILIGI_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V47_SIPER_KARAR_KARARLILIGI_TR.md)

# FRONT OPERATION — V47: Siper Kararı Sürekliliği, Gerçek Ulaşma Ölçümü ve Kontrollü Karşılaştırma

**24 Kasım 2026**. Taban: `ai/v46-target-cover-consistency`. Dal: `ai/v47-cover-lifecycle-reliability`.

## Amaç ve V46'dan gelen gerekçe

V46 hızlandırılmış 600 simülasyon saniyesi testinde 2.518 bot-saniye `MOVE_TO_COVER` yaklaşma, yalnız 243 bot-saniye siper tutma zamanı görüldü. Bu zamanlar botların gerçek siper seçme/ulaşma oranını tek başına göstermiyordu. V47 bunu olay düzeyinde ölçüp gereksiz yeniden karar verme davranışını düzeltiyor.

## Uygulanan üç iyileştirme

**1. Gerçek siper yaşam döngüsü ölçümü (oynanışı değiştirmeyen kayıt).** `observeBotCoverLifecycle` aşağıdaki olayları izler:

- `coverAssignments`: seçilen yeni siper
- `coverArrivals`: gerçek bot pozisyonu A* siper düğümüne 1,45 metreden yakın
- `coverAbandons`: önceki sipere varmadan hedefi terk etme
- `coverReassignments`: doğrudan başka siper düğümüne geçiş
- `coverStalledApproaches`: sipere yönelik mesafe 6 saniye anlamlı azalmadı
- `coverOrphanSeconds`: `MOVE_TO_COVER` evresi var ama geçerli siper düğümü/audit yok
- `coverAbandonReasons`: görev değişikliği, yeniden seçim, kanat, ölüm, yakın çatışma ve diğerleri.

Kayıt yalnız RAM'de; en son **90 olay** korunur, localhost QA dışında HUD veya haricî iletişim yoktur. Ölçüm bot doğuşu/ölüm, drone kontrolü, hareket güncellemesi gibi erken-çıkış dallarını kapsar.

**2. İlerleyen siper yaklaşmasının kararlı tutulması.** `shouldKeepApproachingCover` ile botun yakın zamanda anlamlı mesafe kapattığı, tehlikenin en az 9 metre uzakta bulunduğu ve ilk yaklaşmanın tahminî süresi dolmadığı durumda siper değiştirme girişimi geçici olarak ertelenir. Koruma **3,4–6,2 simülasyon saniyesi** ve **son 2,25 saniyede ilerleme** şartlarıyla sınırlıdır. Yakın düşman, ilerleme kaybı veya süre sonu, mevcut A* siper yenileme yolunu derhal serbest bırakır. Mevcut 2,6 s temel cover commitment, silah ve hasar kuralları değiştirilmedi.

**3. Yeni hedef edinildiğinde güvenli siperin korunması.** Eski kod her yeni görünür hedefte mevcut siper düğümünü koşulsuz sıfırlıyordu. `isCoverSafeForNewVisibleTarget`, yalnız yeni düşmanın **siper düğümündeki çömelmiş askeri fiziksel olarak görememesi** ve düşmanın en az 9 m uzak olması hâlinde mevcut siperi korur. `MOVE_TO_COVER` durumu için, son **2,25 s ilerleme kaybı** veya **6,2 s yaklaşma süresi** üzerindeyse siper tekrar seçilebilir. Yakın düşman, açığa çıkan siper, hatalı veri ya da düğüm durumunda eski güvenli sıfırlama ve yeni siper seçimi uygulanır. Hedef değişince **0,34 s nişan oturma** ve tepki sayaçlarının sıfırlanması korunur.

## Kanıt: İlk siper yaşam döngüsü testi

[Günlük #45375970991](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45375970991) — 600 simüle saniye, sadece tanılama: **1.224 seçim, 444 gerçek ulaşma, 774 yarıda bırakma**. Terk etme nedenlerinde yeniden seçim 430, rol değişikliği 221, kanat 77, ölüm 36. Bu sayılar, V46'daki uzun yaklaşma süresinin rastgele görsel gösterim değil, gerçek rota kararsızlığıyla ilişkili olduğunu destekliyor.

## Aynı tohumlu kontrollü karşılaştırma altyapısı

Testte eski sürüm olarak V47'nin *tanılama içeren ama karar düzeltmesi olmayan* `ccdcea335908b060506fb2aa4d8f5e58adf0678d:index.html` anlık kaydı kullanılır. Yeni aday aynı telemetri ile V47'nin siper karar değişikliklerini uygular. Aynı `471001`, `471002`, `471003` tohumları, aynı Chromium stres harness'ı ve her eşleşmede 600 simüle oyun saniyesi kullanılır. Oyun içinde rastgeleliği değiştiren kod yoktur; tohum yalnız Playwright test ortamına enjekte edilir.

İlk eşleştirilmiş varyantta ([A/B çalışma #45377036045](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45377036045)):

| Ölçüm (3 x 600 simüle saniye) | Önce | İlk V47 koruma adayı |
|---|---:|---:|
| Siper seçimi | 4.147 | 2.178 |
| Gerçek siper ulaşımı | 1.555 | 1.063 |
| Yarıda bırakılan siper | 2.589 | 1.111 |
| Doğrudan siper yeniden atama | 1.918 | 372 |
| Uzun süre ilerlemeden yaklaşma | 65 | 108 |
| Yaklaşma bot-saniye | 8.081 | 6.104 |
| Siperde kalma bot-saniye | 698 | 556 |
| Sıkışma kurtarma | 109 | 101 |

Yarıda bırakmalar **yaklaşık %57** ve yeniden atamalar **yaklaşık %81** azaldı; fakat gerçekleşen varışlar ve siper tutma süresi de azaldı, ilerlemeden yaklaşma sayısı arttı. Bunlar kritik **karşılaştırma sınırlamalarıdır**; yalnız daha az siper değişiminin her bakımdan daha iyi AI olduğunu ileri sürmemek gerekir.

Bu sonuca dayanarak **ilerlemesi durmuş yaklaşma** hâlinde yeni hedef üzerinden siper kararının yeniden değerlendirilmesini ekledik. Bu son güvenlik şartının A/B testleri aynı üç tohumla tekrar edilir.

## Koruma ve testler

- V32–V46 önceki bot regresyonları korunur.
- `tests/bot_ai_v47_regression.cjs`: **28** yaşam döngüsü testi.
- `tests/bot_ai_v47_cover_commit_regression.cjs`: **21** siper ilerleme/tehlike kaçış testi.
- `tests/bot_ai_v47_target_cover_regression.cjs`: **24** yeni hedefte güvenli siper koruma/ilerleme sınırı testi.
- Toplam **583/583 bot regresyon kontrolü** hedefi ve ayrıca 12 kaynak-koruma kontrolü; CI başarılı sonuçlarıyla doğrulanır.
- V32 ve V34 izole testlerine yalnız dış çağrıların etkisiz mock/kontrol saati eklendi; gerçek oyunun ses, nişan, siper geometrisi ve haritaları değiştirilmedi.
- Onaylı 5 sınıf, **3 Normal + 2 Zor / 15 doğuşta 1 Uzman**, ortak **0,34 s nişan**, silah RPM/hasar, 6v6, HUD/KISS, drone, V25/V11 asker modelleri ve V42–V45 navigasyon korunur.

**Sınır:** 600 saniyelik hızlandırılmış *gerçek bot mantığı* Chromium motor testidir. 10 dakika canlı oynanan/render edilen, gerçek oyunculu performans/denge testi değildir. Aynı tohum, kararların değişmesiyle ileride random tüketim dizisinin farklılaşmasını tümüyle engellemez; çoklu koşu karşılaştırması da insan oynanışı doğrulamasının yerine geçmez.

**Merge politikası:** `main` kullanıcı onayı olmadan değişmez. V47, V46'ya hedeflenen taslak PR olarak saklanır.


## Son V47 kodu — aynı 3 tohumda yeniden ölçüm

Son V47 kodunu (güvenli siper koruma + ilerlemesi duran yaklaşmada tekrar değerlendirme) içeren [GitHub run #45377724934](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45377724934) **PASS** verdi.

| Ölçüm — 3 × 600 simüle saniye | Tanılama-only kontrol | Son V47 |
|---|---:|---:|
| Siper seçimi | 3.947 | **3.030** |
| Gerçek siper ulaşımı | 1.551 | 1.329 |
| Ulaşmadan terk | 2.389 | **1.689** |
| Doğrudan siper yeniden atama | 1.591 | **832** |
| Yeni görünür hedefte güvenli siper koruma | 0 | **1.277** |
| Yaklaşırken uzun süre ilerleyememe | 59 | **91** |
| Sipere yaklaşma bot-saniyeleri | 7.743 | 7.262 |
| Siper tutma bot-saniyeleri | 700 | **883** |
| Sıkışma kurtarma | 137 | **96** |
| Atış | 6.407 | 7.087 |
| İsabet | 944 | 1.054 |

Son V47 ile *sipere ulaşmadan terk* yaklaşık **%29,3**, *doğrudan siper değiştirme* **%47,7**, *sıkışma kurtarma* **%29,9** azalırken *siperde kalma zamanı* **%26,1** arttı. Ulaşma sayısı 1.551'den 1.329'a düştü; fakat seçime göre ulaşma oranı yaklaşık **%39,3'ten %43,9'a** yükseldi. Yaklaşmada uzun süre ilerleyememe ise **59'dan 91'e arttı**: V48'de doğrudan takip edilmesi gereken açık regresyon riskidir.

Bu üç eşleştirme aynı rastgele başlangıç tohumlarını kullanır fakat gerçek tarayıcıdaki olay/animasyon sıralaması ve farklı AI kararları RNG akışını ayrıştırabildiğinden kusursuz istatistiksel A/B değildir. İyileşmenin yönü güven verici; bütün siper ve bot davranışlarının tamamlandığı sonucu çıkarılmamalıdır.

Kritik bağlantılar: [Güncel V47 karşılaştırması](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45377724934) · [PR #9](https://github.com/zxc28tarik/FRONT-OPERATION/pull/9).


---

## Kaynak: [docs/BOT_AI_V48_ERISILEBILIR_SIPER_ROTA_KURTARMA_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V48_ERISILEBILIR_SIPER_ROTA_KURTARMA_TR.md)

# FRONT OPERATION — V48: Gerçek A* Siper İlerlemesi ve Güvenli Alternatif

**24 Kasım 2026** — temel `ai/v47-cover-lifecycle-reliability`, yeni dal `ai/v48-cover-route-recovery`.

## V47'den doğrulanan sorun

V47 son 3×600 simüle saniyelik eşleştirilmiş testte siper seçim kararsızlığını belirgin azalttı. Ancak `coverStalledApproaches` eski 59'dan 91'e arttı. Kaynak incelemesi iki nedeni ayırıyor:

- V47'nin siper ilerleme günlüğü, botun **sipere kuş uçuşu** mesafesini kullanıyordu. Duvar çevresindeki doğru A* manevrasında bu mesafe artabildiği için yanlış `no_progress` teşhisi mümkündü.
- Geçerli bir siper hedefine A* mesafesi boyunca gerçekten ilerleyemeyen bot mevcut sıkışma kurtarma döngüsüne fazlaca bağımlıydı. Her kurtarmada aynı siper amacı tekrar seçilebiliyordu.

## V48'in uygulanan işlevleri

**Rota uzaklığını hesaplama:** `getBotCoverRemainingDistance(bot,node)`, mevcut yolun hedef siper düğümüne ait olması şartıyla botun bir sonraki A* waypoint'e kalan uzaklığını ve sonraki kenarların gerçek uzunluklarını birleştirir. Geçerli siper rotası yoksa önceki mesafe ölçümüne düşer. Siperin varış koşulu aynı fiziksel mesafeyi kullanır: botun siper düğümüne **1,45 m** içinde ulaşması.

**Gerçekten duraksayan botun kurtarılması:** `recoverBotStalledCover`, aynı siper için son **4,2 simüle saniyedir** anlamlı A* rota ilerlemesi olmayan ve ayrıca **en az bir gerçek fiziksel sıkışma tespiti** bulunan botu gözden geçirir. Ancak botun canlı olması, gerçekten görünür bir düşmanı bulunması, siper yaklaşma evresinde olması ve bir kanat komutunu izlemiyor olması gerekir. Süre sınırı ve kurtarma soğuması tekrar tekrar rota değiştirmeyi önler.

**Alternatif siperin güvenlik filtresi:** `selectAlternativeReachableCover`, sorunlu siper düğümünü dışlar. Adayın çömelmiş asker için gerçek fiziksel görüş engeli sunmasını, sınıfın kat/yükseklik sınırını, kısa/orta mesafesini, V45 ile yürünebilir başlangıç düğümünü ve V42 doğrulanmış A* yolu şart koşar. Çok büyük duvar dolanma yolları elenir. En fazla 50 nav düğümü taranır. Uygun alternatif bulursa bot mevcut A* rotasını değiştirir; bulamazsa kapalı siperi bırakıp mevcut çatışma hareketine döner. Duvarın içinden hareket veya görünmeyen düşmana atış uygulanmaz.

**V20 koruması:** Önceden onaylanmış `findBestCoverNode` fonksiyonunun gövdesi ve imzası değiştirilmedi. Acil kurtarma ayrı fonksiyonda tutuldu. Silah hasarı, ses, karakter çizimi, takım görevleri, drone, HUD, nişan ve zorluk profili değiştirilmedi.

**Yeni QA sayaçları:** `coverRouteRejected`, `coverAlternativeSelected`, `coverStallReroutes`, `coverStallFallbacks` önceki telemetriye eklendi. Ekrana gösterilmez; localhost test raporuna dahildir.

## Test kapsamı

- `tests/bot_ai_v48_regression.cjs`: 28 deterministik kontrol: duvar çevresinde kuş uçuşu uzaklığın artmasına rağmen A* ilerleme ölçülmesi; gerçek yaklaşma; başka düğüme A* yol doğrulaması; görünür düşman ve kanat emri güvenlik kapıları; alternatif yoksa normal çatışmaya dönme; cooldown; onaylı V20 seçici imzası.
- V32–V47: **583 önceki kontrol**, toplam **611** bot regresyonu.
- `scripts/check-best-components.mjs`: 12 onaylı bileşen için kesin kaynak eşleştirmeleri.
- Gerçek Chromium/WebGL 6v6 oyuna giriş kabulü.
- `scripts/browser-bot-ai-stress.mjs` ve `scripts/compare-bot-cover-stress.mjs` kullanılarak **471001, 471002, 471003** aynı başlangıç tohumlarında V47 bazına karşı V48 adayı koşulur. Kontrol commit'i `5356db87317340a02e88ef65db7ee6c73e7581a8`'dir. Karşılaştırma ayrı tarayıcı oturumlarında gerçek `updateBots` ile simüle saniyeyi çalıştırır.

## Korunan kullanıcı kararları

3 Normal + 2 Zor bot, her 15. doğuşta Normal yerine 1 Uzman; tüm botlarda 0,34 saniyelik orta nişan oturma; 5 asker sınıfı, 6v6, onaylı V25/V11 görseller, silah hasar ve RPM, drone, minimal KISS HUD ve V22 takım taktikleri korunur.

**Limit:** 600 simülasyon saniyelik hızlandırılmış bot motor testi, 600 saniyelik gerçek zamanlı/render edilmiş insan oyunu değildir. Aynı tohumlarda AI kararlarının ayrışması rastgele çağrı sırasını değiştirebildiğinden tüm sonuçlar birebir deterministik maç eşleşmesi değildir. Karar kalitesi için hem sıkışma hem gerçek siper varış/tutma hem atış ölçümleri birlikte okunmalıdır. `main` dalına kullanıcı onayı olmadan merge yapılmaz.


## İlk A/B denemesinden sonra uygulanan güvenlik sıkılaştırması

İlk V48 acil kurtarma eşiği yalnız 3,6 saniyelik rota ilerleme kaybına dayanıyordu. [İlk A/B #45380250159](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45380250159) PASS ile bot motorunun doğru çalıştığını fakat oyun davranışı açısından olumsuz tabloyu doğruladı:

| Ölçüm — 3 × 600 saniye | V47 | İlk V48 |
|---|---:|---:|
| 6 saniye ilerlemeden yaklaşma | 99 | **31** |
| Sıkışma kurtarma | 97 | **117** |
| Sipere ulaşma | 1.330 | **1.203** |
| Siperde kalma bot-saniyesi | 889 | **741** |
| Siper acil reroute | 0 | 154 |

**Bu ilk ayar reddedildi:** İlerlemeden yaklaşma sayısını azaltırken gereğinden fazla acil rota değiştirme oluşturmuş, çarpışma kurtarma ve siperde kalma değerlerini kötüleştirmiştir.

Son kodda acil rota değiştirmek için aynı siper rotasında **en az 4,2 saniyedir rota ilerlemesi olmaması VE mevcut fiziksel sıkışma sayacının en az 1 olması** şartı getirildi. Alternatif hedefler, ayrıca keskin yakın mesafe sınırına (çoğu sınıf için **18 m**, sniper için **24 m**) ve azami **32 m A*** yol mesafesine tabidir. Böylece siperin etrafında taktik hareket eden bot yerine gerçekten fiziksel olarak takılan bot için kurtarma çalışır. Karşılaştırma bu yeni ayarla tekrarlanır.

**Önemli:** Sayılardaki erken iyileşme iddiası son ayara aktarılmaz; doğrulama son sürümün kendi A/B testlerinden alınmalıdır.


## V48 son revizyon: karar saati ve rota teşhisi ayrıldı

İkinci A/B koşusunda ([#45380759895](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45380759895)), iki fiziksel takılma + 5,4 saniyelik sıkı koşul altında **hiç kurtarma tetiklenmedi**; buna rağmen davranıştaki küçük farklar ve çatışma etkinliği kaybı sürdü. İncelemede sorun, yeni rota-ilerleme zamanının V47'nin asıl siper-tutma kararındaki `lastProgressAt` saatiyle **aynı değişkeni paylaşması** olarak belirlendi.

Bu nedenle son kaynak kodunda:

- `bestDistance` ve `lastProgressAt` **V47'nin eski kuş uçuşu karar saati** olarak korunur. Bu, daha önce onaylanan siper-tutma ve hedef değiştirme temposunu muhafaza eder.
- `routeBestDistance` ve `routeLastProgressAt` **yeni A* gerçekte kalan yol ölçümü** olarak ayrıca saklanır. `no_progress` tanısı ve V48 acil kurtarma kapısı yalnız bu sayaca bakar.
- Gereksiz yeniden seçim yaratmamak için fiziksel sıkışma kapısı en az **bir gerçek kurtarma olayı + 4,2 saniye A* ilerlemesi kaybı** ister. Değişiklikler yalnızca `coverPhase=MOVE_TO_COVER` ve gerçek görünür düşman varken uygulanır.

Böylece V47'nin karar hissiyatı ile V48'in daha doğru fiziksel teşhis sistemi birbirine karışmaz. Bu revizyonun sonuçları ayrıca aynı üç başlangıç tohumu üzerinden değerlendirilir; 3,6 saniyelik ilk kötü ayarın sonuçları yeni sürüm için geçerli sayılmaz.


## Gecikmeli kurtarma ve eşit başlangıçlı karşılaştırma

İlk tutarlı üç-tohumlu A/B koşusunda ([#45381718407](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45381718407)), maçların başlatılması ve 600 saniyelik hızlandırma aynı tarayıcı çağrısına alındı; PRNG yeni maç başlamadan hemen önce aynı tohumdan sıfırlandı. Baseline ve adayda *atış, isabet, siper seçimi, varış ve sıkışma sayıları tamamen eşit*, yalnız `coverStalledApproaches` **42→26** çıktı. Bu, yeni A* teşhisinin oyunun davranışını bozmadığını, fakat kurtarma koşulunun hiç tetiklenmediğini kanıtlıyor.

Bunun üzerine **iki kademeli acil kurtarma** eklendi: (1) 4,2 saniye gerçek A* ilerleme kaybı ve en az bir fiziksel sıkışma; **veya** (2) fiziksel sıkışma sayacı olmasa bile aynı siper hedefi için **7,2 saniyelik uzun ve kesintisiz gerçek rota ilerleme kaybı**. Yakın taktik duraksamalar ve kanat emirleri korunur. Testin son sürümdeki davranışı doğrulaması ayrıca gereklidir; gecikmeli kurtarmanın daha iyi olduğu henüz varsayılmaz. Çift hedefli bu sınır için 28. deterministik V48 kontrolü eklenmiştir.


## V48 son üç eşleştirmeli doğrulama — tamamlandı

**GitHub Actions:** [V48 3-tohumlu Chromium karşılaştırma #45382035507](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45382035507) — **PASS**. V47 kontrol kodu `5356db87317340a02e88ef65db7ee6c73e7581a8`, V48 oyun kodu `a6f836d5c3c3198c4faf28f200eff190704fc046`. İki sürümün maç başlangıcı aynı rastgele tohumdan yeniden kurulup start + 600s simülasyon *tek* sayfa işlemi içinde çalıştırıldı.

| Karşılaştırma (3 × 600 simüle saniye) | V47 | V48 | Fark |
|---|---:|---:|---:|
| Bot sıkışma kurtarması | 132 | **116** | −16 (−%12,1) |
| Siper yaklaşmasında 6s ilerleyememe | 42 | **29** | −13 (−%31,0) |
| Gerçek sipere ulaşma | 1.949 | **1.980** | +31 (+%1,6) |
| Sipere ulaşmadan vazgeçme | 1.757 | 1.835 | +78 (+%4,4) |
| Siper yeniden atama | 948 | 1.039 | +91 (+%9,6) |
| Siper tutma, bot-saniye | 1.085 | 1.078 | −7 (−%0,6) |
| Atış | 6.766 | 6.779 | +13 (+%0,2) |
| İsabet | 997 | 965 | −32 (−%3,2) |

**V48 yeni kurtarma sayaçları:** 17 gerçek A* siper yeniden rota seçimi, 1 güvenli siperden vazgeçme, 121 alternatif rota adayı güvenlik/rota nedeniyle elendi. Bu ölçümler, değişikliğin artık yalnızca telemetri olmadığına; gerçek davranışa da sınırlı ve denetlenebilir biçimde uygulandığına işaret eder.

**Sınırlama / açık kalan hedef:** Sıkışma ve uzun duraksama azaldı ve gerçekleşen varış sayısı arttı. Ancak gereksiz olabilecek siper atamaları %9,6 çoğaldı; isabet sayısı %3,2 azaldı. Bu nedenle V48 tüm çatışma davranışlarını üstün hâle getirmiş kabul edilemez. V49'da güvenli siper değiştirme sonrası kısa görev kararlılığı, siperden çıkma nedeni ve nişan süresi üzerindeki dolaylı etkiler incelenmelidir; 0,34 s kullanıcı nişan ayarı değişmez.

**QA doğruluğu:** [Bir önceki deterministik eşleştirme #45381718407](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45381718407) yeni rota-ilerleme teşhisini gerçek siper kurtarması devreye girmeden sınadı; V47/V48 tüm ateş/siper/sıkışma sayıları **birebir eşit** çıktı, yalnız yanlış uzun-ilerlememe tespitleri 42→26 indi. Bu, test altyapısının farklı gerçek-tarayıcı karelerinden kaynaklanan eski rastgele gürültüsünü büyük ölçüde kaldırdığını doğrular.

`main` dalına merge yapılmadı. Taslak [PR #10](https://github.com/zxc28tarik/FRONT-OPERATION/pull/10) üzerinden inceleme mümkündür.


---

## Kaynak: [docs/BOT_AI_V49_ROTA_ILERMESI_SIPER_KARARLILIGI_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V49_ROTA_ILERMESI_SIPER_KARARLILIGI_TR.md)

# FRONT OPERATION — V49: Rota ilerlerken siper kararının korunması

**24 Kasım 2026.** Taban: `ai/v48-cover-route-recovery` (`625b79c00cad85be1716af1b3d834b72836ef9df`). V49: `ai/v49-cover-route-hysteresis`. `main` değiştirilmez.

## Kök neden

V48 A* üzerinde kalan gerçek siper mesafesini `routeLastProgressAt` ile kaydetse de V47'nin `isCoverSafeForNewVisibleTarget` denetimi yalnız `lastProgressAt` (kuş uçuşu yaklaşma) ve 6,2 saniyelik katı süre kullanıyordu. Bot duvarın etrafında doğru yürüdüğü hâlde yeni bir düşmanı görürse hedef siperini erken kaybedebiliyordu. Bu, V48'deki fazla siper yeniden atamasının **olası** kaynaklarından biridir; toplam 91 fazladan atamayı yalnız bu durumun ürettiği kanıtlanmış değildir.

## V49 uygulaması

- Yeni bir **gerçekten görünür** hedef edinildiğinde, mevcut düğümün yeni düşmana karşı çömelmiş askeri fiziksel olarak gizlemesi, hedefin en az 9 m uzakta bulunması ve mevcut coverPhase'in geçerli olması hâlâ şarttır.
- Bir önceki direkt-mesafe saatinin ilerlemediği veya 6,2 saniyelik limitin dolduğu durumlarda V48'in **A* ilerleme saati** okunur. Son 1,6 saniyede gerçekten bu siper düğümüne bağlı bir A* rotasında ilerleme varsa 6,2 saniyelik normal süre içinde ve yalnız sipere A* yolunda 9 metreden az mesafe kalmışsa 7,2 saniyelik sert üst sınıra kadar mevcut siper korunabilir.
- `routeLastProgressAt` geçersiz, geçmişe göre durağan veya oyun saatine göre gelecek bir değer ise uzatma uygulanmaz. Yeni düşmana göre siper açıkta kalmışsa veya düşman 9 m içindeyse kesinlikle uzatma yoktur. Sınır dolunca önceki V47 yeniden değerlendirmesi devam eder.
- `coverRouteRetentions`: V47 kuralına göre iptal edilecek ama V49 rota ve fiziksel siper güvenliği sayesinde korunan hedef değişimleri.
- `coverTargetReevaluations`: Yeni görünür hedef karşısında mevcut siperin yenilenmesini gerektiren kararlar. Sadece RAM/localhost QA; yeni HUD yoktur.
- Onaylı V20 siper düğümü seçicisi, V48 acil A* kurtarma, takım kanadı, sınıflar, silahlar, asker çizimleri, WebGL, drone ve 0,34 s nişan profilleri değiştirilmez.

## Doğrulama

`tests/bot_ai_v49_regression.cjs` testine fiziksel görünürlük, yakın düşman, 7,2 s sert sınır, gerçek rota saati, geçersiz/gelecek zaman, eski test uyumu ve V20/V35 koruma denetimleri eklendi. `.github/workflows/check.yml` içindeki V32–V48 zincirinin sonunda çalışır. Chromium/WebGL smoke testi ayrıca koşulur.

**Eşleşme yöntemi:** GitHub Actions `bot-ai-stress.yml` aynı 471001, 471002, 471003 tohumlarında V48'den sabitlenen HTML'yi ve V49 adayını ayrı maçlarda 600'er **hızlandırılmış bot motoru saniyesi** koşturur. `scripts/compare-bot-cover-stress.mjs` sıkışma, siper atamaları, gerçek siper varışları, terk etme, siper süresi, atış/isabet, yeni rota koruma ve yeniden değerlendirme sayaçlarını karşılaştırır.

**İlk V49 denemesi (reddedildi):** V48'e göre yeniden atamalar 1039→860, isabetler 965→1026; ancak gerçek varışlar 1980→1845 ve uzun süre ilerleyememe 29→50 oldu. Bu nedenle 8,4 s cömert uzatma reddedildi. İkinci aday yalnız geçerli siper yolu üzerindeki son 1,6 s ilerlemeyi tanır; normal 6,2 s süreyi aşması için sipere A* yolunda 9 m'den yakın olma şartı getirir ve en geç 7,2 s'de bitirir. **İkinci adayın sonucu henüz birinci denemeden çıkarılamaz.**

**V48 başlangıç referansı (önceki V47–V48 karşılaştırması, 3×600s):** yeniden atamalar 1039; siper varışları 1980; uzun ilerleyememe 29; sıkışma kurtarması 116; isabet 965; atış 6779. Yeni koşu tamamlanmadan bu sayılarla V49 için iyileşme iddia edilmez; farklı koşuların birebir aynı veriyi vermesi garanti değildir.

**Kabul ilkesi:** Sadece daha az siper ataması yeterli değildir. V48'in nav güvenilirliği ve gerçek varış/tutma süreleri korunmalı; isabet/atış ve hedef edinimi belirgin kötüleşmemelidir. Başarısızsa bu dalda geri ayarlanır, `main` birleştirilmez.

**Sınırlama:** 600 saniye gerçek insan oynanışı değildir. A/B tohumları başlangıcı eşitler; farklı bot kararları devamındaki RNG akışını değiştirebilir.


## İkinci A/B sonucu ve üçüncü güvenlik kapısı

**İkinci ayarın üç-tohum A/B çalışması:** [GitHub Actions #45384047772](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45384047772) PASS.

| Ölçüm (3×600 simüle saniye) | V48 | V49 ikinci ayar |
|---|---:|---:|
| Doğrudan siper yeniden atama | 1.039 | 825 |
| Rota ilerleyememe (6 s) | 29 | 20 |
| Fiziksel sıkışma kurtarması | 116 | 130 |
| Siper seçimi | 3.826 | 3.490 |
| Gerçek siper varışı | 1.980 | 1.842 |
| Siper tutma bot-saniyesi | 1.078 | 1.109 |
| Atış / isabet | 6.779 / 965 | 6.597 / 996 |

**Değerlendirme:** Atama başına varış oranı %51,8→%52,8 artsa da toplam gerçek varış −%7 ve fiziksel sıkışma kurtarması +%12 yükseldi. Bu nedenle ikinci ayarı da son onay olarak işaretlemiyoruz.

**Üçüncü ayar:** V49 rota-koruma istisnası fiziksel bir sıkışma/yandan kaçış hâlinde çalışmayacak. `stuckFailures>0`, aktif `unstuckTimer` veya süresi dolmamış `blockedNodeTimer` bulunan botlar mevcut güvenli taktik yeniden seçim yoluna döner. Bu sürüme dört ilave deterministik kontrol eklendi (**toplam 640 bot regresyonu**). Üçüncü ayarın stres ve WebGL sonuçları, kendi CI koşusundan ayrı doğrulanmalıdır.


## Üçüncü (son) V49 stres sonucu

**PASS:** [Chromium A/B #45384436891](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45384436891). Kontrol V48 `625b79c00cad85be1716af1b3d834b72836ef9df`; V49, aynı seed'lerde fiziksel sıkışma istisnası da içeren sürüm `30ffd77fd853dea465569e11f121d41e07382f3c`.

| Ölçüm (3×600 simüle saniye) | V48 | V49 üçüncü ayar | Fark |
|---|---:|---:|---:|
| Doğrudan siper yeniden atama | 1.039 | **769** | −270 (−%26,0) |
| Fiziksel sıkışma kurtarması | 116 | **103** | −13 (−%11,2) |
| Yaklaşmada altı saniyelik rota duraksaması | 29 | **17** | −12 (−%41,4) |
| Siper seçimi | 3.826 | 3.500 | −326 |
| Gerçek siper varışı | 1.980 | 1.818 | −162 (−%8,2) |
| Varış / siper seçimi | %51,8 | %51,9 | +0,2 yüzde puan |
| Siper tutma (bot-saniye) | 1.078 | 1.019 | −59 (−%5,5) |
| Atış | 6.779 | 6.848 | +69 |
| İsabet | 965 | **1.042** | +77 (+%8,0) |
| Siper için A* kurtarma | 17 | 10 | −7 |

**Yorum:** Sıkışma, uzun rota durağanlığı ve yeniden atamalarda net düşüş ile isabette artış var. Bunun yanında toplam varış ve siperde geçirilen süre azaldı. Bu iki metrikte V48'e göre üstünlük iddia edilmiyor. Varış/seçim oranı yaklaşık aynı kaldı; toplam varış azalmasının önemli kısmı daha az siper görevi seçilmesiyle ilişkili olabilir, nedensel kanıt değildir.

**Koruma testleri:** 640/640 bot regresyonu ve 12/12 onaylı kaynak koruması PASS ([CI](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45384449171)). V49 oyun kodunu içeren Chromium/WebGL 6v6 kabulü PASS ([WebGL](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45384443157)). Tüm sayılar hızlandırılmış bot motoru testi içindir; canlı insan oturumu yoktur.

**Durum:** V49 taslak PR #11. `main` dalına birleştirme yapılmadı. İleriki aşamada gerçek siper kullanımı / gerçek varış sayısı korunurken çatışma verimliliğini artırma ele alınmalıdır.
