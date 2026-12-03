# Milis ve karakter görsel plan geçmişi

Tarihsel kayıt; güncel talimat değildir. Eski tam metin: [DEVELOPMENT_ROADMAP_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/DEVELOPMENT_ROADMAP_TR.md). Aşağıdaki bölüm özgün metinden kesintisiz alınmıştır.

### MİLİS10 — Milis silahlarında metal, reload ve tutuş (28 Kasım 2026)
- Kullanıcının silah görsel geliştirmelerine devam etme talimatı üzerine MİLİS09 dalından ayrıldı: `art/fo-milis10-metal-reload-grip`. Yeni 32×32 paylaşımlı deterministik metal roughness kaplaması ve yerel materyal kalibrasyonu; AKM/Uzi/SVD/PKM/TT-33 şarjör koreografisi, RPG-7 destek eli ve koşu tutuşu, yalnız geçici render dönüşümleri. Bot AI, harita, kontrol, silah istatistiği, hasar/reload süresi ve `main` aynı.
- Kod sözdizimi ve genel regresyon PASS: [46172963228](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46172963228); indirilebilir aynı HTML dışa aktarma PASS: [46173007172](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46173007172). Gerçek Chromium/WebGL ayrıntılı test [46172963208](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46172963208) **PASS**: 7 silah, 6 ADS, 3 mod × 2 takım, Molotof, hareketli şarjör ve destek eli, kare sonu render restore. Rapor/screenshot artifact `15274875713`. Eski MİLİS09 mobil ekran testi [46171613174](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46171613174) ekran görüntüsü timeout ile FAIL, FPS yargısı çıkarılamaz.
- Kapsam, kaynak/geri dönüş ve doğrulama kaydı: [FO_MILIS10_METAL_RELOAD_GRIP_TR.md](FO_MILIS10_METAL_RELOAD_GRIP_TR.md). Görsel kullanıcı kabulü ve fiziksel cihaz FPS testi ayrı.


### AI VISUAL04 — Baş/vücut oranları ve yüz yüzeyine oturan detaylar (29 Kasım 2026)
- VISUAL03 tabanından art/fo-ai-visual04 dalı; son oyun blob 7846c7e59b76a719807947057915cc3e4d51144d. Baş, gövde, kalça ve uzuv anatomisi; Milis yüz detayları gerçek üçgen yüzeyine göre üç baş varyantına uyarlanır. 5145 + 1457 sayısal kontroller, 2079 ek yaklaşık yüz örneği ve eski VISUAL02 regresyonu başarılı. Gerçek Three.js/WebGL kabulü açık; ana dal ve oyun kuralları değişmedi. [Ayrıntılı kayıt](FO_AI_VISUAL04_TR.md).


### AI VISUAL04 FINAL — 29 Kasım 2026
A–D kod kapsamı tamamlandı: baş/yüz, gerçek yüzeye oturan ayrıntılar, boyun/gövde/eklem bağlantıları, el/parmak/bilek/ayak/bot geometrisi. Son oyun blob 1aca56cfdc9d8a77347937249a312f15a1d357df, dal art/fo-ai-visual04. 23510 sayısal kontrol, VISUAL01–03 ve 10/10 mock rig regresyonu başarılı. Gerçek Three.js/WebGL ve insan görsel kabulü açık; main değişmedi. [Ayrıntılı rapor](FO_AI_VISUAL04_TR.md).


### AI VISUAL05 FINAL — 29 Kasım 2026
A–D kod kapsamı tamamlandı. Yürüyüş/koşu, zemin temas ağırlığı, çömelme/dönüş, sakin silah taşıma, ölüm ve aksesuar animasyonu. 81184 sayısal kontrol; VISUAL01–04 regresyonları başarılı. HTML 32219918289a4e92df08e18c7db0f955f939d32b, dal art/fo-ai-visual05. Gerçek model ve Chromium görsel kabulü açık; main değiştirilmedi. [Rapor](FO_AI_VISUAL05_TR.md).


### MİLİS-GÖRSEL MG01–MG10 — 30 Kasım 2026
- Kullanıcı sıralı görsel geliştirme planı ve kayıt istedi. [Zorunlu plan](FO_MILIS_VISUAL_PLAN_TR.md). Güncel birleşik main taban, sıradaki MG01. Henüz oyun kodu değiştirilmedi; RECOVERY açık maddeleri ve diğer planlar korunur.


