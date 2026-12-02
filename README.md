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
