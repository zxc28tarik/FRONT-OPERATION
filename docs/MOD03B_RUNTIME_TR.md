> **Tarihsel kayıt — güncel talimat değildir.** Bu belgedeki sürüm, dosya yolu, bekleyen aşama ve test şartları yazıldığı tarihe aittir. Güncel kurallar için [AGENTS.md](../AGENTS.md), kaynak düzeni için [README.md](../README.md) ve [src/AGENTS.md](../src/AGENTS.md) kullan.

# MOD03B — Çalışma zamanı kapsam izolasyonu

MOD03A bağımsız modül testleri ve genel CI PASS: 46837797262; AST CI PASS: 46837797428. MOD03B: config ve timing kaynaklarının mevcut gövdeleri değiştirilmeden ayrı closure içinde çalıştırılır. Manifest v3 yalnız açık export isimlerini legacy oyun kapsamına bağlar. Oyun verisi nesne kimlikleri, başlatma sırası ve mevcut çağrı isimleri korunur. Native ESM kaynaklar hâlâ doğrudan import edilebilir. Yeni runtime bağımlılığı yoktur. Bu kontrollü closure linker genel ESM bundler değildir.

HTML artık önceki blob ile birebir aynı değildir: yalnız iki modülün scope wrapper'ları eklenmiştir. Yeni davranış amaçlanmamıştır; eşdeğerlik testleri ve genel CI beklenir. Timing parametreleri üzerinden açık veri sözleşmesi korunur; paylaşılan durumun bağımlılık enjeksiyonu henüz uygulanmadı. AST analiz dış kapsam alias'larını görür; closure içi bağlar ayrı analiz gerektirir, eski sayılarla doğrudan karşılaştırılmaz. Diğer 19 parçanın döngüsel grubu çözülmüş sayılmaz. Sonraki MOD03C: gerçek DOM/WebGL kabulü ve küçük servislerde açık bağımlılık enjeksiyonu; önce bu aşamanın CI sonuçlarını doğrula.


### MOD03B-R1 — Geriye uyumluluk düzeltmesi
Önceki MOD03B genel CI FAIL (46838131675), V73 tarihsel HTML kaynak çıkarma sınırı config closure sonunu da içerdiğinden SyntaxError. Test silinmedi, eşikleri ve test gövdesi değiştirilmedi. Config native ESM kaynak API olarak korunur, HTML çıktısında önceki düz kapsamına döndürülür; timing closure korunur. Yeni uyumluluk testi eklendi. CI tekrar kabulü açık. MOD03C servis enjeksiyonu bu kapı geçilmeden başlamaz.


### MOD03B-R2 — Zaman modülü tarihsel test uyumu
R1 genel CI FAIL (46839975769), V73 artık geçiyor ancak Critical 01–03 eski `function ...` → `animate` metin kesimi closure sonunu hatalı içeriyor. Critical 01/04/05/06 testinde aynı desen tespit edildi. İki testin yalnız fixture yükleme satırı, üretilen HTML'deki tamamlanmış timing closure'ını kesin marker ve export kontrolüyle değerlendiren ortak test yardımcısına taşındı. Senaryolar, eşikler, assertion'lar ve üretim kodu değişmedi. Yeni negatif fixture (eksik/çift/bozuk sınır) ve native/gerçek üretilen API eşitliği testi eklendi. MOD03C servis enjeksiyonu genel CI kabulünden sonra. Geçmiş byte-exact tarayıcı testleri ayrıca denetlenmelidir.

MOD03B-R2 genel CI PASS (46840321225), AST PASS (46840321213).
