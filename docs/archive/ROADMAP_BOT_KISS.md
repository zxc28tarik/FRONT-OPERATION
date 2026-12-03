# BOT-KISS geliştirme ve ölçüm geçmişi

Tarihsel kayıt; güncel talimat değildir. Eski tam metin: [DEVELOPMENT_ROADMAP_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/DEVELOPMENT_ROADMAP_TR.md). Aşağıdaki bölüm özgün metinden kesintisiz alınmıştır.

## BOT-KISS — Yeni bot yaklaşımı ve salt okunur ön inceleme (26 Kasım 2026)

Proje sahibi geri bildirimi: önceki AI geliştirmeleri oynanışı kötüleştirmiş olabilir; daha agresif, az düşünen, kararlı; harita ve göreve göre farklılaşan botlar isteniyor. KEEP IT SIMPLE yaklaşımı beğenildi. Bu onay tasarım yönüne ilişkindir; AGENTS.md'deki açık AI değişikliği izni gereksinimi korunur. Bu kayıt salt okunur teşhis/plan; oyun kaynak kodunda veya AI'da değişiklik yok. Önceki C paketi (#8/#9) iptal edilmedi, bekliyor.

### Korunacak referans
- V344 commit 5fd037e83cb0aa77a5ff997b610e1b17c04f0486, index.html blob 969432fb88c61b824ee6836df40006a64cdd3065. V344 17/17 CI başarıyla tamamlandı. Özel asker temizliği ve ölüm puanı dahil. Bu sonuçlar botların eğlenceli olduğunu kanıtlamaz.
- Aynı PR #68 ve mevcut geliştirme dalı. Main merge yok. Yeni dal yok. V344 sabit commit, geri dönüş ve A/B referansı.
- Silahlar, karakterler, animasyonlar, haritalar, sesler, hasar, oyuncu kontrolleri, HUD ve #3/4/5/10 kararları korunur. Görüş, fizik, dost ateş hattı, gerçek mühimmat ve görev kurallarını gevşetme. Orta nişan oturma hızı (0.34 s), önceki zorluk dağılımı korunur; ayrıca açık onay olmadan değişmez.

### İlk kaynak incelemesi (V344 satırları; oynanış etkileri henüz ölçülmedi)
1. L17369–17545: directCombat/openingPriority/followThrough/holdContact, retreat/cover/flank ve dodge birbirinden farklı değerlendirmeler. Görüş veya ateş hattı kaybında farklı kararlara geçiş riski. Açık ateş hattında directCombat zaten mevcut; yalnızca global agresiflik katsayısı eklemek sorunu çözmez.
2. L16818–16881: cover RETURN/HOLD/OUT/AIM döngüsü; varsayılan .85 s hold/1.65 s peek, başarısız peek tekrarları; coverFire false, retreat/flank ve hız kapıları ateşi keser. Siper süresinin bir kısmı meşru; ölçmeden silinmez.
3. L17300–17320 ve L17800 civarı freshLostContact: son doğrudan temas için .75 s hareketsiz bekleme; süre ve görev bağlamı ölçülmeli.
4. L17975–18030: kapı/sniper/engineer düğümlerinde 5.5 s hold; TDM için sınıfa göre değerlendirilir, görev savunmasına aynen genellenmez.
5. L16584–16606: behavior kind değişimi stuck/unstuck/passage/routeProgress bilgilerini temizler. Geçerli rota için sık geçişte ilerleme kaybı riski; fizik doğrulamaları korunur.
6. L17965–18010: squad rally/formation, 6.5–28 mesafede destek planı ve rota yoksa sıfır hız; bu dalın temas/ilerleme etkisi ölçülür.
7. L17545–17610, L18055–18130: ateş kararı hareket/look arbitration öncesinde; görev retry, cover phase, fire-lane recovery ve look ownership etkileri. Tek yetkili plan ve görünür hedef önceliği; gerçek ateş/nişan güvenlik kapılarını koru.
8. L9565–9635 ve L9707–9764: bomba ve rescue zaten ayrı görev emirlerine sahip. L16070, L16792 ve L18125: harita momentum varsayılanı deneysel olarak kapalı; rescue çağrısı marien fallback kullanıyor; harita bakışı köşe hızını 2.6 ile sınırlıyor. Yeni sistem mevcut görev ayrımlarını yok etmez, harita ve rol bazında ölçer.

### Aşama sırası
- BOT01 — referans/ölçüm. V344 aynı seed, aynı roster, mod, maç başlangıcı ve simülasyon adımı ile karşılaştırma; var olan BOT_METRICS ve test-harness üzerinden doğal maçlar. Önce baseline üret. Ölçüm için üretim davranışını değiştirme. Mevcut 11 bot doğal kadrosu; 5/15 fixture ayrı. 3 mod, her mod için önerilen en az 5 seed, tam maç ve sabit süreli senaryo. İnsan oyuncu izlenimi ayrı kabul.
- BOT02 — karar sadeleştirme: yalnızca izin sonrası. Gereksiz tekrar/çakışan state kararlarını azalt, tek yetkili davranış seçimi; önce sabit senaryo ve A/B. Yeni katman yığma.
- BOT03 — temas devamlılığı/agresiflik: gözlenen hedef ve gerçek ateş hattı varsa kararlı çatışma; kısa görüş kaybında son bilinen bilgiye göre devam; gereksiz siper/hold azalt. Görünmeyen hedef bilgisi, snap-aim, hasar, atış hızı değişikliği yok.
- BOT04 — rota/movement: geçerli rotayı gereksiz yenileme ve dur-kalk azalt; collision, kat/merdiven, dost ayrımı ve recovery kontrollerini koru.
- BOT05 — sınıf: Assault öncü; Medic hareketli destek; Engineer görev/ekipman; Sniper mesafe; Heavy baskı. Bunları minimal parametreyle ifade et, aynı ek karar ağacını beş kez kopyalama.
- BOT06 — mod/harita: TDM aktif temas arama; bomb saldıran hedef ilerleme, savunan bölgeyi tutma, plant/defuse ve retake; rescue kurtaran ilerleme, koruyan savunma, escort/çıkış. Dar koridor, açık alan, katlı bina için nav verisinden basit profil. Görev ilerlemesi ve savunma korunur.
- BOT07 — doğrulama/denge: V344 A/B, aynı test koşulları; gerileme varsa paketi geri al. Kullanıcı oyun içi kabulü ve açık main merge onayı olmadan ana dal değişmez.

### Önerilen kabul metrikleri (hedef, henüz ölçüm değil)
- Görünür ve fiziksel olarak ateş edilebilir, mühimmatı bulunan temas başına ilk atış süresi; kaçırılan ateş fırsatları; shots/engagedSeconds; K/D tek başına kalite değildir.
- Geçerli sebepsiz davranış/rota değişimleri ve hedef kayıpları; sıkışma ve recovery sayıları/100 alive seconds; siper yaklaşma/bekleme süresi; boşta kalma (görev bekleme ve reload hariç).
- Mod bazında görev tamamlama/ilerleme: plant, defuse, retake, rescue, escort, maç sonuçları ve süre. Saldırı/savunma, sınıf, harita, difficulty ayrı raporlanır.
- A/B başlangıç hedefi: gereksiz beklemeyi ve karar değişimini azalt, ateş fırsatını iyileştir; görev başarısı, collision/LOS/ammo ve görsel/işitsel regresyon olmamalı. Sayısal kabul eşikleri baseline ölçülünce sabitlenecek. Bir seed veya kısa test ile genel başarı iddia etme.
- BOT01 kaynak teşhisi ve plan tamamlandı; baseline doğal maç ölçümü açık. BOT02–07 bekliyor, üretim AI kilidi korunuyor.


### BOT01-A — Ölçüm altyapısı (26 Kasım 2026)
- V344 referans HTML yerel git hash-object ve GitHub blob eş: 969432fb88c61b824ee6836df40006a64cdd3065. Üretim index.html değiştirilmedi. 15 doğal kadrolu 11-bot maç: deathmatch/Marien, bomb/Tersane, rescue/Cezaevi x 471001/471002/471003/831017/831031. Aynı sabit kaynak, seed ve .05 s simülasyon adımı; doğal süre/puan/objektif sonlandırma, yapay skor reseti yok. 60. saniye ortak kontrol noktası (erken biten maç kendi sonuna dek). QA-only gate instrumentation mevcut değişkenleri okur, AI helper'larını ek çağırmaz; davranış değişimi, bekleme/hareket, gerçek atış, görüş ve mühimmat uygunluğu, ilk atış gecikmesi, engelleyici ateş koşulları, cover/stuck/objektif ölçümleri. İlk-atış süreleri sadece ateş edilen temaslara ait; ateş edilmeyen ve maç sonunda kesilen temaslar ayrıca sayılır. Boşta kalma proxy'si gerçek gereksiz beklemeyle özdeş değildir. Harita/görev birbirine bağlı, bağımsız harita etkisi bu deneyden çıkarılmaz.
- Yerel CDN DNS çözümleme kapalı: gerçek Chromium/Three maç koşusu yerelde tamamlanamadı. GitHub matrix ve toplama raporu hazır; CI çalıştırma ve sonuçlar ayrı kabul kapısı. Sessiz test (AudioContext kapalı), RAF durdurulmuş, pasif oyuncu; gerçek zamanlı oynanış, ses RNG'si, fiziksel FPS veya kullanıcı beğenisi ölçümü değildir. Eşleştirilmiş adaylar aynı koşulları kullanacak. Adayın kaynak dosyası yalnız BOT01_GAME_FILE test argümanıyla seçilir; baseline default sabit V344. Üretim AI kilidi ve C paketi korunuyor.


### BOT01-B — Ölçüm sonuçları ve BOT02 öncelikleri (26 Kasım 2026)
- BOT01 CI run [45835672474](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45835672474), 15/15 doğal biten maç ve summarize job 139965569466 PASS. V344 referans blob 969432fb88c61b824ee6836df40006a64cdd3065. Özetin tam makine okunur kopyası docs/bot-kiss/v344-baseline-summary.json; özgün test artifact'ları ilgili run'da. Ölçülen 46903 bot atışı, 3501 isabet. Bu QA başarıları bot kalitesi kabulü değildir.
- TDM: moving %36.25, quiet non-mission idle proxy %8.43, accuracy %6.94, median first shot .60s (yalnız ateş eden temas), lane+ammo uygun temasta ateş oranı %84.71, davranış geçişi/100 canlı saniye 29.9164, stuck recovery/100 canlı saniye .1186. Heavy 50.0883 geçiş/100s, Medic 33.356; Medic idle proxy %20.25. 3 mavi / 2 kırmızı galibiyet. Siper yaklaşma+hold 6.1796/100 canlı saniye; siper tek başına ana neden olarak doğrulanmadı. Ateş kapısı dağılımı cooldown %58.56, ammo %18.45, ready %14.23, reaction %3.35, aim %3.36, lane %2.05; cooldown doğal atış temposudur, ready doğrudan atışla eşdeğer değildir. Ammo snapshot, reload ve shot gate ölçüm sınırlamaları vardır.
- Bomb: moving %48.38, isabet %21.79, first shot .60s, geçiş 9.6527/100s, stuck 6.0286/100s; Assault 13.0355 stuck/100s. 4/5 plant (hepsi B), dördü defuse; 1 süre doldu, 0/5 mavi galibiyet. Mevcut plant becerisi korunmalı; özellikle görev rotası ve post-plant savunma incelenmeli. Pasif oyuncu nedeniyle takım dengesi hakkında genel sonuç çıkarılmaz.
- Rescue: moving %47.06, accuracy %13.37, first shot .65s, geçiş 8.0138/100s, stuck .577/100s; 3/5 iki esir kurtarıldı, 2/5 hiç keşfedilmedi. İşleyen kurtarma rotaları korunmalı; başarısız seed 471001 ve 831031 ayrı araştırılmalı.
- BOT02 önceliği: TDM Heavy/Medic davranış churn'ü ve destek/hold dallarının sadeleşmesi; botlara yeni bir global agresiflik ağacı ekleme. Bomb stuck ve görev sonucu BOT04/BOT06'da ayrı ele alınır; mevcut görev koruması BOT02'de kaldırılmaz. Isabet ve nişan süreleri ayarlanmaz; RPM/cooldown/ammo kuralları korunur. BOT03'te ateş fırsatı oranı ve hareketli temas kalitesi, BOT05'te sınıf farkları. BOT01 referansı tamamlandı; ilk A/B eşikleri öneri (onay ve aday çalışması bekler): TDM geçiş/100s en az %20 azalmalı (<=23.93312), Heavy geçiş en az %25 azalma (<=37.566225), Medic non-mission idle proxy <=%16.2; lane-contact ateş oranı en az baseline eksi 2 puan, first-shot median artışı <=.05s. Bomb/rescue görev başarıları baseline'dan kötüleşmemeli (plant >=4/5, rescue >=3/5), stuck artmamalı; gerçek görüş/fizik/ammo kuralları sabit. 5 seed küçük örnek olduğundan eşikler otomatik kabul değil inceleme kapısıdır; doğrulama seed'leri ve insan oyunu ayrı gerekir.
- Sınırlar: hızlandırılmış .05s adım, sessiz, pasif insan, sabit 11 bot, gerçek donanım FPS veya kullanıcı kalitesi ölçülmedi. Harita ve mod birlikte değişti. Hareket etmeyen süre doğrudan kötü karar değildir (nişan, savunma, reload, drone). BOT01 tamamlandı, BOT02 tasarım önceliği hazır, AGENTS.md gereği üretim AI değişikliği açık izin bekliyor. C paketi hâlâ bekliyor. index.html değiştirilmedi, main merge yok.


### BOT02-A — Salt okunur uygulama tasarımı
- BOT01-B tamam. V344 L15925–15944 ve L17842–17884: Medic hasta seçimi hp<75, mesafe<20 ve hasta sadakati puanına bağlı, abilityCooldown'a bağlı değil. Doğrudan ulaşılabilir hastaya <=2.5 mesafede speed=0; medkit yalnız cooldown<=0 iken deploy ediliyor, sonra 14s cooldown. Dolayısıyla faydalı heal bekleme ile gereksiz bekleme ayrılmalı; %20.25 idle proxy'nin tamamını bu nedene atfetme. L14650–14683 medkit ömrü 18s; aktif medkit çevresindeki gerçek iyileşme de korunmalı. Öneri: mevcut medkit işini sürdür veya gerçekten yeni medkit kullanılabilecek hastayı seç; yeni tedavi yapamayacaksa mevcut ilerleme/araştırma yolu devam etsin. Heal miktarı, mesafesi, cooldown ve hasta HP sınırı değişmez.
- Heavy: L17369–17400 directCombat ateş hattı+mag/reserve kontrolü; hat yok ve HP<52 ise retreat. L16967–16975 baskı varken heavy/sniper için sınıf özel cover koşulu. L16584–16606 kind değişiminde yerel recovery reset; geçişlerin gerçek kökeni henüz transition-pair örnekleriyle ayrıştırılmadı. Öneri: görünür hedef kaybolmadığı sürece kısa ve geçici hat kaybına karşı mevcut temas planını koru; gerçek engel, mühimmat tükenmesi ve gerekli geri çekilme için mevcut güvenli yol; gereksiz cover yeniden seçimlerini azalt. Kendi başına cooldown, nişan veya isabet artırma yok. TDM ilk aday kapsamı; bomba/rescue görevleri ayrı aşamada.
- BOT02-1 Heavy temas sürekliliği, BOT02-2 Medic destek uygunluğu, BOT02-3 eşdeğer/redundant directCombat/opening/followThrough kararlarının kontrollü sadeleşmesi, BOT02-4 aynı BOT01 seed/roster/harness ile A/B. Önerilen küçük izolasyon testleri: geçici vs kalıcı ateş hattı kaybı; canlı hedef değişimi; şarjör/rezerv yok; ciddi yaralanma; medic cooldown aktif ve gerçek iyileşme sürüyor vs bitmiş; yeni hasta, erişilemez hasta; objective role korunması; gerçek LOS/ally lane/reload kontrolleri. Sonuç ölçüleri BOT01-B eşiklerine göre. Karar kodunu değiştirme yetkisi açıkça verilene kadar bu yalnız tasarım; yeni aday, test edilmiş değişiklik veya BOT02 kabulü yok.
- V344 HTML blob 969432fb88c61b824ee6836df40006a64cdd3065 değişmedi. AGENTS.md AI kilidi aynen. PR68 aynı, main merge yok.


### V345 / BOT02-1–2 — İlk izinli sadeleştirme adayı
- Proje sahibi açıkça "Botları geliştirmeye izin veriyorum." dedi. AGENTS.md BOT-KISS kapsamında güncellendi. V344 referansı değişmez. İlk aday yalnız TDM; bomb/rescue ve diğer sınıfların ilgili davranışları korunur. C paketi (#8/#9) bekler.
- Heavy: gerçek directCombat kontrolü aynen çalışır. Aynı görünür hedefte son gerçek açık hattan itibaren en fazla .65 s, HP>=52, mevcut mühimmat varken temas kararı korunur. Hedef değişimi, mühimmat yokluğu, yaralanma veya süre dolumu grace'i bitirir. Gerçek fireLaneClear, aim, reaction, cooldown, mühimmat ve dost hattı değişmez. .65 s, mevcut .38 s lane recovery başlangıcına fırsat vermek için seçildi; A/B ile değerlendirilecek.
- Medic: TDM'de abilityCooldown>0 ise yeni hasta seçmez; aktif dost medkit bir sonraki healTick'e yetişebiliyor ve mevcut foMedkitReachable kontrolü geçiyorsa ikinci paket için aynı hastaya gitmez. Mevcut medkit bağımsız çalışır; heal, 18 s ömür, 14 s cooldown, mesafe ve HP değerleri aynı. Bırakılan destek rotası eski hasta düğümüne gidiyorsa mevcut patrol goal'a A* yolu yeniden kurulur. Diğer sınıflar ve modlar etkilenmez.
- Yerel syntax PASS; 114 izole kontrol (60 Heavy, 30 Medic, 24 rota guard). Beş BOT02 blok çıkarılıp tek const/let dönüşümü geri alındığında V344 byte-for-byte. Game blob 86b5837a60a1072ed66d45e2c26af428503f627d. Tarihsel kaynak eşlemesi yalnız bu blokları geri alır; aday tam kaynakla 15 maç testine girer. BOT02-3 tekrar eden kararların sadeleşmesi, BOT02-4 A/B sonuç kabulü açık. Önceki CI ve gerçek oyuncu kabulü henüz tamamlanmadı. PR #68 aynı, main merge yok.


### V346 / BOT02-3 — Geçici temas kaybında karar sürekliliği (aday, kabul edilmedi)
- V345 15/15 doğal maç teknik olarak tamamlandı ancak A/B kalite kapısı **REVIEW_REQUIRED**: TDM geçiş 38.8139 (eşik <=23.93312), Heavy geçiş 38.5287 (eşik <=37.566225), TDM takılma .1567 (eşik <=.1186). Testler PASS gibi gösterilemez. V33 fixture'da 'matchState is not defined' test ortamı eksikliği vardı; yalnız fixture'a BOT02'nin kullandığı inert mode/medkit bağlamı eklendi.
- Yeni salt okunur QA enstrümantasyonu davranış geçişlerini `eski>yeni` eşleşmesiyle sınıf/seed bazında sayıyor; hareket, hedef seçimi ve RNG değiştirilmedi.
- Üretim adayı sadece TDM'de, aynı son görülen temas <=0.65 s önce kaybolmuşsa, önceki plan ENGAGE ise, aynı kattaki **son gözlemlenen** hedef pozisyonu yürünebilir ve >1.35 m uzaklıktaysa CONTACT_HOLD içinde gereksiz durmak yerine önceki ENGAGE hareket niyetini koruyor (3.1 hız). Görünmeyen hedefin güncel pozisyonu kullanılmıyor; gerçek gözlem olmadan atış yok, gerçek LOS/dost hat/aim/ammo/fireTimer değişmedi. Bomb/rescue ve diğer fizik/nişan değerleri korunuyor.
- FO_BOT02 etiketinin kaldırılması V344 byte-for-byte kaynak özdeşliği kontrollerince doğrulanabilir; senaryo testlerine 24 ek guard durumu eklendi. V346 aday oyun blob `946878ef7331f3c6eef13a49c84ddbb7b718e7f6`, commit `96c5db73df0da0fa7b5bba5605d75d228db2c140`. A/B 15 maç ve CI sonuçları henüz kabul edilmedi; eski eşikler asla gevşetilmeyecek. Gerileyen aday geri alınacak. Main merge yok, PR #68 draft korunuyor.


### BOT02 kontrollü geri alma / 27 Kasım 2026 — güncel, önceki V346 adayı geçersiz
- Proje sahibi son V346 görsel-temas-kaybı hareket kuralını kaldırmamızı ve orijinal BOT-KISS planında kalmamızı istedi. `FO_BOT02_BEGIN short-reacquisition` kaldırıldı. **V346 kısa temas arama mekanizması aktif değildir**; bu belge içindeki tarihsel V346 paragrafı yalnız geçmişi gösterir.
- V345 Medic cooldown/covered/route adayları da kullanıcıya uygun kararlılığı sağlamayan ölçümler nedeniyle kontrol deneyi olarak kaldırıldı; Medic seçimi ve rotası V344'e birebir döndürüldü. Heavy-only BOT02 adayı korunuyor; V345 15/15 maç testi kalite kabulü geçememişti. Bu değişim henüz nihai performans iyileşmesi olarak iddia edilmez.
- Güncel oyun blob: `4a5d2ec9c9016b61ebc17abbfe3d3cd8469318ab`; yalnız `heavy-helper`, `heavy-commit` BOT02 tag'leri var. İkisi kaldırılıp directCombat `const` geri alınırsa V344 HTML tam eşleşir. 60 Heavy ve 30 orijinal Medic izole senaryo, V33 27 regresyon, JS parse 3/3 PASS. 15 maçlık V344 A/B kalite kapısı **açık**; CI sonuçlanmadan BOT02 kabul edilmez, BOT03'e geçilmez.
- QA transition pair enstrümantasyonu korunmuştur. Ayrıntılı kararlar ve eski ölçümler: [BOT02_CONTROLLED_ROLLBACK_2026-11-27_TR.md](bot-kiss/BOT02_CONTROLLED_ROLLBACK_2026-11-27_TR.md). `main` ve PR #68 merge durumu değiştirilmedi.


### V347 / BOT02 — Karar tekrarlarını güvenli sadeleştirme
- BOT-KISS sıra/izin: BOT02 devam; BOT03 agresiflik katmanı başlamadı. Kullanıcının reddettiği V346 kısa-temas hareketi ve V345 Medic yeniden yönlendirmeleri kaldırılmış durumda. Heavy-only temas eklentisi izole deney olarak devam ediyor.
- V347 oyun commit `740886d3d4ae6cf70c1670add4b01274e743c765`; index blob `5ebd89aec73be13e9988c094becf3385f1cd6725`. `directCombat` zaten seçiliyken `openingPriority` / `followThrough` tekrar değerlendirilmez. Eski seçilmiş `holdContact`/flank sonucu korunur. Yeni state, cooldown, hedef bilgisi, RNG veya isabet kuralı eklenmedi.
- Güncel `scripts/check-bot02.mjs` 60 Heavy + 30 V344 Medic + 64 doğrudan karar parity = **154/154** PASS. V344 tam kaynak tekrar kurulumu PASS; V54, V83–86 izole tarihsel regresyonlar ve inline JS 3/3 PASS. GitHub syntax CI `45969832365` PASS (önceki kod başı; yeni baş sonrası yeniden kontrol ayrı).
- Kalite kapısı **açık**: BOT02 doğal 15 maç A/B ve kararsız karar geçiş çiftleri; hedefler V344 ile aynı kalır, gerileyen aday geri alınır. Bu kod sadeleştirmesi tek başına oyun kalitesi/performans iyileşmesi olarak kabul edilmedi. Durum raporu: `docs/bot-kiss/BOT02_CONTROLLED_ROLLBACK_2026-11-27_TR.md`. Main merge yapılmadı.

### V348 / BOT02 — KISS: mevcut baskı değerlendirmesi tekrarlarının temizliği ve A→B→A telemetrisi
- V347 tek kaynak karar mantığı korunur. Bot baskı hesabı aynı tick içindeki üç mevcut kullanımdan ikisinde daha önce hesaplanmış saf `pressure` ile değiştirilir. Yeni bot davranışı ya da atış kuralı eklenmez.
- Test-only A→B→A ≤1 s salınımı; görünür hedef, yakın geçmişte kayıp, ses, görev, diğer bağlamlar; 60. saniye karşılaştırma snapshot bağımsız kopyaları; aynı seed/roster A/B raporu. V344 referansı ve önceki kalite eşikleri korunur. CI 15 maç sonuçlanmadan bu sürüm bot davranışı açısından kabul edilmez.
- Ayrıntılar: [BOT02 kontrollü rapor](bot-kiss/BOT02_CONTROLLED_ROLLBACK_2026-11-27_TR.md). Ana dal değiştirilmedi. Kullanıcının istemediği V346 kısa görüş-kaybı hareketi ve reddedilen Medic eklentileri yoktur.


### V349 / BOT02 — Navigasyon state reset nedeni ölçümü
- 15 maçlık kalite raporu GitHub kuyruğunda; kaynak değiştirmek yerine mevcut V54 plan değişimlerinin `routeProgress`, `stuckTimer`, `unstuckTarget`, `passageStepTarget` sıfırlama sayısını **test-only** sınıf/mod bazında sayıyoruz. Üretim `index.html` V348 ile byte-for-byte aynı.
- `navResetPairs` ve A→B→A salınım telemetrisi birlikte incelenecek; karar salınımının sıkışma yarattığı ancak bu kanıtla tespit edilebilecek. Testler ve rapor: `docs/bot-kiss/BOT02_CONTROLLED_ROLLBACK_2026-11-27_TR.md`. BOT03 bekliyor, main dokunulmadı.


### V350 / BOT02 — Kararlı ilerleme, saldırgan temas, ayrı görev önceliği
- Gerçek V349 15 maç sonucu açıklandı: 15/15 maç PASS ama BOT02 kalite REVIEW_REQUIRED. TDM ADVANCE↔SUPPORT 5236 geçiş, 4937 hızlı salınım. Heavy ve Assault'ta da görülen bu olay sıradan manga formasyonunun yanlış SUPPORT karar türüne bağlanmasından.
- V350 yalnız manga formasyonunu ADVANCE olarak ele alır; gerçek Medic desteği ayrı, düşmanla temas ENGAGE ve bomba/esir MISSION daha yüksek öncelikli. Formasyon konumu/hızı, savaş veya nişan kuralları değişmez. Hedef sahte sayım azaltmak değil, davranış geçişinin sıfırladığı gerçek hareket ilerlemesini korumaktır.
- Yeni 80 manga koşulu + 5 savaş/görev önceliği testi. V344 byte-for-byte restore guard korunur. A/B beklenir, gerileme kabul edilmez. Main dokunulmadı.


### V351 / BOT02 — Gerçek stuck'ta formasyon terk etme ve Medic cooldown hareketi
- V350 15 doğal maç tamamlandı ama kalite RED: Heavy/Assault/Medic stuck yükseldi, Medic boşta daha uzun kaldı. Buna karşın karar salınımı ve Heavy karar geçişlerinde büyük azalma var.
- V351: Formasyon hedefi ilerlemeyi gerçekten durdurup stuck recovery tetiklerse, geçerli mevcut taktik rota tercih edilir; normalde manga ADVANCE korunur. Medic kit hazır değilken hastanın yanında beklemek yerine mevcut rota/göreve katılır, kitin bitmesine 1.5 sn kala gerekirse hastaya yaklaşır. Bomba/esir görev planı ve tüm normal silah ateş şartları aynı. Kod yalnız kontrollü BOT02 dalında.
- Kalite kapısı değişmedi, yeni V351 15 maç A/B beklenir. Kullanıcının reddettiği V346 kısa görüş kaybı takibi geri getirilmedi.

