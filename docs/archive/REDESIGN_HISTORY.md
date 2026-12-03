# Hata düzeltmeleri ve REDESIGN geçmişi

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/CRITICAL_01_03_FIX_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/CRITICAL_01_03_FIX_TR.md)

# Kritik hata 01–03 düzeltme kaydı

Temel: V292 denetim commit 1269666da6978da3b1e8b8ab1a2140224a426532; oyun kodu düzeltme bf5bd1febe22aacdcf0a6feb046f71d6498c9ef5. Kullanıcının açık ilk üç hata talimatıyla mevcut art/v292-crouch-transition dalı ve PR #68 kullanıldı; yeni dal yok.

1. Maç ve kurulmuş bomba sayaçları görünür aktif oyun sırasında gerçek geçen süreyi kullanır. Sekme görünürlük geçişinde eski süre atlanır. Duraklatma koşulu korunur. 5/10/15/20/30/60/144 FPS sentetik 10 saniye ve bomba sayacı doğrulaması başarılı. **Kısmi çözüm:** fizik, oyuncu animasyonu, etkileşim ilerlemesi ve AI simülasyon adımı hâlâ mevcut 0.05 saniye sınırını kullanır. Tam düşük-FPS simülasyon telafisi bot tick/zamanlamasını etkileyebileceğinden yapılmadı.
2. El bombası hareketi ve başlangıç ofseti mevcut harita katı kutularına karşı süpürülmüş yarıçapla kontrol edilir; duvar, tavan ve döşeme temasları, çoklu temas sınırı ve başlangıç örtüşmesi ele alındı. Açık alan yerçekimi ve önceki zemin sekmesi korunuyor. Bomba fırlatma kararları ve AI fonksiyonları değişmedi; ortak fizik değişikliği oyuncu ve bot bombalarının çarpışma sonuçlarını doğal olarak etkiler. Gerçek üç harita tarayıcı testi açık.
3. Dört ekipman türünde (bomba, roket, medkit, mayın) sahip olunan geometri ve özel materyaller yok edilirken veya yeni maç temizliğinde dispose edilir. Ortak silah materyallerine dokunulmaz. Tek seferlik temizleme, yinelenen geometri/materyal koruması. 1000 sahte kaynak yaşam döngüsü testi başarılı; gerçek GPU bellek/FPS ölçümü açık.

Test: tests/critical_01_03_regression.cjs doğrudan güncel kaydedilmiş kaynakta çalıştırıldı: 63/63 kontrol, 1000 mock temizleme. Inline JS parse başarılı. Eski bomba modu testi yalnız açık clockDt bağlantı ifadesi için güncellendi; eski davranış iddiaları silinmedi. check.yml yeni kontrolü çalıştırır. PR CI ve gerçek WebGL/FPS henüz doğrulanmadı. updateBots, updatePlayer ve RNG çağrı sayısı karşılaştırıldı; AI karar kodu, taktik zamanlayıcılar ve tick çağrısı sabit.

Durum: 01 kısmi, 02 ve 03 kodlandı ve sayısal test geçti; gerçek oyun kabulü bekliyor. Hata 04–10 değiştirilmedi. Ana dal birleştirmesi yapılmadı.


---

## Kaynak: [docs/CRITICAL_01_04_06_FIX_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/CRITICAL_01_04_06_FIX_TR.md)

# Kritik hata 01 / 04–06 düzeltme kaydı

Temel 45f8cd20b76c2ee6c90c0a3c19920d2f36dd75c6; oyun kodu c2263c0b02e6897432abab28ca2a724dea92ace6. Kullanıcı talimatıyla mevcut V292 dalı / PR #68 kullanıldı. Yeni dal yok.

- 01: Aktif görünür maçta gerçek geçen süre, en fazla .05 s simülasyon adımlarına bölünür. Bir render karesinde en fazla 10 alt adım/.5 s işlenir; kalan süre bir sonraki kareye borç olarak aktarılır, atılmaz. Maç, bomba, fizik, oyuncu, drone, bot ve VFX aynı alt adımda ilerler. Duraklatma/görünürlük geçişinde borç iptal edilir, arka plan zamanı simüle edilmez. Sürekli aşırı düşük FPS'de (.5 s/kare kapasitesi aşılırsa) simülasyon gerçek zamanın gerisinde kalabilir; bu performans garantisi değildir. Bot AI karar ve parametreleri değişmedi; düşük FPS'deki çağrı sayısı doğal olarak artar, sonuçlar eski yavaşlayan simülasyonla birebir aynı olmak zorunda değildir.
- 04: Roket için önceki/sonraki poz arasında en yakın katı yüzey teması, yer ve harita sınırı bulunur. Patlama yüzeyin giriş tarafında .005 birim güvenli ofsetle oluşur. Namlu başlangıç ofseti de kontrol edilir. Doğrudan hedef temas önceliği, hasar ve yarıçapı yeniden tasarlanmadı.
- 05: Kovan aşağı inerken gerçek kat döşemelerinin üst yüzeyi ve rampalar sorgulanır. Zemin altı nesne bir üst kata sıçratılmaz. Bu yalnız görsel kovan fiziğidir; duvar yatay teması bu madde kapsamında değiştirilmedi.
- 06: Oyuncu ve bot medkit iyileşmesi mevcut 2.5 yarıçap ve +10 HP kuralıyla birlikte katı engel kontrolüne bağlanır; duvar/döşeme iyileştirmeyi engeller. Botun medkit seçimi/kararı değiştirilmedi; ortak ekipman sonucu değişir.

Doğrudan güncel kaynak üzerinde 2891/2891 yeni regresyon ve önceki 63/63 kontrol (1000 sahte kaynak döngüsü dahil) başarılı. Önceki paket GitHub CI 45723503435 başarılı. Yeni CI kapsamı tests/critical_01_04_06_regression.cjs ile genişletildi; güncel CI ve gerçek WebGL/FPS henüz doğrulanmadı. Inline JS parse başarılı; updateBots/updatePlayer fonksiyonları birebir aynı; Math.random çağrı sayısı 87 olarak sabit. Yeni kodun dışındaki kaynak, düzenleme tersine çevrilerek birebir doğrulandı. Ana dal değişmedi; 7–10 numaralı hatalar değiştirilmedi.


---

## Kaynak: [docs/CRITICAL_07_10_FIX_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/CRITICAL_07_10_FIX_TR.md)

# Kritik hata 07–10 düzeltme kaydı

Temel: 4903738a217a4114479247cb37b4112d94aa20fc. Oyun kodu commit 79d951bbda06463e644abd6fc23fcd0666ce038f. Mevcut V292 dalı / PR #68, yeni dal yok.

- 07: Skor tablosu açılırken basılı girişler temizlenir. Açık skor tablosu fare ateşi, bakış, silah değiştirme ve mobil oyun girişlerini bloke eder. UI tıklaması pointer lock dışındayken oyun alanı tıklaması olarak kabul edilmez. TAB ve ESC/P akışı korunur; skor tablosu normal maçta maçı durdurmaz.
- 08: Yeniden doğuşta eski ateş bekleme, şarjör, sürgü, bıçak, hareket, nişan, recoil ve geçici animasyon değerleri başlangıç değerlerine döner; sınıf/skor/ölüm istatistikleri korunur. Kamera hemen doğuş pozuna ve normal görüş açısına alınır. Hasar/namlu flaşı ve giriş durumları temizlenir.
- 09: Mobil sınıf düğmesi doğrudan mevcut openClassMenu işlevine bağlandı; duraklatma, kontrol temizliği ve tek can modu kısıtı masaüstüyle aynı. Menü tasarımı değiştirilmedi.
- 10: Ateş, bakış, hareket ve drone irtifa kontrolünde dokunma kimliği ve touchcancel yönetimi. İki irtifa yönü birbirinden bağımsız; birlikte basılırsa nötr, birisi bırakılırsa diğerinin girdisi korunur. Odak kaybı, sekme gizlenmesi, ölüm ve duraklatmada girişler sıfırlanır. Menü açıkken mobil oyun komutları bloke edilir.

Test: tests/critical_07_10_regression.cjs güncel oyun kaynaklarından çıkarılan gerçek işlev/olay işleyicileri ve DOM adaptörüyle 101/101 başarılı. Inline JS parse başarılı. updateBots ve updatePlayer birebir aynı; Math.random çağrısı sayısı 87/87; 23 açık düzenleme geri alınarak geri kalan kaynak birebir doğrulandı. Önceki 01/04–06 paketi CI 45725551897 başarılı, 63 ve 2891 kontrol de bu koşuda geçti. 07–10 yeni GitHub CI ve gerçek mobil/tarayıcı/WebGL kabulü ayrıca doğrulanmalı. Tüm 10 hata kod düzeyinde ele alındı; 01 için aşırı düşük FPS kapasite sınırı ve gerçek FPS ölçümü açık. Ana dal değiştirilmedi; bot AI kararları değişmedi.


---

## Kaynak: [docs/FO_REDESIGN01_TEAM_CONSISTENCY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_REDESIGN01_TEAM_CONSISTENCY_TR.md)

# FRONT OPERATION — REDESIGN01 / RD-033 ve RD-014

Taban: MİLİS10 d2c9621387cec635cffc31fbe45d14e2bb848a5f, 28 Kasım 2026. Ana dal ve mevcut BOT-KISS adayı birleştirilmedi. Ayrı düzeltme dalı; canlı oyun/cihaz kabulü açık.

## Birinci geçiş
- RD-033: oyuncunun ölümünde puan ve eleme bildirimi sabit kırmızı/mavi yerine gerçek hasar sahibi ve kurban takımını kullanır. Üç mevcut çağrı gerçek takım bilgisini iletir. Mevcut kendine hasar istisnası, bot kill metriği ve mod galibiyet kuralları korunur. Eski çağrı imzası için takım bilgisi bot kaydından, yoksa mevcut düşman-hasar sözleşmesine göre karşı takımdan türetilir.
- RD-014: bomba canlı sayacı insanı gerçek takımına ve canlılık durumuna göre ekler; bot ve görev kuralları değişmez.

## İkinci geçiş ve doğrulama
- 36 izole ölüm/puan/eleme senaryosu (iki taraf, üç mod, normal ve alan hasarı, kendine hasar, gecikmiş sahiplik), 64 HUD senaryosu, 1 inline JavaScript parse PASS (aynı kaynak fonksiyonları ve sahte DOM ile). Altı hedefli değişiklik tersine çevrildiğinde kaynak birebir eski haline döner. Test: node scripts/check-redesign01.mjs.
- Canlı Chromium maçları ve mevcut tüm regresyonlar bu tur çalıştırılmadı. Bot kararları, haritalar, görsel modeller, istatistikler, hasar miktarı ve görev kuralları değiştirilmedi. RD-033 ve RD-014 kod adayı hazır; kullanıcı kabulü ve bütünleşik sürüm testi bekler. RD-049, RD-047 ve RD-041 açık. Diğer 54 RD kaydı silinmedi; kaynak denetim raporu ayrı tutulur.


---

## Kaynak: [docs/FO_REDESIGN02_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_REDESIGN02_TR.md)

# REDESIGN02 — RD-049 / RD-047 / RD-041 / RD-013

Taban: REDESIGN01 90f0274ecf3f791acc267af5890ad1ce4132aaf7, MİLİS10 çizgisi. REDESIGN01 GitHub syntax PASS 46185490729. Ayrı düzeltme dalı; ana dal, bot adayı, silah/harita görselleri ve hasar değişmedi.

## Birinci geçiş
- RD-049: ölüm maçında sınıf seçimi sonraki normal doğuş için sıraya alınır. Aynı sınıfı onaylamak stok doldurmaz; ölü oyuncunun menü onayı erken respawn yapmaz. Yeni maç kendi seçimiyle başlar ve eski bekleyen sınıf temizlenir. Menü bunu açıkça bildirir. Kullanıcı tercihi olmayan tasarım kararı: canlı sınıf değişimi yerine sonraki doğuş; alternatif yaşam boyunca ortak stok takibi gereksiz karmaşıklık getirirdi.
- RD-047: tabanda zaten bulunan mapSwitchPending B/Escape/P koruması muhafaza edilir. B ve sınıf onay düğmesi aynı izin/işlem yolunu kullanır; yalnız gerçek duraklatılmış ölüm maçı sınıf menüsü onaylanabilir. Yeni maç düğmesi ayrı akışta kalır.
- RD-041: F316 ekipman sunumu ana HUD'un gerçek factionSlots sonucunu paylaşır; eski yardımcı imzası test uyumluluğu için korunur. M67/Molotof ve Carl Gustaf/RPG-7 durumları gerçek envanterden gelir. Drone metni korunur.
- RD-013: mobil bomba/esir görevinde mevcut F basılı tutma eylemine bağımsız dokunmatik giriş eklenir; ölüm maçı/drone/ölü durumda görünmez. Touchend/touchcancel ve mevcut input reset temizler. Mevcut takım, konum, süre, hareket ve görüş koşulları aynı. Birden çok parmak ve klavye aynı eylemi birbirini silmeden kullanabilir. Görev HUD metinleri (RD-012/RD-034) ayrı açık kalır.

## İkinci geçiş
{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1}; REDESIGN01 yeniden {"deaths":36,"hud":64,"parsed":1}. Kaynak tersine çevrildiğinde önceki sürümle birebir. İzole kaynak fonksiyonu testleri ve sözdizimi geçer; gerçek tarayıcı, mobil cihaz ve tam maç kabulü yapılmadı. RD-047'nin tabandaki önceden mevcut guard'ı yeni düzeltme diye sayılmadı; ortak onay yolu yeni. Bot davranışı ve mekanikler korunur; yalnız sınıf değişim zamanlaması bilinçli tasarım kararıdır. Sonraki RD-012/034/037/035 iletişim paketi önerilir.


---

## Kaynak: [docs/FO_REDESIGN03_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_REDESIGN03_TR.md)

# REDESIGN03 — RD-012 / RD-034 / RD-037 / RD-035

Taban REDESIGN02 a3f7d2d9815823f666cb97f98d6108ad59843e49. Önceki CI 46186082953 FAIL: V87 tek canlı mod koruma ifadesini bekliyordu; eski erken çıkış geri getirildi, test gevşetilmedi. Gerçek CI yeniden doğrulaması açık.

- RD-012: simülasyondaki ikinci HUD yazıcıları kaldırıldı; G320/G324 moda göre tek metin sahibi. Takım, canlılık, görev evresi ve dokunmatik kontrol bağlamı mevcut alanda gösterilir. Keşfedilmemiş esir verisi gösterilmez. Görev mekanikleri değişmez.
- RD-034: mevcut dokunmatik UI ile aynı primary coarse pointer seçimi; dürbün, drone ve hedef etiketi platform dilini kullanır. Hibrit cihazlarda birincil işaretçi esas alınır.
- RD-037: tek canlı modlarda PC sınıf kısayolu ve mobil sınıf düğmesi gizlenir, mobil düğme ayrıca disabled. Ölüm maçına dönüşte geri gelir. Var olan pause düğmesi ve klavye guard korunur.
- RD-035: mevcut drone görüş taraması aynı puanlama ile merkez adayı seçer; yalnız uygun adayda eylem ipucu, diğerinde GÖRÜLDÜ. Gerçek işaretleme kuralları ve bot çağrıları değişmedi. Başarılı geri bildirim aynı görünür adayda 900ms korunur. 80ms mevcut tarama aralığında aday değişebilir; gerçek tuş eylemi yeniden kontrol eder. Mevcut görüş/merkez kontrolü karede korunur.

İkinci geçiş: {"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1}, eski iki test {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1}}. Altı denge kuralı: tek metin sahibi, yeni panel yok; mevcut mekanik ve keşif korunur; tek taramada merkez adayı, eski gerçek eylem değişmez. Ters değişikliklerle eski kaynak birebir. Bu testler izole, gerçek WebGL/cihaz/oyuncu deneyimi değil. Botlar, harita, silah modelleri ve hasar değerleri korunur. Ana dal değiştirilmez. Sonraki RD-009, RD-026, RD-027, RD-050 veya diğer kanıtlı maddeler.


---

## Kaynak: [docs/FO_REDESIGN04_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_REDESIGN04_TR.md)

# REDESIGN04 — RD-009 / RD-026 / RD-027 / RD-050

Taban REDESIGN03 be3050ae08dbe192dca1a533b728b6d5c302e925. REDESIGN03 genel GitHub CI 46186548254 PASS. Kaynak denetim maddelerine göre sınırlı uygulama; gerçek cihaz/oyuncu kabulü açık.

- RD-009: eski görünen üs, bölge, konteyner ve geçici ölüm etiketi temizlendi. Takım yönleri ve iç kod adları korunur.
- RD-026: Marien depo, Tersane gerçek girilebilir dört kapalı hacim (ölçek uygulanır), Cezaevi kanatları ve bağlantı iç mekânlarının kat/yükseklik kontrolü; oyuncu ve drone dinleme konumu. Basit hacimler, mevcut reverb geçişi kullanılır; AI işitmesi, ses kaynağı ve harita değişmez. Hacimler yaklaşık; geçiş, işitsel kalite ve gerçek FPS ölçülmedi.
- RD-027: uygun ve ilerlemesi olan mevcut aktör kesilmez; boşta veya kesilmiş görevde önceki oyuncu önceliği sürer. Aktör/bölge değişiminde eski sıfırlama kuralları aynen. Takım ilerlemesi HUD'da gösterilir. Kullanıcı özel olarak seçmediği için bu alternatif tercih edildi: otomatik ilerleme aktarımı yok. Bot karar kodu değişmez fakat ortak görev sahipliği değişimi maç akışını etkileyebilir, doğal maç karşılaştırması gerekli.
- RD-050: yalnız mevcut sanal zemin efektinin geometrisi oyun alanı ölçeğiyle eşleştirildi. Hasar, görüş, yükseklik, süre ve diğer oyun kuralları birebir aynı. Dairesel gösterge engelleri tam modellemez; görsel kabul ve duvar kenarı incelemesi açık.

İkinci geçiş: {"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1}; önceki paketler {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1}}. Hedefli değişiklikler tersine çevrildiğinde kaynak birebir; alan etkisi simülasyonu byte-identical. Ana dal ve ayrı BOT02 dalı değiştirilmedi. Gerçek WebGL/cihaz/maç testi yapılmadı. Sonraki adımlar için bu paket kabul kapısında kalır.


---

## Kaynak: [docs/FO_REDESIGN05_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_REDESIGN05_TR.md)

# REDESIGN05 — RD-036 / RD-038 / RD-040 / RD-046

Taban REDESIGN04 1eefb047afad1bc92bcbe2c2953971c093a148b6; önceki genel CI 46187085787 PASS. Denetim dosyası bu dört maddeyi tasarım/algı hipotezi olarak sınıflıyor; canlı kabul açık.

- RD-036: ortak kritik can uyarısı, yalnız mevcut 4. slot gerçek medkit ve elde mevcut adet varsa MEDKIT HAZIR. Başka sınıfa var olmayan ekipman önerilmez, dost tedavi bilgisi sızdırılmaz. Eşik ve heal mekanikleri korunur.
- RD-038: skor ve eleme akışında sabit takım renkleri, radarda göreli dost mavi/rakip kırmızı korunur; daire/kare ayrımı ve kısa radar açıklaması, skor başlığında BİZ etiketi. Radar görünürlük koşulları ve işaretli hedef geometrisi korunur. Renk/şekil ayrımının oyuncu algısı ölçülmedi.
- RD-040: mevcut skor kartı içinde görev modlarında görev metni ve süre daha büyük, eleme sayıları daha küçük ve ikincil. Ölüm maçı orijinal ölçeğe döner, can/mermi/paneller gizlenmez. 520px altı CSS sınırı. Yerleşim ve mobil taşma gerçek tarayıcıda ölçülmedi.
- RD-046: boş slot 4 numarası ve yerleşim korunur, tekrar eden metin yerine sessiz çizgi; sınıf menüsü önizlemesi de sadeleştirilir. Gerçek slot seçimi ve envanter kuralları değişmez.

İkinci geçiş: {"healthCases":150,"teamCases":20,"priorityCases":11,"slotCases":9,"parsed":1}, önceki dört paket {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1},"4":{"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1}}; hedefli değişiklikler geri alındığında byte-identical. Genel CI içine yeni test eklendi. Kararlar: renkleri koru, şekil ve kısa açıklama kullan; mevcut HUD'ı küçült/büyüt, yeni panel yok; boş yuvayı gizlemek yerine sabit tut. Fiziksel cihaz, gerçek oyun, WebGL ekran görüntüsü ve kullanıcı kabulü yok. Ana dal, bot kararları, silah/harita görselleri ve oyun dengesi korunur.


---

## Kaynak: [docs/FO_REDESIGN06_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_REDESIGN06_TR.md)

# REDESIGN06 — on maddelik paket

Taban REDESIGN05 499084e6482f6b8c1d42a3a78fcf41f610578355; CI 46187370679 PASS. RD-051 bu tur açık bırakıldı: takım drone istihbarat zamanını değiştirmek bot davranışına dolaylı etki edebilir. Yerine RD-022 alındı. Dokuz kod/sunum müdahalesi ve bir mevcut koruma denetimi. Önceki denetim kaydındaki hipotezler gerçek oyuncu kabulü sayılmaz.

- RD-030: mevcut şarjör göstergesinde ilerleme yüzdesi ve 850ms iptal bildirimi, yalnız görsel; zaman ve aktarım değişmedi.
- RD-010: mod ve takıma göre mevcut takım kartında kısa görev etiketi.
- RD-020: maç sonunda önceki mod, takım ve sınıf seçili; aynı mod/takım TEKRAR OYNA, değiştirilirse YENİ MAÇ BAŞLAT. Zorunlu seri ve takım değişimi yok.
- RD-015: görev sonucu özeti ve kurtarılan esir sayısı önce, gerçek eleme/ölüm sonra; kişisel katkı uydurulmaz.
- RD-016: mevcut sınıf açıklamasında mod bağlamı, yeni yetenek veya denge kararı yok.
- RD-019: yeni maç önizlemesinde mevcut sabit 5 bot sınıf sırasından başlangıç takım bileşimi (seçilen rol sayısı). Kadro ve bot kararları değişmez.
- RD-029: drone kullanıldıktan sonra tek canlı modlarda BU TUR TÜKENDİ, ölüm maçında YENİ CANDA HAZIR; menüde mevcut hak bilgisi. Hak, süre, işaretleme ve bot sistemi aynı.
- RD-022: kritik candaki oyuncu yakın etkin dost tedavi ekipmanına erişebilir/engel veya kat farkı bağlamını mevcut uyarıda görür. Mevcut gerçek erişim fonksiyonu kullanılır; tedavi kuralı ve görsel efekt aynı.
- RD-052: harici betik, WebGL veya başlangıç hatasında bağımsız inline stil ile görünür hata ve tekrar dene, deploy devre dışı. CDN bağımlılığı kaldırılmadı, çevrimdışı destek ve gerçek zayıf ağ testi açık.
- RD-044: mevcut 127.0.0.1 QA sınırı aynen korundu; normal host/file, localhost ve taklit hostname için erişim kontrol edildi. Dağıtımda kaynak kodu gizlenmiş değildir; ayrı üretim paketleme kararı açık.

İkinci geçiş: {"rd030":32,"rd010":6,"rd020":72,"rd015":54,"rd016":15,"rd019":15,"rd029":3,"rd022":128,"rd052":5,"rd044":5,"parsed":1}, eski beş paket {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1},"4":{"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1},"5":{"healthCases":150,"teamCases":20,"priorityCases":11,"slotCases":9,"parsed":1}}. Geri dönüş birebir. Yeni test genel CI listesine eklendi. Gerçek tarayıcı, mobil, performans, zayıf ağ ve canlı maç kabulü açık. Kullanıcı adına alınan kararlar: 850ms bildirim, menü metinleri, mevcut seçimle tekrar, ortak arayüzde kısa etiketler; bot kararları, haritalar ve silah modelleri değiştirilmedi. Ana dal korunur.


---

## Kaynak: [docs/FO_REDESIGN07_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_REDESIGN07_TR.md)

# REDESIGN07 — RD-011 / 017 / 018 / 023 / 024 / 025 / 031 / 042 / 045 / 053

Taban REDESIGN06 416612f62bf22552f166556688a65e79be5e08db; genel CI 46187738529 PASS. Yedi sunum müdahalesi, iki ölçüm altyapısı, bir bağımlılık denetimi. Nihai kabul yok.

- RD-011: eskort görseli mevcut zemin yüksekliği ve kısa görüş kontrolü; güvenli ofset yoksa taşıyıcıya dön. Mekanik koordinat, düşen esirin zemin semantiği ve kat kuralı aynı. Merdiven/duvar/düşürme canlı testi açık.
- RD-017: radar yakın rakip ve uzaktaki ateş olayı ayrımı, drone son gözlem izi kalan süresine göre solar; görünürlük koşulları aynı.
- RD-018: Cezaevi'nde mevcut görünür karakter, drone ve işaretlerde göreli yükseklik +/−; 2.4 eşik, kesin kat sınıflaması değil.
- RD-023: mevcut takım ekipman farklarının kısa sınıf önizleme etiketi; denge ve roller aynı, eş koşullu deneyim ölçülmedi.
- RD-024: mevcut takip HUD'ında sınıf adı; kamera ve özgürlük aynı.
- RD-025: dayanıklılık başlığında takla durumu; mekanik ve denge aynı, canlı karşılaştırma açık.
- RD-031: yalnız yerel QA anlık kaydında gerçek animate adımlarının canlı/doğuş/izleme/drone/görev süresi ve ilk HP/eleme/ölüm/görev değişimi proxy'si, tekrar maç beklemesi. İlk temas veya duyguyu doğrudan ölçmez. Maç verisi henüz yok.
- RD-042: on normal sınıf donanımında Claymore yok; yerleştirme, aktif liste, kategori ve model bağımlılıkları var. Silinmedi; ölü kod veya FPS kazancı iddia edilmez.
- RD-045: yalnız kişisel eleme banner'ı tek canlı modlarda 1100ms; diğer 1650ms, isabet/ses/killfeed korunur. Dikkat testi açık.
- RD-053: yerel QA'da harita önbelleği nesne/mesh/collider/ramp ve renderer.info.memory geometri/doku sayısı; VRAM baytı değil. Önbellek ve kaynak sahipliği değişmedi, gerçek cihaz ölçümü açık.

İkinci geçiş {"rd011":25,"rd017":5,"rd018":36,"rd023":10,"rd024":30,"rd025":64,"rd031":8,"rd042":15,"rd045":6,"rd053":3,"parsed":1}; önceki paketler {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1},"4":{"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1},"5":{"healthCases":150,"teamCases":20,"priorityCases":11,"slotCases":9,"parsed":1},"6":{"rd030":32,"rd010":6,"rd020":72,"rd015":54,"rd016":15,"rd019":15,"rd029":3,"rd022":128,"rd052":5,"rd044":5,"parsed":1}}. Ters değişikliklerle kaynak birebir. Yeni test genel CI'ya eklendi. Tercihler: güvenli görsel ofset, göreli yükseklik, kısa banner, yerel telemetri. Gerçek WebGL/cihaz/maç kabulü yok; bot kararları, harita yapısı, silah modelleri, fizik ve denge korunur. Ana dal değiştirilmedi.


---

## Kaynak: [docs/FO_REDESIGN08_FINAL_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_REDESIGN08_FINAL_TR.md)

# FRONT OPERATION — REDESIGN08 / nihai denetim kapsamı

Taban REDESIGN07 9e235f248611ce8c3cab90273a0d15e233179855; CI 46188440070 PASS. Main 0e6adc6b8b58f657c39c77cdc17296c85c1f012f ve MİLİS10 d2c9621387cec635cffc31fbe45d14e2bb848a5f kontrol edildi. REDESIGN01–07 zinciri doğrulandı. Ayrı BOT02 adayının birleştirilmesi doğrulanmadı; main değiştirilmedi. 56 kayıt, 56 doğrulanmış hata değildir. Aşağıdaki 18 kayıt önceki 38 kayda ek olarak ele alındı; nihai kullanıcı/yayın kabulü açık.

| RD | Son işlem | Kalan kabul / karar |
|---|---|---|
|001|Mevcut 6v6, 5 sınıf, 3 mod, iki taraf korunur; anlaşılır yakın çatışma hipotezi.|Kimlik yönü kullanıcı onayı.|
|002|Mevcut sınıf eşdeğerliği, ekipman ve görev farkları; RD-010/023 sunumu var.|Eş koşullu insan deneyimi.|
|003|Tarihsel V350 15/15 kalite kabulü değil. BOT02 dalı entegrasyonu doğrulanmadı; bot karar kodu korunur.|Güncel doğal maç karşılaştırması, BOT-KISS ayrı.|
|004|Dört Tersane geçidi ve A/B hedefi korunur; tarayıcı testinde bağlantılar kaydedilecek.|Güzergâh süre/risk/ödül ve insan tercihi.|
|005|MİLİS10 silah modelleri/istatistikleri korunur; önceki görsel testler referans.|Tüm silahların ses, ADS, hareket, isabet, oyuncu değerlendirmesi.|
|006|RD-010/012/013/034/037/040 adayları 12 senaryo matrisine alındı.|İlk kullanıcı, mobil taşma, yoğun maç.|
|007|PC + emüle dokunmatik, 3 mod x 2 taraf tarayıcı matrisi eklendi.|Gerçek cihaz FPS, ısınma ve uzun maç.|
|008|Main, MİLİS10, kümülatif dal sabit SHA kayıtları.|BOT02 entegrasyonu ve yayın kararı.|
|021|İki esirin tek odada rastgele A/B olması kontrol olarak kalır.|Ayrı oda alternatifi yetki ve doğal maç gerektirir.|
|028|Farklı kazanma kuralları kaynak eşitlik denetimi.|Canlı sonuç kabulü.|
|032|Geometri/üçgen ve çizim çağrısı tarayıcı örnekleme.|Görüntü kalite karşılaştırması, gerçek cihaz.|
|039|İsabet, ses, killfeed ve headshot/kill ayrımı korunur.|Algı testi.|
|043|Deneysel rig opt-in korunur; default legacy kontrolü.|Rig A/B görüntü ve cihaz ölçümü.|
|048|Mevcut üç mod/beş sınıf; zorunlu yeni özellik yok.|Yeni kapsam yalnız açık yetki.|
|051|Radar işaret saati simülasyon dt; pause/gizli sekmede ilerlemez; solma ve başarı metni aynı saat.|Gerçek tarayıcı duraklatma ve doğal maç.|
|054|DPR üst sınırı 2 korunur; emüle render ölçümü.|Gerçek cihaz olmadan kalite azaltma yok.|
|055|Render restore ve paylaşım sözleşmeleri korunur.|Gerçek poz, uzun geçiş.|
|056|Teknik, tarayıcı emülasyonu, donanım ve insan kabulü ayrılır.|Son ikisi açık. |

RD-051: işaretlerin kalan süresi oyun durdurulduğunda dondurulur; oyuncu tarafından ayrıca belirtilmeyen tercih. Spot süresi, takım limiti, canlılık ve reportTeamVisualSighting çağrıları aynı; bot bellek/karar saati değişmez, LED gerçek zamanlı kalır. Önceki kaynak ters değişiklikle birebir. 9 korunan blok byte-identical. Yeni izole test {"clocks":39,"contracts":17,"parsed":1}; önceki {"1":{"deaths":36,"hud":64,"parsed":1},"2":{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1},"3":{"objectives":128,"controls":8,"classCases":6,"spot":24,"parsed":1},"4":{"names":6,"acoustics":44,"objectives":221,"visual":1,"parsed":1},"5":{"healthCases":150,"teamCases":20,"priorityCases":11,"slotCases":9,"parsed":1},"6":{"rd030":32,"rd010":6,"rd020":72,"rd015":54,"rd016":15,"rd019":15,"rd029":3,"rd022":128,"rd052":5,"rd044":5,"parsed":1},"7":{"rd011":25,"rd017":5,"rd018":36,"rd023":10,"rd024":30,"rd025":64,"rd031":8,"rd042":15,"rd045":6,"rd053":3,"parsed":1}}. Tarayıcı matrisi ayrı workflow; test hook yalnız servis edilen kopyada, üretim index'ine eklenmedi. Three yerel sabit sürümle servis edilir; Tailwind ağ bağımlılığı devam eder. Matris gerçek yükleme, 6v6, HUD, pause saati, render, cache ve örnek görüntüler; henüz çalıştırma sonucu yok. Yazılımsal WebGL gerçek donanım FPS veya kullanıcı kabulü değildir.

56/56 kayıt ele alınmıştır. Önceki 38 içinde ölçüm/araştırma kayıtları da var; bütün maddeler çözülmüş sayılmaz. Ana dal ve ayrı BOT02 değiştirilmedi. Canlı oyun, fiziksel cihaz, kullanıcı kabulü ve entegrasyon açık. Başarısız testler düzeltilmeden yayın veya merge yapılmaz.
