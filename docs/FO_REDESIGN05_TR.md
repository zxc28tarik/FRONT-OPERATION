# REDESIGN05 — RD-036 / RD-038 / RD-040 / RD-046

Taban REDESIGN04 1eefb047afad1bc92bcbe2c2953971c093a148b6; önceki genel CI 46187085787 PASS. Denetim dosyası bu dört maddeyi tasarım/algı hipotezi olarak sınıflıyor; canlı kabul açık.

- RD-036: ortak kritik can uyarısı, yalnız mevcut 4. slot gerçek medkit ve elde mevcut adet varsa MEDKIT HAZIR. Başka sınıfa var olmayan ekipman önerilmez, dost tedavi bilgisi sızdırılmaz. Eşik ve heal mekanikleri korunur.
- RD-038: skor ve eleme akışında sabit takım renkleri, radarda göreli dost mavi/rakip kırmızı korunur; daire/kare ayrımı ve kısa radar açıklaması, skor başlığında BİZ etiketi. Radar görünürlük koşulları ve işaretli hedef geometrisi korunur. Renk/şekil ayrımının oyuncu algısı ölçülmedi.
- RD-040: mevcut skor kartı içinde görev modlarında görev metni ve süre daha büyük, eleme sayıları daha küçük ve ikincil. Ölüm maçı orijinal ölçeğe döner, can/mermi/paneller gizlenmez. 520px altı CSS sınırı. Yerleşim ve mobil taşma gerçek tarayıcıda ölçülmedi.
- RD-046: boş slot 4 numarası ve yerleşim korunur, tekrar eden metin yerine sessiz çizgi; sınıf menüsü önizlemesi de sadeleştirilir. Gerçek slot seçimi ve envanter kuralları değişmez.

İkinci geçiş: {"healthCases":150,"teamCases":20,"priorityCases":11,"slotCases":9,"parsed":1}, önceki dört paket {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1},"4":{"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1}}; hedefli değişiklikler geri alındığında byte-identical. Genel CI içine yeni test eklendi. Kararlar: renkleri koru, şekil ve kısa açıklama kullan; mevcut HUD'ı küçült/büyüt, yeni panel yok; boş yuvayı gizlemek yerine sabit tut. Fiziksel cihaz, gerçek oyun, WebGL ekran görüntüsü ve kullanıcı kabulü yok. Ana dal, bot kararları, silah/harita görselleri ve oyun dengesi korunur.
