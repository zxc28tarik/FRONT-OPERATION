# FRONT OPERATION — Güncel kararlar

Bu dosya geçerli proje kararlarını tutar. Geçmiş adaylar ve ölçümler [arşivde](archive/README.md); eski "güncel" ifadeleri bağlayıcı değildir.

## Korunan kararlar
- FRONT OPERATION adı, modern 6v6 CQC FPS, üç mod, beş sınıf, iki taraf, mevcut haritalar ve onaylı kontrol/oyun içeriği korunur. Sayısal değer ve gerçek davranış için aktif kaynak otoritedir; tarihsel rapordan eski bir değeri geri yükleme.
- Onaylı V17 nişan, V21/V24 drone, V25 karakter ve 1C yüzey referansları geçmiş koruma tabanlarıdır. Güncel oyunun bunlarla tam eşdeğerliği varsayılmaz. Görsel kalite, animasyon, ses ve karakter ayrıntıları KISS adına azaltılmaz.
- Arayüzde KISS, gerçek oyun durumundan beslenen HUD ve onaylı kontrol düzeni. Ayrıntılı oyun tasarımı: [GAME_DESIGN](design/GAME_DESIGN.md).
- 26 Kasım: BOT-KISS planı yetkilidir; önceki genel AI kilidi yalnız bu kapsamda kalkmıştır. 30 Kasım: MG01–MG10 planı yetkilidir; oyun davranışına müdahale edilmez.
- 2 Aralık: yeni bağımsız iş güncel main'den, mevcut iş mevcut dalda; onaysız/kanıtsız main merge yok, iş kapanınca dal temizliği. Eski "dalları silme" ve önceki adaydan zincir kurma talimatı geçersizdir.
- 3 Aralık: belge mimarisi çalışması yalnız belge/yönlendirme; test, regresyon, benchmark, simülasyon, Actions yok; kaynak değişmediyse HTML yeniden üretilmez. Test altyapısı korunur. Bu kısıt, yapılmamış kabulü tamamlanmış yapmaz.
- Depo Public; lisans henüz seçilmedi.

## Açık karar ve kabul sınırları
- Modüler çalışma PR #73 taslak. Önceki adayın gerçek HTML üretimi yapılmış; çalışma zamanı eşdeğerliği ve kullanıcı kabulü açık. [Sistemler](systems/SOURCE_ARCHITECTURE.md).
- BOT02 kalite kabulü kapanmış sayılmaz. Eski aday başarıları güncel sürüm başarısı değildir; [bot planı](plans/BOT_KISS.md).
- MG çalışmasının main'deki ve korunmuş aday etiketlerindeki durumunu ilgili işte ayırt et; önceki görsel kabul fiziksel FPS veya insan kabulü değildir. [MG planı](plans/MILIS_VISUAL.md).
- RECOVERY: sekiz tarihsel testin modern kabulü, iki aktarılmamış eski denge kararı ve C5 deneysel görsel eşdeğerliği ayrı açık konulardır. Bunlar otomatik yeni değişiklik yetkisi değildir. Ayrıntı: [kurtarma geçmişi](archive/REVIEWS_RECOVERY_HISTORY.md).
