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

## RECOVERY03 — Birleştirme
- PR #72, aday 7d57c5dd8202cff2d32fba4d49066e8716b47918; genel CI 46441461909, faction browser 46441461913, REDESIGN 46441461717, MILIS02 46441472857 PASS.
- Tarihsel karşılaştırma 46441462020: sekiz eski test hem sabit main hem aday üzerinde aynı tarihsel assertion ile FAIL. Yeni hata sınıfı bulunmadı; bu testler PASS sayılmadı. Mevcut güncel kabul testleri başarılı.
- Merge 683b17fead7a6d8baca43af49cb58ec21ff1579a; tree birebir adayla aynı, index blob 56fc7f4f3d187bfd8d7a29192782e658b0b232b2. Main genel CI 46444299793 PASS.

## RECOVERY04 — Kalan eski dalların kararı
- V246 üç değişiklik satırları birebir ana dal karşılıklarıyla eşleşti: 2d3a8ae4, 0033d4e9, 8d7bf767. V247 üç eşdeğer düzeltme ve fa58275f traverse koruması 97e569d1 içinde aynen bulunur; güncel kaynakta da mevcut. Tekrar uygulanmaz.
- V75 kapsam testi ve v75 workflow blob'ları eski dalla birebir eşit; genel check.yml içinde test çağrısı var. Tekrar uygulanmaz.
- C5 izole prototip: VISUAL05 güncel geçiş katmanı ile aynı görsel kapsamda, ancak tam davranış eşdeğerliği kanıtlanmadı. Eski taslağı üstüne eklemek yerine orijinal rapor ve prototip test metni docs/archive/ altında byte-for-byte saklandı. Çalıştırılan test paketine dahil edilmedi. İnsan hareket kabulü ayrı.
- Eski VISUAL05 export dalı sabit eski HTML hash'ine bağlı. Güncel main export akışı otomatik push tetikleyicisi, commit kimliği ve SHA256 ile genişletildi; eski artifact'ler değiştirilmedi.
- Eski iki denge değişikliği uygulanmadı; ayrı ürün kararı. Sekiz tarihsel testin gerçek modern davranış kabulü ayrıca ele alınmalı. Kaynak dallar silinmedi. Bu commit üretim index.html veya bot/oyun mekaniklerini değiştirmez.

## RECOVERY05–06 — Kapanış ve tekrarını önleme
- Ana dal 7836119f684e2667bd0c6ad4cf36c7c6072ef59a genel CI 46447416366 ve HTML export 46447416406 PASS; HTML artifact 15392292148. Üretim HTML değişmedi.
- RECOVERY06: üç güncel tarayıcı/model kabul workflow'u main push kapsamına genişletildi; faction ve REDESIGN için main hedefli PR kod değişiklikleri de tetiklenir. Mevcut testler, assertion ve eşikler değişmedi.
- Yeni salt okunur dal envanteri, tüm remote branch head'lerini main ile ahead/behind olarak sınıflandırır. Önceki inceleme kararları yalnız birebir commit kimliğiyle eşleşirse geçerli; yeni veya değişen head yeniden incelenir. Başarılı envanter testi, bütün dalların kabul edildiği anlamına gelmez.
- Sekiz tarihsel kabul testi hâlâ eski kaynak eşitliğinde durmaktadır; güncel işlevsel kabul kapsamı ayrı tutulur, hiçbir eski test PASS olarak yeniden etiketlenmedi. İki eski denge değişikliği ve C5 görsel eşdeğerliği açık. Üretim index.html değişmedi. Yeni CI sonuçları beklenir.

## RECOVERY07–08 — Son envanter ve kabul kaydı
- Ana dal 5f781ba39c9b54690ba71b15d946fd1c78235b9c: dal envanteri 46449160506 PASS (149 dal: 143 geçmişte erişilebilir, 3 eşdeğer, 1 kısmen uzlaştırılmış, 1 arşiv, 1 eski export; 0 incelenmemiş). Genel CI 46449160180, MILIS02 46449160312 ve faction Chromium 46449160246 PASS. REDESIGN tekrar koşusu 46449160250 kayıt anında in_progress; önceki aynı üretim blob'unda REDESIGN 46441461717 PASS.
- Kurtarma uygulaması ve dal incelemesi tamamlandı; yeniden koşulan son matris için durum yukarıdaki gerçek sonuçla sınırlı. Oyun blob 56fc7f4f3d187bfd8d7a29192782e658b0b232b2 değişmedi. HTML için RECOVERY05 artifact 15392292148 kullanılabilir.
- Açık işler: sekiz tarihsel testin modern işlevsel kabulü; C5 prototipinin görsel karşılaştırması; iki eski denge değişikliği için ayrı ürün kararı. İnsan gözüyle hareket/görsel kalite kabulü ve fiziksel cihaz FPS kanıtı ayrıca gereklidir. Bunların hiçbiri tamamlandı olarak işaretlenmez.
- Yeni çalışmalar güncel main tabanından başlatılır. Eski dallar silinmez; farklı head'ler envanterde tekrar inceleme gerektirir. Kaynak oyun kodu bu kapanışta değiştirilmedi.

## 2 Aralık 2026 — İdari kural güncellemesi
Eski dalları koruma kuralı, kullanıcının yeni açık dal kapatma/silme kararıyla değiştirilmiştir. Tarihsel bulgular korunur. Yeni yaşam döngüsü AGENTS.md ve FO_GITHUB_STRUCTURE_AUDIT_2026-12-02_TR.md'dedir. Geçmiş commit'ler main geçmişinde veya benzersiz kaynak için arşiv etiketiyle korunur. Bu not uzaktaki silme sonucu değildir.
