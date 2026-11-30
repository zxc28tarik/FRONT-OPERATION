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
