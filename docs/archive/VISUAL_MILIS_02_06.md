# Karakter ve milis görselleri — VISUAL01–05 ve MİLİS02–06

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/FO_AI_VISUAL01_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_AI_VISUAL01_TR.md)

# AI VISUAL01 — AI THINKING CORE iki geçiş / silah ve karakter sunumu

Temel: main e9e1bbc974211ca512b22ec0b215f79c9c536600, REDESIGN08 FINAL. Kullanıcının yeni yetkisi yalnız silah ve karakter görünümleri. 17 felsefe, ilk 16 + Reflection-in-Action ve yeniden 16 sırası. Bu paket tüm anatomi/estetik çalışmasının bittiği anlamına gelmez.

## Birinci geçiş: oluşturma
01 Problem Framing: V247 dikiş ve kumaş gölgeleri vertexColors ile mevcut; Milis yeniden renklendirme yalnız gövde v163Contact seçiyor, bacak/kol detayları kaybolabiliyor. V263 dünya silah malzemeleri asker paleti; MİLİS10 yalnız FPS. İlk hedef kayıp detayın ve görsel perspektif uyumunun geri kazanılması, yeni geometri değil.
02 Door Problem: mevcut poz, ADS, rig, muzzle, hitbox, sınıf, AI, LOD ve cache sahipliği korunur. Materyallerin yanlış alt ağaca taşınması engellenir. 
03 Conceptual Integrity: iki mevcut milis kıyafeti, askeri tarafın korunmuş görünümü, FPS/dünya aynı ahşap paleti; Uzi kompakt koyu, AKM/SVD ahşap, PKM mevcut ahşap dipçik/metal gövde kimliği. 
04 Leverage Points: kumaş malzeme seçiminde mevcut renk verisini kullan, silahın mevcut v263Part etiketlerini kullan. En az geometri değişikliği ile iki alan. 
05 Lateral Thinking: daha fazla parça, tam model yenileme, ışık sistemi, texture/materyal iyileştirme alternatifleri; sonuncusu seçildi; anatomik revizyon gerçek A/B gerektirir. 
06 Design by Discovery: V247 renkli high/low geometri, V263 parça etiketleri, mevcut MİLİS10 malzeme dili; yeni rig veya animasyon sistemi yok.
07 Contradiction Thinking: detay/performans, takım kimliği/ortak kalite, yakın/uzak görünüm; 1 ortak 64x32 RGBA texture, mipmap; mesh artışı yok, gerçek maliyet ölçülmedi.
08 MDA: mevcut mekanik aynı; daha doğal ve tutarlı görsel hedef, oyuncu algısı henüz ölçülmedi.
09 Interesting Decisions: mevcut sınıf/ekipman tercihlerinin okunması; yeni seçenek veya avantaj yok.
10 Design as Communication: mevcut sınıf işaretleri/ekipman korunur, korumalı alt dallar yeniden renklendirilmez; ahşap/metal farkı perspektifler arasında tutarlı.
11 Cognitive-Centered Design: düşük kontrastlı ince ahşap yüzey, işaretler ve ADS değiştirilmez; uzakta mipmap; okunabilirlik görsel kabul bekler.
12 Focus: yalnız karakter kumaşı, mevcut dünya/FPS yüzeyleri; tüm diğer mekanik, HUD, harita, ses, bot AI korunur. Yüz, oran, animasyon ve asker yüzeyleri mevcut gözlem sınırı nedeniyle ayrı fırsat.
13 KISS: bir ortak texture, mevcut malzeme cache, iki yardımcı seçim fonksiyonu; yeni shader, ışık, render döngüsü yok.
14 Thorough: renk kanalları ve aralık, gerçek vertexColors/attribute birlikte, material kimliği, korumalı alt ağaç, rol bazlı malzeme ve muzzle korunması.
15 Premortem: LOD renk niteliği, eski kaynakların yanlışlıkla dispose edilmesi, silah değişiminde texture çoğalması, işaretlerin kaybı, renk/ışık farkı. Önlem: test, cache, kapsam, eş sahne A/B.
16 Intellectual Integrity: kod kusuru kanıtı ve hipotez ayrı. Mesh artmadı; gerçek FPS ve estetik kabul iddia edilmez.
F İlk gerçek uygulama: {"textures":3,"garments":18,"identity":41,"textureRange":[219,251]}.

## İkinci geçiş
17 Reflection-in-Action: İlk uygulama gerçek JS fonksiyonlarıyla çalıştırıldı. Mevcut foV344ReleaseRetiredSoldiers ile gerçek cache sahipliği sözleşmesi kontrollü nesnelerde sınandı: {"released":3,"cachedGeometryDisposed":1,"cachedMaterialDisposed":1,"privateMaterialDisposed":1}. Milis cache daha önce paylaşılan listede yoktu; yanlış dispose gerçek çağrı davranışı. Bu GPU görsel kaybının doğrudan kanıtı değil; kaynak yaşam döngüsü kusuru. Aynı yöneticiye FO_MILIS02_ASSETS eklendi; sonuç {"released":1,"cachedGeometryDisposed":0,"cachedMaterialDisposed":0,"privateMaterialDisposed":1}. Yeni texture ve malzemelerin paylaşımı korunur.
01 Problem Framing: görünüş yanında yeniden doğuş/maç geçişi kaynak sürekliliği de gerekli; görsel problem tanımı güncellendi.
02 Door Problem: eski ve yeni materyaller, yeniden doğuş/cache ve sahne teardown ilişkisi sınandı; özel kaynak temizliği korunur.
03 Conceptual Integrity: eski sahiplik yöneticisi genişletildi, yeni sistem yok.
04 Leverage Points: tek visit eklemesi ile tüm ortak Milis model kaynakları korunur.
05 Lateral Thinking: per-model clone veya yeni disposal yöneticisi yerine mevcut paylaşılan cache envanteri.
06 Design by Discovery: zaten var olan recursive visit bütün cache'i koruyabiliyor.
07 Contradiction Thinking: hem ortak kaynak korunur hem özel kaynak temizlenir.
08 MDA: mekanikler kaynak karşılaştırmasında aynı; algısal fark açık.
09 Interesting Decisions: seçim eklenmedi, sonuçlar değişmedi.
10 Design as Communication: rol işaretleri, korumalı alt ağaçlar ve optic/muzzle değişmedi; görsel test açık.
11 Cognitive-Centered Design: texture aralığı kontrollü, uzakta mipmap; gerçek görünüm belirsiz.
12 Focus: yalnız bu paket kaynak ilişkisi çözüldü; anatomik yeni model ve bot davranışı kapsam dışı.
13 KISS: ikinci geçiş bir cache visit; bağımsız yönetici yok.
14 Thorough: tüm fixture kombinasyonları, kaynak tersine dönüş ve korunan bloklar doğrulandı.
15 Premortem: tekrar maç kaynak yaşamı testinde özel kaynak bırakılmadı, cache korunur; GPU ve mobil test açık.
16 Intellectual Integrity: {"textures":3,"garments":18,"identity":41,"textureRange":[219,251]}, {"released":1,"cachedGeometryDisposed":0,"cachedMaterialDisposed":0,"privateMaterialDisposed":1}; 8 korunan kod kesiti aynı; 11 geri çevrilebilir düzenleme. Önceki REDESIGN01–08 yeniden test edildi. Görsel sonuç görülmedi: tarayıcı çalışması ve insan kabulü açık.
D1-D6: mevcut değer korunur, ortak çözüm, ölçülü ve geri döndürülebilir müdahale; hiçbir mekanik fedakârlık yok. İlk/ikinci geçiş kaynak çıktısı ve izole test doğrulaması var; tam görsel kabul bekliyor. 


---

## Kaynak: [docs/FO_AI_VISUAL02_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_AI_VISUAL02_TR.md)

# AI VISUAL02 — AI THINKING CORE

Taban VISUAL01 73a8bfbd58a86f9fbf23e134e6cc8100dd5363a9. VISUAL01 Chromium PASS #46202550771; genel test FAIL #46202550753 (izole model koduna yeni yardımcılar eklenmemiş). Eski testin model/pivot/mesh sayısı koşulları korunur; gerçek fonksiyonlar dahil edilir. Ortak ahşap fonksiyonu bağımsız model factory kesitine alındı; gerçek oyun ilk şahıs çağrısı aynı fonksiyonu kullanır.

## İlk geçiş
01 Problem Framing: mevcut parçaları koru; yüz ayrıntısında sakalsız varyantın ağız çizgisi yok, diğer küçük yüz işaretleri iri; üçüncü şahıs iç içe ahşap parçaları önceki malzeme paletinde kalmış. 02 Door Problem: model factory, LOD, shared cache, pose/muzzle, test kesitleri ve doku yaşamı korunmalı. 03 Conceptual Integrity: iki kıyafet/üç yüz, asker aynı; ahşap paleti perspektifler arasında ortak. 04 Leverage Points: mevcut packed yüz geometrisi ve nested world material. 05 Lateral Thinking: yeni yüz mesh/rig veya texture yerine mevcut tek packed mesh, sınırlı şekil değişimi. 06 Design by Discovery: existing piece/packed/cache ve V263 etiketleri. 07 Contradiction Thinking: ekstra sahne mesh yok; sakalsız ağız çizgisi 1 kutu geometrisinin üçgenlerini ekler; maliyet ölçülmedi. 08 MDA: daha tutarlı sunum hedefi, mekanik aynı. 09 Interesting Decisions: sınıf seçimi/avantaj aynı. 10 Design as Communication: yüz ve ahşap ayrımı, mevcut sınıf/işaret korunur. 11 Cognitive: ufak yüz ayrıntısı uzak mesafede gösterilmez. 12 Focus: yüz işaretleri ve mevcut üçüncü şahıs nested yüzey; diğer sistemler dışarıda. 13 KISS: shared texture, 2 packed yüz şekli, mevcut mesh. 14 Thorough: simetri, sonlu değer, geometri önbelleği, fixture bağımlılığı. 15 Premortem: LOD aç/kapa, cache, test factory, gerçek render; yeni test hazırlanır. 16 Intellectual Integrity: kod temelli bulgu; estetik henüz görülmedi.

## İkinci geçiş
17 Reflection-in-Action: kod ve eski LOD sözleşmesinin karşılaştırması gösterdi ki yüz ayrıntısı ayrı d<26 eşiğiyle gösteriliyor, model orta LOD'a geçmiş olsa da açık kalabiliyor. Mevcut model.visualDetailLevel kullanılır, d<26 sınırı da korunur. 01 hedef yakın detay/uzak sadeleşme; 02 LOD/factory bağımlılığı; 03 mevcut LOD tek kaynak; 04 tek görünürlük koşulu; 05 yeni sayaç yerine mevcut seviye; 06 mevcut hysteresis; 07 yakın detay ve uzak performans; 08 mekanik değişmedi; 09 seçenek yok; 10 mevcut ekipman okunur; 11 ince işaretler yakın seviyede; 12 bot/harita/istatistik yok; 13 ek loop yok; 14 3 seviye x 6 mesafe; 15 geçiş/gerçek cihaz açık; 16 izole test ve kaynak eşitliği gerçek görünümün yerine geçmez.

Testler: {"faces":13,"world":3,"lod":19}, VISUAL01 tekrar {"textures":3,"garments":18,"identity":41,"textureRange":[219,251]}, yaşam {"released":1,"cachedGeometryDisposed":0,"cachedMaterialDisposed":0,"privateMaterialDisposed":1}. REDESIGN01–08 tekrar başarılı. Geri dönüş birebir. Mevcut eski testin eksik bağımlılığı düzeltildi, CI sonucu bekliyor. Gerçek Three.js model testi ve FACTION01 Chromium testi ayrıca çalıştırılacak. Ana dal değişmedi.


---

## Kaynak: [docs/FO_AI_VISUAL03_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_AI_VISUAL03_TR.md)

# AI VISUAL03 — Kıyafet biçimi ve önceki gerçek model regresyonu

Taban VISUAL02 99c59c28e3298e33a15f8266504a6623bebb98af. Genel CI #46203987417 PASS. Gerçek Three.js #46203987433 FAIL: Milis modelinde 3 V112 camouflage kaldı; Chromium adımına geçilmedi. Eski test gevşetilmedi. Kalan tam V112 malzeme adı taşıyan meshlerde orijinal renk, roughness, vertexColors ve diğer yüzey özellikleri korunarak yalnız albedo haritası sivil kumaş dokusuyla değiştirilir; kaynak materyal mutasyona uğramaz. Paylaşılan clone cache, mevcut FO_MILIS02_ASSETS korumasına dahil. İki mevcut ceket cep geometrisi aynı konum ve boyutla yuvarlatılmış; silahlar ve asker karakterleri değişmez.

## İlk geçiş
01 Problem Framing: gerçek testte kalan kamuflaj; düz dikdörtgen cep biçimi kaynak bulgusu. 02 The Door Problem: kimlik, malzeme paylaşımı, LOD, rol ekipmanı, mevcut rig ve pozlar korunur. 03 Conceptual Integrity: iki sivil kıyafet ve asker ayrımı, mevcut renkler korunur. 04 Leverage Points: mevcut son malzeme seçimi ve packed cep geometrisi. 05 Lateral Thinking: yeni kıyafet modeli, yeni decal veya aynı geometri üzerinde şekil; sonuncusu. 06 Design by Discovery: packed mesh, cache, kumaş dokusu ve özgün malzeme. 07 Contradiction Thinking: mesh artışı yok, az ek üçgen, rol ayrımı ve kumaş uyumu birlikte. 08 MDA: mekanik aynı; daha doğal yüzey hedefi. 09 Interesting Decisions: yeni rol/ekipman avantajı yok. 10 Design as Communication: sivil görünüm; sınıf işaretleri ve mevcut kit rengi aynı. 11 Cognitive-Centered Design: düşük kontrast, küçük geometrik ayrıntı. 12 Focus: yalnız karakter kumaşı; önceki silah çalışması, bot, harita, mekanik aynı. 13 KISS: mevcut paket ve kaynak yöneticisi. 14 Thorough: simetrik normal, sınırlı boyut, aynı cep konumu, ortak doku. 15 Premortem: kamuflaj kalması, cache dispose, yüzey yanlış recolor, yeni mesh maliyeti. 16 Intellectual Integrity: test sonucu ve estetik tahmin ayrı. İlk uygulama izole sonuç {"geometry":295,"materials":5}.

## İkinci geçiş
17 Reflection-in-Action: yuvarlatma fonksiyonu (.5,.25,.25) yüz içi noktasının aynen düz yüzeyde kaldığını gösterdi. 4 segmentli örnek yerine 2 segmentli kutu, merkez/kenar orta/köşeleri koruyarak küçük cepte gereksiz ara örnekleri azaltır; görsel eşitlik iddia edilmez. 01 hedef aynı; 02 cep bağlantıları ve normal dönüşümü korunur; 03 kıyafet kimliği aynı; 04 tek segment parametresi; 05 yeni LOD yerine küçük şekil bütçesi; 06 mevcut packed birleşim; 07 ayrıntı ve maliyet dengesi; 08 mekanik aynı; 09 seçim etkisi yok; 10 sınıf rengi aynı; 11 küçük detayın algısı açık; 12 kapsam genişletilmedi; 13 yeni render döngüsü yok; 14 sonlu normal ve simetri tekrar sınandı; 15 gerçek Three.js ve WebGL testleri gerekli; 16 {"geometry":295,"materials":5}, tersine dönüş birebir, önceki testler tekrar çalıştırıldı. Görsel inceleme ve fiziksel FPS yok. Hata giderme adayının gerçek model testi henüz doğrulanmadı. Main değiştirilmedi.


---

## Kaynak: [docs/FO_AI_VISUAL04_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_AI_VISUAL04_TR.md)

# AI VISUAL04 — Yüz, baş ve vücut oranları

Taban: VISUAL03 ca641520d7d59f64e4b1b44d7fdf43a78948f0cc. Üretim commit b84ec3745b88d04669f987245ef93278236f3dd0; HTML efad7cc46462e4d7d4dcf4793ae9bee9c164c0b2.

- Ortak baş geometrisi: çene genişliği, şakak geçişi, burun köprüsü ve ucu, göz çukuru, elmacık kemiği, dudak, alın ve çene ucu için sınırlı, sürekli şekil düzeltmeleri. Üç mevcut yüz varyantı ile yakın/uzak geometri korunur. Yeni yüz mesh'i yok.
- Gövde: göğüs, karın, kalça, üst bacak, baldır, üst kol ve önkolun mevcut yüzeylerine bölgesel hacim dağılımı. V247'nin yüksek/düşük detay üretimi aynı fonksiyonu kullanır. Eklem uçlarında değişiklik sıfıra iner; boy, pivotlar, animasyon iskeleti, fizik, hitbox, silah, AI ve oyun kuralları değişmez.
- Sayısal doğrulama: 1617 baş + 3528 gövde örneği, 5145 toplam. Sonlu koordinatlar, yüz simetrisi, Y ve uç konumları, sınırlı yer değiştirme; 1 dolu inline script parse. Üç çağrı değişikliği ve yardımcı blok tersine alındığında VISUAL03 tam kaynakla aynı. Yeni mesh/vertex eklenmedi; gerçek FPS, görsel beğeni ve gerçek Three.js/WebGL sonucu henüz doğrulanmadı.
- Önceki VISUAL03 gerçek model kabulü bu tur doğrulanamadı. Eski regresyonlar değiştirilmedi. Yeni test scripts/check-ai-visual04.mjs, genel CI ve mevcut gerçek Three.js/WebGL akışı aday dalında çalışacak şekilde bağlandı.

AI THINKING CORE: kapsam yüz/baş/vücut, alternatif yeni model yerine mevcut ortak geometri, korunacak animasyon ve LOD, uçlarda süreklilik; ilk sözdizimi denemesinde üstel ifadenin unary minus önceliği düzeltildi, ardından sayısal/parse ve tersine dönüş testi geçti. İkinci geçişte yeni parça veya malzeme eklememe, mevcut derinlik ve kostüm ayrımını koruma, gerçek görsel kabulü açık tutma seçildi. Katsayılar geliştirici adayıdır; oyuncu onayı değildir. Main değiştirilmedi.

## VISUAL04-B — Yüz detaylarının gerçek yüzeyle bütünleşmesi
- Üretim commit 2beee0cdee9d131a724b53a13c2dec94443cc03d; oyun blob 7846c7e59b76a719807947057915cc3e4d51144d.
- Önceki sabit Z koordinatları üç ayrı baş geometrisinin yüzeyiyle uyuşmayabiliyordu. Gerçek indeksli baş üçgenlerinden ön yüz derinliği barycentric interpolasyonla bulunur. Göz/kaş/ağız/sakal parçalarının mevcut packed geometri noktaları bu yüzeye yerleştirilir. Siluet dışındaki noktalar kendi parça merkezine yaklaşır; derinlik bulunamazsa güvenli eski koordinat fallback'i. Rölyef kalınlığı %70, yüzeye gömülme 0.8 mm; bu geliştirici aday değerleridir.
- Üç mevcut baş varyantına göre paylaşılmış geometri cache'i FO_MILIS02_ASSETS içinde, mevcut kaynak yaşam döngüsü kapsamında. Yeni model mesh'i, indeks sayısı veya kare başına yüz hesabı yok. Yeni küçük paylaşımlı buffer geometrileri oluşur; eski fallback şablonları korunur. Asker yüz maskeleri, IFF, silah, AI, mekanik, animasyon pivotları değişmez. Önceki yakın/uzak görünürlük kuralı korunur.
- 5145 önceki sayısal şekil örneği + 1457 üçgen derinlik/yerleşim kontrolü PASS; önceki VISUAL02 testleri (13 yüz, 3 dünya silah paleti, 19 LOD) PASS. Yeniden oluşturulmuş üç baş grid'i ve yaklaşık aksesuar noktalarıyla 2079 ek sayısal örnek: 12 siluet düzeltmesi; tüm noktalar destekli; maksimum mutlak rölyef 12.784 mm. Bu örnekler gerçek Three.js geometrisi veya ekran görüntüsü değildir. Gerçek Three.js script'i beş sınıf x üç milis varyantında her nokta için derinlik, cache paylaşımı ve LOD geri dönüşünü ek olarak kontrol eder; sonucu henüz alınamadı.
- İlk geçişte mevcut yüz parçalarının sabit koordinatları tespit edildi. İkinci geçişte yeni yüz mesh'i eklemek yerine gerçek üçgen yüzeyine uyarlama, sınırlı rölyef, silhouette trim ve paylaşılan cache seçildi. Mevcut CI eşikleri korunur. Ana dal değiştirilmedi; push workflow sonuçlarını mevcut bağlayıcı doğrudan listeleyemiyor, gerçek görsel kabul açık.


## VISUAL04-C — Boyun, omuz, göğüs, bel ve kalça geçişleri
- Üretim commit 0bd17586bffa32134bd93637802a57e41c995f7f; HTML blob 6c8e4b8f6c9efdd43db22abcc5100a478a199ed8. Mevcut boyun profili altta 6 mm ve üstte 12 mm uzatıldı; karın alt yüzeyi 18 mm içeri uzatıldı. Göğüs altı 4 mm daha derin, üst göğüs omuz/boğaz geçişinde 5–8 mm yarıçap değişimi. Omuz ve kalça bağlantı profilleri en fazla 5 mm genişletildi. Eski sıra sayıları, mesh ve geometri örnek sayıları korunur. Bu ölçüler tasarım adayı, gerçek görsel kabul değildir.
- Boyun artık yüzle aynı üç ten materyalini kullanır; sınıf kıyafeti gövde genişliği boynu deforme etmez. Baş, gövde ve uzuv pivotları, rol ekipmanı, animasyon algoritması, silahlar, botlar, fizik ve hitbox değişmez. Gövde/eklem yüksek-düşük detay üreticileri aynı profili kullanır. Yeni mesh ya da kare başına hesap yok.
- İlk geçiş: kaynakta boyun sabit ten rengi ve sınıf ölçeği, bel/pelvis nominal örtüşmesi 10 mm, hareket bob terimi yaklaşık 15 mm'ye ulaşabilir. İkinci geçiş: yeni bağlantı mesh'i veya dinamik skinning yerine mevcut profillerin iç örtüşmesi, sınırlı şekil ve renk uyumu; nominal ±18 mm bob için eksenel örtüşme kontrolü. Bu, eğik/rotasyonlu bütün pozlarda tam yüzey örtüşmesi kanıtı değildir.
- 5145 anatomi + 1457 yüz derinliği + 56 geçiş kontrolü PASS; 1 dolu inline script parse PASS. Yedi kaynak düzenlemesi geri çevrildiğinde önceki VISUAL04-B tam kaynak birebir. Gerçek Three.js script'inde iki takım × beş sınıf × üç varyant boyun rengi/ölçeği, yüksek-düşük detay bel örtüşmesi kontrolü eklendi. Hierarchy mock'a yeni profil yardımcısı dahil edildi. Gerçek CI/WebGL sonucu ve insan görsel onayı bu tur alınamadı. Main değişmedi.


## VISUAL04-D / FINAL — El, parmak, bilek, ayak ve botlar; kapsam kapanışı
- Üretim commit 52f4286d704f24303af03d5b80d378d3ace608e8; oyun HTML blob 1aca56cfdc9d8a77347937249a312f15a1d357df. Avuç/bilek, başparmak, dört parmağın farklı uzunluk ve kıvrımı, eklem çizgisi, ayak bileği, topuk, taban kemeri ve burun biçimi mevcut geometriler üzerinde geliştirildi. Bot tabanı Y ölçüsü ve ayak uzunluğu, animasyon/ateş pivotları, tutuş hedefleri, oyun fiziği, bot davranışı ve silahlar korunur. Yeni mesh, yüz sayısı, materyal ve kare başına hesap yok. Katsayılar geliştirici adayı; görünüm ve tutuş kesişimi gerçek sahnede ayrıca onaylanmalıdır.
- Birinci geçiş: mevcut V107/V176 el geometrisi, V132 ayak parent'ı ve V158 bot ucu incelendi; yeni el iskeleti yerine mevcut pozlara bağlı biçim ve kaplama seçildi. İkinci geçiş: ilk sayısal sınama eski avuç alt yüzünün 4 mm kaymasını içermeyen bir sınır kullandı; eski kayma korunarak sınırlama doğru fiziksel ölçüye getirildi; tüm sayısal ve geriye dönüş kontrolü geçti. Silah modeline ve tutuş hedeflerine dokunulmadı.
- VISUAL04 toplu sayısal kontroller: 1617 baş + 3528 gövde + 1457 yüz derinliği + 56 geçiş + 16852 el/ayak = **23510/23510**. Ayrıca önceki 2079 yaklaşık yüz örneği, VISUAL01/02/03 regresyonları ve 10/10 karakter hiyerarşisi/muzzle mock fixture başarılı. Fixture'lar bu ortamda JS uyarlamasıyla yürütüldü; gerçek Three.js/WebGL değildir. Bir dolu inline script parse PASS; altı D kaynak düzenlemesi geri çevrildiğinde C kaynak birebir. Gerçek model script'i ortak avuç geometrisi, bot parça sayısı, sonlu normaller, taban yüksekliği, önceki yüz/LOD/eklem testlerini içerir.
- **VISUAL04 uygulama kapsamı A–D tamamlandı; gerçek model ve oyuncu görsel kabulü AÇIK.** Mevcut GitHub bağlayıcısı push koşularını listelemiyor; yerel ortamda Three.js/Playwright yok, GitHub ağına erişim yok. Bu yüzden Chromium veya gerçek model PASS iddiası yok. Main değiştirilmedi, mevcut aday dalında saklandı. Sonraki görsel aşamadan önce gerçek model testi ve ekran görüntüsü kabulü önceliklidir.


---

## Kaynak: [docs/FO_AI_VISUAL05_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_AI_VISUAL05_TR.md)

# VISUAL05 — Karakter animasyonları

## A — Yürüyüş, koşu ve ayak teması
Taban: VISUAL04 FINAL 6293d752ca066403ac545ce3a4ac80f5ff90ca0a. Üretim commit 5f8bb152c43e5604f1aacc8e8d545457414dfa0c; HTML 099b933f2fda4d337696668918b0458b31fcc726.

İlk geçiş: V291 adım amplitüdü düşük-orta hızda plato oluşturuyordu; V196 görsel zemin düzeltmesi havadaki ayak için de en az .08 ağırlık uyguluyordu. İkinci geçiş: eski eğriyi kaldırmak yerine görsel adaptör, yumuşak hız geçişi ve faza bağlı diz kıvrımı; temas düzeltmesi gerçek hareket ve mevcut görsel destek ağırlığına bağlı, salınım sırasında sıfıra inebiliyor. Maksimum temas .68. Sınıf farklılıkları, çömelme girdisi, silah tutuşu, gerçek hız/konum, hitbox, AI ve sesler korunur. Yeni mesh yok; aday katsayılar görsel onay gerektirir.

70.804 örnek PASS (5 rol, 11 hız, 5 çömelme düzeyi, 8 yön, 32 faz; 404 temas örneği). Sonlu değer, yarım çevrim sağ/sol eşleşmesi, durağanlık ve monoton destek; maksimum ham diz .951 rad, kalça .58 rad. 1 inline JS parse PASS. Üç kaynak değişikliği geri alındığında VISUAL04 FINAL birebir. Bu sayısal kontroller gerçek oynanış veya FPS ölçümü değildir. CI ve mevcut gerçek Three.js/Chromium akışına bağlandı; sonuçlar doğrulanmadı. Main değişmedi. Sonraki: B çömelme/duruş/dönüş geçişleri, C taşıma ve ölüm animasyonları, D bütünleşik görsel regresyon.

## B — Çömelme, duruş ve dönüş
Görsel duruş adaptörü: dönüş adımlarının hız/çömelme ile yumuşak sönümü, iki taraflı simetri, ağır sınıf farkı; çömelmede sınırlı kalça karşı fleksiyonu ve genişlik, duruşta daha az nefes salınımı. Fiziksel çömelme yüksekliği, bot.pos, legYaw/aim ve hareket hızları değişmez.

## C — Taşıma, düşüş ve ikincil hareket
Sakin taşıma pozuna giriş yavaş, çıkış hızlı; çatışma durumunda önceki anlık sıfırlama korunur. Şarjör ve ateş animasyonlarının mevcut zamanlayıcıları ve hedefleri değiştirilmedi. Ölüm düşüşü mevcut başlangıç ayak bileği açılarını da saklar, yumuşak başlangıç karışımı ve ayrı fleksiyon/oturma eğrisi kullanır. Ölüm süresi, root düşüş mesafesi ve nihai rotasyonlar aynı. İkincil aksesuarların yarım frekanslı kosinüsü faz sarımında sıçrama yapıyordu; tam çevrimli eğriyle düzeltildi.

## D — Birleşik regresyon ve kapanış
Üretim commit 082d9fdc69796e44eade990713f9219936d09846, HTML blob 32219918289a4e92df08e18c7db0f955f939d32b. A 70804 + B/C 10380 = 81184 sayısal örnek PASS. VISUAL01–04 mevcut regresyonları PASS (VISUAL04 23510 örnek). Inline script parse PASS. 12 yeni kaynak düzenlemesi geri alındığında A kaynak birebir. D için gerçek model/Chromium CI bağlantısı korunuyor, sonuçlarına bu oturumda erişilemedi. Hareket eğrilerinin insan gözüyle kabulü, gerçek FPS ve uzun maç sonucu açık. A–D kod kapsamı tamamlandı; main değiştirilmedi. Yeni mesh yok. Aday ayarların görsel tercih olduğu, fizik veya bot kararı olmadığı ayrımı korunmuştur.


## 30 Kasım 2026 — CI yeniden doğrulaması
Test-only commit `2bbf07aa72ce4f558bbc8bd13341c43cf9fcc74e`: VISUAL04 koordinat kontrolünde +0/-0 için tam sayısal eşitlik kullanıldı; tolerans genişletilmedi, index.html değişmedi. [Genel CI 46374570757](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46374570757) PASS; REDESIGN01–08, VISUAL01–05, VISUAL04 23510 ve VISUAL05 81184 sayısal kontrol başarılı. [Gerçek Three.js/Chromium 46374570755](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46374570755) PASS; 30 model ve mevcut faction/MILIS10 regresyonları. Bu koşu VISUAL05 animasyonlarının özel canlı hareket kabulü veya insan görsel değerlendirmesi değildir. [Tarayıcı artifact](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46374570755/artifacts/15355901898). İnsan görsel kabulü, özel canlı animasyon gözlemi, fiziksel cihaz FPS ve main birleştirmesi açık. Bot AI, oyun mekanikleri ve main değiştirilmedi.


---

## Kaynak: [docs/FO_MILIS02_03_VISUAL_ACCEPTANCE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS02_03_VISUAL_ACCEPTANCE_TR.md)

# FRONT OPERATION — Milis FO_MILIS02/03 görünüm ve kalite kabul kaydı

Tarih: 27 Kasım 2026. PR: https://github.com/zxc28tarik/FRONT-OPERATION/pull/69  
Geliştirme dalı: `art/fo-milis02-outfit-refinement`  
Taban: `art/v292-crouch-transition`. **Main'e merge yapılmadı.**

## Kapsam

- Kırmızı takımda orijinal V25/V106 insan kafası, silah pivotları, mevcut sınıf silahı ve animasyon rig korunur.
- İki sivile yakın milis kumaş paleti: koyu gri/füme ceket ve toprak tonlu iş kıyafeti; üç başlık/yüz varyasyonu.
- Ağır askerî kask ve yelek görselde saklanır; fizik, isabet alanı, nişan, saldırı, karar, takım, görev ve bot rota kodu değişmez.
- FO_MILIS03 düz renkli kumaşı, **tek kez oluşturulan ve bütün milisler arasında paylaşılan** üç adet 64×64 veri dokusu ile değiştirir (renk mikro-dokusu, kabartma hissi, pürüzlülük). Yeni dinamik gölge yok.
- V163 gövde üzerindeki mevcut gölgeli köşe/temas renkleri `vertexColors` materyal varyantıyla korunur.
- Mevcut uzaklık seviyelerinde küçük yüz ve dikiş detayları kapatılır, kask tekrar açılmaz.

## Kod ve test

- Oyun kodu farkı yalnız `index.html` içindeki `FO_MILIS02_BEGIN/END` sunum bloğunda ve ilgili mevcut çağrı adındadır.
- `scripts/check-soldier-scene.mjs` orijinal 10 sınıf/takım iskeleti, namlu pivotu ve milis/asker ayrımını sınar.
- `scripts/check-soldier-real-geometry.mjs` gerçek Three.js geometrileri, ekipman, animasyon, yüz, 2 kumaş, 3 başlık, LOD, malzeme haritaları ve gövde köşe gölgelerini sınar.
- `scripts/browser-milis02-visual.mjs` izole Chromium/WebGL koşulunda 5 sınıf × 3 görünümü, farklı kameraları ve 5/15 karakter sahnelerini çizer. Ekran görüntüleri ve rapor GitHub Actions arşivinde tutulur.
- `scripts/browser-v316-class-equipment.mjs` mevcut sınıf-ekipman/kontrol davranışlarını korumayı sınar; güncel üst taban ile milis dışı **birebir kaynak eşitliği** ayrı olarak doğrulanır.

## Başarılı sonuç (V3 kumaş + gövde gölgelendirmesi)

WebGL çalışması: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46014184249  
Sonuç: **PASS**, 15 karakter/varyasyon denetimi, **20** gerçek Chromium görüntüsü (5 sınıf × ön/çeyrek/arka/yüz yakın plan), gerçek Three.js/LOD kontrolü.

| İzole sabit kamera | Görünen mesh | Çizim çağrısı | Üçgen |
| --- | ---: | ---: | ---: |
| Asker, 5 model | 680 | 681 | 207.144 |
| Milis, 5 model | 505 | 506 | 151.932 |
| Asker, 15 model | 2.040 | 2.041 | 621.428 |
| Milis, 15 model | 1.516 | 1.517 | 456.342 |

V316 sınıf ve ekipman gerçek Chromium regresyonu ayrıca başarılı: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46014184100\n\nBu ölçümler *gerçek oyunun FPS'si değildir*. Takım donanımları da farklı olduğu için doğrudan eşit model karşılaştırması sayılmaz. Kare süreleri, düşük donanım ve gerçek maç FPS'i ayrıca ölçülmelidir. Oluşturulmuş görsellerin sanat yönetimi açısından yakın plan insan kontrolü henüz tamamlanmamıştır.

## Açık işler

- 5 sınıfın ek yakın plan yüz görüntüsü CI ile oluşturuldu; sanat yönetimi açısından öznel yakın plan kabulü kullanıcı incelemesini bekliyor.
- PC ve mobil hedef cihazlarda gerçek maç kare süreleri ve kalite incelemesi.
- GitHub PR #69 taslak durumda; test sonucu ve kullanıcı kabulü olmadan ana dala birleştirme yapılmaz.

## FO_MILIS04 / FO_MILIS05 — gerçek ekran görüntülerine göre düzeltme

20 gerçek WebGL görüntüsü ve göğüs/başlık yakın planı insanlar tarafından incelendi. İlk V2/V3'teki kıyafet ön panelleri fazla hacimli ve dikdörtgen göründüğü için askeri göğüs zırhını andırıyordu.

- Önceki kalın iki panel kaldırıldı; gövdenin mevcut şekillendirilmiş kıyafeti esas alındı. Ön dikiş, cep şeridi ve etek ucu çok ince geometriyle yapıldı.
- V248–V252 tespitli omuz kalkanları ve göğüs/omuz kayışları milislerde gizlendi. Doktor sırt çantası, mühendis paketi, heavy taşıma paketi, bot silahı ve rig korunuyor.
- Askerî kırmızı bel kumaşı milis pantolonu paletine dönüştürüldü; mevcut sağlıkçı ve sınıf donanımı ayrımı korunuyor.
- Baş sargısı üst kısmı kapatıldı; fazla iri yüz kılı ve kaş parçaları inceltildi.
- Son V5 rötuşu: kalın parlak kırmızı göğüs IFF işareti gizlendi, kollardaki takım işareti koyu-kırmızıyla sadeleştirildi.
- Önceki 20 kare arşivi: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46014184249 . V4 temel görsel+gerçek geometri PASS: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46015461721
- **FO_MILIS05 final gerçek WebGL PASS**: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46015770868 . 15 sınıf/varyasyon, 20 ekran görüntüsü, mavi asker kimliği, milis omuz/yelek gizleme, takım işaretleri ve 5/15 karakter çizim yükü doğrulandı. Final V316 sınıf-ekipman PASS: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46015750524 .
- V5 izole sabit kamera, 15 asker: 2.041 çizim çağrısı / 621.428 üçgen; 15 milis: **1.448 çizim çağrısı / 454.796 üçgen**. V3 milis 1.517 / 456.342 idi: **69 daha az çizim çağrısı** (bu testte yaklaşık %4,5 azalma). Gerçek maç FPS ölçümü değildir.
- V5 ekran görüntüleri kaynak kontrolüyle yan yana incelendi: ön askeri levha/kalın kayışlar azaldı, ikinci kıyafetin kafa sargısı kapandı, ön askerî kırmızı IFF görünmüyor. Öznel estetik/oyuncu onayı yine ayrı.

Yalnızca görsel çizim ve testler değişti. V4 geçtikten sonra V5 için ayrıca CI koşturuldu; mobil/PC gerçek oyun FPS'i henüz ölçülmedi.


---

## Kaynak: [docs/FO_MILIS03_WEAPON_IDENTITY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS03_WEAPON_IDENTITY_TR.md)

# FRONT OPERATION — MILIS03: Milis silah kimliği ve görsel kalite

Tarih: 28 Kasım 2026
Taban: `art/fo-faction01-team-weapons-molotov`, commit `d3f3bfc2`
Çalışma dalı: `art/fo-milis03-weapon-identity`

## Kullanıcı talebi ve sınırlar

Milis cephanesini sadece isim veya rastgele malzeme değiştirerek değil, ayrı siluetlerle geliştir. Mevcut Asker cephanesi, onaylı KISS menü/HUD, haritalar, görevler ve bot karar sistemleri korunacak. Bu aşama görsel/işitsel sunumla sınırlıdır: silah isabeti, nişanı, hasarı, mühimmatı, atış hızı, geri tepmesi, gerçek el bombası/Molotof/roket fiziği ve oyun kuralları değişmez.

## Uygulama

| Milis silahı | Özgün birinci şahıs geometrisi | Görsel ayrım |
| --- | --- | --- |
| AKM | Damgalı gövde, ahşap ön/arka kaplama, kıvrımlı şarjör | Uzun ahşap piyade tüfeği |
| Uzi | Köşeli metal gövde, kabzada şarjör, ince katlanır dipçik | Kısa ve kompakt siluet |
| SVD Dragunov | Uzun namlu, ahşap kundak, yana konumlu dürbün | Uzun menzilli eski tip tüfek |
| PKM | Gövde, mühimmat kutusu, bipod, ahşap dipçik | Büyük makineli tüfek silueti |
| TT-33 | Çelik sürgü, ince ahşap kabza, nişangâh | Klasik dar tabanca |
| RPG-7 | Uzun yeşil namlu, geniş arka çıkış, önde mühimmat silueti | Asker Carl Gustaf modelinden bağımsız |
| Molotof | Cam gövde, iç sıvı, etiket, bez fitil | Asker el bombasından bağımsız |

- `foBuildMilisViewmodel()` milisin yedi ekipmanı için prosedürel özgün modeller oluşturur. Onaylı mavi takım modellerine dokunulmaz.
- Üçüncü şahıs milis silahları sınıflara göre ayrıca ayrıntılandırılır; mevcut silah pivotu, görünür namlu başlangıcı ve karakter bağlantıları korunur. Yeni detaylar mevcut gövdenin altına bağlanır; eski pivot çocuk sayısı değişmez.
- `SoundEngine._resolveWeaponProfile()` içinde AKM, Uzi, SVD, PKM, TT-33, RPG-7 için ayrı ses imzası tanımlanır.
- V273 ortak namlu atlasını kullanan altı ayrı görsel parlama profili eklendi; Molotof için mevcut alev/alan hasarı görsel ve oynanış sistemi korunur.
- V287 silah çekme/taşıma render-pozu yedi silah için ayrı parametre alır.

## Doğrulama ve kabul

- Tek HTML oyun kodu ayrıştırması yerel JS parser ile kontrol edildi; bu **tarayıcı kabulü değildir**.
- CI'da `scripts/check-soldier-scene.mjs`, orijinal silah pivotunun çocuk sayısını değiştirince hata verdi. Ana bağlantı değişmeyecek şekilde düzeltme yapıldı; bu kontrol hafifletilmedi.
- Geniş kod/AI regresyon akışı: `.github/workflows/check.yml` (dal push tetikler).
- Gerçek Chromium/WebGL: `scripts/browser-faction01.mjs` artık yedi milis silahını sırayla çizer, geometri, pozisyon, ses/parlama profili, üçüncü şahıs eşlemesi ve ekran görüntülerini raporlar. Üç mod × iki takım ve Molotof kabul testleri korunur.
- HTML kopyası ve SHA256, `export-faction01-html.yml` ile GitHub Actions artifact olarak üretilir.
- **Durum (28 Kasım 2026):** Kodlandı; geniş regresyon **başarılı** ([CI 46151814042](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46151814042)), gerçek Chromium/WebGL **başarılı** ([test 46151814036](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46151814036)). Test yedi milis modelinin çizimini ve ekran görüntülerini, ayrıca üç mod/iki takım ve Molotof senaryolarını kapsadı. HTML dışa aktarımı **başarılı** ([artifact 46151747392](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46151747392)); HTML'nin oyun kaynak kodu test edilen sürümle aynıdır. Kullanıcı görsel kabulü, gerçek FPS ve mobil cihaz performans ölçümü açık. Son QA commit: `5dfa5953`.


---

## Kaynak: [docs/FO_MILIS04_VIEWMODEL_POLISH_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS04_VIEWMODEL_POLISH_TR.md)

# FRONT OPERATION — MİLİS04: Silah yüzeyleri ve birinci şahıs kamera uyumu

Tarih: 28 Kasım 2026
Taban: art/fo-milis03-weapon-identity
Dal: art/fo-milis04-viewmodel-polish

## Görsel inceleme ve sebep

Gerçek Chromium/WebGL testinin MİLİS03 ekran görüntüleri açılıp AKM, Uzi, SVD, PKM, TT-33, RPG-7 ve Molotof tek tek kontrol edildi. İlk sürümde AKM/Uzi/PKM gövdelerinin sert, karanlık prizmatik silueti ve kamerada kapladığı alan fazla; milis oyuncunun kolları da mavi asker kıyafeti kullanıyordu. Bu tur yalnız görsel işlemleri içerir.

## Uygulama

- AKM, Uzi, SVD, PKM ve TT-33 gövde yüzeyleri daha açık yaşlandırılmış metal, düşük poligonlu pahlı gövde ve bağlantı detaylarıyla yeniden işlendi.
- AKM alıcı kapağı, ahşap yüzeyleri; Uzi yan gövde/kapak/katlanır dipçik; SVD ahşap ön gövdesi; PKM mühimmat kutusu/kapağı; TT-33 sürgüsü görsel katmanlarla ayrıştı.
- RPG-7 dış tüp halkaları ve metal bitişleri eklendi. Molotof etiket/sıvı ayrıntıları belirlendi.
- Askerlerin mavi üst kol ve eldiven materyali milis birinci şahıs modelleri için koyu, nötr kumaş/eldiven olarak farklılaştırıldı. Mavi takım kaynak materyali mutasyona uğratılmadı.
- Yedi silah için yalnız görsel kök grubu ölçeği ve hipfire yeri düzenlendi; namlu ve kovan görsel bağlantı noktaları modelin içinde kalır. Oyun hasarı, mühimmat, hız, isabet, geri tepme, bot kararları ve roket/Molotof davranışı değişmez.
- HTML üretimi için MİLİS04 ayrı artifact adıyla dışa aktarılır.

## Sonuç ve karşılaştırma

Chromium/WebGL üzerinden MİLİS03 ve MİLİS04 görüntüleri ayrı ayrı incelendi. MİLİS04'te gövde konturları daha okunaklı, milis kıyafeti tutarlı, namlu ve ekranın sağ alt bölgesindeki işgal edilen alan küçüktür.

MİLİS03 -> MİLİS04 birinci şahıs model gözlemleri (model başına, tek test çalıştırmasından):
- AKM: 57 -> 67 mesh, 1164 -> 1324 üçgen.
- Uzi: 56 -> 61 mesh, 1100 -> 1104 üçgen.
- SVD: 58 -> 65 mesh, 1380 -> 1416 üçgen.
- PKM: 63 -> 76 mesh, 1252 -> 1448 üçgen.
- TT-33: 42 -> 43 mesh, 700 -> 712 üçgen.
- RPG-7: 53 -> 57 mesh, 1408 -> 1416 üçgen.
- Molotof: 16 -> 18 mesh, 511 -> 439 üçgen.

Bunlar *model geometri sayaçlarıdır*, gerçek FPS testi değildir. Düşük donanım ve mobil cihaz performansı ayrıca ölçülecektir.

## Doğrulama kanıtları

- Tam JS ve regresyon: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46156369529 — başarılı.
- Gerçek Chromium/WebGL: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46156369492 — başarılı. Üç mod × iki takım, yedi milis silahı, kamera ölçeği ve yanlış mavi üniforma materyali yokluğu, Molotof testleri.
- Son MİLİS04 HTML export: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46156366376 — başarılı; commit ec066db1, kaynak indeksinde MİLİS04 değişiklikleri mevcut. Export edilmesiyle bir sonraki committe yalnız QA dosyası değişti, oyun HTML kodu aynı kaldı.

**Durum:** Kodlandı, otomatik testler kabul edildi, ekran görüntüleri manuel incelendi. Kullanıcının görsel kabulü ve cihaz/FPS kabulü açık. Henüz ana dala birleştirilmedi.


---

## Kaynak: [docs/FO_MILIS05_GRIP_ADS_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS05_GRIP_ADS_TR.md)

# FRONT OPERATION — MİLİS05: El tutuşu, Uzi / PKM mekanik görünümü ve ADS

Tarih: 28 Kasım 2026
Taban: `art/fo-milis04-viewmodel-polish`
Çalışma dalı: `art/fo-milis05-grip-mechanics`
Kapsam: yalnız görsel model ve görsel birinci şahıs nişan modeli

## Neden yapıldı?

MİLİS04'ün gerçek Chromium/WebGL ekran görüntüleri incelendiğinde Uzi ve PKM gövdelerinin hâlâ çok basit olduğu, milis eldiven/manşet birleşimlerinin keskin göründüğü ve bazı milis silahlarının ADS nişangâhlarının ekran merkezine oturmadığı görüldü. En büyük sapma SVD Dragunov dürbünündeydi.

## Yapılanlar

- **Uzi:** kurma kolu, gövde/kapak yüzeyi, tetik korkuluğu, kabza kademeleri, ayrı metal tel katlanır dipçik. Elle tutuş noktaları güncellendi.
- **PKM:** kabartmalı mühimmat besleme kapağı, metal bağlantılar, namlu kılıfı, ayrışmış mühimmat kutusu, görünür besleme fişekleri, boşluklu ahşap dipçik ve ayak destekleri. Destek eli yeri güncellendi.
- **Bütün milis silahları:** mevcut el animasyonlarına bağlanan, takım özelinde koyu renk manşet halkası, kumaş dikişi ve pahlı eldiven üst koruyucuları eklendi. Asker kıyafetleri değiştirilmedi.
- **SVD:** kör, siyah uçlu dürbün gövdesi yerine önü açık tüp, göz merceği halkası ve yarı saydam objektif camı oluşturuldu.
- **Görsel ADS:** AKM, Uzi, SVD, PKM, TT-33 ve RPG-7 için nişan referansları gerçek Chromium ekran görüntüsünde ölçülüp yalnız `viewmodelGroup` görsel X/Y ofsetleriyle düzeltildi. `WEAPONS` isabet, geri tepme, zoom/FOV veya mermi davranışı değiştirilmedi. SVD düzeltmesi özellikle büyütmeli nişan sırasında dürbünün sağa kaymasını giderir.
- Mevcut namlu parlaması, kovan bağlantı noktası, şarjör referansı, render pose animasyonları ve bot AI korunur.

## Tarayıcı ölçümü

Görsel merkezleme kontrolü: Test, her silahta kameraya göre nişan modelinin ekran merkezine sapmasını NDC X/Y olarak ölçer; merkez `(0, 0)`.

| Silah | Önce X | Sonra X | Önce Y | Sonra Y |
|---|---:|---:|---:|---:|
| AKM | 0.1278 | ≈0 | -0.1845 | 0.0004 |
| Uzi | 0.0798 | ≈0 | -0.0749 | 0.0017 |
| SVD | 0.4898 | ≈0 | -0.0874 | 0.0031 |
| PKM | 0.1471 | ≈0 | -0.1263 | -0.0020 |
| TT-33 | 0.1275 | ≈0 | 0.0086 | 0.0005 |
| RPG-7 | 0.1280 | ≈0 | -0.0278 | -0.0011 |

Bu ölçüm statik ADS referansının WebGL izdüşümüdür, insanla tamamlanmış oynanış kabulünün yerini tutmaz.

MİLİS04'e göre MİLİS05 ek birinci şahıs ağ/üçgen maliyeti:
- Uzi: +23 mesh, +828 üçgen, genel sahne ölçümünde +15 çizim çağrısı.
- PKM: +38 mesh, +1.400 üçgen, genel sahne ölçümünde +32 çizim çağrısı.
- Diğer silahlarda daha sınırlı artış görülür. Bu performans verileri gerçek cihaz FPS ölçümü değildir. PC ve mobil için ayrı FPS kabulü açık kalır.

## Test ve teslim

- Geniş JS/regresyon: [46158356889](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46158356889) — başarılı (ADS düzeltmesi), ve optik sonrası [46158592887](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46158592887) — başarılı.
- 6 görsel ADS merkezleme + 7 silah + 3 oyun modu × 2 takım + Molotof: [46158356973](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46158356973) — başarılı (optik gövde değiştirilmeden önce).
- Güncel optik sonrası canlı Chromium/WebGL testi ve negatif kontrol: [46158592929](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46158592929) — **başarılı**, 7 silah + 6 merkezlenmiş ADS görüntüsü + 3 mod × 2 takım + Molotof hasarı, dost ateşi kontrolü ve varlık temizliği; JavaScript hata sayısı 0.
- MİLİS05 tek HTML: [46158577241](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46158577241) — başarılı, `FRONT_OPERATION_MILIS05_HTML` artifact; oyun kaynak SHA256 `2326dd2698733a2aa134233ba41b721a897e8994680ff2a02a2af32a14aa44ae`.

## Kabul dışı / sınırlar

Gerçek telefon üzerinde FPS/bellek ölçümü yapılmadı. Mekanik değişiklik veya bot AI müdahalesi yapılmadı. Kullanıcı nihai görsel kabulü alınmadı. Ana dala merge yapılmadı.


---

## Kaynak: [docs/FO_MILIS06_VIEWMODEL_BATCHING_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_MILIS06_VIEWMODEL_BATCHING_TR.md)

# FRONT OPERATION — MİLİS06 / Görsel kaliteyi koruyan silah çizim optimizasyonu

Tarih: 28 Kasım 2026
Taban: `art/fo-milis05-grip-mechanics` (MİLİS05 tamamlandı)
Dal: `perf/fo-milis06-viewmodel-batching`
Geliştirme: `index.html`, `scripts/browser-faction01.mjs`, GitHub Actions test/dışa aktarım iş akışları
Kapsam: yalnız milis birinci şahıs silah çizim yolu; silah mekanikleri, asker modelleri, bot AI, haritalar ve görevler korunur.

## Tespit ve hedef

MİLİS05'teki ayrı metal, ahşap, kumaş, eldiven, mühimmat kapağı, Uzi dipçiği ve PKM yardımcı parçaları görsel olarak faydalıydı; ancak birbirinin aynısı malzemeyi kullanan sabit küçük parçalar ayrı çizim çağrıları üretiyordu. Birinci şahıs silahı çizilirken yapılması gerekmeyen çağrıları azaltmak hedeflendi.

## Kod tasarımı

`foMilis06BatchStatic(root,refs)`, milis silahı ve birinci şahıs elleri oluşturulup `foV336WeaponFinish` ve önceki yüzey iyileştirmeleri tamamlandıktan sonra **bir kez** çağrılır.

- Yalnız opak, statik, doğrudan grup üyesi, aynı malzemeli `THREE.Mesh` öğelerini bulur; `BufferGeometry` konum, normal ve UV verilerini grup yerel uzayında birleştirir.
- `THREE.Group` olarak animasyonu bulunan eller her el grubu içinde ayrı birleştirilir; hareket eden el grubunun konumu/rotasyonu değişmez.
- `refs.magazineMesh`, `refs.slideMesh`, `refs.boltMesh`, `refs.v287CoverParts`, isimli özel parçalar ve `userData` taşıyan özel parçalar korunur.
- Transparan, yarı saydam, farklı çizim sırası olan veya özgün geometri verisi desteklenmeyen nesneler birleştirmeden hariç tutulur. SVD dürbün camı ayrıca korunur.
- Gruplama sonucu kullanılmayan kaynak geometriler hemen serbest bırakılır; sahne temizliği kalan tüm geometriyi orijinal `disposeViewmodel` yöntemiyle temizler.
- MİLİS06 yalnız `root.userData.foMilisModelId` olan modellerde çalışır. Asker silahları, dünya karakterleri ve botlar bu fonksiyona girmez.
- Test için sadece model istatistiği tutulur: önce/sonra mesh sayısı, birleştirilen kaynak, yeni mesh, korunan üçgen sayısı ve hareketli referansların sağlamlığı.

## Gerçek Chromium/WebGL ölçümü

MİLİS05 referans testi: [46158592929](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46158592929).
MİLİS06 testi: [46161257892](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46161257892).
Ortam: aynı 1280×800 Chromium/WebGL (yazılım GPU test koşulları), aynı QA akışı; tam sahnede `renderer.info.render.calls` ölçüldü.

| Silah | Çizim çağrısı MİLİS05 | MİLİS06 | Azalma | Milis model mesh sayısı MİLİS06 öncesi→sonrası | Üçgenler değişmedi |
|---|---:|---:|---:|---:|---:|
| AKM | 2.121 | 2.080 | **41** | 73→24 | 1548 |
| Uzi | 2.126 | 2.077 | **49** | 84→22 | 1932 |
| SVD | 2.119 | 2.082 | **37** | 73→26 | 1838 |
| PKM | 2.157 | 2.083 | **74** | 114→27 | 2848 |
| TT-33 | 2.090 | 2.071 | **19** | 46→16 | 824 |
| RPG-7 | 2.101 | 2.076 | **25** | 63→22 | 1640 |
| Molotof | 2.080 | 2.070 | **10** | 21→11 | 551 |

MİLİS06 testinde 7 silahın tümünde otomatik kontrol `triangleCountAfter===baselineTriangleCount` başarılı, `batching.trianglesPreserved===true`, `batching.refsIntact===true`. 6 ADS nişangâh hizası, 3 mod × 2 takım, Molotof hasarı, dost ateşi ve temizlik kontrolleri başarılı; konsol JS hatası yok.

İki sürümün Uzi/PKM gerçek oyun ekran görüntüleri ayrıca yan yana görsel olarak incelendi: silah silueti, metal yüzey ve ellerin görünümü korunuyor. Ekran görüntülerinin tam piksel eşitliğini iddia etmiyoruz; farklı test koşularında dünya görünümünde küçük farklılıklar olabiliyor.

## CI / HTML

- Kod, tüm regresyon ve JS sözdizimi testleri: [46161257828](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46161257828) — başarılı.
- Gerçek Chromium/WebGL: [46161257892](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46161257892) — başarılı; ayrıntılı `faction01-report.json` ve PNG ekran görüntüleri iş akışı artifact'inde.
- Tek HTML dışa aktarma: [46161257855](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46161257855) — başarılı; artifact: `FRONT_OPERATION_MILIS06_HTML`.
- Kaynak HTML SHA-256: `9b45c3e5b8ab9a3ac8586ce020252b6eea72bbf16894a1f1b38454ab20d8e174`; export ile birebir.
- Ana dala merge yapılmadı.

## Sınırlar ve sonraki aşama

Bu testte toplam sahne çizim çağrısı azaldı; **gerçek telefon / PC donanımında FPS artışı henüz ölçülmedi**. Ayrıca gerçek GPU belleği, şarjör tekrar takıldığında oluşabilecek grafik artefaktları ve düşük seviye mobil GPU'lardaki shader/draw maliyeti ayrı performans kabulünde test edilmeli. Kullanıcı son görsel kabulü bekleniyor.
