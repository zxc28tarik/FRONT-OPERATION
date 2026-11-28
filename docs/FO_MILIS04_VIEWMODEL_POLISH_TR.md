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
