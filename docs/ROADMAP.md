> **Tarihsel kayıt — güncel talimat değildir.** Bu belgedeki sürüm, dosya yolu, bekleyen aşama ve test şartları yazıldığı tarihe aittir. Güncel kurallar için [AGENTS.md](../AGENTS.md), kaynak düzeni için [README.md](../README.md) ve [src/AGENTS.md](../src/AGENTS.md) kullan.

# FRONT OPERATION — Sürüm ve teslim planı

## Mevcut ana sürüm: V24

V24, eski onaylı modül referanslarıyla ve SHA256 kontrolüyle GitHub'a korunan kaynak olarak aktarılmıştır. **Oynanışın bütün senaryoları gerçek tarayıcıda onaylanmış değildir.**

### P0 — V25 (Gemini)

- [x] FRONT OPERATION GitHub deposu açıldı (Public).
- [x] V24 değişmeden `main/index.html` dosyasına aktarıldı.
- [x] 1A–4B kaynak referansları korundu.
- [ ] Gemini yalnız Q/E takla ve drone 110 HP değişikliklerini uygulasın.
- [ ] V25 ayrı branch + PR, uygulanabilir PATCH ve test raporu sunulsun.
- [ ] ChatGPT V25'te V17 nişan, V21 drone ve V24 kurallarının regresyonunu denetlesin.

### P1 — Nihai kalite kapısı

- [ ] Tam 6v6 WebGL maç: başlangıç, skor, maç sonu, yeni maç, ölüm ve respawn.
- [ ] Drone kontrolleri, hasarlı imha, tek kullanım hakkı, kamera ve HUD.
- [ ] BOT drone depo/kapı rotaları ve performans.
- [ ] Roket çarpışması ve ekipmanların güvenli yerleştirilmesi.
- [ ] 15/30/60/120 FPS davranışı, konsol, görsel kabul.

### P2 — Yalnız kanıtlanmış ihtiyaçta

- [ ] Kritik/önemli hatalar için ayrı minimal Gemini görevleri.
- [ ] 3D ileri BOT taktikleri ve kozmetik fikirler şimdilik isteğe bağlı.
- [ ] FRONT OPERATION adı için marka çakışması ve lisans/dağıtım koşulları incelemesi.
