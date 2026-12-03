# Görsel sunum ve animasyon geçmişi — V256–V295

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/V256_VIEWMODEL_SURFACE_FOUNDATION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V256_VIEWMODEL_SURFACE_FOUNDATION_TR.md)

# V256 — Birinci şahıs silah yüzeyleri, ilk paket

V255 tabanında sadece birinci şahıs viewmodel bölümü değiştirildi. HK416, MP7, MRAD, Minimi, P320, Glock18C ve Carl Gustaf için toplam 28 kutu geometri tanımı, düşük segmentli pah yüzeyi ile değiştirildi. El koruma, gövde, şarjör, tutuş, dipçik ve diğer seçili büyük yüzeylerde düz kutu kenarları yerine ışığı farklı açılarda yakalayacak kenarlar oluşturuldu. Mevcut ölçü zarfı, yerel dönüşüm ve malzeme korunur.

- Yeni mesh, doku, shader, ışık, gölge veya animasyon eklenmez.
- Bot modelleri, oyun istatistikleri, recoil, silah tutuşu, gerçek mermi yönü ve efekt bağlantıları değişmez.
- Geometri başına ek üçgenler vardır; test her silah için 450 ek üçgen sınırı uygular. Gerçek FPS henüz ölçülmedi.
- Test 12 viewmodeli, 7 değiştirilmiş silahı, tüm sahne düğümlerini, boyut zarflarını ve animasyon referanslarını önceki sürümle karşılaştırır. V255 karakter testi yeniden çalışır.
- GitHub Actions ve görsel inceleme sonuçlanmadan ana dala birleştirilmez.

V257: büyük yüzeylerin silaha özgü silüetleri; V258: görünür yüzey ayrımı ve malzeme tepkisi. Sonraki paketler üçüncü şahıs görselleri ve genel kabul testlerine ayrılacak. Bot davranışları en son.


---

## Kaynak: [docs/V258_WEAPON_PROFILE_FINISH_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V258_WEAPON_PROFILE_FINISH_TR.md)

# V257–V258 — Birinci şahıs silüet ve yüzey ayrımı

V256 tabanından iki iş paketi tek dalda ilerletildi. V257: 25 mevcut geometri tanımına sekiz farklı kesit profili (köşeli, kompakt, hassas, ağır, tutuş, destek, tabanca ve servis) uygulandı. P320 ve Glock18C ayrı kesit kullanır. Eski boyut zarfı ve bağlantı noktaları korunur. V258: dokuz mevcut paylaşılmış yüzey malzemesinin pürüzlülük/metallik değerleri ayarlandı; renkler, optik cam, nişangâh işaretleri, aydınlatma ve el malzemeleri korunur. Ortak yüzeyleri kullanan diğer elde taşınan araçlarda da malzeme tepkisi değişebilir.

Ek mesh, ışık, texture veya shader yok; mevcut geometrilerde üçgen artışı var. Test başına V256 üzerinde 300 ek üçgen sınırı, 12 viewmodel, sahne düğümü sayısı, yerel dönüşümler, boyutlar, animasyon referansları ve karakter kabul testi planlandı. Oynanış ve bot kodları değiştirilmedi. WebGL ve görsel/FPS onayı henüz alınmadı; ana dala birleştirilmez.

Sonraki: V259–V260 küçük yüzey ayrıntıları ve hareketli parçaların görsel sürekliliği. Bot zekâsı en son.


---

## Kaynak: [docs/V260_VIEWMODEL_DETAIL_CONTINUITY_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V260_VIEWMODEL_DETAIL_CONTINUITY_TR.md)

# V259–V260 — Birinci şahıs detay ve görsel süreklilik

V258 tabanında seçili pahlanmış silah parçalarına üç ortak 64×64 RGBA yüzey haritası (metal, polimer, kauçuk) eklendi. Desenler deterministik ve hafiftir; renk paleti, mevcut mesh sayısı, üçgenler ve aydınlatma korunur. Haritalar ve türetilen materyaller silah değişiminde yeniden kullanılır. Toplam ham doku verisi 48 KiB, mipmap hariçtir. Ek texture örneklemesi nedeniyle gerçek GPU maliyeti ölçülmelidir.

V260, mevcut şarjör görseli olan altı modelde doldurma süresine bağlı sınırlı görsel hareket ve başlangıç pozuna dönüş sağlar. Yeni el animasyonu yoktur; el-şarjör uyumu insan görsel incelemesinde kontrol edilmelidir. Cephane, hasar, ateş, nişan, recoil ve bot davranışı değişmez.

Test kapsamı: 12 viewmodel, 606 şarjör poz örneği, doku önbelleği, üç tur silah değiştirme, sabit geometri ve efekt bağlantıları, animasyonun bitiş/iptal sıfırlaması. V255 karakter kontrolü ve mevcut WebGL iş akışları korunur. Test sonuçları henüz doğrulanmadı; ana dala birleştirilmez.

Sonraki: V261–V262 optiklerin görsel yüzeyleri ve üçüncü şahıs silah silüetleri. Bot zekâsı en son.


---

## Kaynak: [docs/V262_OPTIC_WORLDMODEL_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V262_OPTIC_WORLDMODEL_TR.md)

# V261–V262 — Optik ve üçüncü şahıs silah görselleri

V261: üç optik türündeki yedi mevcut dış gövde parçası pahlanmış geometriye geçti. V259 ortak yüzey dokusu sistemi bu uygun parçalarda da kullanılır. Lens, reticle, konum, renk ve açıklık geometrileri korunur.

V262: beş sınıfta uzun silah yüzeylerinin mevcut geometri noktaları sınıfa özgü bir biçim katsayısıyla yeniden düzenlenir. Sadece V131 işaretli uygun silah parçaları hedeflenir. Geometri ve yüzey materyalleri ortak önbellekte saklanır. Boyut zarfı, bağlantı noktaları, şarjör animasyonu, efektler, karakter gövdesi ve oyun mekaniği korunması hedeflenir. Yeni mesh yok, üçüncü şahıs geometri üçgen sayısı değişmez. Optik dış gövdelerinde ek üçgenler bulunur.

Kabul: üç optik ve 30 karakter karşılaştırması, değişmeyen düğüm sayısı, lens/reticle, karakter geometrisi, bağlantılar, önbellek ve LOD dönüşü; mevcut WebGL testleri. V260 inline JavaScript kontrolü başarılıdır. Yeni V262 testlerinin sonuçları ve gerçek FPS henüz doğrulanmadı. İnsan görsel incelemesi ve CI tamamlanmadan ana dala birleştirme yapılmaz.

Sırada V263–V264: birinci ve üçüncü şahıs görsel tutarlılığı ve düşük maliyetli ayrıntıların gözden geçirilmesi. Bot davranışları en sona bırakılır.


---

## Kaynak: [docs/V264_WEAPON_VISUAL_COHESION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V264_WEAPON_VISUAL_COHESION_TR.md)

# V263–V264 — Görsel yüzey bütünlüğü

V263: mevcut üçüncü şahıs silah parçalarında birinci şahıs modellerinin renk ve materyal ailesi kullanılır. Gövde, dipçik, el kundağı, tutuş, şarjör ve optik dış yüzeyi kendi görsel malzemesine göre ayrıştırılır. Mevcut karakter veya ekipman materyallerini doğrudan değiştirmek yerine silaha özel önbelleğe alınmış materyal kopyaları kullanılır. Takım renkleri ve ateş efekti korunur.

V264: V259'un üç 64×64 yüzey dokusunun desenleri daha belirgin ancak sınırlı kontrastla düzenlendi. Doku adedi, çözünürlük, örnekleme, model geometri sayısı ve animasyon dönüşümleri değişmez. Ortak materyal önbelleği genişleyebilir; gerçek GPU performansı henüz ölçülmedi.

Kabul: 3 doku, 12 viewmodel ve 30 karakter varyantı için önceki sürümle karşılaştırma; düğüm, üçgen, bağlantı, karakter rengi ve materyal izolasyonu. V262/V264 eş kamera görsel raporu ve mevcut WebGL iş akışı. Test altyapısı hazır; CI ve insan görsel/FPS incelemesi henüz doğrulanmadı. Ana dal birleştirilmez.

Sırada V265–V266: elde taşınan yardımcı ekipmanların genel görsel kalitesi ve görünüş sürekliliği. Bot zekâsı en son.


---

## Kaynak: [docs/V270_WEAPON_INTEGRATED_RELEASE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V270_WEAPON_INTEGRATED_RELEASE_TR.md)

# V265–V270 — Silah görselleri toplu bitiriş paketi

V264 tabanında kalan altı aşama tek dalda uygulanmıştır.

| Aşama | İş |
| --- | --- |
| V265 | Altı yardımcı ekipman dış yüzeyi yeniden biçimlendirildi; ayrıca V264'te koruma testini bozan V25 karakter kurucusu etiketleri ayrı görsel katmana taşındı. |
| V266 | Mevcut eldiven avuç ve eklem koruyucularına düşük segmentli yüzeyler; parmak ve tutuş konumları korunur. |
| V267 | Şarjör görsel hareketine bağlı sınırlı destek eli hareketi ve tam sıfırlama. Yeni animasyon sistemi veya oyun mekaniği yoktur. |
| V268 | Silah değişiminde tekil geometri/materyal kaynaklarını bir kez serbest bırakma; ortak doku ve materyaller korunur. |
| V269 | V255/V270 eş kamera ve ışık altında 12 model, iki açı ve altı reload görüntüsü (30 karşılaştırma); WebGL render çağrıları ve üçgenleri raporlanır. |
| V270 | V255/V264/V270 birleşik kabul: 12 viewmodel, 30 karakter varyantı, 606 reload/destek eli poz örneği, 36 model değiştirme, geometri, bağlantı, kaynak ve kaynak-kod koruma testleri. |

V264 CI başarısızlığı: Inline JavaScript syntax check workflow 45628759943, "Verify best approved V5-V25 components", V25 createBotSoldierMesh birebir koruma kontrolü. V270 bu kurucuyu V262 ve V255'teki özgün gövdeye döndürür; etiketler enhancement katmanında atanır. Koruma testinin kendisi değiştirilmedi.

Sınırlar: yeni mesh, yeni doku, oyun istatistiği, bot davranışı veya harita değişikliği yoktur. V265/V266'da mevcut geometrilere ilave üçgenler gelir; V270 testinde model başına V264 üzerinde 400, V255 üzerinde toplam 1200 ek üçgen bütçesi uygulanır. Render çağrıları ve gerçek GPU/FPS maliyeti ayrı konudur. Destek eli tam IK değildir, görsel uyumu ayrıca değerlendirilmelidir.

Kabul durumu: kod ve test altyapısı kayıtlı; yeni CI, WebGL ve insan görsel/FPS onayı alınmadan nihai kabul veya ana dal birleştirmesi yapılmaz. Bot zekâsı V271–V285 olarak en son ele alınacaktır.


---

## Kaynak: [docs/V271_MUZZLE_VISUAL_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V271_MUZZLE_VISUAL_TR.md)

# V271 — Namlu ateş efekti

Oyuncu ve botlar için önceki katı küre/çapraz çubuk görsellerinin yerini sıcak beyaz merkezli, turuncu ve şeffaf kenarlı yönlü bir efekt alır. 128×64 RGBA doku (32 KiB ham), ortak altı üçgenli geometri ve botlarda ortak materyal kullanılır. Oyuncu efekti tekrar kullanılır; 50 ms içinde küçülür ve solar. Botların mevcut 55 ms görsel süresi korunur; efekt küçülür. Mevcut tek nokta ışığı doğru namlu konumunda söner; yeni ışık eklenmez. Eski bot görseli ilk ateşte değiştirilir; mevcut namlu bağlantısı, üç ateş yolu, hasar, recoil, atış ve AI zamanlamaları korunur. Oyuncu efekti silah değişiminde ayrılır, ölüm ve maç bitiminde temizlenir. Görsel varyasyon deterministik olup oyun RNG'sini tüketmez.

V270'teki eski sahne testi mock nesnesinin userData eksikliğine karşı V263 etiketlerine koruma eklendi; V25 kurucusu değiştirilmedi. Yeni regresyon: doku, kaynak kullanımı, namlu ışığı, tekrar ateş ve sıfırlama, bot bağlantısı. Gerçek tarayıcı görüntüsü ve FPS onayı henüz yoktur. Ana dal değiştirilmez.


---

## Kaynak: [docs/V273_DISTINCT_MUZZLE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V273_DISTINCT_MUZZLE_TR.md)

# V272–V273 — Silaha özel namlu ateşi görselleri

Yedi ayrı kurgusal VFX silüeti: HK416 daralan alev, MP7 kısa kompakt parlama, MRAD ince uzun parlama, Minimi geniş yapraklı düzensiz taç, P320 küçük yuvarlak parlama, Glock18C iki tepeli kısa parlama, Carl Gustaf ayrı geniş ön parlama. Her birinin desen, renk, süre, sönme ve ölçek değerleri görsel tasarım amaçlıdır; fiziksel silah verisi değildir.

Tek 128×512 RGBA doku atlası (256 KiB ham), yedi önbelleğe alınan geometri (6–8 üçgen), botlar için ortak materyal, oyuncu için tek yeniden kullanılan mesh ve materyal. Yeni dinamik ışık yok. Oyuncu ve üç bot ateş yolunda gerçek silah kimliği seçilir; mevcut namlu bağlantıları, recoil, hasar ve AI zamanlamaları değiştirilmez. Carl Gustaf için yalnız görsel ön parlama eklenir; arkaya ayrı efekt eklenmez. Oyuncu efekti kare başlangıcında yaşlandırılır, duraklatma/ölüm/maç sonu temizlenir.

Kabul: yedi benzersiz doku ve geometri, kaynak paylaşımı, ışık konumu, silah değişimi, sönme ve bot namlu bağlantısı; eş kamera ölçeğinde WebGL görsel sayfası. V271 inline CI başarılı. V273 CI, görsel inceleme ve maç FPS ölçümü henüz doğrulanmadı. Ana dal değiştirilmedi.


---

## Kaynak: [docs/V277_COMBAT_FEEDBACK_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V277_COMBAT_FEEDBACK_TR.md)

# V274–V277 — Çatışma hissiyatı ilk paket

Bot AI kilidi: AGENTS.md ve docs/DEVELOPMENT_ROADMAP_TR.md geçerlidir. AI kararları ve oyun mantığı değiştirilmez.

V274 — V273 temel kabulü: commit 5f1c6afbae31e3d1fd20c3c9236133ac78a064c3, index blob ef131d932788d4ecd6cd13e4652c3b11f5df91b2. Inline workflow 45697188543 başarılı: V5–V25 koruma, karakter sahne, eski AI, mod ve animasyon regresyonları. WebGL workflow 45697178122 başarılı: gerçek geometri 30 model, yedi ayrı namlu profili ve karşılaştırma renderı, 6v6 başlatma, sniper scope, FPV drone ve 30 karakter ekran görüntüsü, sıfır yakalanmamış tarayıcı hatası. Yazılım render ortamında kısa örnekte 26.7 FPS, %25 yavaş kare; bu gerçek oyuncu donanımı performans garantisi değildir. V270 browser workflow 45629318129 da 12 viewmodel, 30 karakter, 606 reload örneği, 36 model değiştirme kontrolü ve 30 render yakalamasını geçti. V270 eski statik mock hatası son V273 statik çalıştırmada geçildi. V273 görsel/karakter testlerinin tüm eski sürüm özel adımları tekrar çalıştırılmadı; tarihsel sonuçlarla güncel kontrol ayrı tutulur.

V275 — Mevcut hitmarker okunabilirliği (gölge, daha küçük ve farklı vuruş/eleme vurgu ölçekleri); mevcut isabet parçacığı boyutları deterministik ve kompakt. Konum, sayı, hasar, hitbox ve geri bildirim sesi aynı.

V276 — Mevcut metal ve metal dışı çarpma ayrımı: dört 64x64 RGBA doku (toz, kısa ışık, metal iz, beton/taş iz), iki ortak düzlem geometrisi. Küre yerine yumuşak kamera yönelimli efekt ve farklı yüzey izi; yeni yüzey sınıflandırması veya çarpışma değişikliği yoktur.

V277 — Dört ortak opaklık seviyesiyle parçacık ve iz sönmesi; mevcut kıvılcım daha ince. Mevcut 145 parçacık ve 38 iz sınırı, ömür, ekleme/silme, fiziksel hareket ve açık Math.random çağrıları korunur. Kaynaklar oyun başlatılmadan hazırlanır; maç sırasında ilk çarpmada yeni doku/material üretilmez. Ek 64 KiB ham doku, 2 ortak quad geometri, ortak materyal çeşitleri; ek ışık veya her isabette ek mesh yok. Gerçek FPS ve görsel inceleme bekliyor. Üç boyutlu kütüphanenin başlangıç kaynak UUID üretimindeki rastgele sayı tüketimi birebir aynı olmayabilir; canlı oyun RNG çağrı akışı ve parçacık durumları ayrıca karşılaştırılır.

V277 özel test: 80 karışık isabet çifti ve kapasiteli stres, açık RNG sayısı, süre/hareket/temizlik karşılaştırması, değişmeyen updateBots gövdesi, değişmeyen namlu profilleri ve VFX sınırları. Testin sonuçları görülmeden V275–277 kabul edildi sayılmaz. Sonraki aşama V278 ancak bu paket kabul edildikten sonra.


---

## Kaynak: [docs/V281_COMBAT_ACCEPTANCE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V281_COMBAT_ACCEPTANCE_TR.md)

# V278–V281 — Çatışma hissiyatı ikinci paket

## V277 giriş kabulü

V277 head 584547344988341c44b46b0fa05d18d03777e55c: inline/statik 45702472636 ve WebGL 45702461024 başarılı. Özel 80 karışık isabet testi; parçacık durumları, açık RNG çağrı sayısı, ömür, kaynak sınırları ve temizlik birebir korunmuştur. V273 yedi namlu profili ve gerçek 6v6 başlangıcı geçti. V277 yazılım WebGL kısa örneğinde 10.9 FPS, V273 örneğinde 26.7 FPS; bu iki kısa örnek farklı sahne/koşullardadır, nedensel performans karşılaştırması yapılamaz. V281 eş kamera testi bu nedenle eklenmiştir.

## V278

Oyuncunun mevcut hasar ve patlama katmanları birbirinden bağımsız zamanlayıcılar kullanır. Hasara bağlı sınırlı opaklık, hızlı giriş ve kontrollü sönme; yeni maçta sıfırlama. Bot hitFlinchPitch/roll değişkenleri değiştirilmez: mevcut isBotAimAligned fonksiyonu bu girdileri kullanmaktadır. Bu yüzden bot gövde vurulma eğrisini değiştirmek AI kilidine aykırı olur. Hasar, oyuncu kamera geri tepmesi, yön göstergesi, ölüm ve diğer mekanikler korunur.

## V279

Mevcut tracer uzunluğu, doğrultusu, konumu, ömrü ve kapasitesi korunur. Daha ince görsel gövde ve 4 ortak opaklık düzeyi. Kovanın mevcut geometri kopyasında renkli uç/yüzey ayrımı, metalik materyal ve görsel başlangıç yönü; ek mesh veya üçgen yok. Kovan hareketi, yer çekimi, sıçrama ve RNG çağrıları aynı. Ortak materyal/geometri kaynakları başlangıçta hazırlanır. Yeni doku veya ışık yok.

## V280

V273'ün 7 ayrı namlu profili korunur. Yerel QA sunucusu gerçek oyunu başlatır ve aynı kamera ölçeğinde 7 silah için doğrudan görsel tetikleme ile render örneği alır. Bu, tüm silahların gerçek ateş mekaniğinin test edildiği iddiası değildir; mevcut canlı maç smoke testi gerçek input ile ayrıca ateş eder. Görsel çıktılar incelenmeden efektlerde rastgele ilave değişiklik yapılmaz.

## V281

Marien ölüm maçı, Tersane bomba, Cezaevi kurtarma modlarının her biri için V277 ve V281 sahne karşılaştırması, aynı kamera, 11 bot ve eş nav/çarpışma envanteri. 22 sahne örneği, her birinde namlu ve çatışma görseli; 3 senkron render zaman örneği, çizim çağrısı ve üçgen sayısı. Bunlar yazılım WebGL render maliyeti ölçümüdür; donanım FPS garantisi veya uzun maç testi değildir. Test-only görsel enjeksiyon yayınlanan HTML'de bulunmaz.

V278–V279 özel test: iki hasar katmanı reset, 90 tracer/kovan çifti, hareket/ömür/kapasite/açık RNG eşitliği. V277 ve V273 testleri de tekrar çalıştırılır. Güncel V281 sonuçları doğrulanana kadar A paketi teknik kabul bekler. Sonraki aşama V282 ancak bu kabul sonrasında.

Bot AI kilidi yürürlüktedir. updateBots gövdesi ve hasar kararları kaynak karşılaştırmasıyla korunur. Three.js başlangıçtaki yeni görsel kaynak UUID üretiminin küresel RNG üzerindeki dolaylı etkisi ayrıca tam deterministik maç deneyi olmadan garanti edilemez; canlı tetiklemelerde yeni RNG çağrısı eklenmemiştir.


---

## Kaynak: [docs/V287_WEAPON_ANIMATION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V287_WEAPON_ANIMATION_TR.md)

# V282–V287 — Silah animasyonları (B paketi)

## A paketi giriş kabulü
V281 commit 1b99db408570ea48d1dc9652ab582dddf7edfbc6: statik run 45703844072 ve gerçek WebGL run 45703821239 başarılı. V281 üç mod/sahne karşılaştırması ve eski regresyonlar geçti. İnsan gözüyle ayrıntılı görsel onay ve kullanıcı donanımında FPS ölçümü ayrı kalır.

## Uygulamalar
- V282: 12 modelin ağırlığına göre yumuşatılmış silah çekme ve aşağı-yukarı geçişi; slot değişimi ve eski modelin bırakılması mevcut anlık mekanizmayı korur. Ayrı gecikmeli eski silah holster animasyonu eklenmedi.
- V283: HK416 ve MP7 için ayrı görsel el/şarjör hareket eğrileri; mevcut reload süresi korunur.
- V284: MRAD mevcut mekanizma animasyonu ve Minimi mevcut kapak/üst ray hareketi, stilize model sunumu. Oyun mekanizması ve namlu/eject bağlantıları değişmez.
- V285: P320/Glock18C ayrı kısa el/şarjör ve sürgü hareketi; bıçak bilek takip hareketi, yardımcı ekipmanların ayrı çekme profilleri, iki elli ekipmanda mevcut reload ile görsel destek eli hareketi. Tek kullanımlık ekipmanın anlık kullanımı/slot dönüşü korunur.
- V286: mevcut sprint eğilme hareketinin görsel geçişleri yumuşatıldı; ADS sırasında ilave grup düzeltmesi kapalı, mevcut recoil, roll, nişan ve taşıma mekaniği aynen korunur.
- V287: render-only transform saklama/geri yükleme; model değişimi, ölüm, gizleme, iptal, çizim hatasında restore ve ortak kaynak yaşam döngüsü kontrolleri.

## Teknik sınırlar
Yeni mesh, geometri, doku, materyal, dinamik ışık ve açık RNG çağrısı yoktur. Animasyon yalnız renderer.render çağrısına komşu try/finally içinde geçici dönüşüm yapar. Simülasyon öncesi pozlar geri yüklenir. Oyuncu ateş ederken veya ADS'de grup düzeltmesi uygulanmaz. Bot AI, updatePlayer, hasar ve atış fonksiyonları değiştirilmez. Ek CPU maliyeti poz kaydetme/geri yükleme ve matris güncellemesidir; FPS sonucu ölçülmeden garanti verilmez.

## Kabul
12 model, 1212 örnek poz, 36 model değiştirme, 24 namlu/ADS kontrolü, 36 gerçek sahne render örneği planlandı; özel testler scripts/check-v287-animation.mjs ve scripts/browser-v287-animation.mjs. B paketi kodlandı, son WebGL sonuçları bekleniyor. Sonraki V288 ancak V287 kabulünden sonra. Bot AI kilidi yürürlükte.


---

## Kaynak: [docs/V291_DIRECTIONAL_GAIT_DRAFT_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V291_DIRECTIONAL_GAIT_DRAFT_TR.md)

# C4 / V291 — Yanal ve geriye hareket

- Temel: V287, PR #66, a34c2ca958379b0023b0ee0418b40d01daeced61. PR inline syntax kontrolü 45704603144 başarılı. Önceki WebGL kabulü ve C1–C3 (V288–V290) kabulü doğrulanamadı.
- Kullanıcı C4'ü başlatıp bitirmeyi açıkça istedi. Uygulama ayrı aday dalda gerçekleştirildi; ana dala birleştirilmedi, önceki kapılar kabul edildi sayılmadı.
- Oyun index.html commit e5a6e625b3f980ee7f302a6e96f067ecd0bca01a: yalnız botVisualGait fonksiyonunda mevcut altı yerel poz açısı değiştirildi. Geri adımın görsel uzanımı %20 kısaltıldı; yanal açıklık ve salınım diz bükülmesi eklendi. Saf ileri ve duruş eğrileri değişmedi. Var olan IK, yön filtresi, gövde ve silah tutuşu kodu korunuyor. Yeni mesh, doku, zamanlayıcı, RNG, konum veya AI değişikliği yok.
- Doğrudan çalıştırılan sayısal kontroller: 28.800/28.800 assertion, 40.320/40.320 prototip/entegrasyon poz eşitliği, tam inline JavaScript syntax PASS. V287'ye göre gait fonksiyonu dışındaki HTML karakter karakter aynı. Bu sonuçlar gerçek maç veya FPS kabulü değildir.
- scripts/check-v291-directional-gait-draft.mjs, değişmeyen V287 commitine göre bütün kaynak korumasını ve 69.120 sayısal kontrolü tekrarlanabilir yapar.
- scripts/browser-v291-directional-gait.mjs: gerçek WebGL'de 5 sınıf × 4 yön × 2 faz = 40 eş kamera poz karşılaştırması, root koruması ve çizim maliyeti. Tarayıcı testi henüz doğrulanmadı. Ayrı oyun içi ayak kayması, üç mod ve gerçek FPS kabulü açık.
- C4 durum: kodlandı, sayısal kabul başarılı, görsel/WebGL ve önceki aşama kabul kapıları açık. Sonraki C5'e geçilmedi.

## C4 CI düzeltmesi

Run 45711997294: syntax adımı ve önceki BOT AI regresyonları başarılı; V103 görsel gait testi başarısız (eski geri adım simetrisi kuralı). Test gevşetilmedi. Orijinal botVisualGait birebir geri getirildi ve aktif görsel çağrı botVisualGaitV291 olarak ayrıştırıldı. Önceki C4 aday çıktıları değişmedi (28.800 + 40.320 yeniden geçti). V287 kaynak karşılaştırması yalnız yeni saf görsel fonksiyon ve tek çağrı değişimini kabul eder. Tarihsel V103 test dosyası değiştirilmeden doğrudan yürütüldü ve başarılı. Güncel GitHub CI/WebGL henüz doğrulanmadı; C5 entegrasyonu bloke.


---

## Kaynak: [docs/V292_CROUCH_TRANSITION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V292_CROUCH_TRANSITION_TR.md)

# V292 — C5 çömelme geçişi

Temel: C4 düzeltilmiş commit 046cc2d3493246569469f8e08496690ef1c25f04. C4 statik CI 45712232088 başarılı; WebGL ve önceki V287/C1–C3 kabulü açık. Kullanıcının devam talebiyle yalnız aday dalda entegrasyon yapıldı.

- 16*c²*(1-c)² zarfı mevcut uç pozları ve uç eğimlerini korur. Hareket ve duruş için kalça/diz/yan açıklık hedeflerine sınırlı düzeltme, sınıf ağırlığına göre ölçeklenir. Fiziksel crouchAmt, kök konumu, hitbox, görüş, silah, zamanlama, RNG, AI ve menü değişmedi. Yeni mesh/doku yok.
- Doğrudan yürütülen test: 118.080 poz, 947.520 sayısal kontrol, 118.080 prototip eşitliği, inline JavaScript syntax başarılı. En yüksek düzeltme 0.14 rad, ayak temas çözümü farkı 0.134657 rad. On bir açık kaynak değişikliği geri alınarak HTML'nin kalanının V291 ile birebir aynı olduğu doğrulandı.
- scripts/check-v292-crouch-transition.mjs entegre fonksiyonun sayısal doğrulaması; scripts/browser-v292-crouch-transition.mjs 50 eş kamera poz karşılaştırması. Bunlar henüz gerçek tarayıcı kabulü/FPS ölçümü değildir.
- Durum: kodlandı, sayısal kabul başarılı; gerçek WebGL ve önceki kabul kapıları açık. Ana dala birleştirme yok.


---

## Kaynak: [docs/V295_CHARACTER_ANIMATION_C_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V295_CHARACTER_ANIMATION_C_TR.md)

# C — Karakter animasyonları V289/V290/V293–V295

Kullanıcının açık C tamamlama talimatı. Temel commit 05300ee60c44e2915b0b3445eab96122731ec3ab; oyun değişikliği caba0828d9ca3fae7e367548025207945111e956, oyun blobu 487e4717e7826fba521312fe8df6875608557b12. Mevcut art/v292-crouch-transition dalı, PR #68. Yeni dal açılmadı.

| Aşama | Uygulama | Durum |
|---|---|---|
| V288 | 30 model, 270 pivot, 120 LOD ve 5160 örnek temel kabulü | Önceki CI 45732947151 başarılı |
| V289 | Gerçek görsel hız ve mevcut faza göre sürekli yürüyüş adım zenginleştirmesi, boşta kademeli sıfır, basan ayağa daha az katkı | Kodlandı, sayısal test geçti |
| V290 | Yürüyüşten koşuya yumuşak geçiş, salınım ve diz toparlanmasının ayrışması | Kodlandı, sayısal test geçti |
| V291 | Yana/geriye mevcut hareket | Önceki WebGL 45728393201 başarılı, kod aynen korunuyor |
| V292 | Mevcut çömelme eğrisi | Önceki WebGL 45728393201 başarılı, kod aynen korunuyor |
| V293 | Dönüş yönüne göre destek ayağı açıklığı, gövde zırhı/taşıyıcı parçalarında hafif görsel denge | Kodlandı, sayısal test geçti |
| V294 | Mevcut ölüm fazına bağlı önceki hareket katkısının sönmesi, diz/ayak/ekipman oturma yayı, taşıma ekipmanı ikincil hareketi | Kodlandı, sayısal test geçti |
| V295 | Beş sınıf profili, takım/variant aynı animasyon sözleşmesi, 20–40 mesafe arası yumuşak görsel katkı sönümü; uzak LOD ve deneysel rig koruması | Kodlandı, sayısal test geçti; 30 varyant gerçek WebGL kabulü bekliyor |

## İzolasyon
Yeni katman sadece renderer.render çağrısından önce çalışır ve finally bloğunda ters sırada bütün geçici x/z rotasyonları geri yüklenir. Root, upperBody, head, weaponPivot, muzzleFlash, mantıksal konum, bot hareket/nişan/hasar/AI ve fizik kaynakları değiştirilmez. Torso dengesi gövdenin tamamı yerine bağımsız zırh/taşıyıcı parçası üzerindedir; ekipman taşıma animasyonu bağımsız çanta/cep detaylarında uygulanır. Opt-in deneysel rig sahibi botlara yeni katman uygulanmaz. Uzak LOD'da katkı sıfır. Yeni mesh, materyal, doku, ışık veya RNG çağrısı yok. WeakMap ile yalnız mevcut düğümlerin referansları tutulur. Mevcut tüm oyun kaynağı iki yeni render entegrasyonu geri alınarak birebir doğrulandı; updateBots ve rig üretim kaynağı birebir aynı, RNG çağrı sayısı 87/87. Doğrudan matrixWorld okuması yok. Ayak kayması / görsel estetik kullanıcı onayı ayrıca değerlendirilir.

## Test
tests/soldier_v295_render_pose_regression.cjs kaydedilmiş oyun kaynağında 161815/161815 kontrol başarılı; tüm sınıflar, hızlar, çömelme, dönüş, ölüm sonu ve sürekliliği, uzak LOD ve 100 geri yükleme döngüsü. Inline JS parse geçti. scripts/browser-v295-render-pose.mjs: 2 takım x 5 sınıf x 3 varyant x 4 poz = 120 eşli WebGL örneği, görünür fark, aynı çizim çağrısı/üçgen sayısı, root/aim/namlu ve yerel dönüşlerin korunması. CI 45733955697 başlatıldı; son denetimde gerçek WebGL sonucu henüz yok. Gerçek FPS veya performans iyileşmesi iddia edilmez.

C 8/8 kod düzeyinde ele alındı; teknik kabul önceki 3/8 + yeni paket sonucu bekliyor. Ana dala birleştirme yapılmadı. Sıradaki D ses tasarımı ancak C kabulü sonrasında.
