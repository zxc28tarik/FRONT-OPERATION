# MİLİS31 — Birikimli görsel kabul denetimi

Tarih: 30 Kasım 2026.
İncelenen sürüm: f6cb0402370b68bc1be171fcad7f3cf2110a89bf.
Karşılaştırma tabanı: d2c9621387cec635cffc31fbe45d14e2bb848a5f.

## Kanıt
- Karşılaştırma: 19 ek commit, 3 değişen dosya. Bu sayı yalnız sanat commitlerini kapsamaz.
- JavaScript: PASS, https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46418696457
- Chromium/WebGL: PASS, https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46418696463
- HTML paketleme: PASS, https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46418696411
- Görsel test paketi: fo-faction01-real-webgl, artifact 15377333395; API kaydında süresi dolmamış.
- Tarayıcı testi 1280×800, DPR 1, yazılımsal WebGL ortamı kullanır; fiziksel cihaz performansı ölçümü değildir.

## Kabul durumu
Teknik testler başarılı. Görüntü dosyaları bu denetimde doğrudan görüntülenmedi. Estetik kalite artışı, tüm görünümlerin karşılaştırmalı kabulü ve fiziksel cihaz performansı doğrulanmış değildir. Git geçmişinde MİLİS19, 24, 26 etiketli ayrı commitler görülmedi; bu aşamaların tamamlandığı varsayılmadı.

## Karar
Yeni kozmetik değişiklik yapılmadı. Önce mevcut görüntüleri aynı koşullarda karşılaştır, yalnız gözlemlenen estetik kusurları önceliklendir. Gereksiz renk değişikliklerini tekrarlama. Yeni oyun mekanikleri veya bot değişikliği bu denetimin kapsamında değildir. Ana dala birleşim yapılmadı.
