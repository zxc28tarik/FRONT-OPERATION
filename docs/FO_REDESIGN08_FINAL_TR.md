# FRONT OPERATION — REDESIGN08 / nihai denetim kapsamı

Taban REDESIGN07 9e235f248611ce8c3cab90273a0d15e233179855; CI 46188440070 PASS. Main 0e6adc6b8b58f657c39c77cdc17296c85c1f012f ve MİLİS10 d2c9621387cec635cffc31fbe45d14e2bb848a5f kontrol edildi. REDESIGN01–07 zinciri doğrulandı. Ayrı BOT02 adayının birleştirilmesi doğrulanmadı; main değiştirilmedi. 56 kayıt, 56 doğrulanmış hata değildir. Aşağıdaki 18 kayıt önceki 38 kayda ek olarak ele alındı; nihai kullanıcı/yayın kabulü açık.

| RD | Son işlem | Kalan kabul / karar |
|---|---|---|
|001|Mevcut 6v6, 5 sınıf, 3 mod, iki taraf korunur; anlaşılır yakın çatışma hipotezi.|Kimlik yönü kullanıcı onayı.|
|002|Mevcut sınıf eşdeğerliği, ekipman ve görev farkları; RD-010/023 sunumu var.|Eş koşullu insan deneyimi.|
|003|Tarihsel V350 15/15 kalite kabulü değil. BOT02 dalı entegrasyonu doğrulanmadı; bot karar kodu korunur.|Güncel doğal maç karşılaştırması, BOT-KISS ayrı.|
|004|Dört Tersane geçidi ve A/B hedefi korunur; tarayıcı testinde bağlantılar kaydedilecek.|Güzergâh süre/risk/ödül ve insan tercihi.|
|005|MİLİS10 silah modelleri/istatistikleri korunur; önceki görsel testler referans.|Tüm silahların ses, ADS, hareket, isabet, oyuncu değerlendirmesi.|
|006|RD-010/012/013/034/037/040 adayları 12 senaryo matrisine alındı.|İlk kullanıcı, mobil taşma, yoğun maç.|
|007|PC + emüle dokunmatik, 3 mod x 2 taraf tarayıcı matrisi eklendi.|Gerçek cihaz FPS, ısınma ve uzun maç.|
|008|Main, MİLİS10, kümülatif dal sabit SHA kayıtları.|BOT02 entegrasyonu ve yayın kararı.|
|021|İki esirin tek odada rastgele A/B olması kontrol olarak kalır.|Ayrı oda alternatifi yetki ve doğal maç gerektirir.|
|028|Farklı kazanma kuralları kaynak eşitlik denetimi.|Canlı sonuç kabulü.|
|032|Geometri/üçgen ve çizim çağrısı tarayıcı örnekleme.|Görüntü kalite karşılaştırması, gerçek cihaz.|
|039|İsabet, ses, killfeed ve headshot/kill ayrımı korunur.|Algı testi.|
|043|Deneysel rig opt-in korunur; default legacy kontrolü.|Rig A/B görüntü ve cihaz ölçümü.|
|048|Mevcut üç mod/beş sınıf; zorunlu yeni özellik yok.|Yeni kapsam yalnız açık yetki.|
|051|Radar işaret saati simülasyon dt; pause/gizli sekmede ilerlemez; solma ve başarı metni aynı saat.|Gerçek tarayıcı duraklatma ve doğal maç.|
|054|DPR üst sınırı 2 korunur; emüle render ölçümü.|Gerçek cihaz olmadan kalite azaltma yok.|
|055|Render restore ve paylaşım sözleşmeleri korunur.|Gerçek poz, uzun geçiş.|
|056|Teknik, tarayıcı emülasyonu, donanım ve insan kabulü ayrılır.|Son ikisi açık. |

RD-051: işaretlerin kalan süresi oyun durdurulduğunda dondurulur; oyuncu tarafından ayrıca belirtilmeyen tercih. Spot süresi, takım limiti, canlılık ve reportTeamVisualSighting çağrıları aynı; bot bellek/karar saati değişmez, LED gerçek zamanlı kalır. Önceki kaynak ters değişiklikle birebir. 9 korunan blok byte-identical. Yeni izole test {"clocks":39,"contracts":17,"parsed":1}; önceki {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1},"4":{"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1},"5":{"healthCases":150,"teamCases":20,"priorityCases":11,"slotCases":9,"parsed":1},"6":{"rd030":32,"rd010":6,"rd020":72,"rd015":54,"rd016":15,"rd019":15,"rd029":3,"rd022":128,"rd052":5,"rd044":5,"parsed":1},"7":{"rd011":25,"rd017":5,"rd018":36,"rd023":10,"rd024":30,"rd025":64,"rd031":8,"rd042":15,"rd045":6,"rd053":3,"parsed":1}}. Tarayıcı matrisi ayrı workflow; test hook yalnız servis edilen kopyada, üretim index'ine eklenmedi. Three yerel sabit sürümle servis edilir; Tailwind ağ bağımlılığı devam eder. Matris gerçek yükleme, 6v6, HUD, pause saati, render, cache ve örnek görüntüler; henüz çalıştırma sonucu yok. Yazılımsal WebGL gerçek donanım FPS veya kullanıcı kabulü değildir.

56/56 kayıt ele alınmıştır. Önceki 38 içinde ölçüm/araştırma kayıtları da var; bütün maddeler çözülmüş sayılmaz. Ana dal ve ayrı BOT02 değiştirilmedi. Canlı oyun, fiziksel cihaz, kullanıcı kabulü ve entegrasyon açık. Başarısız testler düzeltilmeden yayın veya merge yapılmaz.
