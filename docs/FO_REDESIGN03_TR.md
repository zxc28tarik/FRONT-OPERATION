# REDESIGN03 — RD-012 / RD-034 / RD-037 / RD-035

Taban REDESIGN02 a3f7d2d9815823f666cb97f98d6108ad59843e49. Önceki CI 46186082953 FAIL: V87 tek canlı mod koruma ifadesini bekliyordu; eski erken çıkış geri getirildi, test gevşetilmedi. Gerçek CI yeniden doğrulaması açık.

- RD-012: simülasyondaki ikinci HUD yazıcıları kaldırıldı; G320/G324 moda göre tek metin sahibi. Takım, canlılık, görev evresi ve dokunmatik kontrol bağlamı mevcut alanda gösterilir. Keşfedilmemiş esir verisi gösterilmez. Görev mekanikleri değişmez.
- RD-034: mevcut dokunmatik UI ile aynı primary coarse pointer seçimi; dürbün, drone ve hedef etiketi platform dilini kullanır. Hibrit cihazlarda birincil işaretçi esas alınır.
- RD-037: tek canlı modlarda PC sınıf kısayolu ve mobil sınıf düğmesi gizlenir, mobil düğme ayrıca disabled. Ölüm maçına dönüşte geri gelir. Var olan pause düğmesi ve klavye guard korunur.
- RD-035: mevcut drone görüş taraması aynı puanlama ile merkez adayı seçer; yalnız uygun adayda eylem ipucu, diğerinde GÖRÜLDÜ. Gerçek işaretleme kuralları ve bot çağrıları değişmedi. Başarılı geri bildirim aynı görünür adayda 900ms korunur. 80ms mevcut tarama aralığında aday değişebilir; gerçek tuş eylemi yeniden kontrol eder. Mevcut görüş/merkez kontrolü karede korunur.

İkinci geçiş: {"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1}, eski iki test {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1}}. Altı denge kuralı: tek metin sahibi, yeni panel yok; mevcut mekanik ve keşif korunur; tek taramada merkez adayı, eski gerçek eylem değişmez. Ters değişikliklerle eski kaynak birebir. Bu testler izole, gerçek WebGL/cihaz/oyuncu deneyimi değil. Botlar, harita, silah modelleri ve hasar değerleri korunur. Ana dal değiştirilmez. Sonraki RD-009, RD-026, RD-027, RD-050 veya diğer kanıtlı maddeler.
