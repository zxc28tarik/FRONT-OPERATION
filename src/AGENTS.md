# Kaynak geliştirme

- `src/manifest.json` tek kaynak sırası, modül kayıtları ve çıktı otoritesidir. `.js.part` sıralı ortak kapsam parçasıdır; bağımsız import edilemez. `.mjs` modülleri manifestte export/import ve gerekiyorsa runtime izolasyonu ile kayıtlıdır.
- Önce dar arama: `node scripts/locate-source.mjs --symbol NAME --area ui --definitions`; alan listesi: `--list --area rendering`; açık modül bağlantıları: `--deps --area rendering`. `--line N` dağıtım satırını kaynağa eşler. `--symbol NAME --context 2` kısa kod çevresini verir. `--shared --area ui` mevcut TypeScript analiz aracı varsa gerçek ortak kapsam bağlantılarını sınırlı çıktı ile gösterir; rapor dosyası veya test çalıştırmaz.
- `--summary` aktif kaynakların kısa alan özetini, `--owner NAME` manifestten doğrudan export sahibini, `--text TEXT` HTML/CSS dahil literal eşleşmeleri verir. `--area styles` veya `--area shell` ile aramayı daralt.
- Yalnız ilgili dosyaları ve gerçek bağımlılıkları oku; `index.html` veya tarihsel belgeleri varsayılan bağlama alma. Arama sonuçları adaydır; explicit import listesi ortak kapsam bağımlılıklarını kapsamaz.
- Var olan state sahiplerini, nesne kimliğini, başlatma sırasını, canlı getter'ları ve paylaşılan kaynak önbelleklerini koru. Aynı durumun ikinci kopyasını, gereksiz sarmalayıcıyı veya aşırı küçük dosyaları oluşturma.
- Mevcut manifest/linker biçimini koru. Config'in runtime kapsamı tarihsel okuyucularla uyumluluk için açık kalmıştır; sırf izolasyon sayısını artırmak için değiştirme.
- Kaynak değişikliklerini tamamlayınca mevcut `node scripts/build-game.mjs --write` üretim komutunu kullan; `index.html` elle değiştirilmez. Test, `--check`, benchmark, simülasyon ve CI çalıştırma. Geçmiş ayrıntılar: `docs/MODULAR_ARCHITECTURE_TR.md` (yalnız gerektiğinde).
