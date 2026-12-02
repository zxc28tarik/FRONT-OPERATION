# FRONT OPERATION — Zorunlu proje çalışma kuralları

Proje sahibi 26 Kasım 2026'da açıkça "Botları geliştirmeye izin veriyorum." dedi. **BOT-KISS planı (BOT01–07) kapsamındaki bot geliştirmeleri artık yetkilidir.** Önceki AI kilidi yalnız bu onaylı plan kapsamında kaldırılmıştır; plan dışı denge/AI değişiklikleri izinli değildir.

- BOT-KISS sırasına uy: az düşün, kararlı ve agresif hareket, harita/sınıf/göreve uygun davranış, gereksiz kararları azalt. V344 sabit referans, aynı koşullu A/B karşılaştırması. Gerçek LOS/dost ateş hattı, fizik, mühimmat, hasar/RPM, 0.34 s orta nişan oturma hızı, zorluk dağılımı ve görev kuralları korunur. Plan dışı değişiklik yapma. Gerileyen aday kabul edilmez.
- Her görevde [docs/DEVELOPMENT_ROADMAP_TR.md](docs/DEVELOPMENT_ROADMAP_TR.md) dosyasını oku, sıradaki tamamlanmamış aşamadan ilerle, sırayı keyfi değiştirme. Aşamaların durumunu ve test kanıtını belgeleyip kaydet.
- Onaylı karakter/silah/harita, kontrol, menü ve HUD bileşenlerini koru. KISS menü/HUD; yüksek kaliteli fakat düşük maliyetli görseller. Oyun mekaniği, denge ve AI üzerinde plan dışı değişiklik yok.
- Kod tamamlandı ile test kabulünü ayır; başarısız testleri saklama veya gevşetme. Gerçek FPS ölçülmeden performans garantisi verme.
- Her yeni geliştirmeye güncel main'den başla; test edilmemiş veya kullanıcı onayı olmayan oyun kodunu ana dala birleştirme.
- Yalnız kullanıcının açık yeni talimatı bu kuralları veya yol haritası sırasını değiştirebilir.

- 30 Kasım 2026 kullanıcı talimatı: Milis el/kol ve ekipman görsel bütünlüğü için [MG01–MG10 planı](docs/FO_MILIS_VISUAL_PLAN_TR.md) zorunlu sıradır. Bu görevlerde sıradaki açık aşamayı uygula ve kanıtı kaydet. Oyun mekanikleri ve bot kararları kapsam dışıdır.

## 2 Aralık 2026 — Zorunlu GitHub dal yaşam döngüsü
Bu açık kullanıcı talimatı önceki RECOVERY belgelerindeki “eski dallar silinmez” kuralının yerine geçer.
- Yeni işi güncel main SHA'sından, tek gerekli kısa ömürlü dalda başlat; başka aday daldan zincir oluşturma. PR hedefi main.
- PR'da kapsam, kesin head SHA, gereken regresyon ve kalite kanıtı ve kullanıcı kabulü/reddi bulunur. Teknik PASS görsel/oynanış kabulü değildir. Onay ve test olmadan merge yok; head değişirse yeniden doğrulama ve kabul.
- Onaylı aynı SHA'yı main'e al, sonra dalı sil. Reddedilen adayın PR'ını kapat, dalını sil. Boş/terk edilmiş dal veya PR bırakma. Benzersiz tarihsel kurtarma içeriğini gerektiğinde SHA/tag veya arşivle koru.
- İş kapanışında main, açık PR, dallar ve test durumunu yeniden sorgula. Yetki yoksa temizlendi deme. Main koruma ve otomatik dal silme ayarlarını ayrıca doğrula. Gerçekten devam eden eşzamanlı işi eski, terk edilmiş adayla karıştırma.
- HTML için yeni export dalı açma; main export veya aynı PR head artifact'ini kullan.
- Denetim: docs/FO_GITHUB_STRUCTURE_AUDIT_2026-12-02_TR.md; kesin dal manifesti docs/repository-cleanup-2026-12-02.json.
