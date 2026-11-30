# RECOVERY01 — Dalların kontrollü bütünleştirilmesi

30 Kasım 2026. Taban VISUAL05 cee05f664d6c5881380a32eeaf2aef7f16b94a72, güncel main e9e1bbc974211ca512b22ec0b215f79c9c536600 üzerine kurulmuş 35 commit. MİLİS35 kaynak 6c96e7edfa42be0196061767280ba00e3485a58b, ortak taban d2c9621387cec635cffc31fbe45d14e2bb848a5f.

## Kapsam ve kararlar
- REDESIGN01–08 ve VISUAL01–05 tabanı korunur. MİLİS görsel kaynak farkları, test ve üç denetim belgesi eklenir. Kaynak farkları benzersiz bağlamla uygulanmış ve geri alınabilirliği kontrol edilmiştir.
- Çakışan VISUAL01 ana ahşap dokusu ve dünya modelinin mevcut sınıf-yüzey eşlemesi korunur; MİLİS dekoratif kenar/insert dokuları ve paletleri birlikte kullanılır. Eski genel dünya malzeme bloğu yeni bloğun üzerine yazılmamıştır.
- MİLİS35 dalındaki iki eski oyun dengesi commit'i bu kozmetik kurtarma adayına aktarılmadı; ayrı değerlendirme gerekir. Mekanikler ve bot kararları için yeni değişiklik yok.
- V246/V247 ve V75 için ana dalda daha sonraki karşılıklar mevcuttur; eski yamalar körlemesine tekrarlanmaz. V292 C5 izole prototip dc7031a89be07f29daa0d23860551c4c183d11b6: yeni VISUAL05 geçişleriyle karşılaştırılmadan uygulanmaz. Kaynak dal korunur. VISUAL05 HTML dışa aktarımı eski sabit hash'e bağlıdır; üretim kodu olarak taşınmaz.

## Doğrulama
- Existing balance hunk held separate; no mechanics change.
- Overlapping base world materials retained from VISUAL01; newer shared texture and fallback values remain.
- index.html: 6 exact hunks, 7 contextual groups, 16 reversible edits
- scripts/browser-faction01.mjs: 4 exact hunks, 0 contextual groups, 4 reversible edits
- scripts/check-soldier-scene.mjs: 1 exact hunks, 2 contextual groups, 4 reversible edits
- Genel regresyon, gerçek Three.js/Chromium ve REDESIGN son tarayıcı matrisine aday dal eklendi. Sonuçlar henüz alınmadı; bu kayıt PASS değildir. Main birleştirmesi ancak kabul kanıtı ile. Eski kaynak dallar silinmez.

## RECOVERY02 — 30 Kasım 2026
- Aday 9f808d3271821bdcfaa61142eec29a4610b2bec8: genel CI 46433665652, gerçek Three.js/Chromium 46433665722, REDESIGN matrisi 46433665711 PASS. PR üzerindeki dokuz diğer kontrol FAIL; sekizinde tarihsel kaynak eşitliği, birinde izole tarayıcı malzeme bağımlılığı hatası görüldü.
- İzole karakter tarayıcı testine üretimdeki gerçek ortak materyal kaynak bölümü eklendi. Oyun kodu değişmedi.
- Sekiz tarihsel testin kendisi değiştirilmedi. Sabit main e9e1bbc974211ca512b22ec0b215f79c9c536600 ile aday aynı test dosyalarını ayrı worktree'lerde çalıştırır; hata eşleşmesi yalnız sınıflandırmadır, tarihsel testi PASS yapmaz. Ham loglar saklanır. Sonuç henüz alınmadı.
- Birleşik adayın main'e aktarımı açık; tüm yeni hatalar çözülmeli. Eski denge ve C5 taslağı ayrı değerlendirmede.
