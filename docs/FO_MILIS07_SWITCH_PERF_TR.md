# FRONT OPERATION — MİLİS07: Silah geçiş animasyonu ve iki ekran düzeninde performans kabulü

Tarih: 28 Kasım 2026
Taban: `perf/fo-milis06-viewmodel-batching`
Çalışma dalı: `test/fo-milis07-platform-switch-perf`

## Hedef

MİLİS06'nın düşük maliyetli milis silah modellerinin geçiş animasyonlarını görsel olarak doğrulamak; gerçek masaüstü ve mobil donanımı olmadan, PC ve telefon ekran ölçülerinde Chromium/WebGL testleri yapmak. FPS garantisi veya gerçek telefon performansı iddiası **yoktur**.

## Görsel animasyon hatası / düzeltme

V287 model sunumunda orijinal `draw-easeDraw` ve `sin(pi*draw)` kombinasyonu başlangıçta `draw=1` iken **0** veriyordu. Bu nedenle yeni seçilen silah ilk anda normal konumunda görünüp ortada aşağı düşüyor ve sonra tekrar normal konuma dönüyordu.

MİLİS07, **yalnızca** `akm/uzi/svd/pkm/tt33/rpg7/molotov` görsel model kimliklerine uygulanan düzgün bir giriş pozuyla bu kusuru giderdi. `draw=1` ile başlayan silah aşağıdan ve hafif eğik başlar; geçiş süresi değişmeden `draw=0` ile mevcut hazır konumuna tek yönde yaklaşır. Sabit Set, render sırasında dizi tahsis edilmesini önler.

Eski V287 animasyonları asker modellerinde değişmedi. `switchSlot()`, oyuncu tuşları, nişan vektörü, isabet, hasar, şarjör/sürgü animasyon referansları, botlar ve haritalar değiştirilmedi. Her çizim pozunun `restoreV287RenderPose()` ile kusursuz geri yüklenmesi zorunlu.

## Mobil dikey ekranda silahın kesilmesi — ek tespit ve düzeltme

Gerçek mobil ekran emülasyonu ekran görüntülerinde Uzi ile özellikle PKM'nin sağ kenardan kesildiği görüldü. Bunun nedeni aynı dikey FOV ile kullanılan çok dar yatay görüş alanıydı. Masaüstü görsel konumu değiştirilmeden yalnız model sunumu katmanına `foMilis07ApplyPortraitFit(root,id)` eklendi:

- Dar en-boy oranında milis silahı modelinin **kamera içindeki** X konumu silaha özgü miktarda sola ve Z konumu az geriye alınır. Dar ekran oranı ortadan kalkınca kaydırma sıfırlanır.
- `resize` olayında ve silah hazırlanırken yeniden hesaplanır. Telefonun yatay/dikey çevrilmesi için tekrar silah seçmeye gerek yoktur.
- ADS/nişan modelinde ekran kaydırması ters işaretle telafi edilir. Bu, isabet vektörünü, mermi yönünü, FOV veya gerçek silah değerlerini değiştirmez.
- Ek otomatik test: Uzi, PKM, SVD kök modeli ekran projeksiyonunda görünür sınırlar içinde; nişan modeli merkezden sapmıyor; dikey → yatay → dikey dönüşte kaydırma uygulanıp geri alınabiliyor.

## Yeni test altyapısı

`scripts/browser-milis07-platform-perf.mjs` içinde gerçek Chromium + Three r128 ile otomatik test yürütülür:
- Masaüstü: 1280×800, DPR 1.
- Telefon ekranı emülasyonu: 393×852, DPR 2, `isMobile` ve `hasTouch` açık. **Bu fiziksel telefon testi değildir.**
- Yedi milis silahında ilk poz → orta poz → son poz tek yönlü ve restore testi; ayrıca `hk416` asker animasyonunun ilk pozunun değişmediğinin kontrolü.
- Uzi, PKM, SVD için test sayfasında MİLİS06 birleştirmesi açık/kapalı karşılaştırması. Bu test koşulu yalnız test HTML'sinde açılır; dağıtılan oyunda birleştirme daima açıktır.
- Tam oyun sahnesinde çizim çağrısı, görüntülenen üçgenler ve eşzamanlı tarayıcı render süresi ayrı ayrı raporlanır; silah modelinin **gerçek geometri üçgenleri** birebir korunmak zorundadır.
- `medic/heavy/assault/sniper` sınıflarından her birinde 18 hızlı silah değişimi; toplam masaüstünde 72 + telefon emülasyonunda 72 = **144 hızlı değişim**, referans/şarjör animasyon koruması.
- Uzi ve PKM için her iki ekran düzeninde giriş, orta ve son poz PNG kayıtları: toplam 12 ekran görüntüsü.
- Değişken sahne/render efektleri nedeniyle kareler arasında tam sahne üçgen toplamları farklı olabilir; bunun yerine tam sahne ölçümleri ham diziler halinde saklanır ve medyan çizim çağrısı karşılaştırılır. Silahın kendi üçgen sayısı **kesin eşitlik** testine tabidir.

## Otomatik testlerin durumu

- MİLİS07 yeni oyun kodu ve genel regresyon: [46163281486](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163281486) — başarılı.
- Faction browser / bomb / esir / ölüm maçı / Molotof: [46163281484](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163281484) — başarılı.
- MİLİS07 PC/mobil ekran QA: [46163281476](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163281476) — bu doküman oluşturulurken çalışıyor; **kesin sonuç ve sayısal ölçümler bekleniyor**.
- Oynanabilir HTML export: [46163232625](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46163232625) — başarılı; artifact `FRONT_OPERATION_MILIS07_HTML`, dosya `FRONT_OPERATION_MILIS07.html`, SHA256 `adecfecdb6a6ce5fbe788965b93e9218baa759b19c0d1bf959f3eb6439645d57`.

## Kabul kapsamı dışı

Fiziksel Android/iOS cihazda FPS ve GPU belleği; gerçek oyuncu girdisinin gecikmesi, ağ gecikmesi ve telefon ısı/güç tüketimi ölçülmedi. Kullanıcı görsel kabulü bekleniyor. Bu aşamada ana dala merge yapılmadı.
