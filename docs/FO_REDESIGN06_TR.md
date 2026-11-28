# REDESIGN06 — on maddelik paket

Taban REDESIGN05 499084e6482f6b8c1d42a3a78fcf41f610578355; CI 46187370679 PASS. RD-051 bu tur açık bırakıldı: takım drone istihbarat zamanını değiştirmek bot davranışına dolaylı etki edebilir. Yerine RD-022 alındı. Dokuz kod/sunum müdahalesi ve bir mevcut koruma denetimi. Önceki denetim kaydındaki hipotezler gerçek oyuncu kabulü sayılmaz.

- RD-030: mevcut şarjör göstergesinde ilerleme yüzdesi ve 850ms iptal bildirimi, yalnız görsel; zaman ve aktarım değişmedi.
- RD-010: mod ve takıma göre mevcut takım kartında kısa görev etiketi.
- RD-020: maç sonunda önceki mod, takım ve sınıf seçili; aynı mod/takım TEKRAR OYNA, değiştirilirse YENİ MAÇ BAŞLAT. Zorunlu seri ve takım değişimi yok.
- RD-015: görev sonucu özeti ve kurtarılan esir sayısı önce, gerçek eleme/ölüm sonra; kişisel katkı uydurulmaz.
- RD-016: mevcut sınıf açıklamasında mod bağlamı, yeni yetenek veya denge kararı yok.
- RD-019: yeni maç önizlemesinde mevcut sabit 5 bot sınıf sırasından başlangıç takım bileşimi (seçilen rol sayısı). Kadro ve bot kararları değişmez.
- RD-029: drone kullanıldıktan sonra tek canlı modlarda BU TUR TÜKENDİ, ölüm maçında YENİ CANDA HAZIR; menüde mevcut hak bilgisi. Hak, süre, işaretleme ve bot sistemi aynı.
- RD-022: kritik candaki oyuncu yakın etkin dost tedavi ekipmanına erişebilir/engel veya kat farkı bağlamını mevcut uyarıda görür. Mevcut gerçek erişim fonksiyonu kullanılır; tedavi kuralı ve görsel efekt aynı.
- RD-052: harici betik, WebGL veya başlangıç hatasında bağımsız inline stil ile görünür hata ve tekrar dene, deploy devre dışı. CDN bağımlılığı kaldırılmadı, çevrimdışı destek ve gerçek zayıf ağ testi açık.
- RD-044: mevcut 127.0.0.1 QA sınırı aynen korundu; normal host/file, localhost ve taklit hostname için erişim kontrol edildi. Dağıtımda kaynak kodu gizlenmiş değildir; ayrı üretim paketleme kararı açık.

İkinci geçiş: {"rd030":32,"rd010":6,"rd020":72,"rd015":54,"rd016":15,"rd019":15,"rd029":3,"rd022":128,"rd052":5,"rd044":5,"parsed":1}, eski beş paket {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1},"4":{"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1},"5":{"healthCases":150,"teamCases":20,"priorityCases":11,"slotCases":9,"parsed":1}}. Geri dönüş birebir. Yeni test genel CI listesine eklendi. Gerçek tarayıcı, mobil, performans, zayıf ağ ve canlı maç kabulü açık. Kullanıcı adına alınan kararlar: 850ms bildirim, menü metinleri, mevcut seçimle tekrar, ortak arayüzde kısa etiketler; bot kararları, haritalar ve silah modelleri değiştirilmedi. Ana dal korunur.
