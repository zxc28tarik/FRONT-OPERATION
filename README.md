# FRONT OPERATION

WebGL tabanlı modern 6v6 CQC FPS. Depo herkese açık; henüz açık kaynak lisansı ilan edilmedi.

## Yerel Codex geliştirmesi

Modüler aday `refactor/fo-modular-architecture` dalında; üretim `main` ayrı korunuyor. [Taslak PR #73](https://github.com/zxc28tarik/FRONT-OPERATION/pull/73).

```sh
git clone --branch refactor/fo-modular-architecture https://github.com/zxc28tarik/FRONT-OPERATION.git
cd FRONT-OPERATION
```

Oynamak için `index.html` dosyasını WebGL destekli tarayıcıda aç. Pointer lock gerekirse `python -m http.server 8000` kullan. Three.js ve Tailwind CDN kaynakları için internet gerekir. Kaynak araçları Node.js 20+ ile çalışır; temel üretim ve arama için npm kurulumu gerekmez.

## Kaynak ve belge yolları

| Yol | Amaç |
|---|---|
| `src/manifest.json` | Tek kaynak ve sıra otoritesi |
| `src/game/`, `src/ui/`, `src/shell/` | Oyun, arayüz ve HTML kaynakları |
| `scripts/`, `tests/`, `.github/` | Üretim, arama ve mevcut doğrulama altyapısı |
| `index.html` | Üretilmiş oynanabilir çıktı |
| [AGENTS.md](AGENTS.md) | Çalışma kuralları ve görev yönlendirmesi |
| [Kararlar](docs/DECISIONS.md) | Güncel kapsam ve açık kararlar |
| [Tasarım](docs/design/GAME_DESIGN.md) | Oyun kimliği |
| [Sistemler](docs/systems/SOURCE_ARCHITECTURE.md) | Kaynak sahipliği ve arama |
| [Bot planı](docs/plans/BOT_KISS.md), [milis planı](docs/plans/MILIS_VISUAL.md) | İlgili görevlerin onaylı sırası |
| [Arşiv](docs/archive/README.md) | Eski raporlar ve kaynak geçmişi |

Kaynak arama: `node scripts/locate-source.mjs --summary`. Kaynak değişikliği sonrası üretim: `node scripts/build-game.mjs --write`. Belge değişiklikleri için HTML yeniden üretilmez. `index.html` elle düzenlenmez.

[Modüler adayın oynanabilir HTML'i](https://github.com/zxc28tarik/FRONT-OPERATION/blob/refactor/fo-modular-architecture/index.html) • [Üretim main HTML'i](https://github.com/zxc28tarik/FRONT-OPERATION/blob/main/index.html). Mevcut export altyapısı korunur. Adayın çalışma zamanı ve kullanıcı kabulü açık; otomatik main merge yok.

Herkese açık görünürlük yeniden kullanım izni değildir; üçüncü taraf lisansları yayın öncesinde incelenmelidir.
