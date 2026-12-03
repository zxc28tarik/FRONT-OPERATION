# Oyun tasarımı — korunan kimlik

Kaynak değerleri, gerçek davranış ve güncel kullanıcı kararı üstündür. Aşağıdaki yönelim onaylı tasarım kararlarının kısa erişim noktasıdır; yeni tasarım veya denge kararı değildir.

## Oyun kimliği
- Modern 6v6 CQC FPS; beş sınıf: Hücum, Sıhhiye, Mühendis, Keskin nişancı, Ağır piyade. Asker ve Milis seçimleri, farklı görsel ekipman kimliği ve mevcut sınıf yapısı korunur.
- Marien: yeniden doğuşlu ölüm maçı. Tersane: tek canlı bomba modu; A/B oyun hedefleri, dört onaylı güzergâh ve ayrı harita kimliği. Cezaevi: tek canlı esir kurtarma; iki katlı düzen, sivil görseli ve kurtarma görevi. Mevcut kazanma, görev ve yeniden doğuş kuralları kaynakta esas alınır.
- Bomba ve esir modlarında tarafların farklı görevleri; başlangıçta Asker/Milis seçimi. Onaylı oyuncu etkileşimleri ve ölüm sonrası takım izleme/serbest kamera korunur. Tarihsel otomatik görev etkileşimi veya eski takım isimleri güncel kural değildir.
- Mevcut sınıf donanımları, sanal ekipman profilleri, animasyonlar, nişan görünümü ve ses korunur. Yeni silah, sınıf, mekanik, fizik veya denge değişikliği ayrı onay gerektirir.

## Sunum
- KISS menü/HUD: az bilgi kalabalığı, beş çerçevesiz sınıf sekmesi, ortak ayrıntı alanı, tek ana katıl eylemi; koyu mat tonlar, okunabilir metin, belirgin gerekli uyarılar. Sonraki taraf/mod seçimi kararları korunur. Kaynakta bulunan güncel kontrol ve arayüz davranışını eski V29–V31 düzenine geri çevirme.
- HUD, skor ve görev bilgisi gerçek oyun durumuna bağlıdır. Girdi türü, duraklatma, skor, drone görünümü ve erişilebilirlik mevcut işlevleriyle korunur.
- Karakter, harita, silah, animasyon ve efektlerde KISS sadeleştirmesi uygulanmaz; kaliteli, tutarlı, düşük maliyetli görsel üretim hedeflenir. Gerçek FPS ve insan görsel kabulü olmadan garanti verilmez.
- Modülerleştirme sırasında oyun kimliği değişmez. REDESIGN'in hipotezleri otomatik ürün kararı değildir.

Tarihsel ayrıntılar: [ilk tasarım ve kararlar](../archive/INITIAL_DESIGN_HISTORY.md), [REDESIGN](../archive/REDESIGN_HISTORY.md), [görsel kayıtlar](../archive/README.md).
