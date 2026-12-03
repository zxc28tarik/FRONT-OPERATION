# MOD01–MOD05I mimari yol haritası

Tarihsel kayıt; güncel talimat değildir. Eski tam metin: [DEVELOPMENT_ROADMAP_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/DEVELOPMENT_ROADMAP_TR.md). Aşağıdaki bölüm özgün metinden kesintisiz alınmıştır.

### MOD01 — Modüler kaynak ayrıştırması (2 Aralık 2026)
- Kullanıcının açık mimari geçiş talimatı: main tabanından ayrı `refactor/fo-modular-architecture` dalı; kaynaklar mevcut bölüm sırası korunarak ayrıştırıldı, tek HTML çıktı üreticisi ve CI eşitlik kontrolü eklendi. İşlev değişikliği hedeflenmedi; açık diğer geliştirme aşamaları korunur. MOD01 CI kabulü açık, gerçek çalışma zamanı modül izolasyonu ve bağımlılık analizi sonraki aşamalardır. Ayrıntı: [MODULAR_ARCHITECTURE_TR.md](MODULAR_ARCHITECTURE_TR.md).


### MOD02 — Bağımlılık analizi (2 Aralık 2026)
- MOD01 iki genel CI çalışması PASS (46835669923, 46835651578); tarayıcı kabulü ayrıca açık. MOD02 ilk kaynak incelemesi, sahiplik tablosu ve AST tabanlı bağımlılık analiz aracı eklendi; analiz CI raporu ve kabulü beklenir. Üretim HTML, kaynak parçaları ve diğer aktif dallar değişmedi. [Rapor](MOD02_DEPENDENCIES_TR.md).


### MOD03A — Bağımsız config ve timing kaynak modülleri (2 Aralık 2026)
- MOD02 AST ve genel CI PASS (46837174277, 46837174160). Config/timing native ESM API, manifest v2, kontrollü linker ve bağımsız testler eklendi. HTML aynı; runtime izolasyonu ve CI kabulü açık. [Rapor](MOD03A_MODULES_TR.md).


### MOD03B — İlk runtime izolasyonu (2 Aralık 2026)
- MOD03A genel CI ve AST PASS (46837797262, 46837797428). Config ve timing closure izolasyonu, manifest v3, açık export bağları, bağımsız runtime parity testleri eklendi. HTML yalnız wrapper ekleriyle değişti; CI ve gerçek WebGL kabulü açık. [Rapor](MOD03B_RUNTIME_TR.md).


### MOD03B-R1 — Geriye uyumluluk düzeltmesi
Önceki MOD03B genel CI FAIL (46838131675), V73 tarihsel HTML kaynak çıkarma sınırı config closure sonunu da içerdiğinden SyntaxError. Test silinmedi, eşikleri ve test gövdesi değiştirilmedi. Config native ESM kaynak API olarak korunur, HTML çıktısında önceki düz kapsamına döndürülür; timing closure korunur. Yeni uyumluluk testi eklendi. CI tekrar kabulü açık. MOD03C servis enjeksiyonu bu kapı geçilmeden başlamaz.


### MOD03B-R2 — Zaman modülü tarihsel test uyumu
R1 genel CI FAIL (46839975769), V73 artık geçiyor ancak Critical 01–03 eski `function ...` → `animate` metin kesimi closure sonunu hatalı içeriyor. Critical 01/04/05/06 testinde aynı desen tespit edildi. İki testin yalnız fixture yükleme satırı, üretilen HTML'deki tamamlanmış timing closure'ını kesin marker ve export kontrolüyle değerlendiren ortak test yardımcısına taşındı. Senaryolar, eşikler, assertion'lar ve üretim kodu değişmedi. Yeni negatif fixture (eksik/çift/bozuk sınır) ve native/gerçek üretilen API eşitliği testi eklendi. MOD03C servis enjeksiyonu genel CI kabulünden sonra. Geçmiş byte-exact tarayıcı testleri ayrıca denetlenmelidir.


### MOD03C — Kare zamanlama servisi
MOD03B-R2 genel CI PASS (46840321225), AST PASS (46840321213). Yeni frame-service.mjs: matchElapsed/frameBudget açık bağımlılık enjeksiyonu, saf prepare API, bağımsız closure, composition wiring. Oyun loop'u mevcut state değerlerini servise geçirir; clock debt/visibility state sahipliği bu aşamada değişmez. document.hidden aynı karede tek snapshot olarak alınır; normal tarayıcı davranışında eşdeğerlik hedeflenir. Fonksiyon testleri 768 giriş kombinasyonu ve dependency call parity; runtime wiring kontrolü. R2 negatif fixture yeni birden fazla scope marker ile doğru eksik-marker durumunu test etmek üzere tüm kapanışları kaldırır. Genel CI, gerçek Chromium/WebGL ve tarihsel snapshot uyumu açık. Config runtime closure halen ertelenmiş durumda. Başka dallar ve main korunur.


### MOD03C-QA1 — Tarayıcı karşılaştırması (2 Aralık 2026)
- MOD03C genel CI PASS (46841081604), AST PASS (46841081570). Gerçek Chromium/WebGL 46841081720: açılış, 6v6, rol dağılımı, V39 ve V46 telemetri PASS; sniper ADS overlay FAIL; kalan kontroller çalışmadı. Hatanın yeni mimariden kaynaklandığı henüz bilinmiyor.
- Aynı mevcut smoke test ve aynı bağımlılık sürümleri ile immutable MOD01 başlangıç HTML (e42eef2e8e8746083d622475fe57f76d23a70d93, blob 56fc7f4f3d187bfd8d7a29192782e658b0b232b2) ve aday ayrı matrix işlerinde karşılaştırılır. Baseline blob doğrulanır, iki iş de bağımsız sonuç verir; failure kabul edilir diye işaretlenmez. Test senaryosu, üretim kodu ve eşikler değiştirilmez. Tek koşu nondeterminism'i dışlamaz. Sonuçlar alınmadan MOD04 state sahipliği değişikliği başlamaz.


### MOD03C-QA2 — Bağımsız arayüz tanılaması
- QA1 karşılaştırması 46841526372: immutable baseline ve aday WebGL açılış/6v6 PASS. Baseline takım rolü kontrolünde FAIL ve sonraki adımlara ulaşmadı; aday rol/telemetri kontrollerini geçti, sınıf arayüzü/ADS görünürlüğü FAIL. Dolayısıyla ADS sorununun başlangıçta mevcut olup olmadığı henüz bilinmiyor. Bu iki farklı failure tek başına mimari eşdeğerliği kanıtlamaz.
- Mevcut smoke script default `full` davranışı değişmedi; ayrı `class-ui` tanılama profili yalnız boot/maç başlangıcı sonrası sınıf UI senaryolarını çalıştırır ve diğer kontrolleri açıkça atlandığını raporlar. Aynı UI assertion'ları korunur. Ayrı baseline/candidate workflow, immutable baseline blob doğrulaması ve aynı tarayıcı bağımlılıkları ile çalışır. Tam testin yerine geçmez, başarısızlıkları PASS yapmaz. Üretim kodu değişmedi. MOD04 kabul kapısı açık.


### MOD03C-QA3 — Tarihsel sınıf UI fixture düzeltmesi
- QA2 class-ui baseline ve candidate 46842866094, full baseline ve candidate 46842865911: iki sürümde aynı sınıf arayüzü failure; full koşularda önceki rol ve telemetri kontrolleri PASS. Önceki baseline rol failure (46841526372) tekrar görülmedi, tekil nondeterminism açık.
- Kaynakta openClassMenu/foConfirmClassMenu sınıf seçimini bir sonraki can için kuyruğa alır; mevcut sınıf anında değişmez. Eski smoke changeClass yardımcısı bunun tersini varsaydı. Yeni startClassMatch gerçek başlangıç menüsünden bağımsız sınıf ile yeni maç açar ve HUD sınıfını doğrular. Mevcut sınıf UI ve ekipman UI assertion'ları değiştirilmedi. Ayrı yeni test mevcut sınıfın değişmemesini ve kuyruğa alınan seçimin menüde korunmasını doğrular. Üretim kodu, bot davranışı ve oyun kuralları değişmedi. Yeni CI ve browser kabulü açık; gerçek oyun hatası olduğu kanıtlanmadan gameplay değişikliği yok.


### MOD04A — Kare zamanlama durum sahipliği
MOD03C-QA3 genel CI PASS (46843976824), AST PASS (46843976847), full browser baseline/candidate 9/9 PASS (46843977289), class UI baseline/candidate 6/6 PASS (46843976843), uncaught errors 0. MOD04A dört ortak zaman durumunu frame-clock.mjs closure'ına taşır: lastFrameTime, foTimeDebt, foClockVisibilityChanged, hudSyncTimer. Açık API; wall clock ve prepare bağımlılık enjeksiyonu; pause/reset/visibility/HUD davranış eşdeğerliği ve wiring testleri. Önceki reset testi yeni sahiplik sözleşmesine güncellendi, diğer koşullar korunur. İlk timestamp konumu korunur, visibility listener wiring noktasına taşınır (senkron başlatma sırasında). Oyun kuralları değiştirilmez. Yeni CI ve tarayıcı kabulü beklenir. Kalan global oyun state sahipliği henüz ayrılmadı.


### MOD04B — Menü/duraklatma durumu
MOD04A genel CI ve AST PASS (46845585198, 46845585116), full browser baseline/candidate PASS (46845585105), candidate class UI PASS (46845585158). Beş menü durumu tek menu-state.mjs closure'ında; erişim açık accessor API ile. Dört tüketici kaynak parçası ve eski test fixture'ları güncellendi. Oyun kuralları değiştirilmedi; yeni CI kabulü açık. Diğer ortak durumlar henüz ayrılmadı.


MOD04B-R1: 46846250036 tam WebGL, 46846250004 arayüz ve 46846250037 AST PASS. Genel CI 46846250166 REDESIGN02 fixture eski global isimleri nedeniyle FAIL. REDESIGN02 gerçek menu-state factory enjeksiyonu ile çalışır; REDESIGN02/03 kaynak guard kontrolleri yeni erişim yoluna taşındı. Senaryolar, eşikler ve üretim HTML değişmedi. CI yeniden kabulü açık.


### MOD04C-1 — Giriş kaynaklarının ayrıştırılması
MOD04B-R1 genel CI PASS (46848291910), AST PASS (46848291827); önceki MOD04B browser PASS ve R1 üretim kodu aynı. input.js.part menü kontrolü, class-menu, keyboard, pointer, touch olarak orijinal sıra korunarak beş parçaya ayrıldı. Pointer drag state 3 değişkeni bağımsız pointer-state.mjs modülüne taşındı; test fixture gerçek factory ile güncellendi. Dokunmatik state ve ortak klavye/fare tuş durumları sonraki adımdadır. Yeni CI kabulü açık.


### MOD04C-2 — Dokunmatik giriş durumu
MOD04C-1 genel CI PASS (46848591171), AST PASS (46848591146); browser kabulü çalışıyor. Dokunmatik girişin 10 alanı touch-state.mjs tek sahibine taşındı; vektör nesne kimliği ve varsayılan değerler korundu. Üç tüketici ve ilgili tarihsel fixture'lar güncellendi. Mevcut test senaryoları korunur. Ortak klavye/fare tuşları henüz ayrılmadı. Yeni CI/browser kabulü açık.


### MOD04C-3A — Klavye durumu
MOD04C-2 genel CI PASS (46848935972), AST PASS (46848936196), full browser PASS (46848936176), class UI PASS (46848936090). keyboard-state.mjs tuş sözlüğünün tek oluşturucusu ve reset sahibidir. Var olan keys referansı uyumluluk için korunur; tüketiciler henüz salt okunur API'ye geçirilmedi. Reset aynı nesneyi ve tuş anahtarlarını korur. Fare tuşları sonraki ayrı adımda incelenir. Yeni CI/browser kabulü açık.


### MOD04D — Büyük kaynak ayrıştırma paketi
10 büyük kaynak grubu 55 sıralı parçaya bölündü. src/manifest.json tek sıra kaynağıdır; ilk parça mevcut dosya adını korur, devam parçaları aynı isimli alt dizindedir. Uzun fonksiyon ve sınıf içindeki görsel/işlevsel bölümler gerektiğinde sıralı fragment olarak ayrılır; tek başına çalıştırılabilir ES modülleri değildir. Her kaynak grubunun yeni parçaları birleştirildiğinde önceki kaynak metni birebir elde edilir. index.html değiştirilmedi, çalışma sırası ve oyun davranışı korunur. Kullanıcı isteğiyle yeni test paketi eklenmedi ve CI sonucu beklenmedi. Gerçek runtime izolasyonu bu kaynak ayrımından farklıdır.

MOD04E: 88→129 kayıtlı parça; kalan büyük kaynak ve HTML/CSS ayrımı, native UI yardımcıları ve kaynak konumu aracı. Çıktı değişmedi; runtime izolasyonu ayrı aşamadır.


### MOD05A — Native modüller ve açık import bağımlılıkları
Manifest moduleImports kaydı, native modüllerin açık import bağlantılarını tanımlar; linker kesin import prefix ve export footer sınırlarını doğrular, import edilen sembollerin kayıtlı ve daha önce linklenen modüllerde mevcut olmasını ister. Dağıtım çıktısında import/export sözdizimi kaldırılır; eski ortak runtime scope korunur. Altı yeni native modüle 19 export taşındı: mode-presentation, mode-dom-sync, rescue-presentation, result-presentation, hud-context, class-menu-presentation. Yalnız mevcut UI yardımcıları taşındı, mantıkları değiştirilmedi. Her kaynak grubunun linklenmiş metni öncekine birebir eşittir; index.html değişmedi. locate-source import satırı offsetlerini hesaba katar. Yeni test eklenmedi, CI sonucu beklenmedi. Bu modüllerin native import bağlantıları gerçek, ancak tek HTML runtime izolasyonu henüz uygulanmadı.

MOD05B: 8 UI native modülü runtime closure kapsamına alındı (7→15). Açık import parametreleri linker tarafından geçirilir. Config ortak scope'ta kalır. Tarihsel REDESIGN snippet çıkarıcıları doğrulanmış modül gövdesini kullanır, test koşulları korunur. Yeni test eklenmedi; CI sonucu beklenmedi.


### MOD05C — UI controller ve platform servisleri
class-menu-controller.mjs sınıf menüsü DOM çizimi, sekme event'leri, faction picker ve caption işlerini açık bağımlılıklarla kapsüller. Mevcut dış fonksiyon adları ve modeSelect uyumluluğu korunur. boot-status.mjs başlangıç hata mesajını, viewport.mjs pencere boyutu/render güncellemesini bağımsızlaştırır. Üç modül runtime izoledir; mevcut UI metin ve mantığı taşınmış, oyun kuralı değiştirilmemiştir. Config runtime izolasyonu eski HTML fixture'ları henüz tam taranmadığı için ertelenmiştir. Eski fixture'larda UI modül gövdesi açma listesi ve kaynak sırası beklentisi uyarlanır; yeni test paketi eklenmedi, CI beklenmedi.


### MOD05D-1 — Ortak arayüz servisleri
Duraklatma ve menü görünürlüğü, DOM üzerinden ortak okuma/yazma arayüzü sunan pause-view.mjs servisine taşındı; yeni paralel görünürlük durumu oluşturulmadı. Duraklatma özeti mevcut durum referansı ve açık bağımlılıklar ile üretilir. Boot hata sunumu boot-status.mjs içinde belge bağımlılığı açık biçimde alınır. Eski dış fonksiyonlar ve sınıf onay fixture sınırı korunur. Bu paket genel ortak oyun durumu, fare düğmeleri ve config izolasyonunu tamamlamaz. Kullanıcı talimatıyla test/CI kabulü çalıştırılmadı; davranış eşdeğerliği doğrulanmış değildir.


### MOD05D-2–5 — Ortak durum ve sunum ayrıştırması
MOD05D-2: input-buttons.mjs fare/dokunmatik tarafından paylaşılan iki düğme durumunun tek sahibidir; mevcut okuma/yazma sırası korunarak tüm üretim referansları açık accessor üzerinden geçirilmiştir. MOD05D-3: match-state.mjs mevcut maç durumunu aynı başlangıç alanlarıyla oluşturur. MOD05D-4: player-state.mjs mevcut oyuncu durumunu ve vektörlerini açık THREE bağımlılığı ile oluşturur; dış nesne kimliği ve alan erişimi korunur. MOD05D-5: scoreboard-view.mjs skor tablosu DOM sunumunu mevcut maç/oyuncu/bot referanslarıyla ayrı modüle taşır. Dört modül runtime izoledir. Oyun kuralları ve içerik değerleri değiştirilmedi. Eski keys alias, config runtime izolasyonu ve daha geniş ortak state erişimi açıktır. Yeni test çalıştırılmadı; eski metin tabanlı fixture uyumu dahil çalışma zamanı kabulü doğrulanmamıştır.


### MOD05D-6 — Giriş sıfırlama ve platform olay bağlantısı
Dokunmatik durum reset/resetMovement işlemlerini kendi sahibinde gerçekleştirir; vektör kimliği korunur, DOM knob sıfırlaması tüketicide kalır. Paylaşılan düğme durumu clear işlemini kendi sahibinde gerçekleştirir. Viewport resize listener, geçerli model referansını her olayda getter üzerinden alan açık bağımlılıklı servis API'sine taşındı. Mevcut kayıt sırası ve başlangıç değerleri korunur. Test/CI çalıştırılmadı; tarihsel fixture ve runtime kabulü açık.


### MOD05E-1–5 — Grafik başlangıcı, sunum ve başlatma servisleri
MOD05E-1 scene-setup.mjs: mevcut renderer ayarları, scene graph ve anizotropi oluşturma açık THREE/window/renderer bağımlılıklarıyla ayrıştırıldı; mevcut dış referanslar korunur. MOD05E-2 equipment-view.mjs: ekipman HUD sunumu. MOD05E-3 equipment-presentation.mjs: geçici render durumunun kendi özel restore listesi. MOD05E-4 character-presentation.mjs: mevcut görsel pose fonksiyonları, rig cache ve restore listesi izole edildi. MOD05E-5 game-startup.mjs: mevcut başlatma sırası açık bağımlılıklarla bir servise taşındı; onload ve hata yakalama bağlantısı korunur. Oyun değerleri, görsel hesaplar ve başlatma sırası değiştirilmedi. Önceden var olan iki kaynak okuyucu yeni modül sınırlarına uyarlandı; assert/expected değerleri değişmedi. Tarihsel tam HTML kıyasları, config izolasyonu ve kalan ortak erişimler açık. Kullanıcı isteği gereği test/CI çalıştırılmadı; runtime kabulü doğrulanmadı.


### MOD05F-1–5 — Audio and procedural texture source modules
MOD05F-1: sound-engine.mjs owns the existing SoundEngine class, created via an explicit window and live player getter; audio algorithms and lazy initialization remain unchanged. The five old class fragments are replaced by this cohesive native source and wiring. MOD05F-2: texture-random.mjs owns existing deterministic seed and hash functions. MOD05F-3: surface-details.mjs receives existing canvas contexts and RNG explicitly. MOD05F-4: texture-maps.mjs creates existing diffuse/bump maps with renderer and THREE inputs. MOD05F-5: procedural-textures.mjs connects those three imports and retains existing pixel-generation code, with explicit document/THREE/renderer wiring. The eight replaced legacy source fragments are deleted. Native config runtime isolation remains deferred; sound engine is a larger cohesive module, not a split of playback algorithms. Historical text-extraction and byte-equality scripts may require migration, especially legacy audio class extraction; no tests or runtime verification were performed per user instruction.


### MOD05G-1–5 — Map visual resource ownership
MOD05G-1: map-decorations.mjs owns the existing decorative canvas/mesh resource factories with explicit document, THREE and scene dependencies. MOD05G-2: map-surface-finish.mjs isolates the existing E306 material/surface service. MOD05G-3: bump-map-cache.mjs owns the existing shared bump map cache. MOD05G-4: secondary-surface-finish.mjs isolates the existing E311 painting and material cloning functions; map-specific mesh selection remains in the map source. MOD05G-5: map-geometry-cache.mjs owns the existing geometry cache and statistics, receives the existing map registry explicitly and exports the shared equality functions. Existing resource creation, cache lifetime, comparisons, disposal criteria and map rules are retained; no new layout or gameplay changes. No test/CI run or full build comparison was performed; historical source-slice readers may require migration. Config isolation and further common dependencies remain open.


### MOD05H-1–5 — Character visual asset ownership
MOD05H-1: shared-wood-surface.mjs owns the existing lazy artwork texture cache, with explicit THREE input. MOD05H-2: anatomy-shapes.mjs contains unchanged head/body/transition/extremity shape helpers. MOD05H-3: shared-soldier-assets.mjs owns the existing lazy shared geometry and material store. MOD05H-4: face-fitting.mjs isolates unchanged rounded-point and facial mesh fitting helpers. MOD05H-5: militia-asset-store.mjs owns the existing lazy character asset store and imports face-fitting helpers explicitly; THREE and existing shared surface factory are passed at wiring. Resource generation is still lazy; mesh values, generation algorithms and asset reuse are unchanged. Old fragment paths remain as wiring. Other animation and character assembly code, config isolation, historical source-slice readers and runtime acceptance remain open. No tests or full build comparison were run per user instruction.


### MOD05I-1–5 — Visual animation and resource lifecycle
MOD05I-1 render-pose.mjs: existing viewmodel presentation math and restoration moved to an isolated factory with explicit existing profile dependencies. MOD05I-2 resource-disposal.mjs: existing resource disposal receives the live shared material stores via a getter; no disposal criteria changed. MOD05I-3 static-batching.mjs: existing static visual batching moved behind explicit THREE input. MOD05I-4 animation-presentation.mjs: existing character visual animation helpers moved to rendering, with existing stance/crouch dependencies passed explicitly. MOD05I-5 resource-release.mjs: existing entity visual resource release function isolated with its existing arguments. No model, animation math, simulation, input, or gameplay values changed. Legacy fragments remain as wiring where needed. No test/CI or full build comparison was run; legacy source-extraction scripts and runtime equivalence remain unverified. Config isolation remains open.
