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
