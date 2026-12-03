# Kaynak geliştirme

- `src/manifest.json` tek sıra, modül ve çıktı otoritesidir. `.js.part` sıralı ortak kapsam parçası; `.mjs` manifestte kayıtlı native modüldür.
- Dar arama: `node scripts/locate-source.mjs --symbol NAME --area AREA --definitions`; `--owner NAME`, `--text TEXT`, `--list --area AREA`, `--deps --area AREA`, `--line N`, `--context 2`. `--shared --area AREA` mevcut TypeScript analiz aracı varsa ortak kapsam bağlantılarını gösterir; yeni rapor üretmez.
- Sembol araması adayları gösterir; açık import listesi ortak kapsam bağımlılıklarının tamamı değildir. Yalnız gerçek sahip ve bağlı kaynakları oku. Başlatma sırasını, state sahiplerini, nesne kimliğini, canlı getter'ları, cache ve restore davranışını koru.
- Mevcut linker biçimi korunur. Config runtime izolasyonu ertelenmiştir; sırf sayıyı artırmak için değiştirme.
- Kaynak değişikliğinde mevcut HTML üretim komutu; belge değişikliğinde üretim yok. Test ve CI için kök AGENTS kuralları. Ayrıntı: [kaynak mimarisi](../docs/systems/SOURCE_ARCHITECTURE.md).
