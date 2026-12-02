# Tarihsel proje bağlamı

Bu kayıt mimari düzenlemesi öncesindeki metinleri aynen korur. Güncel çalışma talimatı değildir. Kaynak commit: `d4520e8f03f1567cd00e76ba0103616451740f6d`.

---

## Tarihsel dosya: `README.md`

# FRONT OPERATION

Modern askerî temalı, tek HTML tabanlı 6v6 CQC FPS oyun projesi.

> **Depo Public** — görünürlük kullanıcı kararıdır. Açık kaynak lisansı henüz seçilmedi; kamuya açık olması tek başına yeniden kullanım izni vermez.

## Başlangıç durumu

- `index.html`: **V24** — kullanıcıdan gelen son tam oyun HTML'inin **bayt düzeyinde değiştirilmemiş** kopyası.
- Oyunun iç ekranlarında hâlen eski çalışma adı `WAR ROCK: CQC MODERN — MARIEN` görünebilir. Marka ve arayüz yeniden adlandırması henüz yapılmadı.
- V17 ADS/nişan ve V21 drone temel oynanışı kullanıcı tarafından onaylanan referanslardır.
- V24 drone: her doğuşta 1 hak, sağ tıkla anında patlama, Space/C irtifa, 9.5 normal hız, vurulunca patlama.
- **V25 henüz uygulanmadı:** Takla yalnız Q/E; drone canı 55'ten 110'a çıkacak. Görev `prompts/V25_QE_TAKLA_DRONE_110HP.md` dosyasında.
- Gerçek 6v6 Chromium/WebGL kabul testleri tamamlanmadı; statik/sözdizimi testleri oynanış onayı değildir.

## Çalıştırma

`index.html` dosyasını masaüstü WebGL destekli tarayıcıda aç. Oyun Three.js ve Tailwind'i CDN'den yüklediği için internet bağlantısı gerekir. Bazı tarayıcılarda pointer lock için yerel sunucu gerekebilir.

## Depo yapısı

- `main`: Korunan **V24 ana sürümü**; onaysız oyun değişikliği yapılmaz.
- `references/`: 1A–4B eski modüllerin korunmuş tam HTML referansları. Ana oyuna otomatik uygulanmaz.
- `modules/`: İzole 3B/3C yama ve inceleme parçaları; referans amaçlıdır.
- `docs/`: Kararlar, görev akışı, kalite kontrol ve sürüm planı.
- `prompts/`: Gemini'ye verilen kesin geliştirme talimatları.
- `.github/`: PR / hata şablonları ve JS sözdizimi CI kontrolü.

## Sorumluluklar

**Gemini oyun kodunu geliştirir. ChatGPT** kaynakları korur, sürümleri denetler, sorunları sınıflandırır ve Gemini promptlarını hazırlar. Yeni oyun kodu ayrı branch + PR ile sunulur, kullanıcı onayı gelmeden `main` ile birleştirilmez.

**Kaynak denetimi:** V24 `index.html` SHA256: `9ac15cc468369a5d1828930986e4ddc0ad98cb7763b62aa07a807431771318a0`.

## Lisans

Henüz bir lisans ilan edilmedi. Üçüncü taraf CDN ve diğer içeriklerin kullanım koşulları yayın öncesinde ayrıca kontrol edilmelidir.


---

## Tarihsel dosya: `docs/DECISIONS.md`

# FRONT OPERATION — Kilitli kararlar

- Oyun modern 6v6 CQC FPS olarak korunur. Onay olmadan yeni harita/mod/sınıf eklenmez.
- **V17 onaylı nişangâh, hip-fire, ADS ve Barrett MRAD dürbünü** değiştirilmez.
- **1C onaylı duvar ve konteyner** görünümü korunur.
- **V21 oyuncu/BOT drone** oynanışı kabul edilen başlangıç referansıdır.
- **V24**: Yaşam başına tek drone, yeniden doğuşta hak yenileme, sağ tıkla anında patlama, vurulunca patlama, W/S ileri-geri, A/D yana, Space/C irtifa, hız 9.5.
- **İptal edilmiş karar**: W/S ile yükselme/alçalma. Doğrusu Space/C'dir.
- **V25 bekliyor**: yalnız Q/E ile takla, drone 55 → 110 HP. Kodda uygulanmış kabul edilmeyecek.
- **Marka adı**: FRONT OPERATION. `index.html` içindeki WAR ROCK adı eski çalışma ismidir; Gemini dışında oyun koduna müdahale ederek değiştirme.
- Repo Public kalacak; bu karar tek başına açık kaynak lisansı anlamına gelmez.
- ChatGPT oyun kodunu yazmaz; Gemini yazar. Hatalar KRİTİK / ÖNEMLİ / İSTEĞE BAĞLI kategorilerinde raporlanır.


---

## Tarihsel dosya: `AGENTS.md`

# FRONT OPERATION — Zorunlu proje çalışma kuralları

Proje sahibi 26 Kasım 2026'da açıkça "Botları geliştirmeye izin veriyorum." dedi. **BOT-KISS planı (BOT01–07) kapsamındaki bot geliştirmeleri artık yetkilidir.** Önceki AI kilidi yalnız bu onaylı plan kapsamında kaldırılmıştır; plan dışı denge/AI değişiklikleri izinli değildir.

- BOT-KISS sırasına uy: az düşün, kararlı ve agresif hareket, harita/sınıf/göreve uygun davranış, gereksiz kararları azalt. V344 sabit referans, aynı koşullu A/B karşılaştırması. Gerçek LOS/dost ateş hattı, fizik, mühimmat, hasar/RPM, 0.34 s orta nişan oturma hızı, zorluk dağılımı ve görev kuralları korunur. Plan dışı değişiklik yapma. Gerileyen aday kabul edilmez.
- Her görevde [docs/DEVELOPMENT_ROADMAP_TR.md](docs/DEVELOPMENT_ROADMAP_TR.md) dosyasını oku, sıradaki tamamlanmamış aşamadan ilerle, sırayı keyfi değiştirme. Aşamaların durumunu ve test kanıtını belgeleyip kaydet.
- Onaylı karakter/silah/harita, kontrol, menü ve HUD bileşenlerini koru. KISS menü/HUD; yüksek kaliteli fakat düşük maliyetli görseller. Oyun mekaniği, denge ve AI üzerinde plan dışı değişiklik yok.
- Kod tamamlandı ile test kabulünü ayır; başarısız testleri saklama veya gevşetme. Gerçek FPS ölçülmeden performans garantisi verme.
- Son geliştirme tabanından ilerle, ana dala test edilmemiş oyun kodu birleştirme.
- Yalnız kullanıcının açık yeni talimatı bu kuralları veya yol haritası sırasını değiştirebilir.

- 30 Kasım 2026 kullanıcı talimatı: Milis el/kol ve ekipman görsel bütünlüğü için [MG01–MG10 planı](docs/FO_MILIS_VISUAL_PLAN_TR.md) zorunlu sıradır. Bu görevlerde sıradaki açık aşamayı uygula ve kanıtı kaydet. Oyun mekanikleri ve bot kararları kapsam dışıdır.


## MOD01 — Kaynak mimarisi (bu dal)
- Kaynak otoritesi `src/manifest.json` sırasındaki dosyalardır. `index.html` üretilen dağıtım çıktısıdır; doğrudan düzenleme yapma. Önce `docs/MODULAR_ARCHITECTURE_TR.md` ve ilgili `src/AGENTS.md` dosyasını oku.
- Değişiklikten sonra `node scripts/build-game.mjs --write`, ardından `node scripts/build-game.mjs --check` ve kapsamla ilgili mevcut regresyonları çalıştır. Başarısız testi gevşetme. Mevcut proje kapsam/izin kuralları geçerlidir.

- 2 Aralık 2026 kullanıcı talimatı (modüler mimari çalışması): Test/benchmark/CI çalıştırma ve yeni test paketi üretme. Kaynak ve dağıtım çıktısını birlikte güncelle; mevcut test altyapısını koru, doğrulanmamış kabulü açıkça bildir. Bu çalışma için yukarıdaki test çalıştırma zorunluluğunun yerine bu talimat geçer.


---

## Tarihsel dosya: `src/AGENTS.md`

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

