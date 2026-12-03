# İlk oyun tasarımı, kararlar ve iş akışı

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/BOMB_MODE_DEPOT17_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOMB_MODE_DEPOT17_TR.md)

# FRONT OPERATION — Tersane / Tek Can Bomba Modu

## Tasarım kararı
Mevcut Marien 6v6 ölüm maçı varsayılan olarak korunur (50 eleme, 600 saniye, yeniden doğuş). Ayrı Bomba modu seçildiğinde Tersane haritası etkinleşir. İlk uygulamada oyuncu Derbaran saldırı takımındadır; N.I.U. savunur. Maç tek raunddur, her oyuncu/bot tek canla başlar, yeniden doğuş ve maç içinde sınıf değiştirme yoktur.

## Oyun kuralları
- Kurulmadan önce 150 saniye; saldıran takım A/B bölgesinde 3 saniye etkileşim koşulunu sağlamalıdır.
- Oyuncu için etkileşim otomatik: canlı, yerde, bölgenin içinde, duruyor, ateş etmiyor, drone kontrol etmiyor, reload/roll yapmıyor. Bölgeden çıkış işlemi iptal eder.
- Kurulum sonrasında bağımsız 35 saniyelik oyun içi geri sayım; savunma botunun 4 saniyelik kesintisiz etkileşimi gerekir.
- Kurulmadan önce saldıran elenirse veya süre dolarsa savunma kazanır; savunan tamamen elenirse saldıran kazanır.
- Kurulmuş bomba tüm saldıranlar elense dahi çalışır. Zaman dolunca saldıran, etkisizleştirme tamamlanınca savunan kazanır.
- Yeni maçta tüm canlılık ve hedef durumu sıfırlanır.

## Tersane
Kullanıcı ilk Depo 17 yerleşimini beğenmedi. Yeni harita asimetrik bir endüstriyel terminal olarak yeniden oluşturuldu. Klasik tek saldıran/tek savunan takım kuralı aynen korundu; karşılıklı üs hedefi denemesi geri alındı.

- A: üç girişli, çatılı, fiziksel duvarlara sahip bakım hangarı; içeride makine blokları, tavan kirişleri ve ışıklar.
- B: açık yükleme avlusu, vinç strüktürü ve farklı yükleme engelleri.
- Merkez: içinden geçilebilen servis binası, yol işaretleri.
- Batı: daha dar, yapılarla bölünmüş sokak; doğu: geniş yükleme hattı.
- İki ayrı üs; mevcut oyun sınırları korunur.
- Orijinal Marien sahnesi ve navigasyonu ayrı saklanır.
- V2: Güney ve ileri sektör arasında tam dört fiziksel geçiş: kapalı batı deposu (x=-32), batı sokağı (x=-16), servis koridoru (x=0), doğu yükleme hattı (x=32). Doğuda ayrıca kapalı ekipman odası. Dört farklı çatılı iç mekân: A hangarı, servis binası, batı deposu, doğu ekipman odası.
- Gerçek harita oluşturucusu izole geometri denetiminde 70 collider üretti; 50/50 düğüm yürünebilir ve erişilebilir, 85 aday kenardan 72 geçerli. Ayırıcı duvarda dört açıklık ölçüldü, dört giriş de iki hedefe bağlanıyor. Bu denetim WebGL görsel kabulü değildir.
- Saldırı botları dört geçide sırayla dağıtılır, önce geçit girişine sonra çıkışına yönelir. Çatışma ve bomba kuralları değişmedi.

## Bot davranışı
Mevcut V49 algı, nişan, hasar ve çatışma sistemi korunur. Yalnız bomba modunda ve görünür düşman yokken botlar A/B hedefi, savunma/koruma noktası ve kurulum sonrası etkisizleştirme görevine göre A* yol kullanır. Normal ölüm maçına bu görevler uygulanmaz. İlk sürümde amaç görev çevriminin tamamlanması; tam bot taktik ve harita dengesi ayrıca doğal maç stresleri ile ölçülmelidir.

## V3 — Onaylı harita üzerine görsel detay katmanı
Kullanıcı dört güzergâhlı yerleşimi beğendi. Bu nedenle V2 planı, geçitleri, fiziksel siperleri ve bomba bölgeleri kilitlendi; yalnız görsel katman geliştirildi. Hangar makine yüzeyleri, depodaki mevcut kasa yüzeylerine raf benzeri profiller, yüksek boru ve kablo kanalları, servis/ekipman havalandırmaları, dört portalda metal ve uyarı trimleri, vinç bağlantı detayları, yükleme çizgileri, zemin aşınmaları ve çevre duvarı derzleri eklendi.
- V2 ile V3 doğrudan kaynak karşılaştırması: yeni detay bloğu dışındaki tüm HTML/JS birebir aynı.
- İzole gerçek harita oluşturucusu karşılaştırması: dekoratif mesh çağrıları 124→385; 70 collider ve tüm 50 düğüm/85 aday kenar aynı.
- 41/41 bomba/harita regresyonu doğrudan çalıştırıldı ve geçti.
- V2 dört geçitli sürümün WebGL kabulü başarılı (45387478141); V3 WebGL kabulü ayrı koşuda (45388085605). FPS ölçülmedi.

## V5 — Tersane genişletme
Kullanıcı daha uzun, geniş ve ayrık bir bomba haritası istedi. Onaylı dört güzergâh, kapalı alanlar, A/B kimliği ve V4 izleyici/nişan düzeltmesi korunarak yatay eksen 1.4, boyuna eksen 1.5 ölçeklendi. Zemin 86×126 → 120.4×189 (2.1 kat alan), üsler arası 100 →150, A/B arası 32 →44.8. Oyuncu/silah boyutu, bina yüksekliği, bomba yarıçapı ve süreler korunur. Dokuz yeni ayırıcı collider ve üç azaltılmış yatay kısayol; 79 collider, 50/50 bağlı düğüm, 69/85 geçerli kenar, dört fiziksel açıklık. Oyuncu/bot doğuşları, hareket/ekipman/izleyici sınırları, radar, ışık frustumu ve sis yalnız Tersane için uyarlanmıştır. Marien orijinal sınırları geri yüklenir. 56/56 izole regresyon geçti; güncel WebGL koşusu ayrıca kontrol edilir. 

## QA
Önceki Depo 17 sürümünün Chromium/WebGL kabulü başarılıydı. Tersane yeniden tasarımının yeni tarayıcı koşusu ayrı doğrulanacaktır.

640/640 eski bot regresyonu + 23 yeni deterministik bomba kuralı kontrolü ve 12/12 onaylı kaynak koruması. WebGL iş akışı önce orijinal Marien kabulünü, ardından yeni Tersane testini çalıştırır. Yeni test, kontrollü QA senaryosunda A/B erişilebilirliği, 11 bot, oyuncunun kurulumu, oyuncu/bot için ölüm sonrası 5 saniyede yeniden doğuş olmaması, savunma botunun etkisizleştirmesi ve orijinal Marien geometrisinin/grafiğinin geri yüklenmesini sınar. QA konumlandırması gerçek maç performansı veya doğal bot kazanma oranı testi değildir.
 
**Merge:** V49 tabanında ayrı taslak PR; main değiştirilmez.


---

## Kaynak: [docs/DECISIONS.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/DECISIONS.md)

# FRONT OPERATION — Güncel kararlar

- Modern 6v6 CQC FPS, FRONT OPERATION adı ve kullanıcının onayladığı içerik korunur; yeni mekanik, denge veya görsel yeniden tasarımı ayrı kullanıcı kapsamı gerektirir.
- Önceki onaylı referanslar (V17 nişan, 1C yüzeyler, V21/V24 drone ve V25 karakter) tarihsel geliştirme tabanlarıdır; güncel kodla aynı sürüm oldukları varsayılmaz. Gerçek değer ve davranışın otoritesi mevcut kaynaklardır.
- BOT-KISS (26 Kasım onayı) ve MG01–MG10 (30 Kasım onayı) yalnız kendi kapsamlarında sürer. Mimari çalışması oyun davranışı değiştirmez.
- Bu dalın kaynak otoritesi manifesttir. Oynanabilir HTML yalnız mevcut üretim scriptiyle oluşturulur; her geliştirme paketi sonunda kaynak ve çıktı birlikte commit edilir. Tarihsel HTML'ler referanstır, aktif kaynak değildir. Gereksiz paralel kaynak ve yönetim katmanları eklenmez.
- Kullanıcının 2 Aralık tarihli son talimatı: test, regresyon, benchmark, simülasyon, CI ve gereksiz doğrulama derlemesi yok; oynanabilir çıktı üretimi zorunlu. Mevcut test altyapısı korunur.
- Güncel kullanıcı talimatı eski talimatlarla çelişirse güncel olan geçerlidir. Mevcut çalışma dalı korunur, onaysız main merge yapılmaz.
- Repo Public; lisans kararı henüz verilmemiştir.

Geçmiş kararlar: [ilk proje bağlamı ve eski talimatlar](archive/LEGACY_CONTEXT.md), [geliştirme yol haritası](DEVELOPMENT_ROADMAP_TR.md), [mimari geçmişi](MODULAR_ARCHITECTURE_TR.md). Bunlar yalnız ilgili görevde okunur; eski bekleyen iş ifadeleri güncel durum kanıtı değildir.


---

## Kaynak: [docs/FO_FACTION01_TEAM_WEAPONS_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_FACTION01_TEAM_WEAPONS_TR.md)

# FRONT OPERATION — FACTION01: Asker / Milis takım ve silah ayrımı

Tarih: 27 Kasım 2026
Taban: \`art/fo-milis02-outfit-refinement\` (V5 milis görseli)
Dal: \`art/fo-faction01-team-weapons-molotov\`

## Kullanıcı talebi
Maç başlangıcında **Asker/Milis** seçimi; askerler mevcut onaylı silahlarıyla kalırken milisler muadil farklı silahlar taşıyacak. Özellikle MP7→Uzi, Carl Gustaf→RPG-7 ve asker el bombası→milis Molotof kokteyli.

## Silah ve sınıf eşlemesi

| Sınıf | Asker | Milis |
| --- | --- | --- |
| Hücum | HK416, P320, M67 | AKM, TT-33, Molotof |
| Sıhhiye | MP7, P320, Medkit | Uzi, TT-33, Medkit |
| Mühendis | MP7, P320, Drone | Uzi, TT-33, Drone |
| Keskin nişancı | MRAD, Glock | SVD Dragunov, TT-33 |
| Ağır piyade | Minimi, P320, Carl Gustaf | PKM, TT-33, RPG-7 |

- Onaylı asker silahları ve mevcut sınıf sistemi korunur. Yeni milis kimlikleri aynı mühimmat, silah, dürbün, ses ve görsel altyapısından uygun profilleri kullanır.
- Uzi, RPG-7 ve Molotof için ucuz özgün 3D birinci şahıs model. AKM/SVD/PKM/TT-33 mevcut iskeletlerinin üstüne görsel ayrım.
- Bot ana karar sistemi değiştirilmez; seçim ve sınıf/silah kimliği mevcut mühimmat kurallarına bağlanır.

## Takım ve görevler
- Yeni maç menüsündeki radyo seçimi dışında takım değiştirilemez. Sadece sınıf değiştirme akışında seçim gizlidir.
- Oyuncu asker seçince mavi doğuş, milis seçince kırmızı doğuş ve karşı yön; gerçek 6 kişilik iki takım. Skor tablosunda oyuncu doğru tarafta.
- Bomba modunda asker hücum/kurma; milis savunma/imha. Esirde asker kurtarma; milis koruma.
- Molotof yalnız saldıran olmayan takımın M67 muadili: çarpışma sonrası 6 saniyelik sınırlı alan ateşi, 8 alan üst sınırı, yalnız görüş hattındaki düşmanlara ve 0,5 sn aralıklarla hasar. Dost ateşi yok. Maç kapanışında alan kaldırılır.

## Kabul ve açık kalite kapıları
- \`scripts/browser-faction01.mjs\`: gerçek Chromium/WebGL testinde üç mod × iki takım, sınıf silahları, HUD/scoreboard, iki yönde doğuş, Molotof etki ve temizlik sınanır; başarı run: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46020011767
- Mevcut geniş test paketi \`Inline JavaScript syntax check\` CI: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46020011739 başarılı. Daha yeni küçük görsel ayrım commits sonrası CI yeniden çalışır.
- Bütün gerçek oyun FPS ve mobil cihaz performans ölçümleri açık. Bot karar kalitesi karşılaştırması bu özelliğin konusu değildir.
- Kod ana dalda değil; taslak PR ile kontrollü bekletilir.

Bu değişiklik önceki BOT-KISS davranış planının yerine geçmez; kullanıcının açık yeni isteğiyle ayrı özellik dalıdır.


---

## Kaynak: [docs/GEMINI_WORKFLOW.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/GEMINI_WORKFLOW.md)

> **Tarihsel kayıt — güncel talimat değildir.** Bu belgedeki sürüm, dosya yolu, bekleyen aşama ve test şartları yazıldığı tarihe aittir. Güncel kurallar için [AGENTS.md](../AGENTS.md), kaynak düzeni için [README.md](../README.md) ve [src/AGENTS.md](../src/AGENTS.md) kullan.

# Gemini + ChatGPT + GitHub geliştirme kuralları

1. **Gemini**, `index.html` kaynak kodunda yalnızca açıkça istenen değişiklikleri yapar. Oyunu baştan yazmaz.
2. Her görev ayrı `gemini/vXX-konu` branch'i üzerinde yürütülür. Ana dal kullanıcı onayı olmadan değiştirilmez.
3. Teslim: Tam oyun HTML'i, uygulanabilir `*.patch`, kaynak SHA256, değişiklik listesi, test raporu ve gerekiyorsa ekran görüntüleri.
4. **ChatGPT**, kod farklarını ve regresyon riskini inceler, plan ve Gemini promptu hazırlar; **oyun kodunu doğrudan değiştirmez**.
5. Önceden onaylanan V17 ADS/nişangâh, V21 FPV drone, harita/silah modelleri, 3A/3B/3C BOT sistemleri korunur.
6. JS sözdizimi kontrolü, simülasyon testleri ve gerçek tarayıcı/WebGL oynanış testi ayrı ayrı raporlanır; yapılmamış test PASS gösterilmez.
7. PR açıklamalarında kapsam, değişen fonksiyonlar, risk, regresyon, geri dönüş ve kullanıcının onay durumu yer alır.
8. Büyük ZIP arşivleri gereksiz tekrar olarak GitHub'a eklenmez; kilitli HTML referansları `references/` klasöründedir.
9. Depo Public'tir; oyun yayın kararı, isim/marka ve lisans ayrı değerlendirilir.

## Sıradaki geliştirme

`prompts/V25_QE_TAKLA_DRONE_110HP.md` dosyasını Gemini'ye uygulat. V25 tamamlanmadan `main` dalına yeni oyun kodu ekleme.


---

## Kaynak: [docs/MODULE_REGISTER.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/MODULE_REGISTER.md)

# FRONT OPERATION — Modül kayıt defteri

| Modül | İşlev | Korunan referans |
|---|---|---|
| 1A | Silah modelleri | `references/1A_silah.html` |
| 1B | Asker modelleri | `references/1B_asker.html` |
| 1C | Duvar/konteyner kaplamaları | `references/1C_duvar_konteyner.html` |
| 2A | Recoil sistemi | `references/2A_recoil.html` |
| 2B | İsabet VFX | `references/2B_isabet_vfx.html` |
| 2C | Ses | `references/2C_ses.html` |
| 2D | **Onaylı V17 nişan/ADS** | `references/2D_V17_onayli_nisan.html` |
| 3A | BOT algılama | `references/3A_bot_algilama.html` |
| 3B | Siper sistemi | `references/3B_siper.html` |
| 3C | Takım koordinasyonu | `references/3C_V22_takim.html` |
| 4A/4B | **Onaylı V21 oyuncu/BOT drone** | `references/4A4B_V21_drone_onayli.html` |
| V24 | Güncel tam oyun | `index.html` |
| V25 | Takla Q/E + drone 110 HP | `prompts/V25_QE_TAKLA_DRONE_110HP.md` — henüz **uygulanmadı** |

Bu HTML'ler **koruma referansıdır**; ana oyunun bütün modüllerinin tek tek test edilerek sorunsuz birleştiği iddiası değildir.


---

## Kaynak: [docs/QA_CHECKLIST.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/QA_CHECKLIST.md)

# FRONT OPERATION — Nihai QA kontrol listesi

## Kritik koruma

- [ ] V17 ADS/hip-fire/MRAD iki kademeli dürbün hizası aynı.
- [ ] Beş sınıf, silahlar, mermi/hasar/RPM, animasyonlar, sesler ve Marien CQC haritası aynı.
- [ ] 3A görüş hattı, 3B siper, 3C takım istihbaratı ve BOT-BOT çatışmaları çalışıyor.

## Drone V24

- [ ] Her doğuşta 1 drone; fırlatılınca hak tüketiliyor; geri çağırma hakkı yenilemiyor.
- [ ] Ölüm, respawn ve yeni maç drone hakkını doğru sıfırlıyor.
- [ ] W/S ileri/geri; A/D yana; Space/C yüksel/alçal; Shift hızlanma.
- [ ] Sağ tıkta tek patlama ve tek hasar; sol tık hızlı mod.
- [ ] Drone vurulunca patlıyor; dost ateşi kapalı; 85 HP merkez hasarı / 3 metre yarıçap.
- [ ] Kamera/HUD, drone bitiminde veya operatör öldüğünde doğru normale dönüyor.
- [ ] BOT dronları depo tavanı ve kapı açıklıklarında takılmıyor.

## Maç ve ekipman

- [ ] 6v6 skor/süre/ölüm/respawn/yeni maç doğru işliyor.
- [ ] Önceki maçın atış/medkit/claymore kalıntıları yeni maça taşınmıyor.
- [ ] Roket oyuncu/BOT/drone'a çarpıyor; tek patlamada çift hasar yok.
- [ ] Duvar dibinde medkit/claymore yerleştirilemiyorsa haksız tüketim yok.
- [ ] V25 uygulandığında yalnız Q/E ile takla; Shift+A/D ve çift A/D takla yaratmıyor.
- [ ] V25 uygulandığında oyuncu ve BOT dronları 110 HP ile başlıyor.

## Test kanıtı

- [ ] `node scripts/check-inline-js.mjs` PASS (yalnız syntax).
- [ ] Tarayıcı Chromium/WebGL testi, konsol ve gerçek 6v6 maç sonuçları ayrı kayıtlı.
- [ ] Eski/yeni HTML SHA256 karşılaştırması ve PR diff'i incelendi.
- [ ] Bulgular KRİTİK, ÖNEMLİ, İSTEĞE BAĞLI olarak ayrıldı.


---

## Kaynak: [docs/ROADMAP.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/ROADMAP.md)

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


---

## Kaynak: [docs/UI_KISS_PRINCIPLES_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/UI_KISS_PRINCIPLES_TR.md)

# FRONT OPERATION — KISS Arayüz İlkeleri (V29)

Bu belge oyunun **yalnızca menü, HUD ve kullanıcı arayüzü** kararlarını yönlendirir.

## Kapsam sınırı (kritik)
- **KISS geçerlidir:** Ana menü, sınıf seçimi, oyun içi HUD, skor tablosu, duraklatma menüsü, drone bilgi katmanı.
- **KISS geçerli değildir:** Asker ve karakter modellemesi, silah modeli, harita mimarisi, çevre/kaplama/animasyon efektleri. Bunlarda detay, malzeme gerçekçiliği ve görsel kaliteyi artırmaya devam et. KISS adına başarılı detayları silme.
- Oynanış, silah dengesi, vuruş ve nişan sistemleri, BOT AI, drone davranışı, hitbox ve çarpışma ayrı onaylı geliştirme alanlarıdır.

## Görsel sistem
- Koyu mat gri / düşük doygunluklu yüzeyler; okunaklı açık metin.
- Mavi/kırmızı takım renkleri kimlik için kullanılır; sürekli neon parlama ve yoğun gölgelerden kaçınılır.
- Tehlike uyarıları (kritik can/hasar) bilerek daha belirgin tutulur.
- Birincil eylem net, ikincil eylemler sessiz; küçük ekranlarda taşma/erişilebilirlik kontrol edilir.
- Ayrıntılı bilgiler gerektiğinde veya ilgili seçim yapıldığında gösterilir.
- Değişken değerler (can, mermi, skor, drone, sınıf) gerçek oyun durumundan beslenir; taklit/sahte göstergeler kullanılmaz.

## Onaylı ekran yönü
- V28: Beş kompakt sınıf kartı ve tek ortak donanım ayrıntısı alanı; 1–5 klavye seçimi.
- V29: Minimal duraklatma ekranı; devam / sınıf seç / skor. P veya piyadede ESC ile erişim. ESC drone kontrolünde eskisi gibi drone geri çağırma işlevini korur; P duraklatır.
- V29: TAB skor tablosu; toplam skor, süre, iki takım oyuncu listesi. Açıkken oyun içi veriler korunur.

## Regresyon kapıları
1. `index.html` JavaScript sözdizimi ve HTML yapı kontrolleri.
2. Menü seçme, devam etme, skor gösterme ve klavye kısayolları.
3. Duraklamada simülasyon zamanı, BOT hareketleri ve ateş eylemleri durmalı; devamda kaldığı yerden çalışmalı.
4. Asker, silah ve harita model işlevleri önceki onaylı sürümle karşılaştırılıp korunmalı.
5. Gerçek Chromium/WebGL görsel-oynanış testi yapılmadıysa **PASS** denmez.

## Dağıtım
Geliştirmeler `visual/v29-kiss-pause-scoreboard` dalında tutulur. Ana dal kullanıcı istemedikçe birleştirilmez.

## V30 — Kabul edilen sınıf menüsü referansı
- Üstte yalnızca **SINIF SEÇİMİ** ve **MARIEN • 6V6**.
- Yan yana beş ikonik kart: **HÜCUM (nişangâh)**, **SIHHİYE (kalp)**, **DRONE (anten)**, **SNIPER (hedef tarama)**, **HEAVY (kalkan)**.
- Kartlarda kısa ad, tek çizim ikonu ve yalnız seçili kartta küçük onay işareti; silah görselleri veya uzun açıklamalar yok.
- Kartların altında bir satırda sınıf adı + kısa rol; ardından 1–4 numaralı dört kompakt ekipman etiketi.
- Tek geniş, sakin gri-yeşil **ÇATIŞMAYA KATIL** butonu.
- Takım savaşı, sınıf ve silah kodlarını değiştirmeden mevcut HTML içindeki gerçek menüde uygulanır; ayrı demo ekranı yapılmaz.
- V29 duraklatma/skor tablosu korunur. Karakter/silah/harita modelleri KISS sadeleştirmesi dışında tutulur.

## V31 — Beş yatay sekme, tek ortak ayrıntı alanı
- V30'daki **beş çerçeveli kart** tamamen kaldırılır; sınıflar yan yana beş **çerçevesiz yatay sekme** olarak gösterilir.
- Sekmelerin üstünde tek renk çizim simgesi, altında kısa isim bulunur: Hücum, Sıhhiye, Drone, Sniper, Heavy.
- Seçili sınıfın göstergesi yalnızca **ince, açık renkli alt çizgidir**; her kartta arka plan kutusu/kenarlık yoktur.
- Alt bölümde yalnızca seçili sınıfın adı ve kısa rolü; ardından dört ekipman etiketi yer alır.
- Tek geniş "ÇATIŞMAYA KATIL" düğmesi korunur. Beş sekme mobilde de yatay kalır; silah ve asker görsellerine dokunulmaz.
- Sınıf seçimi mevcut `data-class` ve `CLASSES` sisteminden yürür; fare, Enter/Space, 1–5, Home/End ve yön tuşları desteklenir.


---

## Kaynak: [docs/V96_PRISON_FINAL_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V96_PRISON_FINAL_TR.md)

# V96 — Cezaevi haritası, oynanışa hazır tasarım adayı

V95'in iki katlı, kat başına üç ana alanlı yapısı korunur. Kapı çerçeveleri, endüstriyel cephe detayları, renk kodlu kanatlar, zemin şeritleri, ışık görünümü ve farklı avlu siperleri eklenmiştir. Dört yeni alçak siper gerçek çarpışma geometrisidir. Diğer dekorlar geçişleri daraltmaz. Marien ve Tersane kodları değiştirilmemiştir.

V90–V93 esir kurtarma, dallanma, asimetri, navigasyon, merdiven ve bağlantı testleri; inline JS sözdizimi başarılı. Gerçek tarayıcı/WebGL görsel onayı yapılmadı.
