# Kaynak mimarisi ve Codex erişimi

Modüler adayın tek otoritesi `src/manifest.json`. `index.html` yalnız dağıtım çıktısıdır; doğrudan düzenlenmez. PR #73'ün 3 Aralık belge öncesi head'i e14a1280ea4b00549211500318aadecd03722600; PR kaydında 163 sıralı kaynak parçası, 46 native ES modülü, 45 runtime izolasyonu ve 22 açık import bağlantısı bildirilmiştir. Sonraki kaynak değişikliğinde manifestten güncelle; bu sayılar sabit hedef değildir.

| Görev | İlk kaynak alanı |
|---|---|
| Açılış, state, kare döngüsü | `src/game/core/` |
| Ayarlar | `src/game/config/` |
| Ses | `src/game/audio/` |
| Modeller, animasyon, doku, efekt | `src/game/rendering/` |
| Harita ve fizik | `src/game/maps/`, `src/game/physics/` |
| Oyun botları | `src/game/bots/` |
| Oyuncu ve girdi | `src/game/player/` |
| Ekipman ve geri bildirim | `src/game/equipment/`, `src/game/combat/` |
| HUD / UI | `src/game/ui/`, `src/ui/`, `src/shell/` |

## Arama ve sahiplik
- `node scripts/locate-source.mjs --summary`; `--owner NAME`; `--symbol NAME --area AREA --definitions`; `--text TEXT --area AREA --limit 5`; `--deps --area AREA`; `--line N`; `--context 2`. İsteğe bağlı `--shared --area AREA --limit 15` mevcut TypeScript aracıyla ortak kapsam erişimi. Arama araçları test veya rapor üretimi değildir.
- `.js.part` ortak lexical kapsam ve sıralı bağlama; `.mjs` native import/export, runtime izolasyonu manifestte belirlenir. State sahipliği, canlı referans, başlatma sırası, önbellek, render restore korunur. Config runtime izolasyonu bilinçli ertelendi; tarihsel kaynak-slice okuyucuların uyumu açık.
- Ortak kare saati `core/frame-clock.mjs`, dokunmatik durum `player/pointer-touch-state.mjs`, UI yardımcıları `ui/ui-helpers.mjs`, yüzey/doku `rendering/textures/map-surface-finish.mjs` ve `texture-maps.mjs` (hepsi src/game altında).
- Kaynak değişikliğinde `node scripts/build-game.mjs --write`; aynı commit'te çıktı. Belge değişikliğinde üretim yok. HTML üretim ve export altyapısı, mevcut script/test/CI dosyaları korunur.

## Durum
Önceki adayın oynanabilir HTML'i sabit üretim girdisi 4d996e056b6324cb1ff1148f419726f0c167bb85 üzerinden üretilmiş ve Git blob 4a65ca03bb889afafb3190a944e96bcafc810696 olarak kayıtlı. Çalışma zamanı kabulü açık. Mimari geçmişi [ARCHITECTURE_HISTORY](../archive/ARCHITECTURE_HISTORY.md) ve [ROADMAP_MODULAR](../archive/ROADMAP_MODULAR.md). Sırf modül sayısını artırmak için ayırma yapma.
