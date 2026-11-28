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
