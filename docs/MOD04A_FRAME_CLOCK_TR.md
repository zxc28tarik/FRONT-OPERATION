> **Tarihsel kayıt — güncel talimat değildir.** Bu belgedeki sürüm, dosya yolu, bekleyen aşama ve test şartları yazıldığı tarihe aittir. Güncel kurallar için [AGENTS.md](../AGENTS.md), kaynak düzeni için [README.md](../README.md) ve [src/AGENTS.md](../src/AGENTS.md) kullan.

# MOD04A — Frame clock state ownership


### MOD04A — Kare zamanlama durum sahipliği
MOD03C-QA3 genel CI PASS (46843976824), AST PASS (46843976847), full browser baseline/candidate 9/9 PASS (46843977289), class UI baseline/candidate 6/6 PASS (46843976843), uncaught errors 0. MOD04A dört ortak zaman durumunu frame-clock.mjs closure'ına taşır: lastFrameTime, foTimeDebt, foClockVisibilityChanged, hudSyncTimer. Açık API; wall clock ve prepare bağımlılık enjeksiyonu; pause/reset/visibility/HUD davranış eşdeğerliği ve wiring testleri. Önceki reset testi yeni sahiplik sözleşmesine güncellendi, diğer koşullar korunur. İlk timestamp konumu korunur, visibility listener wiring noktasına taşınır (senkron başlatma sırasında). Oyun kuralları değiştirilmez. Yeni CI ve tarayıcı kabulü beklenir. Kalan global oyun state sahipliği henüz ayrılmadı.
