# Bot geliştirme geçmişi — V63–V72

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/V63_INTEGRATED_BOT_QA_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V63_INTEGRATED_BOT_QA_TR.md)

# V63 — Bütünleşik bot QA ve sonraki geliştirme kapısı

## Karşılaştırma
- Kontrol: V53, de6ee3aa2960c8b57aa0f5dd659432d1d9377f71.
- Aday: V62; V63 oyun kodunu değiştirmeden test altyapısı ekler.
- Marien: 3 başlangıç tohumu × 600 simülasyon saniyesi × 2 sürüm.
- Tersane: aynı 3 tohum × 2 sürüm, doğal maç sonuna kadar (en çok 190 simülasyon saniyesi).
- Gerçek Chromium içinde oyun motoru, sabit dt=0.05; pasif insan oyuncu slotu. Render FPS, canlı insan testi ve CS botlarıyla doğrudan kalite karşılaştırması değildir.
- Aynı başlangıç tohumu sonraki farklı kararların RNG dizisini özdeş yapmaz.

## Zorunlu kapılar
- NaN/sonsuz koordinat, JS hatası, geçersiz metrik, tek can ihlali, görev eksikliği ve bitmeyen bomba maçı yok.
- Karşılaştırma raporunda sıkışma/dakika, takım yakın çiftleri, isabet, siper varışları ve doğal bomba kurulumları. Azalan çatışma sayısını kendiliğinden iyileşme sayma.
- Sıkışma veya kümelenmede >%10 artış, siper varış oranında >10 yüzde puan düşüş, daha az doğal kurulum: inceleme işareti.
- PASS, davranış kalitesi kanıtı değildir. Sonuçlar incelenmeden ana dal birleştirme ve V64'e geçiş yok.

## Sonraki çalışma önerisi (henüz uygulama değil)
V64: V63 karşılaştırmasındaki gerçek darboğazlar. Sonraki paketler için CS 1.6/CZ referans mimarisinde navmesh/alan geçişleri, öğrenilmiş yaklaşma ve bekleme noktaları, oyun risk modeli, şarjör ve yeniden doldurma, maç durumuna göre karar, ortak oyuncu/bot hareket fiziği. Mevcut sınıflar, haritalar, HUD, 0.34 s nişan ve zorluk dağılımı korunmalı. Fiziksel tek bomba envanteri ayrı ürün kararıdır.


---

## Kaynak: [docs/V64_TARGET_STABILITY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V64_TARGET_STABILITY_TR.md)

# V64 — Hedef tutarlılığı (deneysel)
V63 referansı: 72ff598634a31e73a2358c6fb4eaafa01839571a. Marien V53→V63: hedef geçişi/edinim 0.0762→0.1425, isabet %13.26→%11.01, yakın çift 0.22→0.2467. Tersane doğal kurulum 0/3→3/3. V63 tüm teknik kontroller PASS, ancak davranış inceleme işaretleri açık.

- Hedef yoğunluğu hesabından botun kendi mevcut hedef talebi çıkarılır; diğer takım üyelerinin cezası aynen kalır.
- Yalnız yeniden görünür hale gelen önceki hedefe en çok 0.65 s boyunca azalan, en fazla 4 puanlık öncelik. Gizli hedef veya nişan ilerlemesi geri yüklenmez.
- Acil tehdit geçişi, görüş, mevcut kilit, 0.34 s nişan, zorluk ve hareket korunur.
- Bu iki parametre deneysel; üç eşlenik 600 s Marien ve üç doğal Tersane maçı V63 ile karşılaştırılacak. Hedef değişim oranı, isabet, toplam isabet, sıkışma, bomba kurulumu ve kümelenme incelenir. PASS tek başına kalite kanıtı değildir.
- Yakın çift artışı ve Tersane'deki tek sıkışma ayrı araştırma konusudur. Bu değişiklik bunları düzelttiği iddiasında değildir.
- Ana dal birleştirmesi yok; V64 testleri ve davranış incelemesi beklenir.


---

## Kaynak: [docs/V65_FRIENDLY_SPACING_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V65_FRIENDLY_SPACING_TR.md)

# V65 — Takım aralığı ve doğal takip (deneysel)
V64 sonuçları: Marien hedef değişimi 459→291, hedef değişimi/edinim %14.25→%9.30; isabet %11.01→%10.09, sıkışma 79→76. Tersane 3/3 kurulum korunur fakat sıkışma 1→3. V64 teknik PASS, kalite kapısı açık.
V65 yalnız hareket eden, aynı yönlü, görüş değil fiziksel yürüyüş açıklığı doğrulanmış takım arkadaşı arkasında hız düzenler. Hedef aralık 2.25 m, düzeltme katsayısı 1.8, asgari takip hızı 1.0; deneysel. Çok yakın, sabit, karşılıklı, farklı kat ve kapalı geçişlerde önceki kaçınma uygulanır. Rota, davranış sahibi ve fizik aynı kalır. Yeni isabet/nişan ayarı yok.
14 birim kontrolü, V64/V65 eşlenik 12 maç; sıkışma, yakın çift, isabet, hedef tutarlılığı ve doğal bomba kurulumu izlenir. V64 isabet kaybı ve bomba sıkışması henüz çözülmüş sayılmaz. Ana dal birleştirilmez.


---

## Kaynak: [docs/V66_CORNER_MOMENTUM_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V66_CORNER_MOMENTUM_TR.md)

# V66 — Köşe hareketi (deneysel)
V65 teknik regresyonları PASS; eşlenik maç sonuçları bu commit sırasında tamamlanmamıştı. V66 ayrı taslak dalda, V65 adayının üzerine kuruludur; V65 veya V66 ana dala alınmadı.
- Yakın rota kısayolu için mevcut fiziksel yürüyüş açıklığına ek olarak, belirgin yön değişiminde momentum/fren mesafesi boyunca gövde açıklığı kontrol edilir.
- Hız 2.2 altındaysa veya hareket yönü yeni doğrultuyla uyumluysa ek kontrol yok. Fren mesafesi v²/(2*12.5)+0.12, üst sınır 1.8; örnek aralığı en fazla 0.22.
- Keskin dönüş yaklaşımında dönüşe özgü hız sınırı ve 8 m/s² varsayımsal yavaşlama eklenir. Mevcut sınır asla artırılmaz, kat/rampa geçişi eski kurallarda kalır.
- Duvar çarpışma fiziği, rota sahipliği, nişan, karakter, harita değiştirilmez. Momentum kontrolü muhafazakâr yaklaşımdır, gerçek çarpışmasızlık garantisi değildir.
- 14 yeni regresyon kontrolü ve V65/V66 eşlenik 12 maç; sıkışma, yakın çift, siper, hedef, isabet ve bomba görevleri değerlendirilecek. V64/V65 açık kalite sorunları çözülmüş varsayılmaz.


---

## Kaynak: [docs/V67_COMBAT_RANGE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V67_COMBAT_RANGE_TR.md)

# V67 — Sınıf aralığına göre kontrollü çatışma hareketi (deneysel)
V65 Marien: sıkışma 76→64, isabet 964→1075, oran %10.09→%10.97, hedef değişimi 291→268. Tersane 3/3 kurulum, 3 sıkışma aynı. V66 teknik PASS; uzun maç sonucu henüz yok. V67 taslak V66 üzerine kurulur.
V67 yalnız mevcut STRAFE kararını sınıfa göre hafifçe yönlendirir; siper seçimindeki mevcut ideal aralıklar kullanılır. 2 m ölü bant ve en çok 1 m radyal bileşen deneysel. Hedef noktası yürünebilir, takım arkadaşından uzak ve ateş hattı açık olmalıdır. Aksi halde önceki yan adım sistemi çalışır. İlk temas beklemesi, acil geri çekilme, nişan, zorluk, silah ve görev kuralları aynıdır. Bu paket tüm çatışma mesafesi sorunlarını çözdüğünü iddia etmez.
14 yerel kontrol ve V66/V67 eşlenik 12 maç ile değerlendirme. V66 ve V67 kalite onayı olmadan ana dal birleştirilmez.


---

## Kaynak: [docs/V68_BOT_AMMO_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V68_BOT_AMMO_TR.md)

# V68 — Bot şarjör yönetimi
V66 teknik PASS ancak sıkışma 64→78 (Marien), 3→6 (Tersane). V67 teknik ve uzun maç PASS, yeni uyarı yok; önceki sıkışma kusuru açık ve geriye dönük denetim listesinde. V68 deneysel dal, ana dal birleştirmesi yok.
Gerçek mevcut silah tanımlarındaki magSize, reserveMax ve reloadTime kullanılır. Botun doğrudan atışı, drone atışı ve destek ateşi ortak silah başına envanterden düşer. Yeniden doldurma süreli ve sınırlı rezervli. Yaşam başına sıfırlanır. Şarjör ve rezerv bittiğinde mevcut sınıfın yan silahı tercih edilir; yeni silah verilmez. Her iki silah bittiğinde atış olmaz; yeniden ikmal sistemi ve görsel doldurma animasyonu bu pakette yok.
Sessiz ve sabit durumda kısmi şarjör doldurma; GUARD/HOLD %45, diğer %25 deneysel. Görülen temas kısmi doldurmayı keser, boş şarjörün zorunlu doldurması sürer. PLANT/DEFUSE görevine çatışmasız dönünce doldurma kesilir; görev önceliği korunur. Mühimmat yaratılmaz. Silah, hasar, RPM, mevcut nişan, görüş, harita ve sınıf yetenekleri değiştirilmez.
24 hedefli kontrol ve V67/V68 eşlenik 12 maç ile doğrula. İsabet ve atış azalması tek başına kalite kanıtı değildir; görev tamamlanması, sıkışma ve uzun yaşamda mühimmat tükenmesi kontrol edilmeli. Görsel silah değiştirme/doldurma animasyonu ve ayrıntılı mühimmat telemetrisi henüz yok.


---

## Kaynak: [docs/V69_CLASS_OBJECTIVES_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V69_CLASS_OBJECTIVES_TR.md)

# V69 — Sınıf ve görev koordinasyonu (deneysel)
V68 ilk genel CI V35 izole nişan testi sınırına eklenen bağımlılık yüzünden başarısız; 3d20d534 düzeltmesinde V35 yerel 41/41. İlk V68 eşlenik maçları: Marien sıkışma 79→56, isabet %11.58→%10.90, hedef geçişi 270→306; Tersane kurulum 3/3, sıkışma 6→3, yakın çift uyarısı. Son V68 CI ayrı doğrulanmalı. V69 taslak, ana dal birleştirilmez.
- Bomba operatör adayında sınıf için küçük maliyet farkı (mühendis -3, keskin nişancı +4, ağır +2). Sağlık, mesafe, mevcut çatışma ve aktif işlem öncelikli; her sınıf görevi üstlenebilir.
- Mevcut oyun içi görev düğümleri sınıf ve evreye göre sınırlı puanla sıralanır. Mevcut düğüm rezervasyonu aynı evrede korunur; rol değiştiğinde yeniden değerlendirilir. Mesafe puanına en çok 6 eklenir. Yeni harita, yetenek veya silah yok.
- Bu sayılar deneysel. Gerçek geometrik görüş/rota kalitesi ayrı denetimde; düğüm uzaklığı yalnız yaklaşık tercih, kesin güvenlik göstergesi değil. Marien rol sistemi değişmez. V70 evre geçişleri ve görev süreleri; V71 geçmiş algı/hareket/siper boşlukları.
- 19 yeni kontrol ve eski V61 görev testleri yerelde; genel CI ve eşlenik V68/V69 12 maç gerekli.


---

## Kaynak: [docs/V70_PHASE_CONTINUITY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V70_PHASE_CONTINUITY_TR.md)

# V70 — Görev geçişi ve rezervasyon tutarlılığı
V69 genel regresyon ve eşlenik maçlar PASS; Marien aynı, Tersane 3/3 kurulum, çözme 2→3, yakın çift .0533→.0333, sıkışma 3→5 (açık kalite uyarısı). V70 yalnız bomba görevi planlayıcısını değiştirir.
- Mevcut sınıf öncelikleri korunur. Aynı rol ve bölgedeki geçerli mevcut düğümler yeni atamalardan önce ayrılır; rol değişiminde tekrar değerlendirilir.
- Aktif görev düğümleri destek atamalarından önce ayrılır. Aynı bölgedeki geçerli atamalara öncelik; bölgeler arası ortak düğüm çakışması için global rezervasyon mevcut, tam optimum yerleşim garantisi yok.
- Mevcut raporla başlayan rotasyon aynı rapor yenilendiğinde ve orijinal bölge hâlâ kapsandığında yeniden atama yerine süre uzatır. Orijinal bölge boşalırsa mevcut destek döner. Süre mevcut 5 saniye, yeni gizli bilgi yok.
- 12 yeni kontrol, eski V61 21 ve V69 19 kontrolü yerelde; genel CI ve V69/V70 eşlenik maç gerekli. V71 geriye dönük denetim; V66 ve V68/V69 kalite uyarıları açık. Ana dala birleştirilmez.


---

## Kaynak: [docs/V71B_ACTIVE_WEAPON_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V71B_ACTIVE_WEAPON_TR.md)

# V71B — Aktif silahla hareket kararının uyumu
V71A sonuçları karışık: Marien sıkışma 56→77, siper ulaşma %67.76→%59.44, hedef değişimi 306→282; Tersane sıkışma 3→0, yakın çift .0483→.0283, isabet %13.48→%14.92, 3/3 kurulum ve çözme. V71A geçici ebeveyn; navigasyon kabul edilmedi, harita bazlı ayrı karşılaştırma gerekli.
V71B görünür hedefte mevcut sınıf/mesafe silah tercihini mevcut mühimmat kontrolüyle bir kez çözer; V67 yan adım tercihi ve atış aynı silahı kullanır. Tabancaya deneysel [5,16] oyun mesafesi bandı, uzakta zorunlu radyal yaklaşım yok; önceki yan adım geri dönüşü korunur. Ana silah aralıkları, acil geri çekilme, nişan, hasar ve görev kuralları değişmez. Siper puanı ve görsel silah geçişi bu pakette değiştirilmedi. 12 yeni ve 14 eski hedefli kontrol yerelde; genel CI ve V71A/V71B 12 maç beklenir. Ana dal birleştirilmez.


---

## Kaynak: [docs/V71C_TARGET_CONTINUITY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V71C_TARGET_CONTINUITY_TR.md)

# V71C — Görünür hedef tutarlılığı
V71B genel CI ve eşlenik maçlar PASS; iki haritada ölçümler V71A ile birebir aynı, yeni davranışın maç içinde ne sıklıkta tetiklendiği ölçülmedi. V71A navigasyon kararı açık: Marien 77 sıkışma, Tersane 0.
V71C: mevcut hedef görünürken, normal hedef değiştirme için mevcut 9 puanlık genel avantaj VE takım arkadaşlarının hedef sayısı cezası çıkarıldıktan sonra 3 puanlık kişisel avantaj aranır. İlk hedef seçimi, 8.5 puan takım dağılım cezası, kendi talebini düşme, önceki görünür hedef tercihi, 2.4 saniye kilit, acil tehdit istisnası, görüş kaybı, tepki ve 0.34 s nişan değişmez. Ek 3 puan deneysel. Sınıfa/evreye ayrı eşik eklenmedi: bu hata tüm sınıfların ortak hedef devamlılığıyla ilgili; yapay ayrım ve nişan avantajı oluşturulmaz. Aktif silah hareket uyumu korunur.
12 yeni + 12 eski hedef kontrolü yerelde, genel CI ve V71B/V71C eşlenik 12 maç beklenir. Hedef değişim sayısını azaltmak tek başına başarı değil; isabet, sipere ulaşma, görev sonuçları ve sıkışma birlikte kontrol edilmeli. V71D siper ve takım davranışı, V71E harita bazlı navigasyon, V72 birleşik doğrulama açık. Ana dala birleştirilmez.


---

## Kaynak: [docs/V71D_COVER_CONTEXT_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V71D_COVER_CONTEXT_TR.md)

# V71D — Siper tercihleri ve maç görevi
V71C eşlenik maçlar: Marien hedef değişimi 282→220, sıkışma 77→66, siper ulaşma %59.44→%60.97, isabet %10.92→%10.46; yeni uyarı yok. Tersane aynı. V32 test fikstürü yeni gerçek hedef yardımcılarını içerecek şekilde 838397f8 commitinde düzeltildi; 15/15 yerel. Oyun kodu bu fikstür commitinde değişmedi. Son genel CI ayrıca doğrulanır.
V71D mevcut siper puanına iki sınırlı bağlam ekler: yalnız görülen eşleşen hedef ve yaralı olmayan botta V71B aktif silah aralığı; tabancalı keskin nişancının eski tüfek pozisyon etiketi bonusu uygulanmaz. GUARD/HOLD görevinde mevcut görev noktasına göre en çok 3 puan uzaklık maliyeti, 6 oyun birimi tolerans. Diğer görevler ve yaralı botlar kısıtlanmaz. Bunlar deneysel tercih katsayıları, zorunlu rota değildir. Gerçek siper/görüş kontrolleri, doluluk, acil geri çekilme ve alternatif rota kurtarma değişmez. Eski V20 siper puanı artık yalnız bu açıkça yetkilendirilen tercihler bakımından değiştirilmiştir; diğer kurallar korunur.
17 yeni kontrol, V32 15 yerelde; V71C/V71D eşlenik maç ve genel CI gerekir. V71E harita navigasyonu ve V72 bütünleşik doğrulama açık. Ana dal değişmez.


---

## Kaynak: [docs/V71E_MAP_NAVIGATION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V71E_MAP_NAVIGATION_TR.md)

# V71E — Haritaya özgü navigasyon karşılaştırması
V71D eşlenik maç: Marien sıkışma 66→62, siper ulaşma %60.97→%65, isabet %10.46→%10.03; Tersane 0 sıkışma, 3/3 kurulum ve çözme, isabet %14.92→%15.41. Yeni kalite uyarısı yok. Eski V20 birebir siper koruma kontrolü V71D bilinçli tercihini reddetti; 3b9c3070 commitinde yalnız üç açık değişikliğe izin veren kesin karşılaştırma yapıldı, referansın kalan gövdesi ve diğer iki fonksiyon birebir korunuyor. Yerel ilgili kontrol PASS; tam CI ayrıca doğrulanır.
V71E adayında Marien V66 ek momentum kontrolü ve dönüş freni, Tersane V71A varsayılanı kullanır. Her iki haritada önceki fiziksel açıklık ve yükseklik kontrolleri kalır. V71A'daki Marien 56→77, Tersane 3→0 sıkışma ölçümü bu deneyin gerekçesidir; sebep kesinleşmiş değil. Geometri, silah, algı, sınıf ve görev sistemi değişmez. 11 yeni, 9 V71A, 25 V57 hedefli kontrol yerelde. Eski canlı çağrı denetimleri yeni açık harita parametresini doğruluyor; fiziksel testler korunuyor.
V71D/V71E eşlenik maçlar ve genel CI gereklidir. Sonuç kötü ise önceki Marien politikasına dön veya iki ek kuralı ayrı değerlendir. Tersane ölçümünün aynı kalması beklenir. V72 bütünleşik kalite kapısı açık, ana dal birleştirilmez.


---

## Kaynak: [docs/V72_INTEGRATED_ACCEPTANCE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V72_INTEGRATED_ACCEPTANCE_TR.md)

# V72 — Bütünleşik aday ve genişletilmiş kalite kapısı
## V71E karar kaydı
V71E genel CI ve 12 eşlenik maç PASS. V71D→V71E Marien sıkışma 62→70, hedef değişimi 233→209, siper ulaşma %65.00→%63.28, isabet %10.03→%11.16. Tersane tamamen aynı (0 sıkışma, 3/3 doğal kurulum, 3/3 çözme, %15.41 isabet). Hareket tutarlılığı önceliği nedeniyle V72 geçici aday V71D'nin iki haritada da V65/V71A köşe politikasına döner. V71E karşılaştırma seçeneği ve tarihsel testi korunur. Bu seçim yeni tohum sonuçlarıyla tekrar incelenir; daha yüksek isabet tek başına üstünlük değildir.
## Geniş test
- V53, V65, V70, V71E ve V72 adayını 6 başlangıç tohumu × iki harita ile karşılaştır: 60 maç; Marien her sürüm 3600 simülasyon saniyesi.
- Önceki 471001–471003 ve yeni 831017, 831031, 831047 ayrı raporlanır. Aynı başlangıç tohumu, sonraki RNG dizisi farklılaşabilir. Pasif insan slotu ve hızlandırılmış Chromium, insan oynanışı ya da CS botlarıyla doğrudan karşılaştırma değil.
- Sıkışma, hedef kararlılığı, siper ulaşma, takım yayılımı, isabet, doğal kurulum/çözme ve teknik ihlaller. Uyarı eşikleri V63 ile aynı; son üç yeni tohum ayrıca raporlanır. Aday her ölçütte en iyi olmak zorunda değil; hareket ve görev tutarlılığı temel kabul kapısı.
- V72 WebGL gerçek maç/UI, Tersane duman testi ve V25 karakter koruma görselleri yeniden etkin.
- V72 8 yeni hedefli kontrol, V71E 11 tarihsel kontrol yerelde. Önceki sınıf/silah/mühimmat, hedef/siper/görev, nişan ve zorluk sistemleri korunur.
- Henüz sonuç yok, ana dal birleştirme ve nihai kalite onayı yok. Gerçek kullanıcı oynanış testi gerekir; şarjör animasyonu, ikmal ve tam sınıf×evre telemetrisi açık konular.
