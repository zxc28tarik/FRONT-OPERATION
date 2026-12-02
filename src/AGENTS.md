# Kaynak çalışma kuralları

Önce kök AGENTS.md ve docs/MODULAR_ARCHITECTURE_TR.md kurallarını uygula. Görev alanına göre src/game altındaki ilgili dizinde sembol ara; bütün kaynakları veya üretilen index.html dosyasını varsayılan olarak okuma. Gerekli bağımlılıkları takip et. .js.part dosyaları ortak IIFE kapsamında sıralı parçalardır; import/export ekleme, başlatma sırasını değiştirme veya izolasyon varsayma. Kaynakta düzenle; build-game.mjs --write ile çıktı üret, --check ve ilgili testleri çalıştır. Yeni davranış veya denge değişikliği ancak mevcut proje izinleri dahilinde yapılır.

MOD03A: kayıtlı .mjs dosyaları native bağımsız modüllerdir. Export footer sözleşmesini koru. Genel ESM import dönüşümü yoktur. `node --test tests/modular-source-modules.test.mjs` çalıştır.

MOD03B: manifest v3 isolatedModules kayıtları açık export sınırı olan closure üretir. Linker tarafından eklenen scope dışında elle HTML düzenleme yok; kaynak nesne kimliğini/başlatma sırasını ve test sözleşmelerini koru.

MOD03B-R1: config native ESM kaynak modülüdür; tarihsel HTML çıkarıcıları nedeniyle runtime closure devre dışıdır. Timing closure aktiftir. Genel CI kabulü olmadan yeni servis ayrıştırma yok.

MOD03B-R2: timing için tarihsel testler tests/helpers/runtime-timing.cjs ile üretilen HTML'nin tam modülünü yükler; test senaryolarını ve eşikleri koru. Başarısız genel CI kapısı geçilmeden MOD03C yok.

MOD03C: frame-service.mjs saf ve explicit dependency-injected servis; wiring dosyası composition noktasıdır. CI ve browser kabulünü kontrol et.

MOD03C-QA1: gerçek tarayıcı baseline/candidate karşılaştırmasını doğrula; açık regresyonu saklama. MOD04 başlamadan önce browser kabul sorununu sınıflandır.

MOD03C-QA2: class-ui tanılama profili tam browser kabulünün yerine geçmez. Baseline/candidate sonuçlarını ayrı değerlendir; üretim davranışını sırf test geçsin diye değiştirme.

MOD03C-QA3: sınıf UI testleri gerçek başlangıç sınıfını doğrular; maç içi sınıf değişimi sonraki can için sıraya alınır. Genel ve browser CI kabulünü kontrol et.

MOD04A: frame-clock.mjs dört zaman durumunun tek sahibidir. Pause ve loop yalnız açık API çağırır; state'i yeniden ortak kapsamda tanımlama. Yeni CI/browser kabulü açık.

MOD04B: menu-state.mjs menü ve duraklatma durumunun tek sahibidir. Tüketiciler foMenuState API kullanır; ortak değişkenleri yeniden tanımlama.

MOD04B-R1: REDESIGN fixture'ları gerçek createMenuState API kullanır. CI kabulü açık.

MOD04C-1: input.js.part menü kontrolü; class-menu.js.part sınıf menüsü; keyboard.js.part klavye; pointer.js.part fare; touch.js.part dokunmatik/resize. Pointer drag state tek sahibi pointer-state.mjs.

MOD04C-2: touch-state.mjs dokunmatik durumun tek sahibidir; tüketiciler foTouchState API kullanır. Vektör kimliği korunur.

MOD04C-3A: keyboard-state.mjs klavye sözlüğünü oluşturur, reset foKeyboardState.clear() üzerinden yapılır. Mevcut keys alias geçici uyumluluk içindir.

MOD04D: Büyük .js.part dosyalarının devamı aynı isimli alt dizinlerde numaralı parçalardır. Sembol aramasını ilgili dizine daralt; sırayı manifest belirler. Parça sınırları bazen bir fonksiyon/sınıfın içindedir, bağımsız import edilemez. index.html kaynak değildir.

MOD04E-1: Büyük kaynakların ikinci düzey devam parçaları kendi alt dizinlerinde bulunur. HTML/CSS dahil kaynak sırası manifest ile korunur.

MOD04E-2: Önce `node scripts/locate-source.mjs --symbol NAME --area ui` gibi dar bir arama yap; `--list --area rendering` ve `--line N` kullanılabilir. Arama adayları verir, gerçek bağımlılık analizi değildir. Native UI yardımcılarının footer ve manifest sırasını koru.

MOD05A: Native moduleImports, kayıtlı bağımlılık ve kesin import prefix sözleşmesidir. Native UI modüllerini doğrudan import et; dağıtımda sıralı linker import/export satırlarını çıkarır. Eski ortak runtime scope korunur. locate-source import satırlarını hesaba katar.

MOD05B: UI modülleri runtime closure içinde; import bağımlılıkları açık parametrelerdir. Tarihsel UI snippet fixture yalnız doğrulanmış wrapper gövdelerini açar; gerçek HTML syntax ve diğer kontroller korunur.

MOD05C: Sınıf menüsü DOM controller, boot-status ve viewport servisleri izole modüllerdir. Config runtime closure ertelenmiştir; mevcut UI dış fonksiyonları uyumluluk girişleridir.

MOD05D-1: pause-view.mjs menü/scoreboard/duraklatma görünürlüğünü ve duraklatma özetini açık DOM bağımlılığıyla yönetir; mevcut oyun durumunu kopyalama. boot-status.mjs hata görünümünü de yönetir. Kullanıcının son talimatı gereği bu mimari çalışmasında test/benchmark/CI çalıştırma ve yeni test paketi üretme; kaynak ile dağıtım çıktısını birlikte güncelle, doğrulanmamış kabulü açıkça belirt. Önceki test çalıştırma talimatları bu çalışma için geçersizdir; test altyapısını koru.

MOD05D-2–5: input-buttons.mjs paylaşılan düğme alanlarının tek sahibi; match-state.mjs ve player-state.mjs ilk durum nesnesini oluşturur, çağıranlar mevcut referansları kullanır. scoreboard-view.mjs açık DOM ve durum bağımlılıklarıyla skor sunumunu yönetir. Kopya durum veya yeniden başlatma davranışı ekleme. Test çalıştırma talimatı değişmedi.

MOD05D-6: touch-state reset/resetMovement ve input-buttons clear sahiplik API'lerini kullan; viewport resize olayını bindViewportResize üzerinden bağla. Dinamik model getter'ını koru.

MOD05E-1–5: scene-setup.mjs grafik başlangıcı; equipment-view.mjs ekipman HUD; equipment-presentation.mjs ve character-presentation.mjs geçici render durumu ile geri yükleme; game-startup.mjs mevcut başlatma sırası. Render cache ve restore listelerini dışarı taşıma; başlatma sırası ve hata yolunu koru.


### MOD05F-1–5 — Audio and procedural texture source modules
MOD05F-1: sound-engine.mjs owns the existing SoundEngine class, created via an explicit window and live player getter; audio algorithms and lazy initialization remain unchanged. The five old class fragments are replaced by this cohesive native source and wiring. MOD05F-2: texture-random.mjs owns existing deterministic seed and hash functions. MOD05F-3: surface-details.mjs receives existing canvas contexts and RNG explicitly. MOD05F-4: texture-maps.mjs creates existing diffuse/bump maps with renderer and THREE inputs. MOD05F-5: procedural-textures.mjs connects those three imports and retains existing pixel-generation code, with explicit document/THREE/renderer wiring. The eight replaced legacy source fragments are deleted. Native config runtime isolation remains deferred; sound engine is a larger cohesive module, not a split of playback algorithms. Historical text-extraction and byte-equality scripts may require migration, especially legacy audio class extraction; no tests or runtime verification were performed per user instruction.


### MOD05G-1–5 — Map visual resource ownership
MOD05G-1: map-decorations.mjs owns the existing decorative canvas/mesh resource factories with explicit document, THREE and scene dependencies. MOD05G-2: map-surface-finish.mjs isolates the existing E306 material/surface service. MOD05G-3: bump-map-cache.mjs owns the existing shared bump map cache. MOD05G-4: secondary-surface-finish.mjs isolates the existing E311 painting and material cloning functions; map-specific mesh selection remains in the map source. MOD05G-5: map-geometry-cache.mjs owns the existing geometry cache and statistics, receives the existing map registry explicitly and exports the shared equality functions. Existing resource creation, cache lifetime, comparisons, disposal criteria and map rules are retained; no new layout or gameplay changes. No test/CI run or full build comparison was performed; historical source-slice readers may require migration. Config isolation and further common dependencies remain open.


### MOD05H-1–5 — Character visual asset ownership
MOD05H-1: shared-wood-surface.mjs owns the existing lazy artwork texture cache, with explicit THREE input. MOD05H-2: anatomy-shapes.mjs contains unchanged head/body/transition/extremity shape helpers. MOD05H-3: shared-soldier-assets.mjs owns the existing lazy shared geometry and material store. MOD05H-4: face-fitting.mjs isolates unchanged rounded-point and facial mesh fitting helpers. MOD05H-5: militia-asset-store.mjs owns the existing lazy character asset store and imports face-fitting helpers explicitly; THREE and existing shared surface factory are passed at wiring. Resource generation is still lazy; mesh values, generation algorithms and asset reuse are unchanged. Old fragment paths remain as wiring. Other animation and character assembly code, config isolation, historical source-slice readers and runtime acceptance remain open. No tests or full build comparison were run per user instruction.


### MOD05I-1–5 — Visual animation and resource lifecycle
MOD05I-1 render-pose.mjs: existing viewmodel presentation math and restoration moved to an isolated factory with explicit existing profile dependencies. MOD05I-2 resource-disposal.mjs: existing resource disposal receives the live shared material stores via a getter; no disposal criteria changed. MOD05I-3 static-batching.mjs: existing static visual batching moved behind explicit THREE input. MOD05I-4 animation-presentation.mjs: existing character visual animation helpers moved to rendering, with existing stance/crouch dependencies passed explicitly. MOD05I-5 resource-release.mjs: existing entity visual resource release function isolated with its existing arguments. No model, animation math, simulation, input, or gameplay values changed. Legacy fragments remain as wiring where needed. No test/CI or full build comparison was run; legacy source-extraction scripts and runtime equivalence remain unverified. Config isolation remains open.
