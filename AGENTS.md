# FRONT OPERATION — Çalışma kuralları

## Kapsam
- Kullanıcının son isteği önceliklidir. Onaylı oyun içeriğini, davranışı, görsel/ses kalitesini, kontrolleri ve dengeyi koru. Mimari ve belge işleri oyun değişikliği izni değildir.
- İşe yalnız ilgili kaynak alanından başla; tüm geçmişi, üretilmiş HTML'i veya tüm belgeleri bağlama yükleme. Mevcut kaynak ve güncel kullanıcı kararı eski kayıtların önündedir.
- BOT-KISS ve MG01–MG10 yalnız kendi onaylı kapsamlarında sürer. İzin dışı bot/denge değişikliği yok; sıralı işleri kendiliğinden öne alma. `.` = kaldığın yerden devam.
- Büyük, bütünlüklü iş paketleri uygula. Gereksiz belge, soyutlama, rapor, mikro modül ve tekrar oluşturma. Yalnız kesin olarak kullanılmayan kodu kaldır.

## Kaynak ve çıktı
- Tek kaynak otoritesi `src/manifest.json` ve kayıtlı kaynaklardır; `index.html` üretilmiş oynanabilir çıktıdır. Doğrudan HTML yaması yapma.
- Kaynağı değiştiren pakette `node scripts/build-game.mjs --write` ile HTML üret; kaynak ve çıktı aynı commit'te olsun. Yalnız belge değişikliğinde yeniden HTML üretme.
- Bu mimari/belge çalışmasında test, regresyon, benchmark, simülasyon, Actions ve gereksiz doğrulama derlemesi çalıştırma. Test altyapısını silme, gevşetme veya yapılmamış kontrole PASS deme. Üretim ve doğrulama ayrıdır.
- Kaynak alanında [src/AGENTS.md](src/AGENTS.md) geçerlidir. Sembol araması için `node scripts/locate-source.mjs --owner NAME`, `--symbol NAME --area AREA --definitions`, `--text TEXT --area AREA`.

## Göreve göre tek başlangıç belgesi
- [Güncel kararlar](docs/DECISIONS.md): genel kapsam, öncelik ve açık kabul kararları.
- [Oyun tasarımı](docs/design/GAME_DESIGN.md): sınıf, harita, mod ve UI kimliği.
- [Kaynak mimarisi](docs/systems/SOURCE_ARCHITECTURE.md): modüller, sahiplik, üretim.
- [BOT-KISS](docs/plans/BOT_KISS.md) / [MG01–MG10](docs/plans/MILIS_VISUAL.md): ilgili geliştirme planı.
- [Arşiv dizini](docs/archive/README.md): yalnız tarihsel kanıt gerekirse ilgili dosya/başlık; aktif talimat değildir.

## GitHub
- Mevcut çalışma dalını, kullanıcı değişikliklerini ve eşzamanlı aktif işleri koru. Bağımsız yeni işi güncel main'den kısa ömürlü dalda başlat; PR hedefi main. Mevcut pakete aynı dalda devam et.
- PR kapsamı, kesin head SHA, gerekli kabul kanıtı, kullanıcı onayı ve sınırları belirtilir. Onay ve gerekli test olmadan main'e merge yok; head değişirse kabul yenilenir. Test yasağında kabul kapısı açık kalır.
- Onaylı merge sonrası veya reddedilen PR kapatıldığında ilgili dalı sil; benzersiz geçmişi SHA/tag ile koru. Boş/terk edilmiş dal bırakma. Main ve koruma ayarlarını varsayma.
- HTML için yeni export dalı açma. Kapanışta gerçek main/PR/dal durumunu sorgula; test yapılmadıysa açıkça belirt.
