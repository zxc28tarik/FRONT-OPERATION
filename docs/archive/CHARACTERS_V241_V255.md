# Karakter görsel üretimi — V241–V255

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/V241_V290_THREE_TRACK_QUALITY_ROADMAP_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V241_V290_THREE_TRACK_QUALITY_ROADMAP_TR.md)

# FRONT OPERATION — V241–V290 kalite programı
## Başlangıç noktası
Kullanıcının V240 oyun incelemesinde üç ana sorun: karakter kalitesi hedefin altında; bot davranışları ve yetenekleri yetersiz/tutarsız; silah görselleri geliştirilmeli.
Temel: V240 commit 19a0ab256d7e6f4200cb1121f61e7627efeebac0. Inline 45601063627 ve WebGL 45601063548 başarılı. Opt-in canlı test: 11 bot, 150 simülasyon adımı/7.5 s, 5 aktif rig, sıfır hata; normal açılışta rig yok. p95 boyuna oran 1.02845, maksimum 1.28631; yazılım A/B sınırları geçti. Bu sonuçlar gerçek oyuncu deneyimi/görsel kabul/donanım FPS anlamına gelmez.
Kullanıcının onayladığı sıra: karakter üretimi, silah üretimi, bot davranışları en son, ardından ortak kabul. Bot AI kodu ilk iki aşamada değiştirilmez. Üç bağımsız iş hattı; tek seferde büyük anlamlı paketler, her pakette kod ve test, kullanıcı onayı olmadan main birleştirilmez. HTML tek dosya yapısı, mevcut haritalar, modlar, onaylanmış HUD/menü, silah istatistikleri ve oyun kuralları korunur; gerekçeli oynanış değişiklikleri ayrı raporlanır.
## A — V241–255 Karakter görselleri
| Sürüm | İş |
|---|---|
| V241 | 5 sınıf × 2 takım, ön/yan/arka/çapraz, ayakta/koşu/çömelme ekran görüntüsü denetimi; V240 görsel taban |
| V242 | İnsan anatomisi, vücut oranları ve silüet |
| V243 | Göğüs, bel, kalça ve omuz geometrisi |
| V244 | Kol, bacak, el, bot bağlantıları, parça ayrıklığını azaltma |
| V245 | Yüz, kafa, maske ve göz |
| V246 | Kask ve koruma ekipmanı |
| V247 | Kumaş kesimi, dikiş, panel, kıvrım, aşınma |
| V248 | Zırh, cepler, kemer, ekipman oturuşu |
| V249 | Doku ve malzeme; metal/kumaş/lastik ayrımı, kontrollü renk/gölge |
| V250 | Assault ve Medic görsel revizyon |
| V251 | Engineer ve Sniper görsel revizyon |
| V252 | Heavy görsel revizyon |
| V253 | Yürüme, koşma, çömelme, yön değiştirme; kayma ve zemin teması |
| V254 | Silah tutuşu, şarjör değişimi, ölüm pozları |
| V255 | 5 sınıf bütünlüklü görsel karşılaştırma, LOD, kabul |
Mevcut geometriyi yalnızca yoğunlaştırmak kabul edilmez. Hedef, tutarlı stil, okunabilir sınıf silüeti, birleşik anatomi, gerçekçi ağırlık hissi. V240 opt-in rig ayrı bir adaydır; tüm görsel pozları karşılaştır, daha kötü yüzey veya performans varsa eski model korunur. En az 30 model, 0/45/90 derece pozlar, eş kamera/ışık, 3 mesafe, yürüyüş ve çömelme animasyonu. Yeni hitbox veya silah mantığı değişikliği yok. Yakın detayda eklem çevresi oranı 0.98–1.02, p95 boyuna <1.10, maksimum <1.45; gerçek görüntü incelemesi şart.
## B — V256–270 Silah görselleri
Mevcut kod: buildViewmodel(weaponId) ilk kişi; bot üçüncü kişi modelleri ayrı ve V131 yüzey revizyonu var. Görsel fark ve animasyon tutarlılığı esas; gerçek silah üretimi değil oyun içi görsel varlıklar.
| Sürüm | İş |
|---|---|
| V256 | Tüm silahları ilk ve üçüncü kişi, normal/ADS/reload pozlarında görsel envanter ve kusur tabanı |
| V257 | Ortak görsel parça ve malzeme sistemi, modellerde orantı/kenar/yüzey standardı |
| V258 | HK416A5 görsel model yenilemesi |
| V259 | MP7A1 görsel model yenilemesi |
| V260 | Barrett MRAD görsel model yenilemesi |
| V261 | FN Minimi Mk3 görsel model yenilemesi |
| V262 | P320 ve Glock 18C görsel yenilemesi |
| V263 | Carl Gustaf M4 ve mevcut yardımcı ekipman görsel yenilemesi |
| V264 | İlk kişi el/kol/eldiven ve silah oturuşu |
| V265 | Metal/polimer/lastik malzeme, kontrollü aşınma, gölge |
| V266 | ADS, optik görünümü ve nişangâh hizası |
| V267 | Şarjör değiştirme, kurma ve silah geçişi görsel animasyonu |
| V268 | Geri tepme görseli, namlu alevi, iz, kovan ve atış geri bildirimi; hasar/RPM/recoil oynanış sabit |
| V269 | Üçüncü kişi silah modelleri ve bot el tutuşu; silah tanınabilirliği |
| V270 | Tüm silah görsel kabulü, LOD ve kaynak kullanımı |
Tüm silahlar aynı ışık ve kamera; normal, ADS, atış ve reload pozları. Silah görüş alanını gereksiz kapatmayacak, nişangâh hizası değişmeyecek, el/şarjör çakışmaları kontrol edilecek. Model ölçeği oyun içi görsel amaçlıdır. Mevcut hasar, atış hızı, cephane ve kontrol hissi ayrı kullanıcı onayı olmadan değiştirilmez. Claymore ve diğer mevcut yardımcı ekipman yalnız mevcut kullanım kapsamına göre.
## C — V271–285 Bot zekâsı
| Sürüm | İş | Somut çıktı ve kabul |
|---|---|---|
| V271 | Sorun analizi | Sabit seed senaryolar, gerçek maç karar izleri, geçiş nedeni, hedef, görünürlük, rota, ateş engeli, siper, sıkışma; mevcut kalite tabanı |
| V272 | Çelişen sahiplik | Tek hareket/nişan/ateş yetki zinciri, birbirini geçersiz kılan legacy durumların envanteri; hedef/rota titreşimi ölçümü |
| V273 | Algılama | Görüş, ses, hatırlanan son temas, görülemeyen hedefe canlı koordinat yok; ses ile gerçek hedef ayrımı |
| V274 | Tehdit seçimi | Yakın/tehlikeli/görünür hedefin sürekliliği, hedef değiştirme gerekçesi, ölü hedef temizliği |
| V275 | Nişan | Görünür hedefe tepki ve yönelme, sınıf/zorluğa göre doğal hız, namlu/baş/hedef uyumu; kapalı görüşe ateş yok |
| V276 | Saldırı | Uygun ateş fırsatını kaçırmama, ilerleme-dur-çatışma kararı; anlamsız hareket kesilmesi yok |
| V277 | Savunma | Bölgeye göre aktif savunma, görüş sektörleri, yerinde anlamsız dönme ve boş bekleme ölçümü |
| V278 | Siper | Gerçek siper ve atış hattı, geçiş sürekliliği, gereksiz kaçınma; kaçış döngüleri |
| V279 | Navigasyon | Merdiven/kapı/köşe/koridor ve engel senaryoları, takım çarpışması, sıkışma ve geri kazanım |
| V280 | Silah mantığı | HK416/MP7/MRAD/Minimi/P320/Glock için oyun içi menzil, cephane, yeniden doldurma, atış temposu, silah değişimi; mevcut istatistikler korunur |
| V281 | Sınıf | Assault dengeli ilerleme, medic destek, engineer drone fırsatı ve güvenli operatör durumu, sniper mesafe ve yan silah, heavy alan kontrolü; sınıf görevleri bağlamlı |
| V282 | Takım | İlerleyen/savunan/destekleyen roller, takım sıkışması, ateş hattı engelleme, gereksiz yığılma |
| V283 | Mod | Marien ölüm maçı, Tersane bomba ve kurtarma modu için görev önceliği, bomba kurma/çözme, esir kurtarma davranışları |
| V284 | Zorluk | Normal/zor/uzman tepki, nişan, karar ve kişilik farklılığı; 5 botta 3 normal 2 zor, 15 botta 1 uzman; orta hızda nişan yerleşmesi |
| V285 | Kabul | Her mod için çoklu seed maçlar, eşit rol dağılımı, replay/karar izleri; temel sorunlara göre sayısal iyileşme ve kullanıcı oynanış kabulü |
Önerilen hedefler: kontrollü açık atış hattında geçerli fırsatların >=%90'ında uygun tepki/ateş veya gerekçeli alternatif; duvar arkasına doğrulanmış illegal atış 0, ölü/yanlış takım hedefi 0, rota kaynaklı uzun sıkışma ve gereksiz davranış değişimi tabana göre >=%50 azaltma. Tepki/nişan aralıkları V271 tabanında kalibre edilir; botların her fırsatta ateş etmesi veya her maçı kazanması hedef değildir. Testlerde gerçek AI saati ve aksiyonlar doğrulanır; sadece kısa başlatma testi kabul değildir. Her ana modda en az 10 sabit seed hedefi, 6v6 ve desteklenen kapasite doğrultusunda 15+ bot stres testi. Zorlukta hileli algılama yok.
## D — V286–290 Birleşik kabul
V286 karakter/silah animasyon uyumu; V287 bot davranışı ve görünür animasyon eşleşmesi; V288 6v6, 15+ bot desteklenen stres, tüm modlar ve kaynak sızıntısı; V289 V240 karşılaştırmalı regresyon ve görsel/donanım performans kabulü; V290 kullanıcıya doğrudan indirilebilir HTML ve kabul raporu.
Her büyük paket sonunda commit/test, önce-sonra görüntüleri, açık kusurlar, yanlış poz/karar örnekleri. %10 yazılım WebGL karşılaştırma bütçesi başlangıç hedefi, gerçek donanım FPS ayrı ölçülür. Sınır geçilemezse kalite/LOD optimizasyonu ya da eski sürüme dönüş. Main otomatik birleştirilmez. Kod tamamlandı ve kullanıcı onayı tamamlandı birbirinden ayrı statüler.


---

## Kaynak: [docs/V245_ANATOMY_FACE_REBUILD_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V245_ANATOMY_FACE_REBUILD_TR.md)

# V241–V245: Anatomi ve yüz revizyonu
Temel V240 commit 19a0ab256d7e6f4200cb1121f61e7627efeebac0. V240 son CI 45601063548 başarılı (opt-in 150 gerçek bot güncellemesi, 5 aktif rig, 0 hata). Görsel kullanıcı kabulü yoktur.
V241 kaynak denetimi: göğüs/karın ve uzuvlar lathe tabanlı, yüz üst üste gelen mask/yan parçalarından oluşuyor; bu paket silüet konturlarını ve eklem geçişlerini hedefler. V240 karşılaştırmalı 30 model ölçümü ve eş kamera turntable eklenir. Bu denetim kaynak tabanlıdır; ekran görüntüsü insan gözüyle henüz incelenmedi.
V242: 7 anatomik profil yeniden çizildi, mevcut boy ve eklem/pivot merkezleri sabit. V243: göğüs, karın, pelvis, omuz çizgisi, ön/arka gövde hacimleri; mevcut ekipman korunur. V244: uyluk, baldır, üst kol, ön kol, eldiven parmak oranları, bot ucu; yakın/uzak ortak kontur. V245: yüz kemiksi konturları, çene, burun, göz çukuru, maskenin daha bütünlüklü hacmi, gözlük çerçevesi. Yeni draw call eklenmedi; silah geometrisi, hitbox, AI ve haritalar değiştirilmedi.
Kabul: 30 model geometri, V240'a göre 12 yüzeyden en az 8'inde ölçülebilir kontur değişikliği, sınır oranı .78–1.25, sabit el/namlu/eklem hedefleri, mevcut 6v6, bomba, opt-in rig ve yazılım A/B. Görsel karşılaştırma ve donanım FPS kullanıcı incelemesi ayrı kalır. Sonuçlar yeni CI ile doğrulanır.
V245 ek QA: V240 etiketi ve V245 etiketi gerçek karşılaştırmada kullanılır. 10 sınıf/takım kombinasyonu × 7 görünüm/poz (ön/yan/arka/çapraz, çömelme, adım, yüz yakın) = 70 planlanan ekran görüntüsü. Önceki V25 ve V155 karşılaştırmaları bu özel dalda tekrar edilmez. index.html karakter fabrikası öncesi/sonrası ve temel asker fabrikası V240 ile birebir aynı doğrulandı. Görsel insan incelemesi henüz yapılmadı.

---

## Kaynak: [docs/V246_HELMET_PROTECTION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V246_HELMET_PROTECTION_TR.md)

# V246 — Kask ve koruma ekipmanı revizyonu

Temel: `art/v245-anatomy-face-rebuild`. Bu paket yalnız üçüncü kişi karakter görselini değiştirir; AI, hitbox, silah istatistikleri, harita ve mod kuralları sabittir.

- Mevcut sınıf kask kabuğu ön/yan/arka konturda yeniden şekillendirildi; yalnız tessellation artırılmadı.
- Kask bandı, NVG yuvası, göz koruması, kulak koruması ve yan raylar aynı kafa pivotunda yeniden oturtuldu.
- Assault/Medic/Engineer/Sniper/Heavy için ekipman fit'i farklılaştırıldı; Heavy daha korumalı, Sniper daha kompakt baş silüeti kullanır.
- Yakın LOD için iki çene kayışı ve çene kupası eklendi; Heavy'de iki ek yan koruma parçası vardır. Bu grup orta/uzak LOD'da görünmez.
- Kask kabuğu tüm LOD'larda kalır ve V246 düşük detay geometrisine geçer. Kafa, el, namlu ve eklem pivotları değişmez.

Kabul testi 2 takım × 5 sınıf × 3 varyant = 30 modelde kask zarfı, sabit anchor'lar, mevcut koruma parçaları, yakın/orta/uzak LOD davranışı ve sınıf başına ek mesh bütçesini kontrol eder. Görsel kullanıcı kabulü ve gerçek donanım FPS ölçümü ayrıca gereklidir.


---

## Kaynak: [docs/V247_TAILORED_TEXTILES_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V247_TAILORED_TEXTILES_TR.md)

# FRONT OPERATION — V247 Kumaş, kesim ve dikiş bütünlüğü

**Temel:** `art/v246-helmet-protection` (V246 kask/koruma paketi).
**Hedef:** Poligon sayısını ve ayrı mesh/draw call sayısını artırmadan karakter kumaşlarına daha anlaşılır insanî kesim, panel sınırı, dikiş, kıvrım ve hafif sürtünme aşınması kazandırmak.

## Uygulama
- Mevcut anatomik **göğüs, karın, uyluk, baldır, üst kol ve ön kol** yüzeyleriyle çalışır; ayrı kumaş kaplamaları, yüzen dikiş kutuları veya pahalı transparan katmanlar oluşturmaz.
- Pozisyon verilerinde düşük genlikli, üç bileşenli kıvrımlar uygulanır. Eklem/bükülme bölgesine yaklaşınca kıvrım yoğunluğu artar; uçlardaki zarf sıfıra yaklaşır.
- Yan/arka dikiş hatları, ön panel, kumaş bilek-paça sınırları ve sık kullanılan bölgelerde aşınma görünümü **vertex color** üzerinden işlenir. Mevcut kamuflaj, kumaş normal/bump, roughness, gölge ve takım işaretleri korunur.
- Assault, Medic, Engineer, Sniper ve Heavy için eşya ağırlığına bağlı farklı ancak kontrollü kumaş genliği kullanılır.
- Yüksek/düşük geometri ikisi de dönüştürülür ve sınıf/yüzey anahtarında paylaşılır. Oyun sırasında ekstra animasyon güncellemesi yoktur. Orijinal rig, görünür silah tutuşu, hitbox ve animasyon pivotları sabittir.
- Değişiklikler karakter oluşturulurken bir kez hazırlanır ve mevcut üç basamaklı LOD sisteminde yeniden kullanılır.

## Sınırlar ve kabul
- Kafa, kalça, diz, el/namlu ve silah pivotları değiştirilmez.
- Yeni soldier mesh/draw call sayısı **0**, yeni shader pass **0**, yeni ağ indirmesi **0**.
- `scripts/check-v247-textiles.mjs`: **2 takım × 5 sınıf × 3 varyant = 30 model**, altı kumaş parçası, geometri farkı/zarfı, sonlu normal ve renk değerleri, değişmeyen anchor/draw call, geometri önbelleği, yakın–uzak LOD dönüşü.
- Chromium/WebGL, bomba modu, deneysel rig ve 30 karakter görünüm testleri CI üzerinden yürütülmek üzere bağlanır.
- Test kodunun yazılması PASS sonucu değildir: WebGL tarayıcı doğrulaması, kare karşılaştırmaları ve gerçek oyuncu/donanım FPS kabulü ayrıca izlenir.
- V248 ekipman ve zırh oturuşu; bot mantığı **V271+** safhasına kadar ertelenir.

## Yüksek riskli regresyonlar
- V163 temassal gölgeleme vertex color verisinin yeni katmanda yanlışlıkla silinmemesi.
- Eski low LOD'a dönmeyip yakın yüzeyi uzak mesafede tutmama.
- V246 kask ve koruma sistemini bozacak yeniden ebeveynleme olmaması.
- Aynı modelin her doğuşta farklı geometri/material kopyası yaratmaması.


---

## Kaynak: [docs/V248_CARRIER_EQUIPMENT_FIT_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V248_CARRIER_EQUIPMENT_FIT_TR.md)

# FRONT OPERATION — V248 ekipmanların karaktere oturuşu

**Temel:** V247 (`art/v247-tailored-cloth-surfaces`); **amaç:** yalnızca mevcut üçüncü şahıs asker modelinin zırh ve ekipmanlarının birbirine nüfuz etmesini veya havada asılı görünmesini azaltmak.

## Değişiklikler
- Ön zırhın gerçek geometri ve ölçek sınırından, üst/alt şarjör-admin ceplerinin sırt yüzeyi otomatik hizalanır. Dört mevcut cep yeniden kullanılır.
- Arka zırh yüzeyine göre medic/engineer/heavy mevcut sırt çantaları gövdeye oturtulur; ilgili sağlık amblemleri, mühendis ekipmanları ve heavy mühimmat bağlantısı aynı göreceli mesafede birlikte taşınır.
- Mevcut iki omuz/kayış parçasının zırh ön/arka kenarlarını karşılaması için görünüm ölçekleri sınır içinde ayarlanır. Yeni kayış modeli yapılmaz.
- Bel ekipmanı mevcut karakter profilinin belirlediği genişliğe uyarlanır; kemer tokası, kalça/kol/bacak pivotları ve silah tutuşu sabit kalır.
- Değişiklikler model oluşturma sırasında bir kez uygulanır; hareket veya kare başı yeni CPU işlemi getirmez.
- Sınıf, takım, animasyon, silah, hitbox, bot ve harita kuralları değişmez.

## Denetim
`scripts/check-v248-equipment-fit.mjs` 2 takım × 5 sınıf × 3 varyant = **30 model** üzerinde dört ön ceplik seti, iki omuz kayışı, üç sınıfın sırt seti/ekleri, kask, V247 kumaş ve 7 pivot istikrarını karşılaştırır. Ayrıca artan karakter mesh/draw call sayısını sıfır olarak bekler.

V248 kaynak denetimi kod tamamlanması ile eş anlamlıdır; Chromium/WebGL screenshot, 6v6, bomba ve deneysel rig çalışmaları CI sonucunda doğrulanmalıdır. Gerçek donanım FPS ve görsel oyuncu kabulü ayrıca beklenir.


---

## Kaynak: [docs/V249_PHYSICAL_SURFACES_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V249_PHYSICAL_SURFACES_TR.md)

# FRONT OPERATION — V249 fiziksel yüzey ve malzeme ayrımı

**Temel:** V248, `art/v248-equipment-carrier-fit`. **Hedef:** Silahları, oyun fiziğini, botları ve ışık/renk sistemini değiştirmeden askerlerde malzeme ayrımını geliştirmek.

## Uygulama
- **Ballistic (kompozit zırh):** Orijinal beş sınıf kaskı ve ön/arka zırh sert, düşük genlikli doku ve kontrollü parlaklık tepkisi alır.
- **Canvas (dokuma kumaş):** Dört ön mühimmat/admin cebi ve Medic/Engineer/Heavy sırt ekipmanları daha kaba dokuma mikro kabartması, mat roughness ve düşük aşınma alır.
- **Rubber (kauçuk):** Mevcut eldiven, bot, dizlik, kulak koruması ve kemer sınırlı yansıma ve ince oluklu doku kullanır.
- **Hardware (metal):** Önceden var olan toka, ray, bağlantı ve metal ekler yönlü fırçalanmış mikro detay ve farklı roughness aralığı kullanır.
- **Uniform (kumaş):** V247 dikiş/kıvrım vertex color ve V164 kamuflaj/roughness/doku korunur; mat ve düşük metalik yüzey kalır.

## Performans
- Dört sınıf için üçer adet **64×64 RGBA** prosedürel mapa ayrılmıştır (albedo, rölyef, roughness), **12 küçük ortak harita**. Ham kaynak verisi 192 KiB; mipmap ve GPU aktarımı cihaz/driver'a bağlıdır.
- Shared cache ilk modelde hazırlanır; sonraki 29 model ve diğer askerler aynı doku/material havuzunu kullanır.
- Yeni mesh, transparan overlay, yeni ışık, HDR, ekran-uzayı pass, gölge ve runtime URL indirmesi eklenmez.
- Oyun sırasında per-frame texture/model güncellemesi yoktur. Var olan LOD değişimi korunur.
- Takım IFF, Medic artı işareti, yüz/ten, cam/lens, onaylı silah malzemeleri ve oyun renk paleti korunur.

## Kabul
- `scripts/check-v249-surface-finish.mjs` eski V248 ile **2 takım × 5 sınıf × 3 varyant = 30 modeli** eşleştirir.
- Her modelde 5 yüzey türü, kask, iki yelek, dört cep, sırt sınıfları, kauçuk/metal, IFF koruma, V247/V248 kalıcılığı, hiçbir ekstra draw call/mesh olmaması ve yakın-uzak LOD eşlemesi doğrulanır.
- CI: mevcut Chromium/WebGL 6v6 + karakter turntable karşılaştırması. **PASS sonucu kontrol edilmeden yayın onayı verilmez.**
- Görsel sanat kabulü için yakın/orta/uzak gerçek ekran görüntüleri incelenmelidir; amaç renk/ışık tasarımını değiştirmemektir.

**Sonraki:** V250 Assault/Medic sınıf kimliği ve yüzey kombinasyonlarının iyileştirilmesi. Bot zekâsı en son.


---

## Kaynak: [docs/V250_ASSAULT_MEDIC_VISUAL_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V250_ASSAULT_MEDIC_VISUAL_TR.md)

# FRONT OPERATION — V250 Assault / Medic görsel revizyon

**Temel:** V249 fiziksel yüzey ayrımı. **Amaç:** Aynı takım kimliğini koruyarak Assault ve Medic askerlerinin silüetlerini, zırh-kumaş geçişlerini ve ekipman organizasyonlarını daha anlaşılır yapmak.

## Yapılanlar
- **Assault:** Mevcut ön/arka balistik taşıyıcı yüzeyi omuzdan daha keskin geçişli, belde daha çevik kesimli yeniden modellendi. Üç orijinal mühimmat cebi hafif kademeli ve açılı konuma alındı; admin cebi yukarı taşındı.
- **Medic:** Orijinal zırhta daha yumuşak omuz ve daha ince bel konturu oluşturuldu. Dört mevcut cep daha küçük ve daha alt konumlu ayarlandı; üst gövdenin tıbbi ekipman işareti okunabilir kaldı. Mevcut sağlık sırt çantasına sınırlı panel hacmi/paça geçişi işlendi; orijinal sağlık işaretleri ve bağlantı noktaları korunuyor.
- İki sınıfta mevcut **iki omuz kayışı** zırh hatlarını takip edecek şekilde sınır içinde yerleştirildi.
- Geometriler sınıf ve ön/arka zırh anahtarında **paylaşılan cache** üzerinden oluşturuluyor; animasyon sırasında yeniden hesaplanmıyor.
- Engineer, Sniper ve Heavy bu pakette **görsel olarak değiştirilmedi**.

## Koruma / bütçe
- **0 ilave mesh/draw call, 0 yeni malzeme/shader, 0 ek runtime animasyon döngüsü.**
- Kask V246, kumaş V247, ekipman oturuşu V248 ve yüzey V249 yerinde.
- Hitbox, eklem pivotları, hareket, silah, takım IFF, sağlık amblemi, harita, bot kararları korunur.
- Yerel zırh mesh değişiklikleri birkaç milimetre mertebesinde sınırlandı; silah tutuşuna müdahale edilmedi.

## Test planı
`scripts/check-v250-assault-medic.mjs` ile 2 takım × 5 sınıf × 3 varyant **30 model** karşılaştırılır. 12 Assault / Medic varyantında yelek ve çanta şekli ile cep/kayış dizilimi test edilir; diğer 18 modelin görsel konum ve ölçekleri sabit olmalıdır. Kamera karşılaştırması ve 6v6 WebGL, bomba modu regresyonu CI üzerinden kontrol edilir.

**Sıradaki V251:** Engineer ve Sniper görsel revizyonu. Bot davranışı V271+ aşamasına kadar ertelenir.


---

## Kaynak: [docs/V251_ENGINEER_SNIPER_VISUAL_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V251_ENGINEER_SNIPER_VISUAL_TR.md)

# FRONT OPERATION — V251 Engineer / Sniper sınıf silüetleri

**Taban:** V250 Assault–Medic revizyonu, V249 malzeme kalitesi. Bu pakette silah modelleri, vuruş/hitbox, bot kararları, ışık, renk, haritalar ve menüler değiştirilmez.

## Engineer
- Mevcut ön ve arka zırh, omuz ve göğüste yük taşıyan **köşeli, işlevsel** bir kontura yeniden işlenir; dikiş ve malzeme V247/V249 üzerinden kalır.
- Mevcut 3 şarjör cebi + admin cebi farklı yüksekliklerde ve daha geniş; iki taşıyıcı kayışı yeni zırh oranına uyumlu.
- Mevcut mühendis sırt çantasına ince dikey panel ve kenar formu verilir; var olan alet tüpü ve dış utility parçaları çantanın yanında hizalanır.
- Yeni ekipman modeli oluşturulmaz, sadece var olan parçalar farklı biçimde oturtulur.

## Sniper
- Ön/arka zırhın üst gövdesi daraltılır; ceplerin kalınlığı ve görünür alanı azaltılır, iki omuz kayışı içeri yaklaşır.
- Var olan kısmi pelerin geometrisi düz ve silindirik görünümden uzaklaşacak biçimde **asimetrik, yumuşak aşağı sarkma** alır. Mevcut ayrı animasyon ve görünürlük davranışı korunur.
- Var olan sniper kapüşonu kaskı ve baş eklemini değiştirmeden yüz çevresinde daha ince bir profile dönüştürülür.
- Dürbün, tüfek, nişan alma ve mermi istatistikleri değişmez.

## Mühendislik ve kabul sınırları
- **0 yeni mesh / draw call, 0 yeni materyal/texture, 0 per-frame animasyon kodu, 0 yeni render pass.**
- Tamamen V139/V149/V246/V247/V248/V249 temeli üzerinde yer alan mevcut zırh/çantalar/kapüşon/pelerin işlenir.
- Sınıfa özel yüzey geometrileri ortak önbellekte saklanır; 30 modelin her varyantında tekrar üretilmez.
- 2 takım × 5 sınıf × 3 varyant = **30 model** test edilir. Engineer ve Sniper’da geometri farkı / yerleşim / kask ve malzeme kontrolü; Assault/Medic/Heavy’de değişmezlik; her sınıfta pivot, silah, mesh sayısı ve LOD dönüşümü aranır.
- Chromium/WebGL 6v6, bomba modu ve 15 model alternatif rig görsel kıyasları CI’den geçmeden tam kabul verilmeyecektir.
- V252 Heavy revizyonu sırada. Bot davranışı en son.


---

## Kaynak: [docs/V252_HEAVY_ARMOR_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V252_HEAVY_ARMOR_TR.md)

# FRONT OPERATION — V252 Heavy zırh silüeti ve mühimmat taşıma bütünlüğü

**Taban:** V251 Engineer/Sniper. V246–V249 kask, kumaş, ekipman ve fiziksel yüzeyleri korunur.

## Değiştirilen mevcut Heavy parçaları
- Ön/arka balistik taşıyıcının üst gövdesi daha geniş ve yapısal; plaka ceplerinde hafif yatay destek çizgisi ve kontrollü bel daralması var.
- İki orijinal omuz zırhı kademeli, omuz üstüne hacim kazandıran koruma biçimine yeniden şekillendirildi; omuz eklemi ve nişan tutuş pivotuna dokunulmadı.
- Önceden mevcut boyun koruması göğüs/omuz hattına daha düzgün bağlanır, kafanın görsel dönme merkezini değiştirmez.
- Üç mevcut mühimmat cebi ve admin cep seti daha dengeli, büyük ve ağır görünür; iki taşıyıcı kayış eski mesh üzerinde konumlandırılır.
- Orijinal mühimmat sırt çantası, dolgulu üst panel biçimi alır. Eski mühimmat bağlantısı hafifçe hizalanır. Silahın namlusu, şarjör fonksiyonu ve vuruş hesabı aynen kalır.

## Teknik sınırlar
- **0 yeni mesh, 0 ekstra draw call, 0 yeni materyal veya doku, 0 yeni animasyon döngüsü.** Sınıfın mevcut statik BufferGeometry örnekleri klonlanıp forma sokulur ve paylaşılan cache'e alınır.
- Dönüşüm yalnızca Heavy için; Assault, Medic, Engineer ve Sniper V250/V251 hâllerine dokunulmaz.
- Kafa/omuz/kol/kalça/diz/silah ve muzzleFlash düğümleri aynı konumda; orijinal hareket ve hitbox çarpışması değiştirilmez.
- Kontrol: `scripts/check-v252-heavy-armor.mjs` 2 takım × 5 sınıf × 3 varyant = 30 model, 6 Heavy görünümü + 24 diğer modelin korunması, zırh/omuz/paket/cepler, 0 mesh farkı, kask, malzeme, IFF, silah, yakın–uzak LOD dönüşü.

## Sıradaki sürümler
- V253: eklem geçişleri, yürüyüş/koşu/çömelme/zemin teması.
- V254: silah tutuş ve hareket animasyonlarının görsel uyumu; oynanış kurallarına müdahale edilmez.
- V255: karakterlerin bütünlüklü gerçek görsel kabulü ve performans kıyaslaması.
- Bot zekâsı **V271+** olana kadar ertelenir.


---

## Kaynak: [docs/V253_GROUNDED_LOCOMOTION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V253_GROUNDED_LOCOMOTION_TR.md)

# FRONT OPERATION — V253 ayak teması, duruş ve hareket bütünlüğü

**Temel:** V252 Heavy doğrulanmış sürümü. Karakter çizimleri (V245–252), mevcut 5 sınıf ve takım kimliği korunur. V253, bot karar verme veya yürüme fiziğini değiştirmeden **görsel animasyonu** iyileştirir.

## Sorun / değişiklik
- **Kayarak adım atma:** Eski adım fazı yumuşatılmış hedef hıza bağlıydı. Yeni faz, botun o karede gerçekten kat ettiği dünya mesafesi ve sınıfın adım uzunluğuna bağlı ilerler. Ani hızlanma/frenleme ile ayak döngüsünün gerçek hareketten kopması azaltıldı.
- **Ayakları sırayla yere basma:** Sağ ve sol ayak için ayrı destek ağırlığı üretildi; durma, geri hareket, yanal hareket ve dönme arasında yumuşak geçiş var. Düşük hızda iki ayak da yerde kalma eğilimindedir.
- **Zemin uyumu:** Mevcut V189–V195 diz/kalça zemin uyarlaması, artık `sin(phase)` gibi ani işaretli bir plant katsayısı yerine gerçek, süzülmüş sağ/sol destek ağırlığını kullanır. Diz/ayak bileği düzeltmesi sınırlandırılır.
- **Çömelme:** Mevcut çömelme pozunda iki bacak birbirine aşırı yaklaşmasın diye destek tabanı korunur. Eski görsel kafa/torso düşüşü ve fiziksel crouch tamamen korunur.
- **Yön değişimi:** Mevcut üst gövde duruşu çok küçük, sınırlandırılmış yanal eğim ve frenleme/ivmelenme geçişi alır; Sniper ve Heavy’nin ağırlık farkı gözetilir.
- **Durma:** Son adım fazı korunur; yön/ağırlık/gövde eğimi sönümlenir. Yeni dünya pozisyonu veya hareket hızı üretilmez.

## Performans ve koruma
- Yeni mesh, texture, materyal, ışık, render pass veya görünür UI yok. 5 sınıfın 30 asker geometrisi bire bir korunur.
- Bot hedef seçimi, manevra planı, navigasyon, ateş ve ses modeline dokunulmadı; yalnız `updateBots` içindeki **görsel animasyon katmanı** güncellendi.
- Her botta sağ/sol ayak ağırlığı ve küçük gövde eğimi saklayan tek sabit boyutlu durum nesnesi; zemin örnekleme sıklığı önceki `visualGroundSample` sınırında kalır. GPU draw call sayısı değişmez.
- V246 kask, V247 kumaş, V248 ekipman, V249 malzemeler, V250–V252 sınıf zırhları korunur.
- Önceden var olan gerçek 6v6 WebGL, bomba modu, 15 rig karşılaştırması ve 70 ekran görüntüsü üretimi CI ile tekrar kontrol edilir.

## V253 regresyon
`scripts/check-v253-grounded-locomotion.mjs`:
1. 2 takım × 5 sınıf × 3 varyant = 30 model yüzey/mesh/pivot/LOD karşılaştırması.
2. Duruş örnekleri: 0–6.8 m/s, çömelme 0–1, yanal hareket -1..1, dönüş hızı -9..9; sağ/sol ayak fazı, destek ağırlığı 0..1, sınıra uygun küçük gövde eğimi ve yumuşak 16 ms geçişleri.
3. Aynı gerçek yol uzunluğunda faz eşitliği ve kontak testi, ikisinin ayakta yerleşmesi, zemin IK limitleri.
4. Herhangi bir oyun mantığı değiştirilmediyse bile tam WebGL/Chromium CI başarıyla bitmeden insan görsel onayı verilmez.

**Sonraki:** V254 tutuş/şarjör/ölüm ve hareket animasyonu bağlantısı, V255 genel görsel kabul, sonra V256–270 silah yüzey/model revizyonu ve en sonda V271–285 bot AI.


---

## Kaynak: [docs/V254_COMBAT_POSE_CONTINUITY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V254_COMBAT_POSE_CONTINUITY_TR.md)

# FRONT OPERATION — V254 silah tutuşu, şarjör ve ölüm duruşu

**Taban:** V253 yer temasına dayalı görsel yürüyüş. Hedef: onaylanmış oyun mekaniğini değiştirmeden, karakter hareketleri arasında daha tutarlı bir savaş animasyonu oluşturmak.

## Uygulama
- **Silahı omuza oturtma:** Mevcut `setVisualCombatPose` ve `updateVisualGrip` iki el IK sistemi korunarak Assault, Medic, Engineer, Sniper, Heavy sınıflarının görsel silah tepkisi hafifçe farklılaştırıldı. Namlu-kökü, gerçek nişan dönüşü, cephane, isabet veya balistik parametrelerine müdahale edilmez.
- **Şarjör değiştirme:** Mevcut şarjör mesh'i çıkarma–elde tutma–yerine takma kademelerine uygun olarak öne/alta kayar ve çok küçük yalpalama alır. Animasyon gerçek `botReload.left` süresi üzerinden hesaplanır; envanter ve atış gecikmesi işlemleri eski kodda kalır.
- **Ölüm pozları:** Düşme eski canlı duruştan başlar. İki kalça/dizin simetrik kilitlenmesini engelleyen, düşme yönü ve sınıf ağırlığına göre değişen pozlar eklendi. Çömelmeden ölümde başlangıç pozu korunur. Heavy düşmesi biraz daha kontrollü ve az dönüktür.
- **Ayak-bilek bağlantısı:** Önceden var olan `setVisualFootPose`, ölümde ayrı iki ayağın doğal son pozuna kadar kullanılır.
- **Yeniden doğuş:** Önceden var olan `resetVisualCombatPose` ile silah, şarjör, pozlar eski konumlarına tam döner.

## Korunan bileşenler ve performans
- Birinci şahıs silah modeline, üçüncü şahıs silah geometrisine, hitbox, raycast, mermi, hasar, recoil istatistiği, ateş hızı, şarjör sayısı, aim pivot dönüşüne ve AI'ya dokunulmaz.
- Yeni mesh, texture, shader, render pass, light, shadow veya çarpışma gövdesi yok.
- Sadece zaten her kare çalışan görsel poz ve mevcut silah tuttuş/IK yolu kullanılır.
- V245–V253'te onaylanmış karakter anatomisi, sınıf silüetleri, malzemeler, ayak ve zemin teması korunur.

## Kabul
- `scripts/check-v254-combat-pose.mjs`: 2 takım × 5 sınıf × 3 varyant = 30 model, mesh ve anchor eşitliği, 5 sınıf recoil/bracing, şarjör pozları ve reset, iki el IK tüm nişan pitch'leri, LOD geçişi, asimetrik ama sınırlanmış düşme ve 0 ilave draw call.
- Chromium/WebGL 6v6, bomba modu, 70 karşılaştırmalı karakter görseli ve 15 alternatif rig testi koşar. CI tam geçmeden merge yapılmaz; gerçek oyuncu deneyimi ayrıca incelenir.

**Sonraki:** V255: tüm 5 sınıfta görsel tutarlılık, animasyon ve performans kabul raporu. Ardından V256–V270 silah görselleri, sonra V271–V285 bot davranışları.


---

## Kaynak: [docs/V255_CHARACTER_INTEGRATED_ACCEPTANCE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V255_CHARACTER_INTEGRATED_ACCEPTANCE_TR.md)

# FRONT OPERATION — V255 karakter toplu kabul kapısı

Taban: V254, adf1611b400c88dd1001dc1351b5fe5fb139c51d. Bu sürümde index.html aynen korunur; oyun içi görsel veya mekanik değişiklik yapılmaz. Silah görsellerine geçmeden önce karakter paketinin tamamı kontrol edilir.

## Otomatik kabul
- V240 sabit referansı ile iki takım, beş sınıf, üç varyant (30 model).
- V246 kask / V249 malzeme işaretleri; V250 Assault/Medic, V251 Engineer/Sniper, V252 Heavy sınıf kimliği ve ekipman ayrımı.
- Korunan eklem, namlu ve silah bağlantıları; üçüncü şahıs silah geometrisi ve yerel dönüşümler.
- 600 farklı silah tutuşu/nişan/reload/carry kombinasyonu: sonlu dönüşüm matrisleri ve başlangıç pozuna geri dönüş.
- Yakın/uzak LOD ve yakın LOD'a dönüş; görünür mesh, vertex ve üçgen sayıları raporlanır. Bunlar gerçek FPS/draw-call ölçümü yerine kullanılmaz.
- V254 önceki poz/IK regresyonu tekrar çalıştırılır, V240/V255 aynı kamera/ışık karşılaştırma görselleri üretilir.
- Mevcut 6v6, bomba modu, opsiyonel rig ve 15 bot A/B tarayıcı kontrolleri korunur.
- V254 ile index.html byte eşitliği zorunludur; bu nedenle oynanış değişikliği yoktur.

## Kabul durumu
V254 için inline JavaScript ve geçmiş regresyon workflow'u başarılı (run 45621479115). V254'ün ayrı WebGL workflow sonucu bu kayıt üzerinden doğrulanmadı. V255 yeni kontrolleri GitHub Actions ve insan görsel/FPS incelemesi tamamlanmadan kabul edilmiş sayılmaz. Ana dal birleştirmesi yapılmaz.

## Sonraki sıra
V256–V270: silah modelleri ve görünüşü (önce birinci şahıs ve üçüncü şahıs görsel envanteri, ardından sınıflara göre yeniden işleme).
V271–V285: bot davranışları ve yetenekleri. Bot değişikliği karakter ve silah paketlerinden sonra yapılır.
