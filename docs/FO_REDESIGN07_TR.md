# REDESIGN07 — RD-011 / 017 / 018 / 023 / 024 / 025 / 031 / 042 / 045 / 053

Taban REDESIGN06 416612f62bf22552f166556688a65e79be5e08db; genel CI 46187738529 PASS. Yedi sunum müdahalesi, iki ölçüm altyapısı, bir bağımlılık denetimi. Nihai kabul yok.

- RD-011: eskort görseli mevcut zemin yüksekliği ve kısa görüş kontrolü; güvenli ofset yoksa taşıyıcıya dön. Mekanik koordinat, düşen esirin zemin semantiği ve kat kuralı aynı. Merdiven/duvar/düşürme canlı testi açık.
- RD-017: radar yakın rakip ve uzaktaki ateş olayı ayrımı, drone son gözlem izi kalan süresine göre solar; görünürlük koşulları aynı.
- RD-018: Cezaevi'nde mevcut görünür karakter, drone ve işaretlerde göreli yükseklik +/−; 2.4 eşik, kesin kat sınıflaması değil.
- RD-023: mevcut takım ekipman farklarının kısa sınıf önizleme etiketi; denge ve roller aynı, eş koşullu deneyim ölçülmedi.
- RD-024: mevcut takip HUD'ında sınıf adı; kamera ve özgürlük aynı.
- RD-025: dayanıklılık başlığında takla durumu; mekanik ve denge aynı, canlı karşılaştırma açık.
- RD-031: yalnız yerel QA anlık kaydında gerçek animate adımlarının canlı/doğuş/izleme/drone/görev süresi ve ilk HP/eleme/ölüm/görev değişimi proxy'si, tekrar maç beklemesi. İlk temas veya duyguyu doğrudan ölçmez. Maç verisi henüz yok.
- RD-042: on normal sınıf donanımında Claymore yok; yerleştirme, aktif liste, kategori ve model bağımlılıkları var. Silinmedi; ölü kod veya FPS kazancı iddia edilmez.
- RD-045: yalnız kişisel eleme banner'ı tek canlı modlarda 1100ms; diğer 1650ms, isabet/ses/killfeed korunur. Dikkat testi açık.
- RD-053: yerel QA'da harita önbelleği nesne/mesh/collider/ramp ve renderer.info.memory geometri/doku sayısı; VRAM baytı değil. Önbellek ve kaynak sahipliği değişmedi, gerçek cihaz ölçümü açık.

İkinci geçiş {"rd011":25,"rd017":5,"rd018":36,"rd023":10,"rd024":30,"rd025":64,"rd031":8,"rd042":15,"rd045":6,"rd053":3,"parsed":1}; önceki paketler {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1},"4":{"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1},"5":{"healthCases":150,"teamCases":20,"priorityCases":11,"slotCases":9,"parsed":1},"6":{"rd030":32,"rd010":6,"rd020":72,"rd015":54,"rd016":15,"rd019":15,"rd029":3,"rd022":128,"rd052":5,"rd044":5,"parsed":1}}. Ters değişikliklerle kaynak birebir. Yeni test genel CI'ya eklendi. Tercihler: güvenli görsel ofset, göreli yükseklik, kısa banner, yerel telemetri. Gerçek WebGL/cihaz/maç kabulü yok; bot kararları, harita yapısı, silah modelleri, fizik ve denge korunur. Ana dal değiştirilmedi.
