# FRONT OPERATION — Çalışma kuralları

- Kullanıcının güncel isteği önceliklidir. İlgili sistemi bul, yalnız gerekli kaynakları ve karar belgelerini oku; her görevde bütün yol haritasını, referans HTML'leri veya geçmiş raporları yükleme.
- Onaylı oyun içeriğini, görselleri, sesleri, dengeyi ve davranışları koru. BOT-KISS ve MG01–MG10 yalnız kendi onaylı kapsamlarında geçerlidir; mimari çalışması yeni oyun davranışı izni değildir.
- Tek gerçek kaynak `src/manifest.json` sırasındaki kaynaklardır. `index.html` yalnız otomatik üretilen dağıtım çıktısıdır; doğrudan düzenleme veya varsayılan bağlama yükleme yok. Her geliştirme paketinin sonunda `node scripts/build-game.mjs --write` ile güncel HTML üret; kaynak ve çıktı aynı commit'te olsun. Yerel checkout mümkün değilse aynı linker kodunu GitHub kaynakları üzerinde çalıştır, eski HTML'i elle yamalama. Kaynak kuralları: [src/AGENTS.md](src/AGENTS.md).
- Bu mimari/Codex çalışmasında test, regresyon, benchmark, simülasyon, Actions ve gereksiz doğrulama derlemesi çalıştırma. Oynanabilir çıktı üretimi zorunludur ve bu yasaktan ayrıdır. Mevcut test altyapısını silme veya gevşetme; doğrulanmamış sonucu doğrulanmış gösterme.
- Büyük, bütünlüklü işler uygula; gereksiz dosya, modül, soyutlama ve belge üretme. Yalnız kesin olarak kullanılmayan kodu kaldır. `.` = kaldığın yerden devam.
- Mevcut çalışma dalını ve kullanıcı değişikliklerini koru; güvenli commit et. Yeni işler güncel main'den başlar. Main'e onaysız merge yok. Onaylı/reddedilen dalların kapanışı kullanıcı ve doğrulama koşullarına bağlıdır; aktif başka işlere dokunma.
- Sonuçta yalnız tamamlanan büyük işler, riskler ve sıradaki gerekli paket.

Gerektiğinde: [güncel kararlar](docs/DECISIONS.md), [mimari ve geçmişi](docs/MODULAR_ARCHITECTURE_TR.md), [geliştirme geçmişi ve planlar](docs/DEVELOPMENT_ROADMAP_TR.md), [MG planı](docs/FO_MILIS_VISUAL_PLAN_TR.md). GitHub dal politikası: [2 Aralık denetimi (main)](https://github.com/zxc28tarik/FRONT-OPERATION/blob/main/docs/FO_GITHUB_STRUCTURE_AUDIT_2026-12-02_TR.md).
