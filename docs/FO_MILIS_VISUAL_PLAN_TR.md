# FRONT OPERATION — MİLİS-GÖRSEL (MG01–MG10)
30 Kasım 2026. Durum: plan kaydı; uygulama başlamadı.
Taban: main acda04e7118d4740cfac6d81f5d15a70e96b1afa; üretim HTML blob 56fc7f4f3d187bfd8d7a29192782e658b0b232b2.

## Amaç
Milislerin kurgusal oyun modellerinde el, kol, bilek ve kumaş görsel bütünlüğünü, stilize anatomiyi ve kozmetik animasyon sürekliliğini iyileştirmek. Ön inceleme sabit WebGL karelerine dayanır, hareket kusurları henüz doğrulanmamıştır. İşlevsel ekipman tasarımı ve gerçek dünyada silah kullanımı kapsam dışı. Oyun mekaniği, fizik, hasar, atış, nişan, süreler, bot kararları, hitbox, harita, kontrol ve mavi takımın mevcut görselleri değişmez.

## Sıralı plan
| ID | İş | Kabul kanıtı | Durum |
|---|---|---|---|
| MG01 | Yedi ekran modeli ve beş üçüncü şahıs sınıfını eş koşullu kamera/ışık ile kaydet; görünür boşluk, köşeli el, kırık silüet ve bilek kusurlarını sınıflandır. | Önceki kareler ve kusur listesi. | Sırada |
| MG02 | Ortak stilize el, parmak, kol, bilek, kumaş ve yüzey görünümünü iyileştir. | Yakın görsel karşılaştırma, mevcut model regresyonu. | Bekliyor |
| MG03 | Hücum / AKM ekran modelinin kozmetik bütünlüğü; iki kamera perspektifi. | Önce/sonra görsel. | Bekliyor |
| MG04 | Sıhhiye ve mühendis / Uzi; her sınıf ayrı görsel değerlendirme. | İki sınıfın ayrı kareleri. | Bekliyor |
| MG05 | Keskin nişancı / SVD; stilize kol, el ve kumaş ayrıntıları. | Önce/sonra görsel. | Bekliyor |
| MG06 | Ağır piyade / PKM; kol ve ekipman ekran silüeti, görsel oran ve yüzey uyumu. | Önce/sonra görsel. | Bekliyor |
| MG07 | RPG-7, TT-33 ve Molotof ekran modelleri; el, bilek, kol ve kumaş görünümü ayrı ayrı. | Üç ayrı görsel karşılaştırma. | Bekliyor |
| MG08 | Mevcut kurgusal animasyon karelerinde kozmetik süreklilik, görünür sıçrama ve model çakışması denetimi. | Hareket görüntüleri; mevcut durum süreleri ve mekanikler korunur. | Bekliyor |
| MG09 | Bütünleşik regresyon: iki takım, beş sınıf, yedi ekran modeli, üç harita, masaüstü/dokunmatik; çizim maliyeti ölçümü. | JS, model, Chromium, REDESIGN kanıtı. Fiziksel cihaz FPS ayrı. | Bekliyor |
| MG10 | Kullanıcı görsel kabulü, kayıp/gerileme incelemesi, doğrulanmış adayın main'e aktarımı ve güncel HTML. | Test sonuçları, kaynak özeti, açık kusurlar. | Bekliyor |

## Zorunlu protokol
- Her oturumda plan ve yol haritası okunur; sıradaki açık aşama uygulanır. Kullanıcı yeni talimat vermedikçe sıra değişmez.
- İlk geçiş: mevcut görüntü, problem, kapsam; ikinci geçiş: alternatif, geri dönüş, yeni/eski kazanımların uyumu ve doğrulama. Görsel kalite iddiası ekran kanıtına dayanır.
- Her aşamada taban, değişen dosyalar, önce/sonra, test bağlantısı, açık kusurlar ve sıradaki adım kaydedilir. Kod, teknik kabul ve kullanıcı görsel kabulü ayrıdır.
- Güncel main tabanından ilerle; başka daldan eski dosyayı bütün olarak kopyalama. Main ilerlemesini ve çakışmaları birleştirmeden önce denetle. Doğrulanmamış kodu main'e aktarma. Eski dalları silme.
- Yalnız kozmetik görünüm; gerçek dünyaya aktarılabilir silah kullanım ayrıntıları ve işlevsel tasarım yok. Görsel kusurların tamamı ölçülmeden tamamlandı denmez.
- RECOVERY'nin sekiz tarihsel testi, iki eski denge kararı ve C5 prototipi ayrı açık işler olarak korunur.

## Kullanıcı ek talimatı — büyük geliştirme paketleri (30 Kasım 2026)
Küçük renk, katsayı, doku rötuşları veya yalnız belge/test güncellemeleri tek başına görsel ilerleme olarak sunulmaz. MG sırası korunur, çalışma paketleri büyütülür:
- Paket A (MG01–02): referans denetimi ve ortak stilize el/kol geometrisinin kapsamlı görsel yenilenmesi; silüet, kumaş formu, bilek geçişi ve yüzey kalitesi birlikte ele alınır.
- Paket B (MG03–04): hücum, sıhhiye, mühendis ekran ve karakter görsellerinin ayrı ayrı kapsamlı değerlendirme ve kozmetik model yenilemesi.
- Paket C (MG05–07): kalan beş ekipman ekran modelinin kozmetik karakter sunumu; sınıf görsel tutarlılığı, el/kol silüeti ve malzeme dili. İşlevsel ekipman ve kullanım detayları kapsam dışı.
- Paket D (MG08–10): mevcut animasyonlarda görsel süreklilik, toplu kabul ve ana dal/HTML teslimi.
Her paket gerçek kod değişikliğini (denetim/kabul safhaları hariç) ve gözle fark edilebilir önce/sonra kanıtını hedefler. Sadece küçük bir parametre değişikliğiyle paket kapanmaz. Gerileme, görsel kanıt eksikliği veya test başarısızlığı açıkça kaydedilir. Önceki kısıtlar aynen geçerli.

## MG01 — İlk kaynak görüntüsü incelemesi
Referans: mevcut main HTML blob 56fc7f4f3d187bfd8d7a29192782e658b0b232b2. Faction gerçek Chromium 46449160246 artifact 15391972788; izole karakter WebGL 46449160312 artifact 15394345457. Mevcut yedi normal ekran görüntüsü, altı yakın ekran görüntüsü ve beş sınıfın üçer varyantı (önden/çapraz) incelendi.
- Normal görünümde AKM, PKM, SVD ve Uzi ekran kolu basit silindirik bir hacim olarak kalıyor. TT-33 el silüeti blok görünümünde; RPG-7 ve Molotof görsellerinde yakın plan kol/bilek ayrıntısı sınırlı.
- Yakın görünümde AKM, PKM ve Uzi kol uçlarında belirgin yuvarlak düz yüzeyler var; TT-33'te köşeli yüzeyler baskın. SVD ve RPG-7 yakın karelerinde eller/kol kısmen gizlendiğinden ayrıntı yeterince değerlendirilemiyor.
- Üçüncü şahıs beş sınıfta ortak hacimli ve segmentli kol görünümü var; görüntü mesafesi el ayrıntılarını tek başına doğrulamaya yeterli değil. Üç kostüm varyantı korunmalı.
- Öncelik: ortak el/kol model dilinin kapsamlı yenilenmesi, ardından sınıf bazında ayrı kozmetik iyileştirme. Görüntüler izleyici/izole sahne; aktif oyuncu ve hareket gözlemi eksik. MG01 ön inceleme tamam, yakın karakter kareleri ve hareket denetimi açık. MG02 henüz başlamadı; oyun kodu bu kayıtta değişmedi.

## Paket A — MG02 ilk kapsamlı üretim adayı
- Birinci şahıs milis giysisinde basit silindirler yerine çok halkalı kumaş geometri, yumuşak kıvrım ve vertex tonlaması; manşet aynı görsel sistemde. Büyük dekoratif eldiven yüzeylerine daha belirgin yuvarlatılmış form. Yeni mesh sayısı yok; geometri vertex sayısı arttı. Mevcut el/kol model transformları, animasyon girdileri, tüm ekipman ve oyun kuralları aynıdır. Mavi takım etkilenmez.
- Üç benzersiz kaynak düzenlemesi tersine uygulandığında önceki HTML birebir elde edildi. Gerçek Three.js geometri testi ve tam faction Chromium aday dala bağlandı. Sonuçlar alınmadan görsel kalite kabulü yapılmaz.
- MG01 yakın üçüncü şahıs/motion kanıtı açık; MG02 yalnız ekran modelinin ilk üretim adayı, üçüncü şahıs kumaş ve insan görsel kabulü henüz yapılmadı. Paket A tamamlandı denmez. Main oyun kodu değişmedi.

## MG02 — İkinci aday: mevcut bütçe korunur
- İlk geometri 46456978397 ve genel CI 46456978027 PASS; faction 46456978040 FAIL: Uzi için eski tam üçgen sayısı kontrolü. Aday kabul edilmedi.
- Yeni kumaşta aynı 48 üçgen bütçesi 8 çevresel segment ve 2 yükseklik bandına yeniden dağıtıldı; yüzey kıvrımları ayrıca 64x64 deterministik kumaş dokusu ile desteklenir. Eldiven için ilave üçgen üreten değişiklik geri alındı; önceki geometri korunur. Önceki Chromium testinin hiçbir assertion'ı değiştirilmedi. Yeni geometri testi birebir üçgen eşitliği de ister.
- Bu ikinci adayın görsel kalitesi ve tarayıcı sonucu henüz doğrulanmadı. Üçüncü şahıs geliştirmesi ve hareket karşılaştırması açık; paket tamamlanmadı. Main aynı.

## MG02 — Üçüncü şahıs sivil kumaş katmanı
- İkinci adayın geometri 46458248702, genel CI 46458249110 ve gerçek Chromium 46458248997 testleri PASS. Görseller artifact 15397780899; insan görsel kabulü henüz yok.
- Üçüncü şahıs mevcut V247 etiketli üst kol ve önkol sivil kumaşlarına paylaşımlı, kıvrım desenli malzeme varyantı. Mevcut kostüm renkleri, vertex renkleri, geometri/LOD, gölge, transformlar ve animasyonlar aynen korunur. Yalnız malzeme; iki kıyafet için en fazla dört yeni paylaşımlı materyal, yeni mesh yok.
- İzole gerçek WebGL testine yalnız yeni kapsam doğrulaması eklendi; dört kol yüzeyi ve malzeme etiketi beklenir. Eski testler değişmedi. Yeni aday doğrulanmadı; üçüncü şahıs yakın çekim/motion ve kapsamlı görsel kabul açık. Paket A tamamlanmadı. Main oyun kodu aynı.

## MG02 — Kumaş sözleşmesi düzeltmesi
- Aday 4dda1120: 46460527220 geometri PASS; 46460527155 ve 46460527163 FAIL (eski kumaş sözleşmesi: 64 !== 256, malzeme adı değiştirilmiş); 46460528656 FAIL (izole hiyerarşi VM'inde yardımcı fonksiyon eksik). Bu aday kabul edilmedi.
- Önceki FO_MILIS03_FABRIC adı, 64px üç harita ve 3 tekrar sözleşmesi korunur. Yeni görsel varyant ayrı userData etiketiyle izlenir; yeni harita var olan UV tekrarlarını korur. Yardımcı fonksiyon gerçek kaynak olarak izole VM'e eklenir; materyal oluşturma yalnız uygun yüzey bulununca yapılır. Eski test eşikleri korunur; yeni test kapsamı güçlendirilir.
- Ana dal değişmedi. Test ve karşılaştırmalı görüntü henüz alınmadı. Paket A açık.

## MG02 — Teknik kabul ve görsel karşılaştırma
- Aday 7a3f5ecc: geometri 46463146348, genel CI 46463146456, izole WebGL 46463146247 ve faction Chromium 46463146631 PASS. Gerçek görüntü artifact'leri 15399722696 (karakter) ve 15400445712 (ekran modeli).
- Aynı dosya adlı 1280×760 arka görünüm kareleri RECOVERY08 artifact 15394345457 ile karşılaştırıldı. Değişen piksel sayıları: hücum 1240, sıhhiye 1039, mühendis 1070, keskin nişancı 817, ağır piyade 926. Ortalama mutlak RGB farkı kanal başına 0.00137–0.00220 (0–255 ölçeği). Bu ölçüm görsel kalite puanı değildir; değişikliğin sabit uzak çekimde çok sınırlı olduğunu gösterir.
- Karar: teknik kabul var, ancak kullanıcı tarafından istenen belirgin görsel sıçrama kanıtlanmadı. Paket A görsel kabulü açık. Hareket gözlemi ve yakın plan karakter kumaş/anatomi incelemesi gerekli. Oyun mekaniği ve silah kullanım pozları değiştirilmeyecek. Bu kayıt oyun kodunu değiştirmez; main'e aktarım yok.

## MG02 — Üç boyutlu sivil kumaş formu adayı
- Yalnız V247 etiketli sivil kol kumaş yüzeylerinde geniş kıvrımlar, kumaş hacmi ve dikiş tonlaması mevcut vertex'lere işlendi. El/ekipman konumu, iskelet, poz ve mekanikler değiştirilmedi. Kaynak geometri korunur, yeni yüzey kaynak geometri başına cache edilir; mevcut indeks/topoloji ve uç halkalar aynı. Uzak LOD eski geometriyi kullanır, yakın LOD dekoratif yüzeyi geri yükler. Yeni mesh yok.
- Yeni gerçek Three.js testi kaynak değişmezliği, indeks eşitliği, uç halka, sonlu normaller ve cache'i denetler. İzole Chromium testi yakın/uzak/yakın dönüşünde yüzey korumasını ayrıca denetler. Eski testler korunur.
- Üç kaynak düzenlemesi geri alındığında önceki HTML birebir. Görsel kalite ve CI henüz doğrulanmadı; hareket kanıtı açık. Paket A ve main birleştirmesi açık.

## MG02 — Üç boyutlu kumaş teknik kabulü
- Aday 55bee141: gerçek Three.js geometri 46464772312, genel CI 46464772156, izole WebGL 46464772145 ve faction Chromium 46464772173 PASS. Karakter görüntü artifact 15398998917.
- RECOVERY08 referansı 15394345457 ile aynı isimli 15 sabit kare karşılaştırıldı. Ön görünümde değişen piksel 10548–11489, çapraz 9412–11722, arka 1163–1614; ortalama mutlak RGB farkı sırasıyla 0.12519–0.14886, 0.10954–0.13894, 0.01941–0.02518 (0–255 ölçeği). Fark ölçümü kalite puanı değildir. Çapraz karelerde kumaş biçimi değişikliği görünse de genel karakter ölçeğinde sınırlı kalıyor.
- Karar: teknik kabul var; belirgin görsel sıçrama ve hareket kabulü açık. Yalnız kozmetik karakter yüzeyi kapsamı. Paket A henüz kapatılmadı, main oyun kodu değiştirilmedi. Bu commit sadece kanıt kaydıdır.

## MG02 — Daha okunur stilize kumaş panelleri ve yakın görsel kanıt
- Önceki başarılı geometri tabanı korundu. Kumaş yüzeyinde daha geniş biçimlendirilmiş hacim, panel ton farkı ve iki dekoratif kenar bandı; dokuda dikiş ve dokuma kontrastı. Bunlar yalnız sivil kıyafet görünümü, el/ekipman konumu veya animasyon değişikliği değildir. Aynı mesh ve üçgen bütçesi, kaynak topolojisi, LOD ve kostüm kimliği korunur.
- Mevcut gerçek Three.js testine renk aralığı ve görünür tonal çeşitlilik kontrolü eklendi; izole WebGL'de beş sınıfa yakın kumaş görünümü eklendi. Önceki 20 görüntü ve test kuralları korunur. Üç kaynak değişikliği geri alındığında önceki HTML birebir.
- Bu adayın teknik ve görsel kabulü henüz alınmadı. Önce/sonra yakın görüntülerin insan değerlendirmesi ve animasyon gözlemi açık. Main değişmedi. Paket A açık; kullanıcının istediği büyük görsel fark henüz iddia edilmiyor.


## MG02 — Son adayın teknik kabulü ve gerçek görüntü değerlendirmesi
- Sabit aday e863d0c08283592707d51665e8609effb7d9721d: geometri 46478055652, genel JS 46478055578, izole gerçek WebGL 46478055487, faction Chromium 46478055589 tamamlandı/PASS. Görüntü artifact 15405848302 ve faction artifact 15405527959 mevcut.
- Önceki 55bee141 görsel artifact 15398998917 ile son adayın 1280×760 boyutlu aynı adlı 20 karesi (beş sınıf, dört görünüm) yerel olarak karşılaştırıldı. Ortalama mutlak RGB farkı (0–255 kanal ölçeğinde) ön 0.10430–0.11318, çapraz 0.09540–0.12156, arka 0.00974–0.01170, yüz/yakın 0.29091–0.32492. Bu farklar kalite puanı değil. Son adayın beş yeni garment yakın çekimi var; önceki artifact'te aynı kamera karesi olmadığı için doğrudan eşli karşılaştırma yapılmadı.
- Gerçek sabit görüntülerin incelenmesi: kumaş panel ve ton farkı yakın görünümde seçiliyor; omuz ve kollar hâlâ fazla şişkin ve segmentli görünüyor, normal karakter ölçeğinde büyük görsel sıçrama yok. Kıyafet biçimlerinin doğal görünümü için yeni geometrik çalışma gerekebilir. Bu denetçi değerlendirmesi, kullanıcı kabulü değil.
- Karar: teknik kabul var, Paket A görsel kabulü yok. Sonraki iş yalnız kozmetik kıyafet formunda segmentli görünümü azaltmak ve hareketli görsel karşılaştırmayı gerçekleştirmek; mevcut poz, animasyon girdileri, ekipman ve oyun mekanikleri değişmez. Bu kayıt yalnız belge değişikliğidir. Main'e aktarım yapılmadı. Fiziksel cihaz performansı doğrulanmadı.


## MG02 — Sivil kol silüeti: şişkinlik yerine sürekli kumaş formu
- Önceki görüntü değerlendirmesi doğrultusunda yalnız üçüncü şahıs V247 sivil üst kol ve önkol geometrisi yeniden biçimlendirildi. Dışa doğru hacim artırımı yerine merkezde kontrollü daralma, uzunlamasına kıvrım ve daha yumuşak gölgeleme; kol uçları sabit ve sert koyu çevresel bantlar kaldırıldı. Omuz/dirsek eklem geometrileri, iskelet, poz, animasyon, ekipman ve oyun kuralları aynen kaldı. Aynı topoloji, mesh sayısı, cache ve LOD.
- Mevcut gerçek Three.js testine merkezi kumaşın anlamlı daralması ve sınır kontrolü eklendi; eski assertion'lar korunuyor. Kaynak değişikliği tek bölgeye sınırlı, tersine uygulandığında önceki HTML birebir. Değişen JS bloğu parse kontrolünden geçti.
- Teknik CI, gerçek sabit/motion görüntüleri ve kullanıcı kabulü henüz açık. Paket A kapatılmadı; main değişmedi.


## MG02 — Sivil kumaş eklem geçişleri
- Önceki daraltılmış kumaş adayı d79b5bc1: 46507341368 geometri, 46507341172 JS, 46507341477 izole WebGL ve 46507341333 faction Chromium PASS. Görüntü artifact 15420288632 mevcut; bu tur görseller incelenmedi.
- Mevcut sivil omuz/dirsek kumaş kapaklarının yuvarlak orta hacmine sınırlı, yumuşak kozmetik kontur uygulandı. Kaynak geometri, uçlar, Y konumları, mesh ve indeks sayısı korunur. Bacak, asker tarafı, poz, eklem transformları, animasyon ve oyun kuralları değişmez. Yakın geometri cache edilir ve mevcut uzak LOD aynen korunur.
- Yeni gerçek Three.js testi kaynak/topoloji, sınır, kapsam ve cache; Chromium dört eklem ve yakın/uzak/yakın geometri geri dönüşü kontrolü. Önceki testler korunur. İki kaynak düzenlemesi geri alındığında önceki HTML birebir. Değişen yardımcı JS bloğu parse edildi. Yeni aday teknik/görsel kabul bekliyor; main değişmedi. Paket A açık.


## MG02 — Eklem adayı teknik kabul ve Paket A sabit görüntü değerlendirmesi
- bc3634d398d3612ab442bbddad6680771920e72c: 46508926605 geometri, 46508926553 JS, 46508926694 izole WebGL ve 46508926635 faction Chromium tamamlandı/PASS.
- Başlangıç artifact 15394345457 ve son artifact 15422222192 arasında 20 eş koşullu sabit kare karşılaştırıldı. Beş sınıfta RGB mutlak ortalama farkı (0–255): ön 0.225–0.241, çapraz 0.204–0.240, arka 0.044–0.063, yakın 0.655–0.730. Bunlar kalite puanı değildir. Her 20 eş sahnede draw call ve üçgen sayısı birebir aynı; GPU bellek maliyeti ve fiziksel cihaz FPS ölçülmüş sayılmaz.
- Görsel incelemede kumaş farkı yakın planda görünür, fakat normal mesafede sınırlıdır; omuz-kol parçalı görünümünün bütünüyle çözülmüş olduğu söylenemez. Son artifact 25 sabit kare içerir; hareket sırasında kumaş sürekliliğini gösteren bir kayıt yok. LOD geri dönüşü teknik testtir, hareketli görsel kabul değildir.
- Paket A teknik olarak başarılı adaydır; kullanıcı görsel kabulü ve hareket kanıtı açık. Main değiştirilmedi. Bu kayıt yalnız belge güncellemesidir.


## Paket B — MG03–04 ilk aday: sınıfa özgü sivil kıyafet kalıpları
- Taban 2df107076f2a4a45d4a573b73e4ec90b52883f31. Paket A önceki geometrileri ve açık hareket kabulü korunur.
- Hücum: simetrik kısa cep kapakları ve geniş yaka. Sıhhiye: asimetrik sade gömlek, daha ince ön dikiş. Mühendis: farklı yükseklikte iş gömleği cepleri ve geniş yaka. Bunlar yalnız dekoratif sivil kıyafet yüzeyleri; işlevsel donanım değil. Üç paketli gövde mesh'i, aynı primitive sayısı/topoloji, kostüm renkleri, yüz, LOD, animasyon, ekipman ve oyun mekanikleri korunur. Sınıf başına cache edilen üç ayrı geometri; GPU bellek farkı ölçülmedi.
- Mevcut WebGL testine sınıf kapsamı eklendi. Önceki testler değiştirilmedi; üç kaynak düzenlemesi tersine alındığında önceki HTML birebir; değişen varlık fonksiyonu parse edildi.
- Bu yalnız Paket B'nin üçüncü şahıs ilk üretim adayı; ekran modeli, karşılaştırmalı görüntüler, CI ve kullanıcı kabulü açık. MG03–04 tamamlanmadı. Main değişmedi.


## MG03–04 — Birinci şahıs sivil kıyafet profilleri
- d905a9c: geometri 46514644680, izole WebGL 46514644741 ve faction 46514644594 PASS. Genel CI 46514644552 FAIL: izole sahne testinin eski mock varlık nesnesinde classGarments yok. Gerçek JS parse ve 12 kaynak koruma kontrolü PASS. Mevcut eski geometriye güvenli fallback eklendi; testler gevşetilmedi.
- Üç sınıfa ayrı sivil kol kumaşı, manşet ve eldiven renk paleti, kumaş yüzeyinin farklı kozmetik kıvrım formu. Sıhhiye ve mühendis aynı ekran ekipmanı kullansa da kıyafet profili gerçek sınıftan gelir. Diğer sınıflar eski görsel yolu kullanır. Yalnız kıyafet yüzeyi; el/ekipman konumu, poz, animasyon, oyun kuralları ve mesh/üçgen bütçesi korunur.
- Yeni geometri testi üç ayrı silüet, renk profili, sonlu vertex, sabit uçlar ve üçgen eşitliği. Tüm inline JS parse edildi; sekiz düzenleme tersine alındığında önceki kaynak birebir. Yeni CI ve karşılaştırmalı ekran görüntüsü henüz doğrulanmadı. Paket B ve Paket A'nın hareket kabulü açık. Main değişmedi.


## MG03–04 — Ayrı sınıf görsel kabul kontrolü
- 71511ca6: geometri 46515272709, genel CI 46515272782, izole WebGL 46515272628, faction 46515272673 tamamlandı/PASS; önceki mock uyumsuzluğu giderildi.
- Üçüncü şahıs artifact 15425021422 ile Paket A artifact 15422222192 karşılaştırıldı. Aynı garment karelerinde mutlak RGB ortalama farkı (0–255) hücum 0.087, sıhhiye 0.231, mühendis 0.216. Bu kalite puanı değil. Yaka ve cep farkları görünür ama sınıfları güçlü biçimde ayıran bir kalite sıçraması henüz yok.
- Önceki birinci şahıs artifact 15424407005'te üç ayrı sınıf kıyafet kaydı yok. Chromium testine gerçek sınıf seçimiyle üç ayrı kumaş/elden renk ve sonlu geometri doğrulaması, ayrı görüntü ve rapor eklendi. Önceki testler korunur; bu commit yalnız test ve belge değişikliği, üretim HTML aynı.
- Yeni test sonuçları, kullanıcı görsel kabulü ve hareketli kabul açık. Paket B kapatılmadı, main değişmedi.


## MG03–04 — Geniş sivil gövde kumaş panelleri
- f95971c9: 46522218331 genel CI, 46522218519 geometri, 46522218634 izole WebGL, 46522218377 üç sınıf dahil faction Chromium PASS. Birinci şahıs artifact 15428112641; bu tur piksel karşılaştırması yapılmadı.
- Hücum koyu omuz roba/yan kumaş panelleri, sıhhiye daha sade ön yüz ve hafif yan daralma, mühendis geniş çizgili iş gömleği deseni. Sadece sivil göğüs/karın kumaş vertex konumu (sınırlı yan kontur) ve vertex renkleri; mevcut iki kostümün malzemeleri, ön/arka derinlik, Y, uç halkalar, indeks, mesh sayısı, ekipman, poz, animasyon, oyun kuralları korunur. Yakın/uzak kumaş profili mevcut LOD yüzeyinden cache edilir; GPU bellek artışı henüz ölçülmedi.
- Sayısal geometri ve üç ayrı renk deseni testi, WebGL'de üç sınıf için gövde panelleri ve yakın/uzak/yakın geri dönüş testi eklendi. Inline JS parse ve kaynak geri dönüş kapsamı PASS; yeni CI ve görüntü kabulü açık. Main değişmedi; Paket B kapanmadı.


## MG04 — Kabul hatalarının düzeltmesi
- 79d99b4f genel CI 46602159374 ve faction 46602159380 PASS; geometri 46602159363 FAIL (renk alt sınırı), izole WebGL 46602159391 FAIL (eksik gövde paneli).
- Renk çıktısı mevcut testin .60–1.06 sınırına alındı. Gövde parçaları doğrudan sivil göğüs/karın oluşturulurken etiketleniyor; artık miras alınmış kumaş etiketi veya vertex renkleri varlığına bağımlı değil. Renk özniteliği olmayan kaynakta nötr başlangıç değeri ve mevcut sivil vertex renkli malzeme kullanılıyor. Önceki testler aynen korunuyor, renk özniteliği olmayan kaynak için ek test var.
- Kaynak kapsamı ve inline parse PASS. Yeni CI ve görsel kabul açık; main değişmedi. Paket C başlamadı.


## MG04 — Korunan temel model ve görsel katman ayrımı
- 32cc1fa: geometri 46604144568 PASS; genel CI 46604144587 FAIL (korunan V25 temel fonksiyonuna etiket eklendi); izole WebGL 46604144496 FAIL (gövde paneli sayısı/kimliği). Faction 46604144592 son kontrol anında sürüyordu.
- Temel createBotSoldierMesh fonksiyonu son kabul edilen f95971c9 kaynakla birebir geri getirildi. Sivil göğüs/karın mesh referansları üst görsel katmanda, temel geometri kimliğiyle, enhancement öncesi yakalanır. Yeni kumaş geometrisinin userData nesnesi kaynak nesneden ayrılır. WebGL doğrulaması gevşetilmedi; hata durumuna ayrıntılı model tanısı eklendi.
- Inline JS parse, kaynak tersine düzenleme ve korunan temel kaynak birebir eşitliği PASS. Yeni CI ve görsel kabul bekleniyor; main değişmedi. Paket C başlamadı.


## Paket B — Teknik kabul; sabit görüntü karşılaştırması
- 0a8a7144: 46604798998 geometri, 46604799014 genel CI, 46604799095 izole WebGL, 46604799062 faction Chromium tamamlandı/PASS. Son WebGL artifact 15465377247.
- 15425021422 ve 15465377247 arasında 25 eş görüntünün piksel karşılaştırması: hedef üç sınıf değişti; diğer iki sınıfın 10 görüntüsü birebir aynı. Hedef sınıflarda ortalama RGB farkı 0.0426–0.4180 (0–255), kalite puanı değil. Yakın görüntüde kıyafet değişimi sınırlı; anatomik kalite ve hareket kanıtı açık. Teknik aday kabul edildi, kullanıcı görsel kabulü ve fiziksel cihaz performansı açık. Main değişmedi.
## Paket C — MG05–06 ilk sivil kıyafet adayı
- İki kalan sınıfa birinci şahıs sivil kol, manşet ve eldiven renk profili, kumaşın kozmetik kıvrımı ve hacim karakteri eklendi. Önceki üç sınıf profili aynen korunuyor. İşlevsel ekipman, poz, animasyon, mesh sayısı ve oyun kuralları değişmez.
- Gerçek geometri testinde beş farklı kumaş profili ve Chromium sınıf kıyafet raporunda beş ayrı sınıf görüntüsü hedeflendi. Inline JS parse ve kaynak tersine düzenleme PASS. Yeni CI ve görüntüler doğrulanmadı. Bu ilk aday MG05–06 kapsamını bitirmez; MG07 henüz başlamadı. Main değişmedi.


## MG05–06 — Beş sınıfın üçüncü şahıs sivil kıyafetleri
- d13053f2: 46605370682 izole WebGL, 46605370778 genel CI, 46605370667 faction Chromium, 46605370723 geometri tamamlandı/PASS.
- Kalan iki sınıfa ayrı sivil ön gövde kıyafet kalıbı, yaka, cep yüzeyi, dikiş, gövde kumaş paneli ve sınırlı yan kontur eklendi. Önceki üç sınıfın formül ve parçaları korunur. Aynı üç paketli mesh, primitive/indeks bütçesi, önceki poz ve LOD yönetimi. İşlevsel ekipman, iskelet, temel karakter fonksiyonu ve oyun kuralları değişmez.
- Sayısal testte beş ayrı gövde deseni; Chromium'da beş sınıfın ayrı gövde/kalıp ve LOD kontrolü. Inline JS parse ve geri dönüş kapsamı PASS. Yeni CI, eş görüntü ve GPU bellek maliyeti henüz doğrulanmadı. MG07 ve hareket kabulü açık; main değişmedi.


## MG07 — Ortak kozmetik eldiven ve manşet yüzeyi
- 5a87a466: 46606414131 genel CI, 46606414074 geometri, 46606414184 izole WebGL, 46606413890 faction Chromium tamamlandı/PASS.
- Mevcut dekoratif manşet bandı, kumaş dikişi ve eldiven üst paneli kendi geometri sınırları içinde yeniden biçimlendirildi; daha yumuşak kontur, kumaş dikişinde daralan uçlar. Yalnız yeni oluşturulan kozmetik parçaların vertex verisi değişir. Mesh, indeks/üçgen bütçesi, el/ekipman konumu, animasyonlar ve oyun kuralları korunur.
- Gerçek Three.js sınır/topoloji ve Chromium beş sınıf dekoratif parça kontrolü eklendi. Inline JS parse, kaynak tersine düzenleme PASS. Yeni CI ve görsel kabul açık; Paket C kapanmadı, main değişmedi.


## MG08 — İzole kozmetik hareket denetimi
- 0149efc3: 46607381819 geometri, 46607381828 genel CI, 46607381850 izole WebGL PASS; faction 46607381780 son kontrolde sürüyordu. Sabit görüntü artifact 15465649667.
- Gerçek Three.js WebGL denetimine beş sınıf × dokuz karelik izole kıyafet hareket dizisi eklendi. Kontrollü model dönüşü, hafif kalça/diz görsel eklem hareketi ve mevcut görsel eklem uyarlaması; kumaş geometrisi kimliği, görünürlük, sonlu matris ve sabit üçgen sayısı kontrolleri. Önceki testler korunuyor.
- Bu, izole kozmetik hareket örneklemesi; gerçek maç animasyonu, hareketli görsel kullanıcı kabulü veya cihaz FPS testi yerine geçmez. Üretim HTML ve animasyonlar değişmedi. Yeni CI ve kareler henüz doğrulanmadı. Main değişmedi; MG08 açık.


## MG08 — Teknik hareket kabulü
- 0149efc3 faction 46607381780 PASS; 45c3c844: 46607732933 izole WebGL, 46607732912 geometri, 46607732825 genel CI, 46607732854 faction Chromium tamamlandı/PASS.
- Artifact 15467081927: 70 kare (25 sabit + 45 hareket), beş sınıf × dokuz kare, her sınıfta 14 izlenen kumaş mesh'i, sıfır rapor hatası. Kare dizilerinde sabit üçgen sayıları: 30192, 30556, 30536, 29680, 30504.
- Seçilmiş 25 hareket karesi görsel olarak incelendi. Kıyafet kaybolması görülmedi; parçalı eklem silüeti sürüyor. İzole gövde dönüşü ve bacak hareketi gerçek maç animasyonu/kol hareketi kabulü değil. Kullanıcı kabulü açık.

## MG09 — Bütünleşik regresyon ve çizim maliyeti
- 46607732825 içindeki REDESIGN kümülatif regresyonu, kritik mobil girişler, harita değiştirme ve mod regresyonları PASS. Faction artifact 15466103529 mevcut; bağımsız üç haritada gerçek dokunmatik oynanış testi bu kayıtla doğrulanmış değildir.
- MG01 artifact 15394345457 ve MG08 artifact 15467081927 aynı 5/15 aktör sabit sahnelerinde karşılaştırıldı: mavi 5: 681 çağrı/207144 üçgen, mavi 15: 2041/621428; kırmızı 5: 498/150620, kırmızı 15: 1493/452156. Dört sahnede fark 0/0. Kümülatif renderer geometri sayacı her sahnede +55, doku sayacı +2; bu GPU bellek baytı ya da cihaz FPS ölçümü değildir. Mevcut testlere eş çizim bütçesi assertion'ı eklendi.
- Ana dal e42eef2e8e8746083d622475fe57f76d23a70d93, aday 45c3c844: 22 commit ileride, 0 geride; 9 dosya farklı. Birleştirme yapılmadı. Bu kayıt ve assertion yalnız test/belge değişikliği. Yeni CI, gerçek dokunmatik cihaz ve kullanıcı görsel kabulü açık. MG09 kısmi teknik kabul; MG10 aktarım yapılmadı.
