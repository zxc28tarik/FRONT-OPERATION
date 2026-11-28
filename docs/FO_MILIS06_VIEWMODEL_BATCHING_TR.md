# FRONT OPERATION — MİLİS06 / Görsel kaliteyi koruyan silah çizim optimizasyonu

Tarih: 28 Kasım 2026
Taban: `art/fo-milis05-grip-mechanics` (MİLİS05 tamamlandı)
Dal: `perf/fo-milis06-viewmodel-batching`
Geliştirme: `index.html`, `scripts/browser-faction01.mjs`, GitHub Actions test/dışa aktarım iş akışları
Kapsam: yalnız milis birinci şahıs silah çizim yolu; silah mekanikleri, asker modelleri, bot AI, haritalar ve görevler korunur.

## Tespit ve hedef

MİLİS05'teki ayrı metal, ahşap, kumaş, eldiven, mühimmat kapağı, Uzi dipçiği ve PKM yardımcı parçaları görsel olarak faydalıydı; ancak birbirinin aynısı malzemeyi kullanan sabit küçük parçalar ayrı çizim çağrıları üretiyordu. Birinci şahıs silahı çizilirken yapılması gerekmeyen çağrıları azaltmak hedeflendi.

## Kod tasarımı

`foMilis06BatchStatic(root,refs)`, milis silahı ve birinci şahıs elleri oluşturulup `foV336WeaponFinish` ve önceki yüzey iyileştirmeleri tamamlandıktan sonra **bir kez** çağrılır.

- Yalnız opak, statik, doğrudan grup üyesi, aynı malzemeli `THREE.Mesh` öğelerini bulur; `BufferGeometry` konum, normal ve UV verilerini grup yerel uzayında birleştirir.
- `THREE.Group` olarak animasyonu bulunan eller her el grubu içinde ayrı birleştirilir; hareket eden el grubunun konumu/rotasyonu değişmez.
- `refs.magazineMesh`, `refs.slideMesh`, `refs.boltMesh`, `refs.v287CoverParts`, isimli özel parçalar ve `userData` taşıyan özel parçalar korunur.
- Transparan, yarı saydam, farklı çizim sırası olan veya özgün geometri verisi desteklenmeyen nesneler birleştirmeden hariç tutulur. SVD dürbün camı ayrıca korunur.
- Gruplama sonucu kullanılmayan kaynak geometriler hemen serbest bırakılır; sahne temizliği kalan tüm geometriyi orijinal `disposeViewmodel` yöntemiyle temizler.
- MİLİS06 yalnız `root.userData.foMilisModelId` olan modellerde çalışır. Asker silahları, dünya karakterleri ve botlar bu fonksiyona girmez.
- Test için sadece model istatistiği tutulur: önce/sonra mesh sayısı, birleştirilen kaynak, yeni mesh, korunan üçgen sayısı ve hareketli referansların sağlamlığı.

## Gerçek Chromium/WebGL ölçümü

MİLİS05 referans testi: [46158592929](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46158592929).
MİLİS06 testi: [46161257892](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46161257892).
Ortam: aynı 1280×800 Chromium/WebGL (yazılım GPU test koşulları), aynı QA akışı; tam sahnede `renderer.info.render.calls` ölçüldü.

| Silah | Çizim çağrısı MİLİS05 | MİLİS06 | Azalma | Milis model mesh sayısı MİLİS06 öncesi→sonrası | Üçgenler değişmedi |
|---|---:|---:|---:|---:|---:|
| AKM | 2.121 | 2.080 | **41** | 73→24 | 1548 |
| Uzi | 2.126 | 2.077 | **49** | 84→22 | 1932 |
| SVD | 2.119 | 2.082 | **37** | 73→26 | 1838 |
| PKM | 2.157 | 2.083 | **74** | 114→27 | 2848 |
| TT-33 | 2.090 | 2.071 | **19** | 46→16 | 824 |
| RPG-7 | 2.101 | 2.076 | **25** | 63→22 | 1640 |
| Molotof | 2.080 | 2.070 | **10** | 21→11 | 551 |

MİLİS06 testinde 7 silahın tümünde otomatik kontrol `triangleCountAfter===baselineTriangleCount` başarılı, `batching.trianglesPreserved===true`, `batching.refsIntact===true`. 6 ADS nişangâh hizası, 3 mod × 2 takım, Molotof hasarı, dost ateşi ve temizlik kontrolleri başarılı; konsol JS hatası yok.

İki sürümün Uzi/PKM gerçek oyun ekran görüntüleri ayrıca yan yana görsel olarak incelendi: silah silueti, metal yüzey ve ellerin görünümü korunuyor. Ekran görüntülerinin tam piksel eşitliğini iddia etmiyoruz; farklı test koşularında dünya görünümünde küçük farklılıklar olabiliyor.

## CI / HTML

- Kod, tüm regresyon ve JS sözdizimi testleri: [46161257828](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46161257828) — başarılı.
- Gerçek Chromium/WebGL: [46161257892](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46161257892) — başarılı; ayrıntılı `faction01-report.json` ve PNG ekran görüntüleri iş akışı artifact'inde.
- Tek HTML dışa aktarma: [46161257855](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46161257855) — başarılı; artifact: `FRONT_OPERATION_MILIS06_HTML`.
- Kaynak HTML SHA-256: `9b45c3e5b8ab9a3ac8586ce020252b6eea72bbf16894a1f1b38454ab20d8e174`; export ile birebir.
- Ana dala merge yapılmadı.

## Sınırlar ve sonraki aşama

Bu testte toplam sahne çizim çağrısı azaldı; **gerçek telefon / PC donanımında FPS artışı henüz ölçülmedi**. Ayrıca gerçek GPU belleği, şarjör tekrar takıldığında oluşabilecek grafik artefaktları ve düşük seviye mobil GPU'lardaki shader/draw maliyeti ayrı performans kabulünde test edilmeli. Kullanıcı son görsel kabulü bekleniyor.
