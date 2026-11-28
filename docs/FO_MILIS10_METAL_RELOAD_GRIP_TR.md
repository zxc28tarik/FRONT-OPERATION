# FRONT OPERATION — MİLİS10 / Metal yüzey, şarjör ve tutuş sunumu

**Tarih:** 28 Kasım 2026  
**Taban:** `art/fo-milis09-weapon-silhouettes`, commit `702f69c4b8a78ec929b7eebd4ecbb6a3607e2f56`  
**Geliştirme dalı:** `art/fo-milis10-metal-reload-grip`

## Amaç ve uygulanan değişiklikler

1. **Metal bitişi:** Milis birinci şahıs modellerindeki yerel çelik, kenar, oksitli ve aşınmış metal malzemelerinin metalness/roughness dengesi farklılaştırıldı. 32×32 piksel, deterministik, tek kez oluşturulan ve silahlar arası paylaşılan yeşil kanal roughness haritası eklendi. Her silah değişiminde yeni bir doku oluşturulmaz. Başka takımın silah malzemeleri değiştirilmez.
2. **Şarjör koreografisi:** AKM, Uzi, SVD, PKM ve TT-33 için sadece görünür şarjör ve destek eline farklı öne/arkaya çekiş, açı ve bilek hareketi eklendi. Mevcut `actor.reloadDuration` ve `actor.reloadTimer` kullanılmaya devam eder; yeni oyun sayacı yok.
3. **RPG-7 ve tutuş:** Yükleme sırasında ön destek elinin uzanması ve koşuda iki elle tutuşun küçük görsel geçişi eklendi. ADS sırasında yeni tutuş ofseti uygulanmaz.
4. **Korumalar:** V287'nin her kare sonunda restore ettiği geçici transform mekanizması korunur. Hareketli `refs.magazineMesh`, `refs.slideMesh` ve `refs.boltMesh` referansları, MİLİS06 statik geometri birleştirmesi, MİLİS07 dikey ekran sığdırması ve MİLİS09 ayrıntıları korunur.

## Kapsam dışında bırakılanlar

Bot kararları ve AI, isabet, hasar, mühimmat miktarı, atış hızı, gerçek recoil, reload süresi, nişan yönü, oyuncu girdileri, haritalar, dünya/bot silah modeli, mermi/roket fiziği, sesler ve menüler değiştirilmedi. `main` dalına birleştirme yapılmadı. Bu sürüm tasarımın nihai görsel kabulü değildir.

## Testler ve erişim

- Değiştirilmiş HTML'de GitHub Actions inline sözdizimi/genel regresyon: **PASS**, [#46172963228](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46172963228).
- Tam HTML dışa aktarma, kaynakla birebir `cmp` ve SHA256 manifesti: **PASS**, [#46173007172](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46173007172); artifact `FRONT_OPERATION_MILIS10_HTML`, ID `15274760966`.
- MİLİS10 gerçek Chromium/WebGL doğrulaması: **PASS**, [#46172963208](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46172963208). 7 milis silahı, hareketli şarjör/el, hareket sonrası tam restore, 6 ADS, 3 mod × 2 takım ve Molotof test edildi. Karşılaştırma PNG ve JSON içeren `fo-faction01-real-webgl` artifact ID `15274875713`.
- MİLİS09'dan taşınan uzun mobil QA [#46171613174](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46171613174) **FAIL**, tarayıcı ekran görüntüsü 30 saniye zaman aşımı. Bu oyun FPS regresyonu ölçümü değildir. MİLİS10 için fiziksel cihaz FPS kanıtı yok.

## Geri dönüş ve ölçüm sınırları

Önceki görünüm tam olarak `art/fo-milis09-weapon-silhouettes` dalındadır. Yeni metal dokusu 32×32 RGBA (ham 4 KiB; mip seviyesi/driver depolaması hariç) ve model geometrisine yeni mesh eklemeyen bir materyal ayarıdır. Bu, gerçek FPS'in değişmediği anlamına gelmez. Son kalite kararı WebGL görsellerinin incelenmesi ve kullanıcı kabulüne bağlıdır.
