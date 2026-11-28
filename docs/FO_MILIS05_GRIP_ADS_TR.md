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
