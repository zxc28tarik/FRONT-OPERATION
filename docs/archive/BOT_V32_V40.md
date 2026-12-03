# Bot geliştirme geçmişi — V32–V40 ve araştırma planları

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/BOT_AI_CLASS_PHASE_POLICY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_CLASS_PHASE_POLICY_TR.md)

# FRONT OPERATION — Sınıf, silah ve maç durumuna göre davranış
**Kullanıcı kararı (24 Kasım 2026):** Bu konu ayrı ve ileriye ertelenen tek bir paket değil, bundan sonraki her bot geliştirme adımının yatay gereksinimidir. Gereken sınıf/silah/maç durumu farkı ilgili yeni adımın içinde uygulanır. V67 ve öncesinde tamamlanan adımlara ait eksikler mevcut ileri paketlerin ardından toplu geriye dönük denetimde ele alınır. Kritik regresyonlar bu ertelemenin dışındadır.

## Karar girdileri ve öncelik
Mevcut sınıf + fiilen kullanılan silah (ana/yan silah, şarjör durumu) + takım ve maç evresi + gözlenen tehdit + sağlık + ulaşılabilir oyun içi konum + mevcut görev. Sınıf tercihi esnektir, zorunlu rol değildir. Acil tehlike ve maçın geçerli görevi sınıf eğilimine üstün gelebilir; mevcut görünürlük, dost hattı, tepki/nişan ve fizik kuralları her zaman korunur. Yeni silah/sınıf/harita veya hasar ayarı yok.
 
| Sınıf | Saldırı eğilimi | Savunma eğilimi |
|---|---|---|
| Taarruz / HK416 | Öncü, uygun oyun içi orta mesafe | Alan kontrolü, gerektiğinde destek |
| Medic / MP7 | Öncüyü takip, mevcut iyileştirme işlevi | Takım desteği, yakın bölge |
| Mühendis / MP7 | Keşif, uygun durumda görev operatörü adayı | Dar oyun içi alanlar, uygun durumda çözme adayı |
| Keskin nişancı / MRAD ve yan silah | Uzaktan destek; aktif silaha göre karar | Uygun görüş noktası; yakın temasta mevcut yan silah davranışı |
| Ağır / Minimi | Destek, hareket/ateş disiplini | Alan tutma, mevcut destek yetenekleri |

Bomba modu: saldırı öncesi (ilerleme), saldırı sonrası (koruma), savunma öncesi (alan kontrolü), savunma sonrası (geri alma/çözme) ayrı bağlamlardır. Marien'de bomba evreleri uygulanmaz. Görev operatörü seçiminde uygunluk, süre, mesafe, sağlık ve tehdit sınıf tercihinden önce gelir; hiçbir sınıf göreve tek başına yetkili değildir.

## İleri paketler
| Sürüm | Paket | İçine eklenecek sınıf/bağlam gereksinimi |
|---|---|---|
| V68 | Şarjör ve yeniden doldurma, ateş disiplini | Fiili silah kapasitesi/atış biçimi ve temas/görev durumu; güvenli oyun içi fırsat; sınıfın rolünü koru |
| V69 | Takım koordinasyonu ve alan paylaşımı | Sınıf rolleri, saldırı/savunma evreleri, eksik sınıflara esnek görev devri, görev operatörünün korunması |
| V70 | Oyun içi görev/evre tutarlılığı | V69 ile örtüşmeyen yeni eksikler; dört bomba bağlamı, zaman ve görev geçişleri |
| V71 | Geriye dönük denetim ve düzeltme | V54–V67 algı, hareket, rota, siper, pozisyon ve görev seçimlerindeki sınıf/evre boşluklarını toplu incele; gerekli olanları düzelt |
| V72 | Bütünleşik doğrulama | Sınıf × maç evresi × fiili silah senaryoları, uzun maçlar ve insan oynanış kontrolü |

Numaralar geçici planlama sırasıdır; yeni ihtiyaçlar ilgili pakete alınır, sırf sınıf farkı eklemek için yapay davranış oluşturulmaz. V68/V69 mevcut sırası korunur. V70–V72 önerilen sonraki paketlerdir; kullanıcının ayrıca onayladığı kesin sürüm numaraları değildir.

## Her adımın kontrol kapısı
- İlgili davranışta sınıf, aktif silah veya maç evresi anlamlı fark yaratıyor mu? Evetse kod + senaryo testi; hayırsa gerekçe.
- Aynı sınıf farklı evrelerde, farklı sınıflar aynı evrede, yan silah ve eksik sınıf senaryoları; geçerli görüş ve görev kuralları.
- Genel regresyon ve uzun maçlarda isabet, tıkanma, hedef tutarlılığı, takım yayılımı, doğal bomba kurulumu/çözme; teknik PASS kalite garantisi değildir.
- Önceki aşamaların kapsamı kendiliğinden genişletilmez. V64 isabet ve Tersane sıkışma uyarıları, V66/V67 henüz açık doğrulamalar takip edilir.
- Bu belge karar ve plan kaydıdır; oyun kodu bu commit ile değişmez.


---

## Kaynak: [docs/BOT_AI_CS_INSPIRED_V54_V63_ROADMAP_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_CS_INSPIRED_V54_V63_ROADMAP_TR.md)

# FRONT OPERATION — CS referanslı bot zekâsı yol haritası (V54–V63)

**Karar tarihi:** 24 Kasım 2026
**Durum:** Kullanıcı onaylı geliştirme yönü; V54 henüz başlamadı.
**Ana hedef:** Counter-Strike 1.6 / Condition Zero botlarının okunabilir, amaçlı ve tutarlı oyun içi davranışlarına yaklaşmak. Daha yüksek isabet tek başına zekâ değildir. Quake III yardımcı navigasyon ve hareket referansıdır. CS2'nin kapalı kaynak uygulaması hakkında doğrulanmamış iddialarda bulunulmaz.

## Başlangıç ve korunacak kurallar
- V53 geliştirme dalı: ai/v52-coherent-movement, PR #13; kod referansı de6ee3aa2960c8b57aa0f5dd659432d1d9377f71. Ana dalda birleştirilmiş varsayılmaz. V54 öncesi CI ve gerçek tarayıcı sonuçlarını tekrar kontrol et.
- Marien ve Tersane haritaları, modeller, silahlar, hasar/atış hızı, sınıf yetenekleri, HUD ve menü değişmeyecek; ayrıca istenirse ayrı değişiklik olarak ele alınacak.
- Her 5 bot doğuşunda 3 normal, 2 zor; her 15. doğuşta bir normalin yerine uzman. Üç zorlukta da orta nişan oturtma süresi 0,34 s. Zorluk algı/karar ve isabet parametreleriyle kontrollü değişir; anında nişan veya gizli bilgi yok.
- Botlar oyuncu ve diğer botları aynı görüş ve engel kurallarıyla değerlendirir; duvar arkasındaki canlı koordinatlara erişmez. Ses yalnızca yaklaşık konum verir.
- Bomba modunda tek can, mevcut kurma/çözme kuralları ve seyirci sistemi korunur.
- Kodlar kendi JS mimarimizde özgün uygulanır; kaynak koddan kavram öğrenilir, lisansı doğrulamadan üçüncü taraf kodu kopyalanmaz.

## Mimari hedef
Algı ve gözlem hafızası → takım/görev kararı → davranış seçici → hareket ve bakış istekleri → navigasyon/yerel kaçınma → tek fizik uygulaması ve animasyon. Ateş izni doğrulanmış görüş, gerçek silah yönü, tepki/nişan süresi ve dost hattından bağımsız biçimde hesaplanır. Her karede tek hareket sahibi ve tek bakış sahibi olur. Davranış giriş/çıkışı, öncelik, asgari süre ve kesilme koşulları açıkça tanımlanır. Planlar her karede yeniden seçilmez; geçişler olay ve süre temellidir.

## Aşamalar
| Sürüm | Paket | Kabul ölçütü |
|---|---|---|
| V54 | Bağımsız davranış yönetimi | DEVRIYE, İLERLE, BEKLE, ÇATIŞ, SİPER, GERİ ÇEKİL, ARAŞTIR, DESTEK ve GÖREV durumlarının tek sahibi; geçiş ve öncelik testi; eski döngü aşamalı ayrılır. |
| V55 | Bakış ve dönüş | Öncelikli süreli bakış isteği; açı ivmesi/sönümleme; görünür hedef varken devriye bakışı geçersiz; görsel namlu doğrulaması ve 0,34 s oturma korunur. |
| V56 | Doğal hareket | Yürüme/koşma/durma/yana adım ayrı hareket kipleri; duruşa geçerken hız kontrollü; koşu ve animasyon gerçek yer değiştirmeye bağlı. |
| V57 | Navigasyon ve yerel kaçınma | Mevcut A* grafiği korunarak yol takibi, dönüş öngörüsü, tıkanma çözümü, takım arkadaşına yol verme ve yeniden planlama ayrılır. Geçersiz rota ve sürekli tekrar engellenir. |
| V58 | Haritaya özgü kontrol noktaları | Her iki haritada oyun içi navigasyon grafiğine uygun köşe/bekleme/bakış noktaları; duvar arkasından görme yok; harita geometrisi değişmez. |
| V59 | Doğal çatışma | Sürekli sağ-sol döngüsü yerine sabit durma ve duruma bağlı hareket; siperden çıkıp dönme; hedef kaybında kısa tutarlı bekleme; gerçek görüş olmadan hasar yok. |
| V60 | Takım koordinasyonu | Roller ve rota paylaşımı; gereksiz kümelenme ve karşılıklı engelleme azalır; sınıf destek işlevleri korunur. |
| V61 | Bomba modu | Görev kararları çatışma ve rota alt sistemlerinden ayrılır; geçerli görev, sabit atama, görev bitişi ve tek can regresyonları. |
| V62 | Kişilik ve zorluk | Normal/zor/uzman dağılımı ve orta nişan korunarak tutarlılık, karar süreleri ve hareket eğilimleri ayrıştırılır; adil ve ölçülü. |
| V63 | Uzun maç ve ince ayar | Gerçek Chromium/WebGL testi, sabit senaryo testleri, her iki haritada tekrar eden uzun maçlar, ölçüm karşılaştırması ve kullanıcı oynanış onayı. |

## Kalite kapıları (her sürüm)
1. Önce önceki commit ve test durumunu doğrula; yeni paket dar kapsamlı fakat tamamlanmış iş üretir.
2. Sözdizimi ve mevcut regresyonlar; yeni davranış için tekrarlanabilir testler.
3. Gerçek Chromium/WebGL çalıştır; özellikle botların görüşü, hareketi, siper ve görev rotaları gözlenir. Başarılı statik test gerçek oynanış başarısı sayılmaz.
4. Ölç: saniye başına yön değişimi, karar geçişi, durma sonrası kayma, geçersiz rota, tıkanma kurtarma, hedef kaybı, yanlış yöne ateş, dost hattı, görev ilerlemesi, bot isabet ve ölüm oranları. V53 baz ölçümü yoksa önce topla; eşik ve hedefleri baz veriye göre belirle.
5. Harita/silah/sınıf/menu regresyonlarını koru. Hata varsa sonraki aşamaya geçmeden düzelt. Test edilemeyenleri açıkça belirt; PASS uydurma.
6. Her paketi GitHub'da kaydet, ilgili PR ve commit bildir; mümkünse kullanıcının doğrudan açabileceği güncel bağımsız HTML sun. Dosya indirme engelinde kaynak bağlantısını gerçek yerel dosya olarak tanıtma.

## Referanslar
- ReGameDLL_CS bot kaynakları (yeniden oluşturulmuş CS 1.6 oyun sunucusu kodu): https://github.com/rehlds/ReGameDLL_CS/tree/master/regamedll/dlls/bot
- Durum yönetimi: https://github.com/rehlds/ReGameDLL_CS/blob/master/regamedll/dlls/bot/cs_bot_statemachine.cpp
- Bakış: https://github.com/rehlds/ReGameDLL_CS/blob/master/regamedll/dlls/bot/cs_bot_vision.cpp
- Yol takibi: https://github.com/rehlds/ReGameDLL_CS/blob/master/regamedll/dlls/bot/cs_bot_pathfind.cpp
- Oyun içi saldırı davranışları: https://github.com/rehlds/ReGameDLL_CS/blob/master/regamedll/dlls/bot/states/cs_bot_attack.cpp
- Quake III kaynakları: https://github.com/id-Software/Quake-III-Arena

## 24 Kasım 2026 — Yatay sınıf/silah/maç evresi gereksinimi
Kullanıcının yeni kararı uyarınca sonraki her ilgili pakette sınıf, aktif silah ve maç evresine uygun davranış uygulanır; geçmiş paketlere ait boşluklar ileri paketlerden sonra toplu denetlenir. Ayrıntılı ve güncel devam planı: [BOT_AI_CLASS_PHASE_POLICY_TR.md](BOT_AI_CLASS_PHASE_POLICY_TR.md). Bu ek, V54–V63 tarihsel planı silmez.


---

## Kaynak: [docs/BOT_AI_RESEARCH_AND_V35_V40_ROADMAP_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_RESEARCH_AND_V35_V40_ROADMAP_TR.md)

# FRONT OPERATION — FPS BOT ARAŞTIRMASI VE V35–V40 YOL HARİTASI
Tarih: 23 Kasım 2026
Durum: Tasarım önerisi; **kod uygulanmadı, zorluk seviyeleri henüz kalibre edilmedi**.
Temel sürüm: `ai/v34-squad-passage-cover` (6v6, 5 sınıf, tek HTML/Three.js).

## Araştırmadan alınan ilkeler
- F.E.A.R. (Jeff Orkin, GDC 2006): sınırlı ve anlaşılır durumlar + değişen koşullara göre yeniden planlama; engel çıkınca alternatif yol/ateş açısı arama.
- NVIDIA / Counter-Strike hareket araştırması (2024): insan benzeri takım hareketi, yalnızca kısa yola veya mekanik sola-sağa strafeye indirgenemez. Öğrenme tabanlı yöntem mümkün ancak ilk aşamada zorunlu değildir.
- Mafia III AI teknik açıklaması: nişan ve hedef seçimi ayrı; silah ateşi görme, dönüş, hazırlık süresi ve dost güvenlik kontrollerine uyar. Algılama mesafe, açı, hız, gövde görünürlüğü ve sese göre değişir.
- Recast/Detour ve ORCA: A* büyük ölçekli yol hedefini, local avoidance ise anlık yakın mesafe hareketini çözmeli.
- Game AI Pro / Unreal EQS: siper seçimi erişilebilirlik, korunma, mesafe, görünürlük, rol ve dolulukla puanlanmalı; sürekli karar değişimini önlemek için commitment/hysteresis kullanılmalı.
- Oyun zorluğu: botların hasarı/canı ve görünmeyen düşmana ilişkin bilgileri gizlice değiştirmek yerine tepki, isabet süreci, karar gecikmesi, koordinasyon ve konumsal baskı ayrı ayarlanmalı.

## Mevcut sürüm ve boşluk analizi
V34'te V32 hedef algısı/görüş/son görülen konum/50 düğümlü A*; V33 üst gövde nişan hizası/dost atış hattı/sıhhiye hedef kararlılığı; V34 dar geçit yol verme, takım rally navigasyonu, siper güncelleme bulunuyor.
Henüz bağımsız ve seçilebilir dört zorluk profilinin tek merkezde yönetimi, gerçek süreklilik gösteren nişan hata modeli, küçük takım planlarının koordinatör tarafından dağıtılması, animasyon destekli hareket ve ölçümlenmiş uzun oynanış kararlılığı bulunmuyor veya onaylı testle tamamlanmış değil.
**Özellikle:** Silahın isabet sonucu mevcut rastlantısal `hitChance` modeliyle belirleniyor; bunu tek adımda değiştirmeden önce mevcut denge için ölçüm yapılmalı.

## Mimari önerisi
```
SENSORS (görüş + duyulmuş olay + alınan hasar)
    → PERCEPTION MEMORY (gözlenen konum / güven / süre)
    → SQUAD INTENT (savun / iki koldan ilerle / baskı ateşi / geri çekil)
    → BOT ACTION UTILITY (ateş et / siper al / yeniden konumlan / destek ver)
    → NAVIGATION (A* + yönelim/hız + yakın kaçınma)
    → AIM & WEAPON (fiziksel dönüş, nişan hatası, dost hattı, silah dengesi)
    → ANIMATION (gerçek hız, koşu, çömelme, köşe bakışı)
```
Önerilen değerlendirme ritmi: üst seviye takım kararı 2–4 Hz, bireysel karar 4–8 Hz, algı ~8 Hz, hareket/çarpışma her fizik karesi. Sayılar ilk optimizasyon önerisidir; gerçek FPS profili ölçülmelidir.

## Zorluk profilleri: ilk test aralıkları
| Değişken | Kolay | Normal | Zor | Uzman |
|---|---|---|---|---|
| İlk tepki | 0.55–0.80 sn | 0.35–0.55 | 0.25–0.40 | 0.20–0.32 |
| Hedef oturtma | yavaş | orta | hızlı | çok hızlı |
| Hedef takibi | zayıf | orta | iyi | çok iyi |
| Taktik güncelleme | seyrek | normal | sık | sık |
| Takım koordinasyonu | düşük | orta | yüksek | yüksek |
| Can/hasar çarpanı | 1× | 1× | 1× | 1× |
Tüm kademelerde sıhhiye, çevre dolaşma ve dost ateş güvenliği gibi temel akıl korunur. Zorluk hesaplanırken yakın tehdit, görüş açısı, mesafe ve hareket hesaba katılır. Bu aralıklar *oyun tasarımı hipotezidir*; oyuncu testleriyle kalibre edilmelidir.

## Yürütme sırası / uygulama paketleri
### V35 — Tek merkezli BotSkillProfile
Reaksiyon, nişan dönüşü, taktik kararı, hedef takibi, dikkat ve işbirliği parametreleri tek yapıdan okunmalı. Zorlukların ayrı ayrı ayarlanabilmesi; eski silah balance ve V34 karar tutarlılığı korunmalı.

### V36 — Doğal hareket, engeller ve merdivenler
Dönüş açısı ve hızına bağlı ivmelenme/fren; hedefe yaklaşırken yavaşlama; gereksiz sağ-sol hareketini azaltma; dar kapıda sıra ve alternatif geçit; basamak/yükseklik kontrollü hareket; sıkışmayı ve ulaşılmayan noktaları kayda alan ölçüm. Mevcut 50 düğümlü grafikten başla, ancak yeni haritaların geometri yoğunluğu gerekirse navmesh/Recast JS fizibilitesi ayrıca ölçülmeli.

### V37 — Nişan ve ateş davranışı
Hedef yakalama süresi, açısal takip, sürekli ve zamana bağlı nişan hatası, ilk atış ve seri kontrolü; her zorlukta silahların RPM/damage değeri aynı. Nişan modelini geliştirirken hitChance doğrulama ve ekranda görünen tracer/gerçek hasarın uyumu korunmalı. Dost ateş hattı hem silah hem drone/suppress ateşine uygulanmalı.

### V38 — Takım kararları (6v6)
Takım koordinatörü olası hedeflerini takımların anlık gördüğü verilere göre seçsin. Kişi bazlı roller: 1–2 hücum, 1 baskı, 1 kanat, 1 destek; mevcut kadroya göre eksik rol atansın. Keskin nişancı arka hattı ve gözlem mesafesini korusun; sıhhiye yaralıyı siper yanında tedavi etsin; ağır sınıf koruma/baskı; drone operatörü güvenli noktadan keşif. Aynı hedefe bütün takımın yığılmasını engelle.

### V39 — Hafıza, ses ve okunabilir tepkiler
Silah sesi, ayak sesi, patlama gibi olaylar duyulabilir işaret olarak sisteme girsin; duyulan yerde otomatik kesin isabetli nişan değil, şüphe/araştırma oluşsun. Son görülen konum hafızası sürsün; görmediği düşman yer değiştirdiyse gerçek koordinata anlık dönmesin. Görünür küçük baş/üst gövde için farklı görünürlük hesabı ve uyarı animi/poz tepkisi.

### V40 — Simülasyon, telemetri ve kalibrasyon
Senaryo grupları: (1) kapı koridoru iki yön trafik, (2) 3v3 siper geçişi, (3) 6v6 10 dakika, (4) farklı katta dost/merdiven, (5) görüş kaybı/son bilinen nokta, (6) doktor yardımı, (7) drone ve anti-drone, (8) yeniden doğuş, (9) dört zorluk ve iki farklı oyuncu becerisi. Her deneme için: sıkışma sayısı, geçiş süresi, durduk yerde yön değiştirme, sipere varış süresi, görülmeden ateş, takım arkadaşı engeli, dost ateşi, DPS/TTK, kill-death ve bot saldırı dağılımı. Test hedefleri veri toplandıktan sonra belirlenmeli. Testler deterministik Node + gerçek Chromium/WebGL QA olmalı.

## Test ve değişiklik ilkeleri
- Var olan V32–V34 regresyonlarını ilk kapı olarak koru.
- Her pakette ayrı dal/test ve okunabilir mini QA raporu.
- Performans ve kalite, 12 botluk normal maçta ölçülsün.
- `main`e onaysız merge yok. V31 KISS menü, silah/asker çizimleri, drone 110 HP korunur.
- İlk yatırım: zorluk profili + nişan davranışı + ölçümler. Büyük ölçekli ML/training, yeni navmesh bağımlılığı ve çok ağır davranış ağacı hemen gerekli değil.

## Birincil araştırma kaynakları
- Jeff Orkin, GDC F.E.A.R. (2006): https://gdcvault.com/play/1013459/Three-States-and-a-Plan
- NVIDIA 2024 / CS movement: https://research.nvidia.com/publication/2024-09_learning-move-professional-counter-strike-players
- Mafia III enemy AI: https://www.gamedeveloper.com/design/open-world-enemy-ai-in-mafia-iii
- Epic AI Perception / BT / EQS: https://dev.epicgames.com/documentation/en-us/unreal-engine/artificial-intelligence-in-unreal-engine
- Recast: https://github.com/recastnavigation/recastnavigation
- ORCA: https://gamma-web.iacs.umd.edu/ORCA/
- Bot training/difficulty study: https://pmc.ncbi.nlm.nih.gov/articles/PMC8224404/
- Game AI Pro: https://www.gameaipro.com/


---

## Kaynak: [docs/BOT_AI_V32_CONSISTENCY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V32_CONSISTENCY_TR.md)

# FRONT OPERATION — V32 BOT davranış tutarlılığı

## Amaç
V31'deki onaylı beş sekmeli KISS arayüzünü, V9–V25'ten korunan asker/silah/harita model kalitesini ve mevcut savaş dengesini bozmadan BOT davranışlarını daha anlaşılır, adil ve kararlı hale getirmek.

## Uygulanan iyileştirmeler

1. **Görüş kaybı ve son görülen konum:** Görünür düşmanın anlık konumu yalnızca görüş koşulları sağlandığında kaydedilir. Görüş bozulduğunda hafızadaki son gözlenen konum sabit kalır; güncel düşman konumu sızdırılmaz.
2. **Görüş tutarlılığı:** BOT yalnızca tam taramada değil, iki tarama arasındaki takipte de görüş açısı/mesafe/görüş hattı koşullarını yeniden doğrular.
3. **Hedef kararlılığı:** Görülen eski hedef küçük skor farklarında korunur; yakın/ani tehdit mevcut hedef kilidini geçebilir. Hedef gerçekten değiştiğinde eski hedefe göre seçilmiş siper sıfırlanır.
4. **Takım istihbaratı ve oyun saati:** Görüldü raporları oyun içi saniyeye bağlıdır; duraklatma ekranındayken takım bilgisinin süresi akmaz. Maç yeniden başladığında istihbarat saati sıfırlanır.
5. **Sıkışma kurtarma:** Sıkışan asker artık rastgele konum sıçraması yapmaz. Önce 50 düğümlü A* üzerinde alternatif yol hesaplar, engel içinden geçmeyen kısa yan geçişi dener; dört sonuçsuz kurtarma döngüsünde taktik görevi yeniler. Engelli düğüm cezası 4,5 saniyeyle sınırlıdır.
6. **Gerçek yürüyüş animasyonu:** Adım temposu verilen hız komutundan değil, çarpışma çözümlendikten sonraki gerçek ilerlemeden alınır. Duvara yürüyüp yerinde ayak oynatma azaltılır.
7. **Araştırma/son konuma gitme:** Düşman görünmez olduğunda eski konuma dümdüz duvar üzerinden gitmek yerine A* geçiş noktaları kullanılır.
8. **Sıhhiye desteği:** Yaralı takım arkadaşına doğrudan erişim kapalıysa navigasyon yolu aranır. Medkit yakın ve görüş hattı açıkken bırakılır; duvar arkasına yakın görünerek destek verme engellenir.

## Korunan sınırlar
- BOT silah türleri, silah RPM/hasar ve rol dağılımı korunmuştur.
- Asker, silah, map, malzeme ve ortam grafikleri değiştirilmemiştir.
- V31 yatay sınıf sekmeleri, V29 duraklatma ve diğer HUD işlevleri korunmuştur.
- Geliştirmeler `ai/v32-bot-consistency` dalındadır; ana dala birleştirme yapılmamıştır.

## Otomatik doğrulama
Tek dosyada Node.js ile tekrar çalıştırılabilir:

```bash
node tests/bot_ai_v32_regression.cjs
```

15 kontrol: HTML içi JS sözdizimi, rastgele sıçramanın yokluğu, A* engel çevresi, yan geçiş yönü/engel reddi, duraklama saati ve TTL, son görülen hafıza, hedef değiştirme kararlılığı, yakın tehdit önceliği, siper sıfırlama, BOT'un düşman oyuncuyu görebilmesi ve dost ateşi hedef engeli.

## Gerçek tarayıcı kontrolü — henüz tamamlanmadı
Bunlar otomatik senaryoların yerine geçmez. Chromium/WebGL ile aşağıdakiler gözle kontrol edilmelidir:
- 6v6 oyunu açılışı; iki takımın birbirini ve oyuncuyu görüp çatışması
- Kapalı depo/konteyner arkasında görüşün kesilmesi; görüşten kaçana duvar arkasından doğrudan ateş edilmemesi
- Engelde takılan BOT'un ışınlanmadan çevresinden dolaşması; siper/merdiven geçişi
- Görüş kesilince son görülen noktaya navigasyonla yaklaşılması
- Yaralı dostun duvar arkasındayken medkit bırakılmaması; açık görüşte tedavi
- Drone kontrolü, oyuncu ölümü, BOT respawn ve duraklatma dönüşü davranışı

**Not:** Test scriptinin başarıyla çalışması, gerçek tarayıcıda oynanış testi yapıldığı anlamına gelmez.


---

## Kaynak: [docs/BOT_AI_V33_FIRE_DISCIPLINE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V33_FIRE_DISCIPLINE_TR.md)

# FRONT OPERATION — V33 Bot atış disiplini ve rol tutarlılığı

## Kapsam
Kaynak: `ai/v32-bot-consistency` (V31 KISS menüler, V25 görsel/oynanış iyileştirmeleri ve 6v6 ana döngü korunur).

V32 algılama/son görülen konum/A* kaçış/takım bilgisi iyileştirmelerinin üstüne, ateş kararlarının görsel hareketlerle çelişmesini ve yaralı destek hedefinin sürekli değişmesini azaltan iyileştirmeler getirildi.

## Gerçek kod değişiklikleri

1. **Dönüş bitmeden atış yok:** BOT, hedefe bakış açısını gerçek `upperYaw` yönünden kontrol ediyor. Yeni hedefe ani 90–180 derece dönüp ateş etmek yerine önce gövdesini hizalıyor. Eşik yaklaşık 0,34 radyan.
2. **Dost atış hattı kontrolü:** Atıcının gözü–hedef arasında canlı dost oyuncu veya asker bulunuyorsa ateş yapılmıyor. Koruma yatay yakınlık, öndeki mesafe ve düşey yükseklik kontrolleri içeriyor; başka kattaki/arkadaki dost gereksiz ateş engeli oluşturmuyor.
3. **Bloke atışta yan pozisyon:** 0,38 saniyeden uzun süren dost hattı tıkanmasında BOT, her iki yanda çarpışmasız 2,45 m'lik bir hareket yolu arıyor. Yeni noktada da dostun atış hattını kesmediğini doğruluyor. Yol yoksa ışınlanmıyor ve dostun üzerinden ateş etmiyor.
4. **Tüm atış kaynaklarına aynı kural:** Ana silah, düşman drone'a ateş ve takım arkadaşını korumak için atılan baskı ateşi aynı yön/hattı kısıtlamasına uyuyor. Yetenek kullanımı da rastgele ters yöne veya dost arasından başlamıyor.
5. **Sıhhiye hasta kararlılığı:** Sıhhiye, yakınlık ile yaralanma ağırlığını birlikte puanlıyor ve aktif hastasına küçük farklarda öncelik tanıyor. Hasta ölür veya iyileşirse öncelik bırakılıyor. Hasta değişince yolu tekrar değerlendiriyor.
6. **Yaşam döngüsü temizliği:** Atış hattı tıkanıklığı ve hasta hafızası başlangıçta/respawn'da sıfırlanıyor.

## Özellikle değiştirilmedi

- Hasar, atış hızı, silah türleri ve skor sistemi.
- Asker mesh/silah/harita görselleri.
- Kontroller, 5 sınıfın seçimi, V31 yatay KISS sınıf sekmeleri, HUD ve duraklatma.
- 6v6 oyun döngüsü, drone 110 HP ve V32 görüş kaybı hafızası.

## Doğrulama

```bash
node tests/bot_ai_v32_regression.cjs
node tests/bot_ai_v33_regression.cjs
node scripts/check-inline-js.mjs
node scripts/check-best-components.mjs
node scripts/check-soldier-scene.mjs
```

- V32 regresyon: **15/15** test senaryosu çalıştırıldı, geçti.
- V33 regresyon: **25/25** test senaryosu çalıştırıldı, geçti (oyun içi JS de derlendi).
- GitHub Actions `check.yml` dosyasına her iki BOT testi eklendi.
- Chromium/WebGL smoke testleri V33 dalı pushlarında otomatik tetiklenecek şekilde yapılandırıldı.

**Açık QA:** Gerçek oynanışta iki dostun aynı dar kapıyı kullanması, farklı yüksekliklerde çapraz ateş, drone, sıhhiye ve respawn sonrası 6v6 davranışlarının ekran görüntüsü/kayıtla doğrulanması gerekiyor. Otomatik birim/regresyon testlerinin geçmesi, gerçek WebGL tarayıcı kabul testinin tamamlandığı anlamına gelmez.

**Entegrasyon:** Kod `ai/v33-fire-lane-discipline` dalındadır. `main` dalına veya onaylı V31/V32 görsel referanslarına merge yapılmadı.


---

## Kaynak: [docs/BOT_AI_V34_SQUAD_PASSAGE_COVER_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V34_SQUAD_PASSAGE_COVER_TR.md)

# FRONT OPERATION — V34 takım hareketi, geçit yönetimi ve dinamik siper

## Başlangıç ve korunan özellikler
Başlangıç dalı: `ai/v33-fire-lane-discipline`. V33 ateş disiplini / sıhhiye kararları ve V32 görüş, son görülen pozisyon, A* ve destek sistemi korunur. V31 KISS 5 sekmeli menüler, V26/V25 asker çizimleri, silah özellikleri, harita, HUD, drone 110 HP ve mevcut maç kuralları değiştirilmedi.

## Yapılanlar

1. **Dar geçitte dost sıra düzeni:** Hedefe ilerlerken aynı katta ve önünde en fazla 3,1 m mesafede bir takım arkadaşı varsa, bot önce 1,5 m veya 2,1 m'lik çarpışmasız yan geçiş arar. Ara pozisyonlar ve bitiş noktaları gerçek harita çarpışmasına ve dost asker konumuna göre değerlendirilir.
2. **Bekleme ve karşıdan gelen trafik:** Geçit açılmıyorsa hız sıfırlanır; bu bekleme `stuckTimer` tarafından takılma olarak sayılmaz. Karşılıklı harekette bir botun sabit kimlik önceliği vardır; iki botun eşzamanlı birbirine yol vererek kilitlenmesi azaltılır. Oyuncunun geçiş önceliği korunur.
3. **Alternatif rota:** Aynı geçit 1,6 saniye boyunca tıkalı kalırsa, bot 2,3 saniye tekrar deneme sınırıyla engellenmiş düğümü dışlayan A* yolu arar. Boş veya uygun hedefe gitmeyen yol kullanılmaz; teleport yok.
4. **Kat ayrımı:** İtme/çarpışma kaçınma kuvvetleri artık başka katta bulunan asker veya oyuncu tarafından üretilmez.
5. **Takım lideri takibi:** Liderin yanındaki formasyon noktası doğrudan görülemiyorsa bot dümdüz duvara ilerlemez, A* ara noktaları kullanır. Aynı rota her kare yeniden hesaplanmaz; başarısız rotaya 1 saniye tekrar deneme gecikmesi uygulanır.
6. **Siper güncelliği:** Bot mevcut sipere kısa bir bağlılık süresi korur. Düşman son siper seçildiği noktadan anlamlı biçimde uzaklaşıp mevcut çömelme siperini açıkta bırakırsa, yeni erişilebilir siper seçer. Gizlenme hâlâ sağlanıyorsa eski siper korunur; boş/erişilemeyen alternatif reddedilir; 3,5 saniye taşınma soğuması uygulanır.
7. **Çatışma önceliği:** Yeni düşman görülürse, bot eski dostu geçme yan hareketini bırakır (ancak aktif sipere kaçış güzergâhını kesmez).
8. **Yaşam döngüsü:** Yeni davranış zamanlayıcıları ve niyetleri doğuş ve yeniden doğuş sırasında sıfırlanır.

## Kasıtlı sınırlar
- Silah hasarı, ateş hızı, yayılım ve sınıf dengesi değiştirilmedi.
- Yeni görünür HUD/menü öğesi eklenmedi; KISS korunur.
- Asker, yüz, silah veya çevre çizimine müdahale edilmedi.
- V32/V33 atış güvenliği, görüş hattı, son görülen düşman hafızası ve drone denetimi korunur.

## Tekrarlanabilir test
```bash
node tests/bot_ai_v32_regression.cjs
node tests/bot_ai_v33_regression.cjs
node tests/bot_ai_v34_regression.cjs
node scripts/check-inline-js.mjs
node scripts/check-best-components.mjs
node scripts/check-soldier-scene.mjs
```
- V32: **15/15** deterministik kontrol geçti.
- V33: **25/25** deterministik kontrol geçti.
- V34: **31/31** deterministik kontrol geçti.
- GitHub Actions üzerinde kaynak koruma ve gerçek Chromium/WebGL testleri de çalıştırılır; sonuç ayrıca Actions üzerinden değerlendirilmelidir.

## Gerçek oynanışta kalan gözlemler
Dar kapıda aynı anda üç takım askerinin hareketi; yukarı/aşağı kat geçişi; karşı yönlü askerlerin geçiş hakkı; düşman çevreleme sonrası eski siperi bırakma; uzakta kalan takım üyesinin A* ile lidere katılması; bot ölüm/respawn sonrasında geçit hafızasının sıfırlanması.

**Entegrasyon:** Geliştirmeler `ai/v34-squad-passage-cover` dalında; kullanıcı onayı olmadan `main` ile birleştirilmez.


---

## Kaynak: [docs/BOT_AI_V35_MIX_AND_MEDIUM_AIM_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V35_MIX_AND_MEDIUM_AIM_TR.md)

# FRONT OPERATION — V35 BOT ZORLUK DAĞILIMI
Tarih: 23.11.2026 | Geliştirme dalı: `ai/v35-difficulty-mix-medium-aim`
Temel: V34, 6v6, mevcut beş silah/asker sınıfı ve tüm HUD/karakter/silah iyileştirmeleri korunur.

## Kesinleşen oyun kuralı
- Her beş bot **doğuşunda** üç Normal + iki Zor.
- Her **15. doğuş**, temel sırada Normal olması gerekirken onun yerine **Uzman** olur. Yeni bot üretilmez, altıncı bir asker sınıfı açılmaz.
- 15 doğuşluk bir döngü toplamı: **8 Normal, 6 Zor, 1 Uzman**.
- Her zorluk seviyesinde hedefe nişan oturtma **orta hız**: 0,34 saniye. Bu, tepki süresi tamamlandıktan ve üst gövde hedefe hizalandıktan sonra başlayan tutarlı nişan bekleme süresidir. Ani dönüşlerde sıfırlanır.
- Zor ve Uzman botların avantajı: **daha kısa fark etme/tepki gecikmesi** ve **ölçülü isabet olasılığı**; can, hasar, silah hızı değişmez.
- Dağılım doğuş sırasıyla ve maç başlangıcında sıfırlanan sayaçla hesaplanır. **Respawn yeni doğuş sayılır**; dolayısıyla Uzman bot ilk maç doğuşlarındaki 11 bottan sonra, 15. toplam doğuşta görülebilir.
- Beş kişilik Mavi bot takımı ilk açılışta 3 Normal + 2 Zor. Kırmızı takımın ilk beş botu da 3 Normal + 2 Zor; altıncı kırmızı bot yeni beşli grubun ilk Normal üyesi olur. 6v6 takım boyutları değişmez.

## Teknik yapı
- `BOT_DIFFICULTY_SEQUENCE`: `normal, hard, normal, hard, normal`
- `chooseBotDifficultyForSpawn()`: her 15. doğuşta Uzman normalin yerini alır.
- `BOT_SKILL_PROFILES`: `reactionScale` Normal 1.18 / Zor 0.90 / Uzman 0.78; `accuracyScale` Normal 1.00 / Zor 1.12 / Uzman 1.23; tümü `aimSettleSec: 0.34`.
- `updateBotPerception()`: mevcut V32 dost/düşman algısı korunur; ilk hedef tepkisi profil çarpanını kullanır.
- `updateBots()`: ateş ve hücum/ağır sınıf yetenekleri için, görüş + üst gövde hizası + güvenli ateş hattı + nişan yerleşmesi beklenir.
- Zamanlayıcı yeniden doğuşta ve hedef kaybında sıfırlanır. Yeni HUD etiketi eklenmez.

## Güvenlik ve QA
Mevcut V32–V34 suite'leri ve onaylı asker/silah bileşen kontrolleri korunuyor. V35 deterministik testleri 90 ardışık doğuşta dağılım, 15. doğuşu, nişan beklemesini, reaksiyon/hasar sınırlarını ve respawn akışını doğrular.

Komutlar:
```bash
node tests/bot_ai_v32_regression.cjs
node tests/bot_ai_v33_regression.cjs
node tests/bot_ai_v34_regression.cjs
node tests/bot_ai_v35_regression.cjs
```

Sıradaki davranış iyileştirmelerinde Zor ve Uzman için görme, karar verme ve takım koordinasyonu ayrıca kalibre edilebilir, **nişan oturtma hızı orta kalacaktır**.

`main` dalına kullanıcı onayı olmadan merge yapılmaz.


---

## Kaynak: [docs/BOT_AI_V36_NATURAL_MOVEMENT_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V36_NATURAL_MOVEMENT_TR.md)

# FRONT OPERATION — V36 Doğal Bot Hareketi
Tarih: 23.11.2026
Başlangıç: `ai/v35-difficulty-mix-medium-aim`; bu doküman `ai/v36-natural-movement-steering` dalındaki gerçek değişiklikleri açıklar.

## Sabit kalan kararlar
- 6v6 oyunun tamamı ve beş mevcut asker sınıfı korunuyor.
- Her beş doğuş: **3 Normal + 2 Zor**. Her **15. doğuş** Normal'in yerini **Uzman** alıyor.
- Tüm botlarda **orta nişan oturtma süresi = 0,34 sn**.
- Silah istatistikleri, asker çizimleri, drone (110 HP), onaylı V31 KISS menüler, önceki V32–V35 taktik sistemleri korunuyor.

## Uygulanan V36 hareket iyileştirmeleri

### 1. İvmelenme, frenleme, ters yöne dönme
`computeBotSteeringVelocity()` botların arzu edilen yerel hızını ve önceki kareden taşınan gerçek hızını kontrollü birleştiriyor. Hız değişimine sınır uygulanır: normal hızlanma 12,5 m/s², yavaşlama 18 m/s², duruş/ters yön frenlemesi 22 m/s². Fiziksel adım sırasında maksimum zaman 0,08 saniyeye sınırlandırılır. Bunlar ilk ayar değerleridir; uzun oynanış testleriyle kalibre edilmeleri önerilir.

### 2. Hedefe kontrollü yaklaşma
Hedef noktaya çok yakınken hız `sqrt(2*a*distance)` yaklaşımıyla azalır. Mevcut A* güzergâhının ara düğümlerinde bu ek frenleme uygulanmaz; böylece botlar koridorun her düğümünde dur-kalk yapmaz. Siper, doktor yardımı ve takım formasyonu hareketi aynı yerel kontrollü hareketten geçer.

### 3. Sabit, yürünebilir çatışma yan adımları
`chooseBotCombatStrafeGoal()` botun 1,55–2,35 m yanal konuma geçişini harita geometri örnekleri ve aynı katta bulunan dost asker/oyuncu konumuyla kontrol eder. Uygun hedef bulunamazsa bot duvardan geçmeye çalışmak yerine bekleyebilir. Yan adım hedefi, her kare yeniden oluşturulmaz; hedefe yaklaşma, tehdit değişimi veya hareket zamanlayıcısı dolana kadar korunur.

### 4. Görüntü / fizik tutarlılığı
`resolveHorizontalCollision` sistemi aynen kullanılıyor. Çarpışma sonrası botun gerçekten kat ettiği mesafe ile istenen hız tutarsızsa eski hız belleği düzeltiliyor; böylece duvara bastırılıp sonra gereksiz fırlama riski azalır. Bacak yönü yeni hareket hız vektörüne bağlı. Yürüyüş başlayınca üst gövdenin boşta nefes alma pozisyonu sıfırlanıyor.

### 5. Yaşam döngüsü ve drone
Yeni botlar ve yeniden doğanlar yatay hareket hızını sıfırdan alır; eski çatışma yan adımı hafızasını taşımaz. Drone operatörü kontrol süresince yürüyüş hızını sıfırlar.

## Testler
Aşağıdaki regresyon testleri V36 üzerinde çalıştırıldı:
- V32: 15/15
- V33: 25/25
- V34: 31/31
- V35: 41/41
- V36: 30/30
**Toplam: 142/142** deterministik kontrol.

```bash
node tests/bot_ai_v32_regression.cjs
node tests/bot_ai_v33_regression.cjs
node tests/bot_ai_v34_regression.cjs
node tests/bot_ai_v35_regression.cjs
node tests/bot_ai_v36_regression.cjs
```

GitHub Actions iki ayrı hattı çalıştırır: onaylı bileşen/syntax/bot testleri ve gerçek Chromium/WebGL 6v6 arayüz/karakter testi. Bu dokümanda tarayıcı koşusu sonucu iddia edilmez; ilgili Actions çalışma sonucuna bakılmalıdır.

## Oyun içinde gözlenmesi gereken durumlar
- Dar kapıda üst üste gelen üç botun ani hareketleri;
- Siper düğümü çevresinde yavaşlamanın hedefe ulaşmayı engellememesi;
- Medic'in hareketsiz yaralıya ulaşması;
- Geniş alanda yan hareketin sık yön değiştiren robota dönüşmemesi;
- 10 dakikalık 6v6 turda sıkışma ve silah vuruş dengesinin bozulmaması.

Bu sürüm bir animasyon/silah/soldier model görsel revizyonu değildir. Temel oyun aynen kalır. Kullanıcı onayı olmadan `main`e merge yapılmaz.


---

## Kaynak: [docs/BOT_AI_V37_OBSERVED_TRACKING_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V37_OBSERVED_TRACKING_TR.md)

# FRONT OPERATION — V37 Görülen Hedef Takibi, Atış Geribildirimi ve Zorluk Koruma

Tarih: 23 Kasım 2026
Temel dal: `ai/v36-natural-movement-steering`
Yeni dal: `ai/v37-observed-target-tracking`

## Değişmeyen onaylı kararlar
- Oyun **6v6**, beş orijinal sınıf ve tek HTML/Three.js oynanışını korur.
- Her beş bot doğuşunda **3 Normal + 2 Zor**. Her **15. doğuşta** sıradaki Normal yerine 1 Uzman bulunur.
- Üç seviyenin de hedefe nişan oturtması **orta = 0,34 saniye**. Expert için instant aim veya ilave hasar yok.
- V31 sade menüler, silahlar ve sesler; V25/V26 asker modelleri; drone 110 HP; V32–V36 taktik, siper ve doğal hareket davranışları korunur.

## V37 uygulaması

### 1. Gözleme dayalı takip
`updateBotAimTracking(bot, observedEnemy, dt)`, yalnız `updateBotPerception` sonrasında **görüş hattı doğrulanmış `visibleEnemy.eye` anlık kopyalarını** kullanır. Hedef konumu yaklaşık 0,12 saniyelik aralıklarla örneklenir. Hareket hızı üstten 7 m/s ile sınırlanır; kısa maksimum 0,12 saniye ileri öngörü ve kontrollü interpolasyonla silah hedefe döner. Bu değerler oyun testleriyle kalibre edilebilecek ilk değerlerdir.

Görüş kaybı, hedef değişimi veya bot yeniden doğuşunda eski takip belleği sıfırlanır. Büyük gözlenmiş konum sıçraması (teleport/sahne geçişi) hız olarak yorumlanmaz; takip ve 0,34 saniyelik nişan oturtma yeniden başlar. Bu tasarım düşmanın duvar arkasındaki gerçek koordinatını takip etmekten kaçınır.

### 2. Görünen nişan ile hasarın tutarlılığı
Eski isabet hesabındaki **`classAcc * distFactor * targetEvasion`**, zorluk profili çarpanı ve sınıfa ait değişmeyen silah hasarı korunur. Yeni **takip hata çarpanı** (`trackingFactor`) en fazla %52 azaltma yapar. Çok hızlı yürüyerek ateş etme ve uzun seri için de mütevazı, sınırlı ceza vardır (`movementFactor >= 0.86`, `burstFactor >= 0.88`).

Başarılı bir atışın izi hedefe gider ve hasar uygulanır. Başarısız atışın izi hedefin yanından geçer; ekranın ortasından geçip hasarsız kalan bir mermi görüntüsü azaltılır. Görsel iz yerleşimi, hedefe ve botun o sıradaki gözlenen takip hatasına göre oluşturulur; izlerin hedefi sıfırdan bilmesine gerek duyulmaz.

### 3. Ateş disiplinini koruma
V33 `isBotFireLaneClear` dost ateş yolu kontrolü, `isBotAimAligned` yön kontrolü, V35 `isAimSettled` nişan kilidi ve V36 hareket fiziği olduğu gibi kullanılır. Nişan, görüş hattı, dost varlığı ve bekleme süresi uygunsuzsa bot ateş etmez. Drone hedefleri, keskin nişancı ve baskı ateşi için eski davranış korunur.

## Test
- V32: 15 PASS
- V33: 25 PASS
- V34: 31 PASS
- V35: 41 PASS
- V36: 30 PASS
- V37: 31 PASS
**Toplam: 173/173 deterministik regresyon kontrolü** (güncel kod üzerinde).

```bash
node tests/bot_ai_v32_regression.cjs
node tests/bot_ai_v33_regression.cjs
node tests/bot_ai_v34_regression.cjs
node tests/bot_ai_v35_regression.cjs
node tests/bot_ai_v36_regression.cjs
node tests/bot_ai_v37_regression.cjs
```

Ek olarak CI'da JS syntax, V5–V25 onaylı bileşen kontrolleri, asker görsel doğrulaması ve Chromium/WebGL 6v6 kabulü yürütülür. Gerçek maçta oyuncuya karşı adil isabet oranı ve uzun süreli davranışlar **oynanış gözlemi ile ayrıca kalibre edilmelidir**; yalnız deterministik test yeterli değildir.

## Sonraki öneri
V38: takım planı koordinasyonu (konum koruma, hücum/baskı/destek/kanat rolleri), ancak görünmeyen rakibi bilme, haksız zorluk veya menü kirliliği eklemeden. Önce V37'nin oyuncu başına TTK, bot isabeti ve 10 dakikalık maç hareketi ölçülmeli.

Kod V37 dalında tutulur. Kullanıcı onayı olmadan `main` ile birleştirilmez.


---

## Kaynak: [docs/BOT_AI_V38_SQUAD_TACTICS_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V38_SQUAD_TACTICS_TR.md)

# FRONT OPERATION — V38 Takım Koordinasyonu ve Güvenli Taktik Roller

**Tarih:** 23 Kasım 2026  
**Temel oyun:** `ai/v37-observed-target-tracking`  
**Geliştirme dalı:** `ai/v38-squad-tactics`  
**Durum:** Oynanış kodunda uygulandı; otomatik davranış ve Chromium/WebGL doğrulamaları CI üzerinden izlenir.

## V38 — Teknik değişiklikler
1. **Takımın rol paylaşımı:** Her takımda, sağlıklı hücum botlarından en fazla **birisi FLANK** (kanat), diğer hücumcular **POINT** (ileri hat). Ağır sınıf **PIN** (baskı), sıhhiye **SUPPORT**, sniper **OVERWATCH**, mühendis/drone operatörü **RECON** görevini alır. Roller, ölümler ve yeniden doğuşlar sonrasında yaşayan askerlerden yeniden oluşturulur. Sınıfın silahını değiştirmez.
2. **Doğrulanmış taktik hedef:** `refreshTeamBattlePlans(nowSec)` var olan V32 `TEAM_INTEL` raporlarını kullanır; yalnız yaşayan düşmanın yakın zamanda görülüp dondurulmuş konumuna göre takım hedefi belirlenir. Botların görmediği hedefin güncel dünya konumları **kullanılmaz**. Rapor ömrü ve 1,5 sn hedef bağlılığı sürekli karar değişimini azaltır; takım değerlendirmesi 0,75 saniyede bir.
3. **Navigasyonlu kanat hareketi:** `findTeamFlankRoute` 50 düğümlü A* haritasında takım hattından yanal uzak, düşmana çok yakın olmayan, güvenli bir hedef seçer. Bot doğrudan duvardan geçmez. Kendi `teamFlankRoute` verisini tutar; diğer destek/siper rotalarını bozmamaya çalışır. Sağlık azalınca veya düşman artık görünmüyorsa kanat manevrası öncelik kaybeder. Ulaşınca kısa yeniden konumlandırma beklemesi uygulanır.
4. **Baskı görevi:** Ağır sınıf, kendi önünde görünmeyen fakat bir takım arkadaşının **çok yakın zamanda doğruladığı** düşman noktasına yalnızca çevre görüş hattı uygunsa baskı ateşi gösterebilir. Bu baskı atışları mevcut sistemde **görsel amaçlıdır, doğrudan hasar vermez** ve V33 dost ateş hattı kontrolünden geçer.
5. **Takılma/çarpışma:** V34’ün dar geçit yönetimi ve V36’nın doğal hız kontrolü korunur. V38 kanat görevinde sıkışılırsa engellenen doğru A* düğümü belirlenerek alternatif rota aranır, üst üste başarısızlıktan sonra görev geçici olarak bırakılır.
6. **Görev çatışmasını azaltma:** Kanat görevi etkinse bot tekrar tekrar siper arayıp kendi kanat güzergâhını değiştirmez. Acil geri çekilme ve düşük can bu görevin önündedir.

## Bilerek korunmuş kullanıcı kararları
- Oyun **6v6**, mevcut **5 asker/silah sınıfı** ve tek HTML'dir. Yeni bir oyun modu veya görsel HUD paneli oluşturulmaz.
- Her **5 bot doğuşunda 3 Normal + 2 Zor**; her **15. doğuşta** bir Normal bot yerine **Uzman** gelir.
- Normal, Zor ve Uzman'ın hepsinde nişan oturtma hızı **orta = 0,34 sn** kalır.
- Orijinal silah hasarı/RPM, asker meshleri, sınıf menüsü, KISS HUD, siper, drone 110 HP ve görsel kalite değiştirilmedi.
- `main` dalına kullanıcı onayı olmadan birleştirilmez.

## Testler
Güncel sürümde deterministik testler:
- V32: 15/15
- V33: 25/25
- V34: 31/31
- V35: 41/41
- V36: 30/30
- V37: 31/31
- **V38: 34/34**
- **Toplam: 207/207**

```bash
node scripts/check-inline-js.mjs
node scripts/check-best-components.mjs
node scripts/check-soldier-scene.mjs
node tests/bot_ai_v32_regression.cjs
node tests/bot_ai_v33_regression.cjs
node tests/bot_ai_v34_regression.cjs
node tests/bot_ai_v35_regression.cjs
node tests/bot_ai_v36_regression.cjs
node tests/bot_ai_v37_regression.cjs
node tests/bot_ai_v38_regression.cjs
node scripts/browser-webgl-smoke.mjs
```

## Oynanışta özel gözlemlenecek sorunlar
- Aynı ekibin 5 botu tek hedefe akın etmek yerine seçilen kanat/hat rollerini koruyor mu?
- Kanat görevindeki bot hasar aldığında gereksiz riske girmeden sipere dönebiliyor mu?
- Düşman öldüğünde veya görüşü kaybolduğunda, kayıtlı konumdan dolayı haksız takip var mı?
- Sıhhiye yaralıya yardımı ve drone operatörü savunma konumunu sürdürürken takım rolleri çakışıyor mu?
- Kapı/köprü gibi dar alanlarda takılma ve A* yeniden rota sayısı nasıl değişiyor?
- 10 dakikalık 6v6 maçta ekran/çizim FPS ve takım ilerlemesi önceki V37 ile karşılaştırıldığında nasıl?

Automated smoke testi gerçek WebGL maçının açılmasını ve UI/karakter fonksiyonlarının çalışmasını doğrular; uzun maçta doğal taktik davranışların kalitesi için gözleme dayalı test ayrıca gereklidir.

## Geliştirme sonrası öneri
V39: Silah sesini, patlamayı ve ayak seslerini **yaklaşık konumsal ipucu** olarak kullanan, duvar arkasını göremeyen ses/şüphe/araştırma sistemi. Uzun 6v6 maçlarla ölçümlemek gerekir.


---

## Kaynak: [docs/BOT_AI_V39_ACOUSTIC_INVESTIGATION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V39_ACOUSTIC_INVESTIGATION_TR.md)

# FRONT OPERATION — V39 Akustik Algılama ve Şüpheli Bölge Araştırması

**Tarih:** 23 Kasım 2026  
**Temel:** `ai/v38-squad-tactics`  
**Geliştirme:** `ai/v39-acoustic-investigation`  
**Yaklaşım:** Görüş hattı doğrulanmadığı sürece ses, düşman konumu değil yalnızca yaklaşık bir bölge ipucudur.

## Uygulanan değişiklikler

### 1. Oyun içi ses olayları
`emitBotNoise(team, pos, kind, sourceId)` yalnız gerçek maçta gerçekleşen şu kaynaklardan çağrılır:
- Oyuncunun normal silah ve tabanca/uzun menzilli tüfek ateşi.
- Botların normal ateşi, drone karşıtı ateşi ve görsel baskı ateşi.
- Patlamalar (bomba, roket veya mayının mevcut patlama sistemi).
- Yürüyen/koşan oyuncu adımları; yürüyüşte yaklaşık 9 m, sprintte 14 m duyulma temel menzili.
- Gerçekte hareket eden botların belirli mesafelik koşu adımları.

Sınıflara göre ilk menzil varsayımları: tabanca ~31 m, tüfek ~47 m, sniper ~66 m, patlama ~62 m. Bu değerler gerçek maçlarla kalibre edilmeli; fiziksel ses simülasyonu iddiası yoktur.

Olaylar **en çok 40 adet** tutulur; aynı aktörün çok hızlı tekrarlayan atışları aynı anda tekrar tekrar duyurulmaz. Geçmiş kayıtlar kısa sürede sona erer; maç başlangıcında sıfırlanır. Tüm süreler oyunun simüle edilmiş zamanını kullanır.

### 2. Görüş üstünlüğü, duvar etkisi, aynı kat kontrolü
`considerBotHeardNoise` 0,24–0,31 sn aralıklarla görsel temas yoksa düşman takıma ait sesleri değerlendirir. Aynı takımdan gelen silah/adım gürültüsü takibe neden olmaz. Engel arkasında duyulma mesafesi azaltılır: patlama daha az, ayak sesi daha çok sönümlenir. Ayak seslerinde farklı katlardan gelen hatalı takibi azaltmak için dikey fark sınırlandırılır. Bot ağır yaralıysa ses soruşturması açılmaz.

**Önemli:** Ses sistemi `getLiveEntitySnapshot()` üzerinden düşman konumunu okumaz. `reportTeamVisualSighting()` oluşturmaz. Botun mevcut `targetId` değerini değiştirmez.

### 3. Hatalı ama anlaşılabilir konum tahmini
Bot sesin yaklaşık konumuna kontrollü rastgele sapma uygular. Silah kaynaklarında yaklaşık 3–5 metre, patlamada 4,5–7,5 metre, koşma/ayak seslerinde yaklaşık 1,6–2,6 metre tahmin hatası vardır. Gerçek hedef bu noktayla otomatik eşleşmez. Uygun yürünebilir nokta yoksa bot açık olmayan alana körlemesine gitmez.

### 4. Oyun davranışı ve A*
`getBotHearingWaypoint` doğrudan geçiş veya mevcut 50 düğümlü A* rota sistemiyle tahmin edilen bölgeye gider. A* geçersiz bir tek düğümlü fallback döndürürse bunu ulaşılabilir rota saymaz. Ses araştırması **mevcut görsel görüş / geçmiş doğrulanmış görüş / acil sıhhiye yardımı / siper / baskı ateşi** davranışlarının önüne geçmez. Sniper ve drone operatörü genelde konumunu koruyup sese döner, diğer uygun sınıflar dikkatli yaklaşabilir.

Ses için ayrılan `hearingPos`, `hearingTimer`, `hearingGoalNode`, `hearingRoute` hafızası, gerçek düşman görüş hafızası `lastKnownEnemyPos` ile karıştırılmaz. Ses araştırmasında **görünmeyen rakibe otomatik ateş, hasar veya el bombası atma yapılmaz**. Kısa görev bağlılığı ve süre sonu temizliği sürekli sağa-sola dönmeyi azaltır.

### 5. Korunan kullanıcı kararları
- Oyun 6v6, tek HTML, mevcut beş asker/ateşli silah sınıfı korunur.
- Her beş doğuşta **3 Normal + 2 Zor**; her **15. doğuşta** Normal yerine **1 Uzman**.
- Her üç seviyede **0,34 saniye orta nişan oturtma hızı**.
- Onaylı asker meshleri/karakter çizimleri, V31 KISS HUD, harita, drone, silah hasar/RPM dengesi, V32–V38 takım yapay zekâsı korunur.
- Ana `main` dalına kullanıcı onayı olmadan birleştirme yok.

## Kalite kontrolü
V32–V38 için önceki 207 test korunur. V39 için **46 yeni** deterministik kontrol: kaynak filtreleri, mesafe, engel ve kat etkileri, yaklaşık yer tahmini, kesin hedef bilgisinin sızmaması, acil davranışların üstünlüğü, ses belleği, A* geçerliliği, oyun olayı entegrasyonu ve bot yenilenmesi. Toplam **253/253** yerel/connector içi değerlendirme başarılı.

```bash
node scripts/check-inline-js.mjs
node scripts/check-best-components.mjs
node scripts/check-soldier-scene.mjs
node tests/bot_ai_v32_regression.cjs
node tests/bot_ai_v33_regression.cjs
node tests/bot_ai_v34_regression.cjs
node tests/bot_ai_v35_regression.cjs
node tests/bot_ai_v36_regression.cjs
node tests/bot_ai_v37_regression.cjs
node tests/bot_ai_v38_regression.cjs
node tests/bot_ai_v39_regression.cjs
node scripts/browser-webgl-smoke.mjs
```

Ek gerçek Chromium/WebGL testi, eski maç/menü/sınıf/drone smoke kontrolleri yanında **gerçek oyuncu ateşinden `BOT_NOISE_EVENTS` oluşmasını** lokal (yalnız `127.0.0.1`) salt okunur QA görüntüsüyle doğrular. Tarayıcı testi sonucu iş akışı çalıştığında ayrıca incelenmelidir.

## Sonraki aşama
V40: 6v6 uzun maç istatistikleri, sınıf ve zorluğa göre isabet/ölüm süresi, duvara takılma, takım yayılımı, sese verilen doğru/yanlış tepkiler ve görsel çizim süresi ölçümleri. Sınırlar gerçek oyuncu testlerinden sonra belirlenmelidir.


---

## Kaynak: [docs/BOT_AI_V40_OLCUM_VE_600S_STRES_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BOT_AI_V40_OLCUM_VE_600S_STRES_TR.md)

# FRONT OPERATION — V40 Ölçülebilir Bot Kalitesi ve 600 Saniyelik Stres

**Tarih:** 23 Kasım 2026  
**Temel sürüm:** V39 — `ai/v39-acoustic-investigation`  
**Geliştirme dalı:** `ai/v40-bot-telemetry-balance`  
**İlk gerçek motor stres çalışması:** [GitHub Actions 45249983080](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45249983080)

## 1. Uygulanan V40 geliştirmesi

V40 yeni silah/asker davranışı üretmek yerine mevcut yapay zekânın **gerçek oyun olaylarından** ölçülmesini sağlar. Veri hiçbir yere gönderilmez, localStorage'a yazılmaz, oyuncu HUD'ı ve KISS menülerine yeni panel eklenmez. Yalnızca `127.0.0.1` üzerinde başlatılan kalite kontrolüne salt okunur `window.__frontOperationAiQaSnapshot()` sunulur.

**Ölçülenler:** bot doğuşları; piyade/drone ayrı ateş-isabet sayaçları; öldürme/ölme; algılanan görsel hedefler; ses araştırması başlatma/varış/yarıda kesilme; kanat görevi; tıkanma kurtarma sayısı; takımda biriken yakın çiftler ve ekip merkezinden ortalama uzaklık; gözlenen hayatta kalma süresi; görevde hedef görme süresi; gerçek tarayıcı kare aralıkları, yaklaşık FPS ve 33,3 ms'yi aşan kare yüzdesi.

Raporlar **zorluk (Normal/Zor/Uzman), asker sınıfı, takım ve bot kimliği** ekseninde ayrı tutulur. İsabet oranı yalnız gerçekleşmiş atışların yüzdesi, K/D yalnız gerçekleşen eleme/ölüm ilişkisidir. Hiç veri yoksa alan `null` olur; sıfırdan veri uydurulmaz. Son 20 saniyelik örnek tutulur, eski veriler toplamlarda kalır.

Botların 50 civarı A* düğümünde tekrar tekrar tıkanmasını inceleyebilmek için her yeniden rota kurtarmasında **tıkanan düğüm ID'si**, takım ve asker sınıfı ayrıca sayılır. `unknown` ayrı kategoridir; harita konumu uydurulmaz. **V40 bu tıkanmaların nedenini henüz değiştirmez**; sonraki navigasyon revizyonu için tanıyı oluşturur.

## 2. Kabul ve regresyon testleri

```bash
node scripts/check-inline-js.mjs
node scripts/check-best-components.mjs
node scripts/check-soldier-scene.mjs
node tests/bot_ai_v32_regression.cjs
node tests/bot_ai_v33_regression.cjs
node tests/bot_ai_v34_regression.cjs
node tests/bot_ai_v35_regression.cjs
node tests/bot_ai_v36_regression.cjs
node tests/bot_ai_v37_regression.cjs
node tests/bot_ai_v38_regression.cjs
node tests/bot_ai_v39_regression.cjs
node tests/bot_ai_v40_regression.cjs
```

V32–V39: **253** önceki test.  
V40: **51** yeni test.  
**Toplam: 304 deterministik kontrol**. V40 testlerinden bazıları yalnız telemetri yapısını **600 saniyelik sahte gözlem verisiyle** sınar. Bu, gerçek oyun mantığı veya FPS testi sayılmaz.

Gerçek tarayıcı kabulü: `node scripts/browser-webgl-smoke.mjs`; 6v6 sahnesi, sınıflar, onaylı asker çizimleri, oyuncu silah sesi, bot rol/zorluk dağılımı ve canlı FPS/AI sayaçlarının uygunluğunu doğrular. Yazılımsal WebGL FPS sonuçları oyuncunun grafik kartı için FPS tahmini değildir.

## 3. Gerçek bot motoru ile hızlandırılmış 600 saniyelik stres

`scripts/browser-bot-ai-stress.mjs`, Chromium üzerinde gerçekten başlatılan 6v6 oyunun **`updateBots()`, `droneSystem.update()`, `updateEntitiesAndFX()` fonksiyonlarını** 0,05 sn oyun adımlarında 12.000 kez işletir. Bu ayrı, otomatik CI hattında `.github/workflows/bot-ai-stress.yml` tarafından çalıştırılır.

**Kısıtlar:** Zaman 600 *simüle edilmiş oyun saniyesidir*; 10 dakika boyunca gerçek zamanlı oynanan/rendere edilen maç değildir. Bu testte oyuncu etkin biçimde oynamaz; WebAudio sentezleme susturulur (V39 yapay zekâ ses olayları yine oluşturulur); skor limiti dolarsa çalışma devam etsin diye test ortamında sıfırlanır. Bu nedenle veriler istatistiksel denge kanıtı veya gerçek oyuncu TTK ölçümü değildir.

### İlk başarılı stres koşusundan ölçümler
Kaynak: [Actions 45249983080](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45249983080), Chromium, 600 simüle saniye, gerçek bot mantığı.

| Profil | Doğuş | Atış | İsabet | Eleme | Ölüm | Tıkanma kurtarma |
|---|---:|---:|---:|---:|---:|---:|
| Normal | 24 | 691 | 86 | 15 | 19 | 839 |
| Zor | 17 | 830 | 94 | 13 | 11 | 348 |
| Uzman | 2 | 121 | 23 | 4 | 2 | 2 |
| **Toplam** | **43** | **1.642** | **203** | **32** | **32** | **1.189** |

**Sınıflara göre tıkanma kurtarma:** Ağır 610, Hücum 354, Sıhhiye 125, Mühendis 98, Keskin Nişancı 2. Ağır sınıf navigasyonu özellikle incelenmelidir. Yeni düğüm bazlı sıcak nokta raporu bunu hangi A* konumlarında yaptığını gösterecektir.

Bu koşuda Zor'un ham isabet oranının Normal'den daha yüksek çıkması *garanti edilmedi*: Karışık silah sınıfları, konumlar, rastlantı ve az sayıdaki Uzman örneği (yalnız iki yaşam) sonuçları etkiler. **Bu tabloya bakarak zorluk hasarı, canı veya nişan oturtma hızı değiştirilmemiştir.** Sağlıklı denge ayarı için çoklu koşu ve aynı sınıf/eşit şart karşılaştırması gerekir.

## 4. Kesin korunan kullanıcı kuralları

- Oyun **6v6**, tek HTML; beş mevcut asker sınıfı.
- **Her beş doğuşta 3 Normal + 2 Zor**, **her 15. doğuşta Normal yerine bir Uzman**.
- Tüm zorluklarda **0,34 sn orta nişan oturtma süresi**.
- V31 KISS HUD/menü, onaylı V5–V25 silah ve asker görselleri, orijinal hasar/RPM, drone, V32–V39 takım/siper/ses davranışları korunur.
- `main` dalına kullanıcı onayı olmadan merge yapılmaz.

## 5. Sıradaki teknik karar

**Öncelik: A* tıkanma kurtarmalarını azaltmak.** V40'daki `stuckNodes` ve `actors` raporu hangi düğümün, sınıfın ve botun sorun yarattığını gösterecek. V41'de körlemesine hız artırmak yerine o düğümlerde yol seçimi, siper kapısı, ağırlık/sınıf geçişi ve dar alan bekleme davranışları ölçümle karşılaştırılarak düzeltilebilir. Önce/sonra 600 sim saniye ve gerçek 6v6 Chromium QA tekrarlanmalıdır.

## 6. Düğüm bazlı ikinci stres ölçümü — bulgu kesinleşiyor

V40'a eklenen `stuckNodes` verisiyle yapılan **ikinci, bağımsız** hızlandırılmış 600 saniye bot motoru çalışmasında şu sonuçlar alındı:

[GitHub Actions — 45250513668](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45250513668)

- 600 simüle saniye / 600 bir saniyelik ölçüm örneği
- 1.421 bot atışı, 222 isabet
- 754 takılma kurtarma olayı
- **Ağır sınıfta 461** kurtarma olayı
- 20 örneklik son pencere sınırına uyuldu; tarayıcıda yakalanmamış JavaScript hatası: 0

| Yol düğümü | Harita noktası | Kurtarma | Ana kaynak |
|---|---|---:|---|
| **39** | Kırmızı üs kapısı `red_gate`, (x: 0, z: -45) | **264** | 260 Ağır, 4 Sıhhiye — tamamı Kırmızı takım |
| **3** | Mavi üs kapısı `blue_gate`, (x: 0, z: 45) | **259** | 168 Ağır, 56 Mühendis, 33 Hücum, 2 Sıhhiye — tamamı Mavi takım |
| 40 | Kırmızı doğuş (x: -12, z: -50) | 49 | Sıhhiye |
| 34 | Doğu giriş (x: 22, z: -10) | 44 | Mühendis, Hücum |

Tek başına **Kırmızı takımın ağır botu `red_4` 286 kez takılma kurtarması yapmış, buna karşılık bu simülasyonda hiç normal hedef atışı yapamamıştır.** Bu büyük bir arıza sinyalidir. Ancak nedenin kapı çarpışması, yanlış A* kenarı, dar geçit geçiş önceliği veya başka bir mekanizma olduğu, yalnız sayaca bakarak kesinleşmez.

**Navigasyonun sonraki sürümde ilk incelenecek iki yeri, 39 ve 3 numaralı üs kapısı düğümleridir.** Orijinal `NAV_EDGES` grafiğinde bu noktaların yakınındaki fiziksel geçit uygunluğu, bot yarıçapı, komşu düğümlerin yürünebilirliği ve yavaş hareket eden ağır botun `movedDist < 0.55` eşiğiyle ilişkisi kontrol edilmelidir.

İki bağımsız stres koşusunda da Ağır sınıf tıkanma kurtarmalarına büyük ölçüde katkıda bulunmuştur (ilk koşu 610, ikinci koşu 461). Bu tekrar, problemi **V41'de önceliklendirir**; fakat otomatik olarak başka tüm bot davranışlarının bozuk olduğu sonucunu vermez.

### Denge konusunda sınır

İkinci koşuda Normal 503 atış/111 isabet, Zor 794/101, Uzman 124/10 üretmiştir. Ham sonuçlar basit, monoton bir zorluk sıralaması göstermiyor. Üç grubun harita konumu, asker silahları, hedef mesafesi ve hayat sayıları eşitlenmeden "Uzman zayıf" veya "Zor daha az isabetli" sonucuna varılamaz. **Nişan oturtma hızı ve mevcut beceri profilleri bu nedenle değiştirilmemiştir.**
