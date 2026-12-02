> **Tarihsel kayıt — güncel talimat değildir.** Bu belgedeki sürüm, dosya yolu, bekleyen aşama ve test şartları yazıldığı tarihe aittir. Güncel kurallar için [AGENTS.md](../AGENTS.md), kaynak düzeni için [README.md](../README.md) ve [src/AGENTS.md](../src/AGENTS.md) kullan.

# MOD03C — Frame timing service


### MOD03C — Kare zamanlama servisi
MOD03B-R2 genel CI PASS (46840321225), AST PASS (46840321213). Yeni frame-service.mjs: matchElapsed/frameBudget açık bağımlılık enjeksiyonu, saf prepare API, bağımsız closure, composition wiring. Oyun loop'u mevcut state değerlerini servise geçirir; clock debt/visibility state sahipliği bu aşamada değişmez. document.hidden aynı karede tek snapshot olarak alınır; normal tarayıcı davranışında eşdeğerlik hedeflenir. Fonksiyon testleri 768 giriş kombinasyonu ve dependency call parity; runtime wiring kontrolü. R2 negatif fixture yeni birden fazla scope marker ile doğru eksik-marker durumunu test etmek üzere tüm kapanışları kaldırır. Genel CI, gerçek Chromium/WebGL ve tarihsel snapshot uyumu açık. Config runtime closure halen ertelenmiş durumda. Başka dallar ve main korunur.

Bir sonraki aşama: CI sonuçları, tarayıcı kabulü ve ardından MOD04 durum sahipliği. Bu ilk servis enjeksiyon örneğidir; kalan servisler henüz ayrılmadı.


### MOD03C-QA1 — Tarayıcı karşılaştırması (2 Aralık 2026)
- MOD03C genel CI PASS (46841081604), AST PASS (46841081570). Gerçek Chromium/WebGL 46841081720: açılış, 6v6, rol dağılımı, V39 ve V46 telemetri PASS; sniper ADS overlay FAIL; kalan kontroller çalışmadı. Hatanın yeni mimariden kaynaklandığı henüz bilinmiyor.
- Aynı mevcut smoke test ve aynı bağımlılık sürümleri ile immutable MOD01 başlangıç HTML (e42eef2e8e8746083d622475fe57f76d23a70d93, blob 56fc7f4f3d187bfd8d7a29192782e658b0b232b2) ve aday ayrı matrix işlerinde karşılaştırılır. Baseline blob doğrulanır, iki iş de bağımsız sonuç verir; failure kabul edilir diye işaretlenmez. Test senaryosu, üretim kodu ve eşikler değiştirilmez. Tek koşu nondeterminism'i dışlamaz. Sonuçlar alınmadan MOD04 state sahipliği değişikliği başlamaz.


### MOD03C-QA2 — Bağımsız arayüz tanılaması
- QA1 karşılaştırması 46841526372: immutable baseline ve aday WebGL açılış/6v6 PASS. Baseline takım rolü kontrolünde FAIL ve sonraki adımlara ulaşmadı; aday rol/telemetri kontrollerini geçti, sınıf arayüzü/ADS görünürlüğü FAIL. Dolayısıyla ADS sorununun başlangıçta mevcut olup olmadığı henüz bilinmiyor. Bu iki farklı failure tek başına mimari eşdeğerliği kanıtlamaz.
- Mevcut smoke script default `full` davranışı değişmedi; ayrı `class-ui` tanılama profili yalnız boot/maç başlangıcı sonrası sınıf UI senaryolarını çalıştırır ve diğer kontrolleri açıkça atlandığını raporlar. Aynı UI assertion'ları korunur. Ayrı baseline/candidate workflow, immutable baseline blob doğrulaması ve aynı tarayıcı bağımlılıkları ile çalışır. Tam testin yerine geçmez, başarısızlıkları PASS yapmaz. Üretim kodu değişmedi. MOD04 kabul kapısı açık.


### MOD03C-QA3 — Tarihsel sınıf UI fixture düzeltmesi
- QA2 class-ui baseline ve candidate 46842866094, full baseline ve candidate 46842865911: iki sürümde aynı sınıf arayüzü failure; full koşularda önceki rol ve telemetri kontrolleri PASS. Önceki baseline rol failure (46841526372) tekrar görülmedi, tekil nondeterminism açık.
- Kaynakta openClassMenu/foConfirmClassMenu sınıf seçimini bir sonraki can için kuyruğa alır; mevcut sınıf anında değişmez. Eski smoke changeClass yardımcısı bunun tersini varsaydı. Yeni startClassMatch gerçek başlangıç menüsünden bağımsız sınıf ile yeni maç açar ve HUD sınıfını doğrular. Mevcut sınıf UI ve ekipman UI assertion'ları değiştirilmedi. Ayrı yeni test mevcut sınıfın değişmemesini ve kuyruğa alınan seçimin menüde korunmasını doğrular. Üretim kodu, bot davranışı ve oyun kuralları değişmedi. Yeni CI ve browser kabulü açık; gerçek oyun hatası olduğu kanıtlanmadan gameplay değişikliği yok.

MOD03C-QA3 full 9/9 ve class UI 6/6 her iki sürümde PASS; genel CI/AST PASS.
