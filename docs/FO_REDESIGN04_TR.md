# REDESIGN04 — RD-009 / RD-026 / RD-027 / RD-050

Taban REDESIGN03 be3050ae08dbe192dca1a533b728b6d5c302e925. REDESIGN03 genel GitHub CI 46186548254 PASS. Kaynak denetim maddelerine göre sınırlı uygulama; gerçek cihaz/oyuncu kabulü açık.

- RD-009: eski görünen üs, bölge, konteyner ve geçici ölüm etiketi temizlendi. Takım yönleri ve iç kod adları korunur.
- RD-026: Marien depo, Tersane gerçek girilebilir dört kapalı hacim (ölçek uygulanır), Cezaevi kanatları ve bağlantı iç mekânlarının kat/yükseklik kontrolü; oyuncu ve drone dinleme konumu. Basit hacimler, mevcut reverb geçişi kullanılır; AI işitmesi, ses kaynağı ve harita değişmez. Hacimler yaklaşık; geçiş, işitsel kalite ve gerçek FPS ölçülmedi.
- RD-027: uygun ve ilerlemesi olan mevcut aktör kesilmez; boşta veya kesilmiş görevde önceki oyuncu önceliği sürer. Aktör/bölge değişiminde eski sıfırlama kuralları aynen. Takım ilerlemesi HUD'da gösterilir. Kullanıcı özel olarak seçmediği için bu alternatif tercih edildi: otomatik ilerleme aktarımı yok. Bot karar kodu değişmez fakat ortak görev sahipliği değişimi maç akışını etkileyebilir, doğal maç karşılaştırması gerekli.
- RD-050: yalnız mevcut sanal zemin efektinin geometrisi oyun alanı ölçeğiyle eşleştirildi. Hasar, görüş, yükseklik, süre ve diğer oyun kuralları birebir aynı. Dairesel gösterge engelleri tam modellemez; görsel kabul ve duvar kenarı incelemesi açık.

İkinci geçiş: {"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1}; önceki paketler {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1}}. Hedefli değişiklikler tersine çevrildiğinde kaynak birebir; alan etkisi simülasyonu byte-identical. Ana dal ve ayrı BOT02 dalı değiştirilmedi. Gerçek WebGL/cihaz/maç testi yapılmadı. Sonraki adımlar için bu paket kabul kapısında kalır.
