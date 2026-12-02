# FRONT OPERATION — Zorunlu proje çalışma kuralları

Proje sahibi 26 Kasım 2026'da açıkça "Botları geliştirmeye izin veriyorum." dedi. **BOT-KISS planı (BOT01–07) kapsamındaki bot geliştirmeleri artık yetkilidir.** Önceki AI kilidi yalnız bu onaylı plan kapsamında kaldırılmıştır; plan dışı denge/AI değişiklikleri izinli değildir.

- BOT-KISS sırasına uy: az düşün, kararlı ve agresif hareket, harita/sınıf/göreve uygun davranış, gereksiz kararları azalt. V344 sabit referans, aynı koşullu A/B karşılaştırması. Gerçek LOS/dost ateş hattı, fizik, mühimmat, hasar/RPM, 0.34 s orta nişan oturma hızı, zorluk dağılımı ve görev kuralları korunur. Plan dışı değişiklik yapma. Gerileyen aday kabul edilmez.
- Her görevde [docs/DEVELOPMENT_ROADMAP_TR.md](docs/DEVELOPMENT_ROADMAP_TR.md) dosyasını oku, sıradaki tamamlanmamış aşamadan ilerle, sırayı keyfi değiştirme. Aşamaların durumunu ve test kanıtını belgeleyip kaydet.
- Onaylı karakter/silah/harita, kontrol, menü ve HUD bileşenlerini koru. KISS menü/HUD; yüksek kaliteli fakat düşük maliyetli görseller. Oyun mekaniği, denge ve AI üzerinde plan dışı değişiklik yok.
- Kod tamamlandı ile test kabulünü ayır; başarısız testleri saklama veya gevşetme. Gerçek FPS ölçülmeden performans garantisi verme.
- Son geliştirme tabanından ilerle, ana dala test edilmemiş oyun kodu birleştirme.
- Yalnız kullanıcının açık yeni talimatı bu kuralları veya yol haritası sırasını değiştirebilir.

- 30 Kasım 2026 kullanıcı talimatı: Milis el/kol ve ekipman görsel bütünlüğü için [MG01–MG10 planı](docs/FO_MILIS_VISUAL_PLAN_TR.md) zorunlu sıradır. Bu görevlerde sıradaki açık aşamayı uygula ve kanıtı kaydet. Oyun mekanikleri ve bot kararları kapsam dışıdır.


## MOD01 — Kaynak mimarisi (bu dal)
- Kaynak otoritesi `src/manifest.json` sırasındaki dosyalardır. `index.html` üretilen dağıtım çıktısıdır; doğrudan düzenleme yapma. Önce `docs/MODULAR_ARCHITECTURE_TR.md` ve ilgili `src/AGENTS.md` dosyasını oku.
- Değişiklikten sonra `node scripts/build-game.mjs --write`, ardından `node scripts/build-game.mjs --check` ve kapsamla ilgili mevcut regresyonları çalıştır. Başarısız testi gevşetme. Mevcut proje kapsam/izin kuralları geçerlidir.

- 2 Aralık 2026 kullanıcı talimatı (modüler mimari çalışması): Test/benchmark/CI çalıştırma ve yeni test paketi üretme. Kaynak ve dağıtım çıktısını birlikte güncelle; mevcut test altyapısını koru, doğrulanmamış kabulü açıkça bildir. Bu çalışma için yukarıdaki test çalıştırma zorunluluğunun yerine bu talimat geçer.
