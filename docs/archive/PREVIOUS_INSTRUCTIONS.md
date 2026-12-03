# Önceki çalışma yönergeleri ve V25 istemi

Tarihsel kayıt; güncel talimat değildir. Orijinal metinler sabit kaynak commit'inde korunur.

---

## Kaynak: [AGENTS.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/AGENTS.md)

# FRONT OPERATION — Çalışma kuralları

- Kullanıcının güncel isteği önceliklidir. İlgili sistemi bul, yalnız gerekli kaynakları ve karar belgelerini oku; her görevde bütün yol haritasını, referans HTML'leri veya geçmiş raporları yükleme.
- Onaylı oyun içeriğini, görselleri, sesleri, dengeyi ve davranışları koru. BOT-KISS ve MG01–MG10 yalnız kendi onaylı kapsamlarında geçerlidir; mimari çalışması yeni oyun davranışı izni değildir.
- Tek gerçek kaynak `src/manifest.json` sırasındaki kaynaklardır. `index.html` yalnız otomatik üretilen dağıtım çıktısıdır; doğrudan düzenleme veya varsayılan bağlama yükleme yok. Her geliştirme paketinin sonunda `node scripts/build-game.mjs --write` ile güncel HTML üret; kaynak ve çıktı aynı commit'te olsun. Yerel checkout mümkün değilse aynı linker kodunu GitHub kaynakları üzerinde çalıştır, eski HTML'i elle yamalama. Kaynak kuralları: [src/AGENTS.md](src/AGENTS.md).
- Bu mimari/Codex çalışmasında test, regresyon, benchmark, simülasyon, Actions ve gereksiz doğrulama derlemesi çalıştırma. Oynanabilir çıktı üretimi zorunludur ve bu yasaktan ayrıdır. Mevcut test altyapısını silme veya gevşetme; doğrulanmamış sonucu doğrulanmış gösterme.
- Büyük, bütünlüklü işler uygula; gereksiz dosya, modül, soyutlama ve belge üretme. Yalnız kesin olarak kullanılmayan kodu kaldır. `.` = kaldığın yerden devam.
- Mevcut çalışma dalını ve kullanıcı değişikliklerini koru; güvenli commit et. Yeni işler güncel main'den başlar. PR hedefi main; kesin head SHA, kapsam, gerekli doğrulama ve kullanıcı kabulü kaydedilir. Main'e testsiz veya onaysız merge yok; head değişirse kabul yenilenir. Onaylı merge sonrası veya reddedilen PR kapatıldığında ilgili dalı sil; benzersiz geçmişi SHA/tag ile koru. Boş/terk edilmiş dal bırakma; aktif başka işlere dokunma.
- Kapanışta main, açık PR, dal ve doğrulama durumunu güncel sorgula; depo koruma ayarlarını varsayma. HTML için yeni export dalı açma. Sonuçta tamamlanan işler, riskler ve sıradaki paket.

Gerektiğinde: [güncel kararlar](docs/DECISIONS.md), [mimari ve geçmişi](docs/MODULAR_ARCHITECTURE_TR.md), [geliştirme geçmişi ve planlar](docs/DEVELOPMENT_ROADMAP_TR.md), [MG planı](docs/FO_MILIS_VISUAL_PLAN_TR.md). GitHub dal politikası: [2 Aralık denetimi](docs/FO_GITHUB_STRUCTURE_AUDIT_2026-12-02_TR.md).


---

## Kaynak: [README.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/README.md)

# FRONT OPERATION

WebGL tabanlı modern 6v6 CQC FPS. Depo herkese açık; henüz bir açık kaynak lisansı ilan edilmedi.

## Yerel geliştirme

Mevcut mimari çalışma dalı: `refactor/fo-modular-architecture`. Üretim sürümü `main` üzerinde ayrı korunur.

```sh
git clone --branch refactor/fo-modular-architecture https://github.com/zxc28tarik/FRONT-OPERATION.git
cd FRONT-OPERATION
```

Oynamak için `index.html` dosyasını WebGL destekli tarayıcıda aç. Pointer lock sorunlarında yerel HTTP sunucu kullanılabilir (ör. `python -m http.server 8000`). Three.js ve Tailwind CDN kaynakları için internet gerekir. Kaynak araçları Node.js 20+ ile çalışacak şekilde yazılmıştır; bunlar için npm bağımlılığı kurulması gerekmez.

## Kaynak ve çalışma alanları

| Alan | Kaynak |
|---|---|
| Başlangıç, durum, kare döngüsü | `src/game/core/` |
| Ayarlar | `src/game/config/` |
| Ses | `src/game/audio/` |
| Grafik, modeller, animasyon, dokular | `src/game/rendering/` |
| Harita / fizik | `src/game/maps/`, `src/game/physics/` |
| Botlar | `src/game/bots/` |
| Oyuncu / kontroller | `src/game/player/` |
| Ekipman / geri bildirim | `src/game/equipment/`, `src/game/combat/` |
| Arayüz | `src/game/ui/`, `src/ui/`, `src/shell/` |

`src/manifest.json` kaynak sırası ve modül bağlantılarının tek otoritesidir. `index.html` tek dosyalık dağıtım çıktısıdır. `.js.part` ortak kapsam parçası; kayıtlı `.mjs` bağımsız kaynak modülüdür.

```sh
node scripts/locate-source.mjs --summary
node scripts/locate-source.mjs --owner createFrameClock
node scripts/locate-source.mjs --text "menu-overlay" --area shell --limit 5
node scripts/locate-source.mjs --list --area player
node scripts/locate-source.mjs --symbol createFrameClock --area core --definitions
node scripts/locate-source.mjs --deps --area ui
node scripts/locate-source.mjs --symbol createFrameClock --area core --context 2
```

Ortak kapsam bağlantılarını doğrudan incelemek için mevcut TypeScript analiz bağımlılığı erişilebilir olduğunda `node scripts/locate-source.mjs --shared --area ui --limit 15` kullan. Bu isteğe bağlı arama rapor dosyası üretmez; normal aramalar ek npm bağımlılığı gerektirmez.

## Oynanabilir çıktı

Her geliştirme paketinden sonra depodan güncel tek HTML üret:

```sh
node scripts/build-game.mjs --write
```

Script manifestteki gerçek kaynakları sırayla bağlar ve tamamlanan HTML'i tek işlemle mevcut çıktı yerine geçirir. `index.html` elle düzenlenmez ve kaynakla aynı commit'te tutulur. [Bu çalışma dalının güncel HTML dosyası](https://github.com/zxc28tarik/FRONT-OPERATION/blob/refactor/fo-modular-architecture/index.html) (GitHub Download/Raw) veya yerel `index.html` kullanılabilir. [Üretim main HTML dosyası](https://github.com/zxc28tarik/FRONT-OPERATION/blob/main/index.html) ayrı sürümdür. `references/` ve eski commit'ler yalnız tarihsel referanstır.

Mevcut HTML export workflow'u modüler kaynak bulunan checkout'ta aynı üretim komutunu kullanır; commit ve SHA256 bilgileriyle artifact paketler. Bu mimari çalışmasında workflow, test, `--check` veya benchmark çalıştırılmaz.

## Codex

Ortak durum: `core/frame-clock.mjs`, `player/pointer-touch-state.mjs`; arayüz yardımcıları: `ui/ui-helpers.mjs`; materyal ve doku kaynakları: `rendering/textures/map-surface-finish.mjs`, `rendering/textures/texture-maps.mjs` (yollar `src/game/` altında). Eski ayrı dosya adları tarihsel kayıtlarda kalabilir; güncel yolları manifestten bul.

[AGENTS.md](AGENTS.md) ve [src/AGENTS.md](src/AGENTS.md) güncel çalışma kurallarıdır. Gerektiğinde [kararlar](docs/DECISIONS.md) ve [mimari](docs/MODULAR_ARCHITECTURE_TR.md) üzerinden ayrıntılara ulaş. `docs/`, `references/`, `modules/`, `prompts/` geçmiş kararları ve referansları korur; otomatik olarak okunmaz. `scripts/`, `tests/`, `.github/` mevcut araçlar ve doğrulama altyapısıdır.

Çalışma dalındaki son mimari değişikliklerin çalışma zamanı kabulü tamamlanmış değildir. [PR #73](https://github.com/zxc28tarik/FRONT-OPERATION/pull/73) main hedefli taslak olarak korunur. Main'e otomatik merge yapılmaz. Güncel main tabanı, dal yaşam döngüsü ve tarihsel arşivler için [2 Aralık depo denetimi](docs/FO_GITHUB_STRUCTURE_AUDIT_2026-12-02_TR.md) ve [RECOVERY kaydı](docs/FO_RECOVERY01_INTEGRATION_TR.md).

## Lisans

Herkese açık görünürlük yeniden kullanım izni değildir. Üçüncü taraf içerik koşulları yayın öncesinde incelenmelidir.


---

## Kaynak: [src/AGENTS.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/src/AGENTS.md)

# Kaynak geliştirme

- `src/manifest.json` tek kaynak sırası, modül kayıtları ve çıktı otoritesidir. `.js.part` sıralı ortak kapsam parçasıdır; bağımsız import edilemez. `.mjs` modülleri manifestte export/import ve gerekiyorsa runtime izolasyonu ile kayıtlıdır.
- Önce dar arama: `node scripts/locate-source.mjs --symbol NAME --area ui --definitions`; alan listesi: `--list --area rendering`; açık modül bağlantıları: `--deps --area rendering`. `--line N` dağıtım satırını kaynağa eşler. `--symbol NAME --context 2` kısa kod çevresini verir. `--shared --area ui` mevcut TypeScript analiz aracı varsa gerçek ortak kapsam bağlantılarını sınırlı çıktı ile gösterir; rapor dosyası veya test çalıştırmaz.
- `--summary` aktif kaynakların kısa alan özetini, `--owner NAME` manifestten doğrudan export sahibini, `--text TEXT` HTML/CSS dahil literal eşleşmeleri verir. `--area styles` veya `--area shell` ile aramayı daralt.
- Yalnız ilgili dosyaları ve gerçek bağımlılıkları oku; `index.html` veya tarihsel belgeleri varsayılan bağlama alma. Arama sonuçları adaydır; explicit import listesi ortak kapsam bağımlılıklarını kapsamaz.
- Var olan state sahiplerini, nesne kimliğini, başlatma sırasını, canlı getter'ları ve paylaşılan kaynak önbelleklerini koru. Aynı durumun ikinci kopyasını, gereksiz sarmalayıcıyı veya aşırı küçük dosyaları oluşturma.
- Mevcut manifest/linker biçimini koru. Config'in runtime kapsamı tarihsel okuyucularla uyumluluk için açık kalmıştır; sırf izolasyon sayısını artırmak için değiştirme.
- Kaynak değişikliklerini tamamlayınca mevcut `node scripts/build-game.mjs --write` üretim komutunu kullan; `index.html` elle değiştirilmez. Test, `--check`, benchmark, simülasyon ve CI çalıştırma. Geçmiş ayrıntılar: `docs/MODULAR_ARCHITECTURE_TR.md` (yalnız gerektiğinde).


---

## Kaynak: [prompts/V25_QE_TAKLA_DRONE_110HP.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/prompts/V25_QE_TAKLA_DRONE_110HP.md)

# WAR ROCK: CQC MODERN — V25 / YALNIZ Q-E TAKLA + DRONE 110 HP

## GÖREV / KAYNAK

**Kaynak:** `war_rock_cqc_v24_drone_ya_am_ba_na_tek_hak.html` (kullanıcının gönderdiği V24 tam oyun HTML'i).

Bu çalışmada sadece **iki** oyun kuralını değiştir. Kod değişikliklerini **Gemini yapacak**; ChatGPT yalnızca denetleyecek. Oyun sıfırdan yazılmayacak. Mevcut HTML'nin tüm geri kalan oynanışı, görselleri, silah/ADS sistemleri, drone kontrolleri ve BOT davranışları korunacak.

## 1) YANA YUVARLANMA (COMBAT ROLL): SADECE Q VE E

**Kesin karar:** Oyuncu masaüstünde **yalnızca Q'ya bilerek basarsa sola, E'ye bilerek basarsa sağa yuvarlansın.** Yan hareket veya sprint tuşlarının kombinasyonlarından takla çıkmasın.

Mevcut V24 `window.addEventListener('keydown', ...)` içinde şu tetikleyiciler bulunuyor:

- `KeyQ` → `triggerCombatRoll(-1)` — **koru**.
- `KeyE` → `triggerCombatRoll(1)` — **koru**.
- `KeyA` için `ShiftLeft/ShiftRight` veya 230 ms çift basış → `triggerCombatRoll(-1)` — **kaldır**.
- `KeyD` için `ShiftLeft/ShiftRight` veya 230 ms çift basış → `triggerCombatRoll(1)` — **kaldır**.

Yalnız `KeyA`, `KeyD`, `ShiftLeft`, `ShiftRight`, bunların kombinasyonları ve A/D hızlı çift basış **asla** `triggerCombatRoll` çağırmamalı. `lastTapA`/`lastTapD` değişkenleri artık kullanılmıyorsa kaldır. `e.repeat` ile Q/E tuşunu basılı tutmanın aynı basışta tekrar tekrar yuvarlanma oluşturmasını engelle; iki ayrı fiziksel basış arasında mevcut stamina/süre koşulları çalışmaya devam etsin.

- **Q = sola**, **E = sağa**.
- Mevcut roll süresi, SP maliyeti (25), hız, animasyon, kamera eğilmesi, hasar azaltma ve ses **değişmeyecek**.
- A/D normal sağ/sol hareketi, Shift normal deparı, W/S ileri/geri hareketi bozulmayacak.
- Drone FPV kontrolündeyken Q/E ile piyade yuvarlanması tetiklenmeyecek.
- Ölü/menüdeki oyuncunun yuvarlanması engellenecek; mevcut güvenlikleri koru.
- Mobildeki açık `TAKLA` dokunmatik düğmesi Q/E'nin bilinçli komut eşdeğeri olarak korunabilir; fakat dokunmatik sağ/sol hareket veya çift dokunuş otomatik takla üretmemeli.
- Oyunun ana menü kontrol açıklamasını `SHIFT+A/D | Q/E: Takla` yerine **`Q/E: Sola / Sağa Takla`** yap. İlgili diğer yanlış kontrol ipuçları varsa yalnızca bu konuda düzelt.

## 2) DRONE CANINI İKİ KATINA ÇIKAR: 55 → 110 HP

Mevcut V24 `DRONE_CONFIG.maxHp: 55`. Bunu **110** yap.

- Drone ilk üretildiğinde `hp` ve `maxHp` **110/110** olmalı. Hem oyuncu drone'u hem BOT drone'u aynı değerle başlamalı.
- Oyunun FPV HUD başlangıç etiketindeki sabit `55 / 55` metni varsa **`110 / 110`** yap.
- Hasar alan dronlarda gösterim ör. `74 / 110` olmalı ve can çubuğu `hp/maxHp` oranına göre doğru küçülmeli.
- Mevcut silah, roket, patlama ve mermi hasarlarını **değiştirme**. Yalnızca drone'un dayanıklılığı artsın.
- Drone HP sıfıra düşünce V24'te onaylanan **vurulunca patlama** aynen sürsün. Sağ tıkla anında patlama, tek patlama kilidi, dost ateşi ve alan hasarı **aynen korunacak**.
- Drone'un kendi kamikaze patlama **merkez hasarı 85**, yarıçapı **3 m** olarak kalacak. 110 HP sadece drone'un *dayanıklılığıdır*, patlama gücü değildir.
- **Her canlanmada yalnızca 1 drone**, W/S ileri-geri, A/D yana, Space yüksel, C alçal, normal hız 9.5 ve 20 saniye pil kuralları değişmeyecek.

## KORUMA SINIRLARI

Hiçbir şekilde bunları düzenleme/yeniden tasarlama: V17 nişan ve ADS, MRAD dürbün, silah değerleri, asker/silah modelleri, mevcut harita ve konteynerler, 3A algılama, 3B siper, 3C takım koordinasyonu, V24 drone keşif/işaretleme/kamikaze, ölüm ve yeniden doğuş, yeni maç temizliği, roket ve ekipman düzeltmeleri, HUD'un genel tasarımı, BOT hareketleri ve 6v6 maç sistemi. **Yeni özellik ekleme.**

## ZORUNLU TESTLER

1. A ve D'ye tek basış → **takla yok**; normal yana hareket var.
2. Shift+A ve Shift+D → **takla yok**; normal yan hareket/depar mantığı korunmuş.
3. A-A ve D-D hızlı çift basış → **takla yok**.
4. Q → yalnız sola takla; E → yalnız sağa takla.
5. Q/E basılı tutulduğunda klavye auto-repeat yeni takla zinciri oluşturmaz; ayrı basışlar mevcut stamina ve rollTimer koşullarına uyar.
6. Q/E sırasında drone kontrolündeyken piyade taklası olmaz.
7. Q/E haricinde herhangi bir klavye tuşundan `triggerCombatRoll` çağrısı kalmaz; mobilde isteğe bağlı açık TAKLA düğmesi ayrı değerlendirilir.
8. Hem oyuncu hem BOT drone'u ilk üretildiğinde `110/110 HP` ile başlar.
9. Drone hasar aldığında doğru HP çubuğu ve sayı görünür; 0 HP'de V24'teki tekil patlama korunur.
10. V24 sağ tık patlama, sol tık hızlı mod, her yaşamda tek drone, ölümde yenileme ve Space/C uçuş kontrolleri bozulmamış.
11. `node --check` ve mümkünse gerçek tarayıcı 6v6 testi çalıştır. Gerçekten yapılmayan testi PASS olarak sunma.

## TESLİM

- **Tam çalışan oyun HTML'i:** `WAR_ROCK_V25_QE_TAKLA_DRONE_110HP.html`
- **Uygulanabilir küçük yama:** `WAR_ROCK_V25_ONLY.patch` (V24 tabanına karşı `git apply --check` veya eşdeğeriyle doğrula).
- **Kısa karşılaştırma ve test raporu:** `WAR_ROCK_V25_TEST_RAPORU.md` (değişen fonksiyon/satırlar ve çalıştırılan testler).

**Yalnızca bu iki geliştirmeyi yap.** Kodda başka düzeltmeler görürsen değiştirme; raporda öneri olarak belirt. Eski V24 dosyasını üzerine yazma; V25'i ayrı yeni dosyada teslim et.
