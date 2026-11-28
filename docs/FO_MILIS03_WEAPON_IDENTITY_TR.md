# FRONT OPERATION — MILIS03: Milis silah kimliği ve görsel kalite

Tarih: 28 Kasım 2026
Taban: `art/fo-faction01-team-weapons-molotov`, commit `d3f3bfc2`
Çalışma dalı: `art/fo-milis03-weapon-identity`

## Kullanıcı talebi ve sınırlar

Milis cephanesini sadece isim veya rastgele malzeme değiştirerek değil, ayrı siluetlerle geliştir. Mevcut Asker cephanesi, onaylı KISS menü/HUD, haritalar, görevler ve bot karar sistemleri korunacak. Bu aşama görsel/işitsel sunumla sınırlıdır: silah isabeti, nişanı, hasarı, mühimmatı, atış hızı, geri tepmesi, gerçek el bombası/Molotof/roket fiziği ve oyun kuralları değişmez.

## Uygulama

| Milis silahı | Özgün birinci şahıs geometrisi | Görsel ayrım |
| --- | --- | --- |
| AKM | Damgalı gövde, ahşap ön/arka kaplama, kıvrımlı şarjör | Uzun ahşap piyade tüfeği |
| Uzi | Köşeli metal gövde, kabzada şarjör, ince katlanır dipçik | Kısa ve kompakt siluet |
| SVD Dragunov | Uzun namlu, ahşap kundak, yana konumlu dürbün | Uzun menzilli eski tip tüfek |
| PKM | Gövde, mühimmat kutusu, bipod, ahşap dipçik | Büyük makineli tüfek silueti |
| TT-33 | Çelik sürgü, ince ahşap kabza, nişangâh | Klasik dar tabanca |
| RPG-7 | Uzun yeşil namlu, geniş arka çıkış, önde mühimmat silueti | Asker Carl Gustaf modelinden bağımsız |
| Molotof | Cam gövde, iç sıvı, etiket, bez fitil | Asker el bombasından bağımsız |

- `foBuildMilisViewmodel()` milisin yedi ekipmanı için prosedürel özgün modeller oluşturur. Onaylı mavi takım modellerine dokunulmaz.
- Üçüncü şahıs milis silahları sınıflara göre ayrıca ayrıntılandırılır; mevcut silah pivotu, görünür namlu başlangıcı ve karakter bağlantıları korunur. Yeni detaylar mevcut gövdenin altına bağlanır; eski pivot çocuk sayısı değişmez.
- `SoundEngine._resolveWeaponProfile()` içinde AKM, Uzi, SVD, PKM, TT-33, RPG-7 için ayrı ses imzası tanımlanır.
- V273 ortak namlu atlasını kullanan altı ayrı görsel parlama profili eklendi; Molotof için mevcut alev/alan hasarı görsel ve oynanış sistemi korunur.
- V287 silah çekme/taşıma render-pozu yedi silah için ayrı parametre alır.

## Doğrulama ve kabul

- Tek HTML oyun kodu ayrıştırması yerel JS parser ile kontrol edildi; bu **tarayıcı kabulü değildir**.
- CI'da `scripts/check-soldier-scene.mjs`, orijinal silah pivotunun çocuk sayısını değiştirince hata verdi. Ana bağlantı değişmeyecek şekilde düzeltme yapıldı; bu kontrol hafifletilmedi.
- Geniş kod/AI regresyon akışı: `.github/workflows/check.yml` (dal push tetikler).
- Gerçek Chromium/WebGL: `scripts/browser-faction01.mjs` artık yedi milis silahını sırayla çizer, geometri, pozisyon, ses/parlama profili, üçüncü şahıs eşlemesi ve ekran görüntülerini raporlar. Üç mod × iki takım ve Molotof kabul testleri korunur.
- HTML kopyası ve SHA256, `export-faction01-html.yml` ile GitHub Actions artifact olarak üretilir.
- **Durum (28 Kasım 2026):** Kodlandı; geniş regresyon **başarılı** ([CI 46151814042](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46151814042)), gerçek Chromium/WebGL **başarılı** ([test 46151814036](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46151814036)). Test yedi milis modelinin çizimini ve ekran görüntülerini, ayrıca üç mod/iki takım ve Molotof senaryolarını kapsadı. HTML dışa aktarımı **başarılı** ([artifact 46151747392](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46151747392)); HTML'nin oyun kaynak kodu test edilen sürümle aynıdır. Kullanıcı görsel kabulü, gerçek FPS ve mobil cihaz performans ölçümü açık. Son QA commit: `5dfa5953`.
