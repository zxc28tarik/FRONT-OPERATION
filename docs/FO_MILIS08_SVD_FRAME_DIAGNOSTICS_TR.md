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

- Yeni CI: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46165643224 — ilk sonuç bekleniyor; tamamlanmadan başarılı denmemeli.
- Genel regresyon: bu dalın `check.yml` çalışması.
- Önceki MİLİS07 kritik kabul: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163767471 — başarılı, ama SVD'nin nadir kare süresi uç değerleri vardı.

## Kabul sınırları

Bu turdan gerçek Android/iOS GPU FPS, PC oyuncu donanımı FPS, oyun sıcaklığı/güç tüketimi veya genel performans kazancı sonucu çıkarılamaz. İş tamamlandı (kod/test yazıldı) ile performans kabulü (ayrıştırılmış ölçümlerle) ayrı değerlendirilir. Ana dala birleştirme yapılmadı.
