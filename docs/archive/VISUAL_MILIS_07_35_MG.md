# Milis görsel geliştirme geçmişi — MİLİS07–35 ve MG planı

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/FO_MILIS07_SWITCH_PERF_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS07_SWITCH_PERF_TR.md)

# FRONT OPERATION — MİLİS07: Silah geçiş animasyonu ve iki ekran düzeninde performans kabulü

Tarih: 28 Kasım 2026
Taban: `perf/fo-milis06-viewmodel-batching`
Çalışma dalı: `test/fo-milis07-platform-switch-perf`

## Hedef

MİLİS06'nın düşük maliyetli milis silah modellerinin geçiş animasyonlarını görsel olarak doğrulamak; gerçek masaüstü ve mobil donanımı olmadan, PC ve telefon ekran ölçülerinde Chromium/WebGL testleri yapmak. FPS garantisi veya gerçek telefon performansı iddiası **yoktur**.

## Görsel animasyon hatası / düzeltme

V287 model sunumunda orijinal `draw-easeDraw` ve `sin(pi*draw)` kombinasyonu başlangıçta `draw=1` iken **0** veriyordu. Bu nedenle yeni seçilen silah ilk anda normal konumunda görünüp ortada aşağı düşüyor ve sonra tekrar normal konuma dönüyordu.

MİLİS07, **yalnızca** `akm/uzi/svd/pkm/tt33/rpg7/molotov` görsel model kimliklerine uygulanan düzgün bir giriş pozuyla bu kusuru giderdi. `draw=1` ile başlayan silah aşağıdan ve hafif eğik başlar; geçiş süresi değişmeden `draw=0` ile mevcut hazır konumuna tek yönde yaklaşır. Sabit Set, render sırasında dizi tahsis edilmesini önler.

Eski V287 animasyonları asker modellerinde değişmedi. `switchSlot()`, oyuncu tuşları, nişan vektörü, isabet, hasar, şarjör/sürgü animasyon referansları, botlar ve haritalar değiştirilmedi. Her çizim pozunun `restoreV287RenderPose()` ile kusursuz geri yüklenmesi zorunlu.

## Mobil dikey ekranda silahın kesilmesi — ek tespit ve düzeltme

Gerçek mobil ekran emülasyonu ekran görüntülerinde Uzi ile özellikle PKM'nin sağ kenardan kesildiği görüldü. Bunun nedeni aynı dikey FOV ile kullanılan çok dar yatay görüş alanıydı. Masaüstü görsel konumu değiştirilmeden yalnız model sunumu katmanına `foMilis07ApplyPortraitFit(root,id)` eklendi:

- Dar en-boy oranında milis silahı modelinin **kamera içindeki** X konumu silaha özgü miktarda sola ve Z konumu az geriye alınır. Dar ekran oranı ortadan kalkınca kaydırma sıfırlanır.
- `resize` olayında ve silah hazırlanırken yeniden hesaplanır. Telefonun yatay/dikey çevrilmesi için tekrar silah seçmeye gerek yoktur.
- ADS/nişan modelinde ekran kaydırması ters işaretle telafi edilir. Bu, isabet vektörünü, mermi yönünü, FOV veya gerçek silah değerlerini değiştirmez.
- Ek otomatik test: Uzi, PKM, SVD kök modeli ekran projeksiyonunda görünür sınırlar içinde; nişan modeli merkezden sapmıyor; dikey → yatay → dikey dönüşte kaydırma uygulanıp geri alınabiliyor.

## Yeni test altyapısı

`scripts/browser-milis07-platform-perf.mjs` içinde gerçek Chromium + Three r128 ile otomatik test yürütülür:
- Masaüstü: 1280×800, DPR 1.
- Telefon ekranı emülasyonu: 393×852, DPR 2, `isMobile` ve `hasTouch` açık. **Bu fiziksel telefon testi değildir.**
- Yedi milis silahında ilk poz → orta poz → son poz tek yönlü ve restore testi; ayrıca `hk416` asker animasyonunun ilk pozunun değişmediğinin kontrolü.
- Uzi, PKM, SVD için test sayfasında MİLİS06 birleştirmesi açık/kapalı karşılaştırması. Bu test koşulu yalnız test HTML'sinde açılır; dağıtılan oyunda birleştirme daima açıktır.
- Tam oyun sahnesinde çizim çağrısı, görüntülenen üçgenler ve eşzamanlı tarayıcı render süresi ayrı ayrı raporlanır; silah modelinin **gerçek geometri üçgenleri** birebir korunmak zorundadır.
- `medic/heavy/assault/sniper` sınıflarından her birinde 18 hızlı silah değişimi; toplam masaüstünde 72 + telefon emülasyonunda 72 = **144 hızlı değişim**, referans/şarjör animasyon koruması.
- Uzi ve PKM için her iki ekran düzeninde giriş, orta ve son poz PNG kayıtları: toplam 12 ekran görüntüsü.
- Değişken sahne/render efektleri nedeniyle kareler arasında tam sahne üçgen toplamları farklı olabilir; bunun yerine tam sahne ölçümleri ham diziler halinde saklanır ve medyan çizim çağrısı karşılaştırılır. Silahın kendi üçgen sayısı **kesin eşitlik** testine tabidir.

## Otomatik testlerin durumu

- MİLİS07 son oyun kodu ve genel regresyon: [46163701351](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163701351) — başarılı.
- Faction browser / bomba / esir / ölüm maçı / Molotof: [46163767484](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163767484) — başarılı.
- Masaüstü + mobil ekran emülasyonu, 144 hızlı silah değişimi, 6 ADS merkezi, 8 animasyon eğrisi, 12 kare ve dikey/yatay döndürme: [46163767471](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163767471) — **başarılı**, JavaScript hata sayısı 0.
- Oynanabilir HTML export: [46163701328](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163701328) — başarılı; artifact `FRONT_OPERATION_MILIS07_HTML`, dosya `FRONT_OPERATION_MILIS07.html`, SHA256 `47a95c611c334e11594eab384f3bcac89564d7e01aeadc878b266a81bbe054cd`.

### Son Chromium ölçümü: model korunumu ve çizim yükü

| Silah | Masaüstü (1280×800) daha az çizim çağrısı | Mobil ekran emülasyonu (393×852 DPR2) daha az çizim çağrısı | Her iki testte model üçgen sayısı |
|---|---:|---:|---:|
| Uzi | 48 | 58 | 1.932 — değişmedi |
| PKM | 73 | 79 | 2.848 — değişmedi |
| SVD | 36 | 45 | 1.838 — değişmedi |

Yeni mobil yerleşimde Uzi/PKM/SVD kök modellerinin kameraya izdüşümü görünür merkez-sağ bölgede kaldı (NDC X ≈ 0,53 / 0,54 / 0,61). Altı ayrı nişangâh görselinde ekran merkezi sapması kabul aralığındadır; Uzi/PKM/SVD için mobil ADS Y sapması ≈0,0015 / -0,0018 / 0,0027, X sapması 0'dır. Telefon emülasyonu dikey→yatay→dikey çevrildiğinde kamera yerleşimi otomatik güncellendi ve geri alındı.

Model seçme süreleri masaüstü ve emüle mobilde tipik olarak birkaç milisaniye seviyesindeydi. Bununla birlikte **kare sürelerinden istikrarlı FPS kazancı çıkarmak mümkün değil**: yazılımsal WebGL `gl.finish()` ölçümlerinde, özellikle SVD çiziminde ~0,8 saniyeye yaklaşan tekil/geçici uç değerler görüldü. Bu durum gerçek cihazın FPS'sine mal edilemez; ayrı kontrollü tekrar ve fiziksel GPU testi gerekiyor.

Görsel incelemede önceki mobil düzenlemede Uzi'nin neredeyse tamamen ekran dışında, PKM'nin ise yalnız ön ucunun görünür olduğu; yeni düzende her ikisinin gövdesi ve nişangâhının ekranda daha okunaklı olduğu doğrulandı. Karşılaştırma ekran görüntülerinde iki test çalışmasının oyun dünyası/kamera konumu farklı olabileceğinden yalnız silahın ekran içi konumu karşılaştırılmalıdır.

## Kabul kapsamı dışı

Fiziksel Android/iOS cihazda FPS ve GPU belleği; gerçek oyuncu girdisinin gecikmesi, ağ gecikmesi ve telefon ısı/güç tüketimi ölçülmedi. Kullanıcı görsel kabulü bekleniyor. Bu aşamada ana dala merge yapılmadı.


---

## Kaynak: [docs/FO_MILIS08_SVD_FRAME_DIAGNOSTICS_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS08_SVD_FRAME_DIAGNOSTICS_TR.md)

# FRONT OPERATION — MİLİS08: SVD kare süresi sapmasının kaynağı

Tarih: 28 Kasım 2026
Geliştirme dalı: `perf/fo-milis08-svd-frame-diagnostics`
Taban: `test/fo-milis07-platform-switch-perf`
Kapsam: yalnız ölçüm/teşhis; oyun mekaniği, bot AI ve silah görselleri aynı.

## Gerekçe

MİLİS07'nin ham Chromium/WebGL raporunda SVD modelinin optimize sürümünde birkaç karede 793–881 ms süre ölçülürken aynı koşumdaki diğer kareler yaklaşık 8–28 ms tamamlandı. Bu değerler kesikli ve yazılımsal GPU kullanılıyor; tek başına SVD modelinin ağır olduğu veya gerçek telefonda aynı takılmanın meydana geldiği söylenemez.

MİLİS07 raporu ve ekran görüntüleri korundu. SVD'nin gerçek model geometri sayısı, 1.838 üçgen (optimize edilmeden ve edildikten sonra aynı); MİLİS06 parça birleştirmesi SVD çizim çağrısını azalttı.

## MİLİS08 yeni teşhis testi

`scripts/browser-milis08-frame-diagnostics.mjs` ve `.github/workflows/milis08-svd-diagnostics.yml` eklendi. Oyunun `index.html` dosyası değiştirilmedi.

Chromium 140 / Three.js r128 / SwiftShader'da iki ekran:
- Masaüstü: 1280×800, DPR1
- Mobil emülasyon: 393×852, DPR2, dokunmatik ve `isMobile` aktif; fiziksel telefon değildir.

İlk geniş koşuda dört silah (Uzi, PKM, SVD, AKM), yazılımsal GPU aşırı yavaş kaldığında hızlandırılmış kabul koşusunda ise **SVD ve Uzi kontrol silahı** için birbirini sırayla izleyen üç render modu:
1. **Sahne, silah görünmez:** `viewmodelGroup.visible=false` — dünyanın tek başına çizim yükü.
2. **Sahne + silah:** normal tam oyun sahnesi ve birinci şahıs silahı.
3. **Yalnız silah:** özel yeni sahne, yalnız silah modeli ve temel ışık. Oyundaki silah grubu sahneye kopyalanır; kaynak silah animasyonu korunur.

Hızlı kabulde her test 1 tur ısınır ve ardından mod sırası değiştirilerek 4 ölçüm turu toplar. Yavaş yazılımsal WebGL koşusunda aşırı uzun testleri önlemek için bu sayı sabit tutulur; beş örnekten istatistiksel FPS garantisi çıkarılmaz. `renderer.render` ana JavaScript çağrısı süresi ile `gl.finish` bekleme süresi ayrı kaydedilir. Böylece GPU beklemesi ve simülasyondan bağımsız görsel yük birbirinden ayrılabilir. Ayrıca SVD ve Uzi için 12 ardışık model takma süresi ölçülür. Tüm ham veriler JSON artifact'inde saklanır. Üçgenler ve animasyon referansları regresyona karşı kontrol edilir.

## Test referansları

- İlk uzun CI: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46165643224 — başarılı, ham rapor ve ölçümler yukarıda. Kısa tekrar: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46165962451 — başarılı.
- Genel regresyon: bu dalın `check.yml` çalışması.
- Önceki MİLİS07 kritik kabul: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163767471 — başarılı, ama SVD'nin nadir kare süresi uç değerleri vardı.

## Tamamlanan ölçümler ve sonuç (28 Kasım 2026)

İki bağımsız gerçek Chromium/SwiftShader koşumu **başarılı**:
- Uzun A/B ölçümü, her silah/mod için 9 örnek: [GitHub Actions 46165643224](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46165643224).
- Kısa tekrar ölçümü, her silah/mod için 5 örnek: [GitHub Actions 46165962451](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46165962451).
- Son odaklı **SVD–Uzi kontrolü** (PC ve mobil ekran, 4 örnek): [GitHub Actions 46166199519](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46166199519) — **başarılı**, JS hatası 0. Odaklı testte SVD'nin tek başına maksimum çizim süresi PC'de 0,5 ms, mobil emülasyonda 0,8 ms; SVD gizlenmiş dünya medyanları 18,3 / 21,8 ms, dünya+SVD 13,8 / 20,6 ms. Bu koşumda daha önceki ağır uç değerler tekrar etmedi; sıra ve yazılımsal GPU yükünün kararsızlığını gösterir.
- Her ikisinin `fo-milis08-svd-gpu-isolation` artifact'inde `milis08-diagnostics.json` var. Konsol/JavaScript hataları **0**; model üçgen sayıları önceki kabul ile birebir aynı ve kaynak referanslar sağlam.

### Uzun koşu: tam sahne / yalnız silah (medyan, ms)

| Ekran | Silah | Tam sahne, silah gizli | Tam sahne + silah | Yalnız silah |
|---|---|---:|---:|---:|
| PC 1280×800 | Uzi | 18,8 | 20,9 | 0,4 |
| PC 1280×800 | PKM | 1.380,3 | 1.315,5 | 0,5 |
| PC 1280×800 | SVD | 1.204,3 | 28,9* | 0,4 |
| PC 1280×800 | AKM | 1.283,9 | 1.385,1 | 0,5 |
| Mobil ekran emülasyonu | Uzi | 25,4 | 24,8 | 0,5 |
| Mobil ekran emülasyonu | PKM | 1.401,0 | 1.572,6 | 0,6 |
| Mobil ekran emülasyonu | SVD | 1.300,7 | 1.450,8 | 0,7 |
| Mobil ekran emülasyonu | AKM | 1.354,9 | 1.608,4 | 0,6 |

*PC SVD tam sahne + silah örneklerinin 4/9'u 100 ms'yi aştığı için medyan 28,9 ms olsa da p90 = 1.531,5 ms'dir. Medyan tek başına yeterli değildir.

**Ana bulgu:** SVD'nin tek başına çizildiği izole sahnede iki ekran düzeninde de >100 ms anomali yoktu. Tam sahne **silahsız** durumda PKM, SVD ve AKM denemeleri sırasında aynı büyüklükte (yaklaşık 1,2–1,5 sn) takılmalar görüldü. Bu, takılmanın SVD modelinden kaynaklandığı iddiasını desteklemiyor; GPU test ortamı ve çok daha ağır genel dünya çizimiyle ilişkili bir sorun. İzole model testinde SVD'nin çok düşük maliyetli olması, onu kalite kaybıyla sadeleştirmeme kararını destekler.

### Tekrar koşumu

5 örnekli ayrı koşuda da özellikle SVD ve AKM ölçümlerinde tam sahne, silah gizli iken 0,8–1,2 saniye uç değerler tekrarlandı. Yalnız Uzi/PKM/SVD/AKM modelleri ayrı sahnede 0,2–0,6 ms civarı medyan sürede işlendi; hiçbir izole modelde 100 ms üzeri ölçüm olmadı. İki koşumun mutlak zamanları birebir karşılaştırılamaz; yazılımsal GPU ve test sıra etkisi büyüktür.

### Render süresi ve zorunlu senkronizasyon

MİLİS07'nin eski ölçümlerinde `renderer.render(...)` çağrısından sonra `gl.finish()` bulunması, sonuçların gerçek oyun FPS'sine çevrilemeyeceğini gösteriyor. MİLİS08 zamanı ikiye ayırdı: `renderer.render()` CPU tarafından ölçülen süresi ve sonrasındaki `gl.finish()` ek beklemesi. Bu koşumda **gecikmenin büyük bölümü doğrudan `renderer.render()` içinde** gözlendi; sonrasındaki ek `gl.finish` ölçümü yaklaşık sıfıra yakındı. Bu durum `gl.finish` fonksiyonunun bizzat tek suçlu olduğunu değil, yazılımsal WebGL yolunun ve büyük sahnenin genel yükünü gösterir. Normal oyun döngüsünde `gl.finish()` **çağrılmıyor**.

### Model takma süreleri ve koruma

SVD modelinin 12 kez yeniden oluşturulmasında uzun koşum medyanı PC'de 11,45 ms, mobil emülasyonda 6,65 ms oldu. Bu değerler model takma işleminin maliyetidir; tekrar eden her oyun karesine ait değildir. `disposeViewmodel` ve MİLİS06 toplu geometri yapısı değiştirilmedi; mevcut görsel kalite/animasyonlar korunuyor.

### Karar

**MİLİS08 teşhisi başarılı.** SVD'nin görsel kalitesini düşürecek bir model sadeleştirmesi uygulanmayacak. Bu kanıtlar ile gerçek GPU FPS artışı iddia edilmeyecek. Sonraki optimizasyon için tam sahneyi oluşturan harita geometrisi, ışık/gölge, materyal/draw-call ve yazılımsal renderer sırası ayrı koşullarda ayrıştırılmalı; son kabul gerçek cihazlarda yapılmalı.

## Kabul sınırları

Bu turdan gerçek Android/iOS GPU FPS, PC oyuncu donanımı FPS, oyun sıcaklığı/güç tüketimi veya genel performans kazancı sonucu çıkarılamaz. İş tamamlandı (kod/test yazıldı) ile performans kabulü (ayrıştırılmış ölçümlerle) ayrı değerlendirilir. Ana dala birleştirme yapılmadı.


---

## Kaynak: [docs/FO_MILIS09_VISUAL_WEAPONS_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS09_VISUAL_WEAPONS_TR.md)

# FRONT OPERATION — MİLİS09 / Dört milis silahında model kalitesi

**Tarih:** 28 Kasım 2026
**Taban:** `perf/fo-milis08-svd-frame-diagnostics` (MİLİS08 yalnız teşhis; oyun görsellerini değiştirmedi)
**Çalışma dalı:** `art/fo-milis09-weapon-silhouettes`
**Kapsam:** Silahların sadece Three.js birinci şahıs görsel modelleri; tüm oyun mekanikleri, haritalar ve botlar korunur.

## Geliştirilen dört silah

1. **AKM:** Görsel olarak daha kavisli, alt segmentleri tek animasyonlu şarjöre bağlı gövde; gaz tüpü; şarjör çizgileri, seçici kolu, kurma kolu, gez/arpacık ayrıntısı, ahşap dipçik ve küçük perçinler. `refs.magazineMesh` bağlantısı korunur; şarjörün alt parçası bu ağın çocuğudur.
2. **SVD:** Önceki tamamen dolu dikdörtgen dipçik yerine aralıklı, boşluklu ahşap dipçik; üst havalandırma görünümü, kısmi çelik iskelet, yan optik bağlantısı ve ayar kuleleri. Açık dürbün tüpü, saydam mercek ve MİLİS05'teki doğru ADS merkezi korunur.
3. **TT-33:** İki taraflı daha ince ahşap kabza plakaları, küçük kabza madalyonları, tel tetik korkuluğu ve sürgüye bağlı sığ, kazınmış metal çentikler. İlk ekran görüntüsü incelemesinde sürgü çentiklerinin tarak gibi fazla taşması fark edildi; sonuç sürümünde azaltılarak düzeltildi. `refs.slideMesh` hareketli kalır ve sürgü alt ayrıntıları onun çocuğudur.
4. **RPG-7:** Roket üzerindeki dört küçük kanatçık, roket bağlantı bileziği, namlu halkaları, ahşap tutuş yüzeyleri ve daha belirgin mekanik gez/sight desteği. Mevcut `muzzlePoint`, atış ve mühimmat davranışı değiştirilmedi.

MİLİS06'nın statik geometri gruplayıcısı aynı malzemeli opak küçük parçaları birleştirmeye devam eder. Hareketli şarjör/sürgü ve saydam dürbün camı birleşime sokulmaz. MİLİS07 dikey ekran yerleşimi ve animasyonu aynen korunur.

## Doğrulanmış WebGL model maliyetleri

Karşılaştırma MİLİS06'nın gerçek Chromium QA raporu ile MİLİS09'un aynı testinin sonucundan.

| Silah | Önceki üçgen sayısı | MİLİS09 üçgen sayısı | Son mesh adedi | Birleştirme sayesinde azaltılan parçalar |
|---|---:|---:|---:|---:|
| AKM | 1.548 | 2.060 | 31 | 62 |
| SVD | 1.838 | 2.490 | 28 | 65 |
| TT-33 | 824 | 1.356 | 23 | 45 |
| RPG-7 | 1.640 | 2.392 | 25 | 57 |

**Değiştirilmeyen milis silahlarının üçgen sayıları:** Uzi 1.932, PKM 2.848, Molotof 551. Faction/çizim QA hata sayısı 0. Bunlar yalnız model geometrisi ve bileşen sayılarıdır. Gerçek telefon/PC FPS artışı veya sabit kalacağı iddiası **yapılmamaktadır**.

## Test kanıtları

- Başarılı kod, oyun ve görsel regresyon: [MİLİS09 Inline JavaScript syntax check #46171528627](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46171528627).
- Başarılı 7 silah, altı ADS görsel merkezleme, Molotof, 3 mod × 2 takım ve ayrı model kimliği kontrolü: [MİLİS09 gerçek Chromium/WebGL #46171528608](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46171528608). Test, AKM şarjör çocuk parçalarının ve TT-33 sürgü çocuk parçalarının gerçek animasyon referansına bağlı kaldığını da kontrol ediyor.
- Güncel tek HTML dışa aktarma: [#46171528609](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46171528609), artifact: `FRONT_OPERATION_MILIS09_HTML`, `FRONT_OPERATION_MILIS09.html`, SHA-256: `09122d22777e9fa10c1c499cd87b1e3435268deb6ca10e7f77faf56d7e26b095`.
- Masaüstü ve mobil ekran emülasyonu + hızlı silah geçişleri: [MİLİS09/MİLİS07 QA #46171613174](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46171613174) — belge yazılırken sürüyor; sonucu ayrıca doğrulanmalı.

## Bilinçli sınırlar

- Yeni görsel detaylar nedeniyle MİLİS09 önceki sürüme göre daha fazla üçgen içeriyor; MİLİS06 birleştirmesi korunuyor. Fiziksel telefon FPS ölçümü yapılmadı.
- Üçüncü şahıs dünya/bot silah modelleri bu turda değiştirilmedi. Bunların gelecekteki görsel eşleştirmesi ayrı kabul ister.
- Mermi hasarı, silah atış hızı, isabet, recoil, ses profilleri, ADS FOV, AI davranışları ve görev kuralları değiştirilmedi.
- Ana dala birleştirme yapılmadı; kullanıcı nihai görsel kabulü bekliyor.


---

## Kaynak: [docs/FO_MILIS10_METAL_RELOAD_GRIP_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS10_METAL_RELOAD_GRIP_TR.md)

# FRONT OPERATION — MİLİS10 / Metal yüzey, şarjör ve tutuş sunumu

**Tarih:** 28 Kasım 2026  
**Taban:** `art/fo-milis09-weapon-silhouettes`, commit `702f69c4b8a78ec929b7eebd4ecbb6a3607e2f56`  
**Geliştirme dalı:** `art/fo-milis10-metal-reload-grip`

## Amaç ve uygulanan değişiklikler

1. **Metal bitişi:** Milis birinci şahıs modellerindeki yerel çelik, kenar, oksitli ve aşınmış metal malzemelerinin metalness/roughness dengesi farklılaştırıldı. 32×32 piksel, deterministik, tek kez oluşturulan ve silahlar arası paylaşılan yeşil kanal roughness haritası eklendi. Her silah değişiminde yeni bir doku oluşturulmaz. Başka takımın silah malzemeleri değiştirilmez.
2. **Şarjör koreografisi:** AKM, Uzi, SVD, PKM ve TT-33 için sadece görünür şarjör ve destek eline farklı öne/arkaya çekiş, açı ve bilek hareketi eklendi. Mevcut `actor.reloadDuration` ve `actor.reloadTimer` kullanılmaya devam eder; yeni oyun sayacı yok.
3. **RPG-7 ve tutuş:** Yükleme sırasında ön destek elinin uzanması ve koşuda iki elle tutuşun küçük görsel geçişi eklendi. ADS sırasında yeni tutuş ofseti uygulanmaz.
4. **Korumalar:** V287'nin her kare sonunda restore ettiği geçici transform mekanizması korunur. Hareketli `refs.magazineMesh`, `refs.slideMesh` ve `refs.boltMesh` referansları, MİLİS06 statik geometri birleştirmesi, MİLİS07 dikey ekran sığdırması ve MİLİS09 ayrıntıları korunur.

## Kapsam dışında bırakılanlar

Bot kararları ve AI, isabet, hasar, mühimmat miktarı, atış hızı, gerçek recoil, reload süresi, nişan yönü, oyuncu girdileri, haritalar, dünya/bot silah modeli, mermi/roket fiziği, sesler ve menüler değiştirilmedi. `main` dalına birleştirme yapılmadı. Bu sürüm tasarımın nihai görsel kabulü değildir.

## Testler ve erişim

- Değiştirilmiş HTML'de GitHub Actions inline sözdizimi/genel regresyon: **PASS**, [#46172963228](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46172963228).
- Tam HTML dışa aktarma, kaynakla birebir `cmp` ve SHA256 manifesti: **PASS**, [#46173007172](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46173007172); artifact `FRONT_OPERATION_MILIS10_HTML`, ID `15274760966`.
- MİLİS10 gerçek Chromium/WebGL doğrulaması: **PASS**, [#46172963208](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46172963208). 7 milis silahı, hareketli şarjör/el, hareket sonrası tam restore, 6 ADS, 3 mod × 2 takım ve Molotof test edildi. Karşılaştırma PNG ve JSON içeren `fo-faction01-real-webgl` artifact ID `15274875713`.
- MİLİS09'dan taşınan uzun mobil QA [#46171613174](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46171613174) **FAIL**, tarayıcı ekran görüntüsü 30 saniye zaman aşımı. Bu oyun FPS regresyonu ölçümü değildir. MİLİS10 için fiziksel cihaz FPS kanıtı yok.

## Geri dönüş ve ölçüm sınırları

Önceki görünüm tam olarak `art/fo-milis09-weapon-silhouettes` dalındadır. Yeni metal dokusu 32×32 RGBA (ham 4 KiB; mip seviyesi/driver depolaması hariç) ve model geometrisine yeni mesh eklemeyen bir materyal ayarıdır. Bu, gerçek FPS'in değişmediği anlamına gelmez. Son kalite kararı WebGL görsellerinin incelenmesi ve kullanıcı kabulüne bağlıdır.


---

## Kaynak: [docs/FO_MILIS31_VISUAL_ACCEPTANCE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS31_VISUAL_ACCEPTANCE_TR.md)

# MİLİS31 — Birikimli görsel kabul denetimi

Tarih: 30 Kasım 2026.
İncelenen sürüm: f6cb0402370b68bc1be171fcad7f3cf2110a89bf.
Karşılaştırma tabanı: d2c9621387cec635cffc31fbe45d14e2bb848a5f.

## Kanıt
- Karşılaştırma: 19 ek commit, 3 değişen dosya. Bu sayı yalnız sanat commitlerini kapsamaz.
- JavaScript: PASS, https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46418696457
- Chromium/WebGL: PASS, https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46418696463
- HTML paketleme: PASS, https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46418696411
- Görsel test paketi: fo-faction01-real-webgl, artifact 15377333395; API kaydında süresi dolmamış.
- Tarayıcı testi 1280×800, DPR 1, yazılımsal WebGL ortamı kullanır; fiziksel cihaz performansı ölçümü değildir.

## Kabul durumu
Teknik testler başarılı. Görüntü dosyaları bu denetimde doğrudan görüntülenmedi. Estetik kalite artışı, tüm görünümlerin karşılaştırmalı kabulü ve fiziksel cihaz performansı doğrulanmış değildir. Git geçmişinde MİLİS19, 24, 26 etiketli ayrı commitler görülmedi; bu aşamaların tamamlandığı varsayılmadı.

## Karar
Yeni kozmetik değişiklik yapılmadı. Önce mevcut görüntüleri aynı koşullarda karşılaştır, yalnız gözlemlenen estetik kusurları önceliklendir. Gereksiz renk değişikliklerini tekrarlama. Yeni oyun mekanikleri veya bot değişikliği bu denetimin kapsamında değildir. Ana dala birleşim yapılmadı.


---

## Kaynak: [docs/FO_MILIS32_VISUAL_COMPARISON_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS32_VISUAL_COMPARISON_TR.md)

# MİLİS32 — Gerçek oyun görüntüsü karşılaştırması

30 Kasım 2026. MİLİS10 (`d2c9621387cec635cffc31fbe45d14e2bb848a5f`, artifact 15274207275) ve MİLİS30 (`f6cb0402370b68bc1be171fcad7f3cf2110a89bf`, artifact 15377333395) arşivleri indirildi. Her iki arşivdeki üç Milis mod görüntüsü ve yedi birinci şahıs oyun görüntüsü karşılaştırıldı (20 görüntü). Görüntüler aynı test adlarını taşısa da kamera konumu ve çevresel arka plan farklıdır; piksel eşitliği veya kesin A/B kalite ölçümü değildir.

## Bulgular
- Genel oyun sanat stilinde düşük poligonlu, köşeli biçim dili korunuyor. Malzeme renklerinde görünür farklılıklar var; toplam estetik fark sınırlı.
- Karakter kumaşı ve eldivenlerin yüzey farkı küçük ölçekli görüntülerde belirgin değil.
- Bazı örneklerde koyu ortam ve arka plan değişikliği yüzeyleri karşılaştırmayı zorlaştırıyor.
- Görüntülerde izleyici arayüzü bulunuyor; bu örnekler doğal aktif oyuncu deneyiminin tam kanıtı değil.

## Karar
Yeni kozmetik kod değişikliği yok. Gelecek görsel kabulünde aynı kamera, ortam, ışık, arayüz durumu ve çözünürlükte eş görüntüler; karakter kumaşı ve genel stil bütünlüğü değerlendirilmeli. Fiziksel mobil cihaz ve animasyon kalitesi ayrıca açık. Estetik kullanıcı kabulü verilmedi. Ana dala birleşim yok.


---

## Kaynak: [docs/FO_MILIS35_VISUAL_REPEATABILITY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS35_VISUAL_REPEATABILITY_TR.md)

# MİLİS35 — Sabit sahne testinin doğrulanması

İncelenen commit: bcb739b2bf6a2df3fbae34bf42fdefa815c49d10.
Chromium koşusu: 46429798038 (PASS).
JavaScript koşusu: 46429798071 (PASS).
Test arşivi: 15384857393. Arşiv indirildi, JSON ve altı PNG doğrudan incelendi.

| Mod | Kamera verileri | PNG bayt eşitliği | Her PNG boyutu |
|---|---|---|---|
| Ölüm maçı | Eşit | Eşit | 872534 |
| Bomba | Eşit | Eşit | 1345794 |
| Esir kurtarma | Eşit | Eşit | 942374 |

Tarayıcı hata listesi boş. Aynı commit, aynı koşu, sabit tohum, 1280×800, DPR 1. Sonuçlar arşiv raporundan ve dosyaların bağımsız bayt karşılaştırmasından doğrulandı.

Sınırlar: Farklı commit veya farklı cihaz arasındaki eşdeğerlik henüz kanıtlanmadı. İzleyici arayüzü bulunan örnekler aktif oyun görünümünün tamamını temsil etmez. Estetik kabul ve fiziksel cihaz performansı açık. Bu aşamada oyun kodu, görsel varlıklar, bot davranışları ve mekanikler değişmedi. Ana dala birleşim yok.

Sonraki öncelik: aktif oyun sunumu ve görsel karşılaştırma örneklerinin temsil gücünü doğrulamak; yalnız kanıtlı estetik eksiklere odaklanmak.


---

## Kaynak: [docs/FO_MILIS_VISUAL_PLAN_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS_VISUAL_PLAN_TR.md)

# FRONT OPERATION — MİLİS-GÖRSEL (MG01–MG10)
30 Kasım 2026. Durum: plan kaydı; uygulama başlamadı.
Taban: main acda04e7118d4740cfac6d81f5d15a70e96b1afa; üretim HTML blob 56fc7f4f3d187bfd8d7a29192782e658b0b232b2.

## Amaç
Milislerin kurgusal oyun modellerinde el, kol, bilek ve kumaş görsel bütünlüğünü, stilize anatomiyi ve kozmetik animasyon sürekliliğini iyileştirmek. Ön inceleme sabit WebGL karelerine dayanır, hareket kusurları henüz doğrulanmamıştır. İşlevsel ekipman tasarımı ve gerçek dünyada silah kullanımı kapsam dışı. Oyun mekaniği, fizik, hasar, atış, nişan, süreler, bot kararları, hitbox, harita, kontrol ve mavi takımın mevcut görselleri değişmez.

## Sıralı plan
| ID | İş | Kabul kanıtı | Durum |
|---|---|---|---|
| MG01 | Yedi ekran modeli ve beş üçüncü şahıs sınıfını eş koşullu kamera/ışık ile kaydet; görünür boşluk, köşeli el, kırık silüet ve bilek kusurlarını sınıflandır. | Önceki kareler ve kusur listesi. | Sırada |
| MG02 | Ortak stilize el, parmak, kol, bilek, kumaş ve yüzey görünümünü iyileştir. | Yakın görsel karşılaştırma, mevcut model regresyonu. | Bekliyor |
| MG03 | Hücum / AKM ekran modelinin kozmetik bütünlüğü; iki kamera perspektifi. | Önce/sonra görsel. | Bekliyor |
| MG04 | Sıhhiye ve mühendis / Uzi; her sınıf ayrı görsel değerlendirme. | İki sınıfın ayrı kareleri. | Bekliyor |
| MG05 | Keskin nişancı / SVD; stilize kol, el ve kumaş ayrıntıları. | Önce/sonra görsel. | Bekliyor |
| MG06 | Ağır piyade / PKM; kol ve ekipman ekran silüeti, görsel oran ve yüzey uyumu. | Önce/sonra görsel. | Bekliyor |
| MG07 | RPG-7, TT-33 ve Molotof ekran modelleri; el, bilek, kol ve kumaş görünümü ayrı ayrı. | Üç ayrı görsel karşılaştırma. | Bekliyor |
| MG08 | Mevcut kurgusal animasyon karelerinde kozmetik süreklilik, görünür sıçrama ve model çakışması denetimi. | Hareket görüntüleri; mevcut durum süreleri ve mekanikler korunur. | Bekliyor |
| MG09 | Bütünleşik regresyon: iki takım, beş sınıf, yedi ekran modeli, üç harita, masaüstü/dokunmatik; çizim maliyeti ölçümü. | JS, model, Chromium, REDESIGN kanıtı. Fiziksel cihaz FPS ayrı. | Bekliyor |
| MG10 | Kullanıcı görsel kabulü, kayıp/gerileme incelemesi, doğrulanmış adayın main'e aktarımı ve güncel HTML. | Test sonuçları, kaynak özeti, açık kusurlar. | Bekliyor |

## Zorunlu protokol
- Her oturumda plan ve yol haritası okunur; sıradaki açık aşama uygulanır. Kullanıcı yeni talimat vermedikçe sıra değişmez.
- İlk geçiş: mevcut görüntü, problem, kapsam; ikinci geçiş: alternatif, geri dönüş, yeni/eski kazanımların uyumu ve doğrulama. Görsel kalite iddiası ekran kanıtına dayanır.
- Her aşamada taban, değişen dosyalar, önce/sonra, test bağlantısı, açık kusurlar ve sıradaki adım kaydedilir. Kod, teknik kabul ve kullanıcı görsel kabulü ayrıdır.
- Güncel main tabanından ilerle; başka daldan eski dosyayı bütün olarak kopyalama. Main ilerlemesini ve çakışmaları birleştirmeden önce denetle. Doğrulanmamış kodu main'e aktarma. Eski dalları silme.
- Yalnız kozmetik görünüm; gerçek dünyaya aktarılabilir silah kullanım ayrıntıları ve işlevsel tasarım yok. Görsel kusurların tamamı ölçülmeden tamamlandı denmez.
- RECOVERY'nin sekiz tarihsel testi, iki eski denge kararı ve C5 prototipi ayrı açık işler olarak korunur.

## Kullanıcı ek talimatı — büyük geliştirme paketleri (30 Kasım 2026)
Küçük renk, katsayı, doku rötuşları veya yalnız belge/test güncellemeleri tek başına görsel ilerleme olarak sunulmaz. MG sırası korunur, çalışma paketleri büyütülür:
- Paket A (MG01–02): referans denetimi ve ortak stilize el/kol geometrisinin kapsamlı görsel yenilenmesi; silüet, kumaş formu, bilek geçişi ve yüzey kalitesi birlikte ele alınır.
- Paket B (MG03–04): hücum, sıhhiye, mühendis ekran ve karakter görsellerinin ayrı ayrı kapsamlı değerlendirme ve kozmetik model yenilemesi.
- Paket C (MG05–07): kalan beş ekipman ekran modelinin kozmetik karakter sunumu; sınıf görsel tutarlılığı, el/kol silüeti ve malzeme dili. İşlevsel ekipman ve kullanım detayları kapsam dışı.
- Paket D (MG08–10): mevcut animasyonlarda görsel süreklilik, toplu kabul ve ana dal/HTML teslimi.
Her paket gerçek kod değişikliğini (denetim/kabul safhaları hariç) ve gözle fark edilebilir önce/sonra kanıtını hedefler. Sadece küçük bir parametre değişikliğiyle paket kapanmaz. Gerileme, görsel kanıt eksikliği veya test başarısızlığı açıkça kaydedilir. Önceki kısıtlar aynen geçerli.

## MG01 — İlk kaynak görüntüsü incelemesi
Referans: mevcut main HTML blob 56fc7f4f3d187bfd8d7a29192782e658b0b232b2. Faction gerçek Chromium 46449160246 artifact 15391972788; izole karakter WebGL 46449160312 artifact 15394345457. Mevcut yedi normal ekran görüntüsü, altı yakın ekran görüntüsü ve beş sınıfın üçer varyantı (önden/çapraz) incelendi.
- Normal görünümde AKM, PKM, SVD ve Uzi ekran kolu basit silindirik bir hacim olarak kalıyor. TT-33 el silüeti blok görünümünde; RPG-7 ve Molotof görsellerinde yakın plan kol/bilek ayrıntısı sınırlı.
- Yakın görünümde AKM, PKM ve Uzi kol uçlarında belirgin yuvarlak düz yüzeyler var; TT-33'te köşeli yüzeyler baskın. SVD ve RPG-7 yakın karelerinde eller/kol kısmen gizlendiğinden ayrıntı yeterince değerlendirilemiyor.
- Üçüncü şahıs beş sınıfta ortak hacimli ve segmentli kol görünümü var; görüntü mesafesi el ayrıntılarını tek başına doğrulamaya yeterli değil. Üç kostüm varyantı korunmalı.
- Öncelik: ortak el/kol model dilinin kapsamlı yenilenmesi, ardından sınıf bazında ayrı kozmetik iyileştirme. Görüntüler izleyici/izole sahne; aktif oyuncu ve hareket gözlemi eksik. MG01 ön inceleme tamam, yakın karakter kareleri ve hareket denetimi açık. MG02 henüz başlamadı; oyun kodu bu kayıtta değişmedi.
