# FRONT OPERATION

Tek HTML tabanlı, modern askerî temalı 6v6 CQC FPS oyun projesi. Depo Public; lisans henüz ilan edilmedi.

## Güncel üretim
- Tek üretim kaynağı `main:index.html`; [güncel main commit'i](https://github.com/zxc28tarik/FRONT-OPERATION/commits/main/). V24 başlangıç referansıdır, güncel sürüm değildir.
- 2 Aralık 2026 denetim tabanı: `e42eef2e8e8746083d622475fe57f76d23a70d93`. RECOVERY/REDESIGN/VISUAL bütünleştirmesi geçmişte mevcut. Bu SHA'nın beş güncel Actions kontrolü PASS; insan görsel kabulü ve fiziksel FPS garantisi değildir.
- WebGL destekli tarayıcıda `index.html` aç veya yerel HTTP sunucu kullan. CDN bağımlılıkları için internet gerekir.
- İndirilebilir sürüm: [main HTML export](https://github.com/zxc28tarik/FRONT-OPERATION/actions/workflows/export-playable-html.yml) artifact'i; COMMIT.txt ve SHA256.txt ile doğrula.

## Dosya yapısı
`index.html` oyun; `docs/` kararlar ve yol haritaları; `tests/`, `scripts/` doğrulama araçları; `references/`, `modules/`, `prompts/` tarihsel kaynaklar; `.github/` CI ve şablonlar.

## Zorunlu geliştirme yaşam döngüsü
[AGENTS.md](AGENTS.md): güncel main → kısa ömürlü dal → main hedefli PR → gerekli test + kullanıcı onayı → merge ve dal silme; ret → PR kapatma ve dal silme. Boş ve terk edilmiş dal/PR bırakılmaz. Teknik PASS kullanıcı onayı değildir. Koruma ayarları ayrıca doğrulanır.

[2 Aralık 2026 yapı denetimi](docs/FO_GITHUB_STRUCTURE_AUDIT_2026-12-02_TR.md) • [RECOVERY tarihsel kayıt](docs/FO_RECOVERY01_INTEGRATION_TR.md)

## Lisans
Kamuya açık görünürlük yeniden kullanım izni değildir; üçüncü taraf içerik lisansları yayın öncesi denetlenmelidir.
