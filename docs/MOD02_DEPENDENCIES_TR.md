# MOD02 — Bağımlılık ve sahiplik analizi

Durum: MOD02 AST ve genel CI PASS; 637 binding, 168 bağlantı, 19 parçalı güçlü bağlı grup, 0 belirsiz sahiplik. [CI](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46837174277). Üretim kodu değişmedi.

## Kaynakta doğrulanan sınırlar
| Alan | Mevcut sahiplik / örnek bağlantı | Hedef sözleşme |
|---|---|---|
| config | definitions: WEAPONS, CLASSES, faction slots; ilk taramada başka parçaya bağımlılık görünmedi | veri ve saf sorgular; davranış değiştirme, mevcut nesne kimliğini koru |
| audio | SoundEngine, sound; scene ve oyun durumu referansları incelenecek | ses servisi; yaşam döngüsü ve mevcut geri bildirim korunur |
| scene | renderer, scene, camera, viewmodelGroup; boot hata fonksiyonu | açık başlatma ve render bağlamı |
| textures | makeProceduralTextureSet ve paylaşılan materyaller | render kaynak sahibi ve temizleme protokolü |
| maps | mapColliders, mapRamps, FO_MAPS; NAV_NODES ve NAV_EDGES kullanımı | geometri/veri sağlayıcı, navigasyon ile tek yönlü sözleşme |
| physics | getFloorHeightAt, resolveHorizontalCollision; mapColliders ve mapRamps | harita verisini açık parametreyle tüket |
| state | matchState, player, foBomb; loadout değişiminden viewmodel ve HUD çağrıları | durum sahibi ve açık komut/okuma arayüzü |
| bots | bots dizisi, navigation, coordination, perception, update, extensions | tek yaşam döngüsü; plan dışı davranış değişikliği yok |
| rendering | viewmodels, characters, effects; ortak materyaller, scene ve state bağlantısı | sahipliği belirlenmiş görsel kaynaklar |
| input | gamePaused, seçili menü, giriş ve yaşam döngüsü | input olayları, açık durum komutları |
| HUD | radar ve DOM güncellemeleri; state ve config | salt görünüm modeli + kullanıcı komutları |
| equipment | droneSystem ve ekipman güncellemesi; scene/state/physics bağlantıları | açık bağımlılık parametreleri |
| loop | zaman borcu, render ve update koordinasyonu | composition root; mevcut sıra ve finally restore korunur |

## Başlatma ve kabul sınırları
- Dış HTML bağımlılıkları Tailwind ve Three.js. Tek legacy IIFE, erken boot hatası/return korunur.
- SoundEngine örneği, sonra renderer ve sahne; doğrudan DOM/Three kaynakları çalışma zamanında hazır olmalı.
- window.onload mevcut sırayı korur: harita → navigasyon doğrulama → harita snapshot → mod arayüzü → ekipman başlangıcı → oyuncu → botlar → HUD/radar → frame loop.
- Döngüde simülasyon ve render ayrımı, geçici render dönüşümlerinin finally ile geri yüklenmesi korunur.
- Başka aktif dalda yürüyen BOT02 ve görsel paketler bu aşamaya birleştirilmez.

## İlk tarama (aday, kesin bağımlılık değil)
22.282 satırlık HTML'de 23 JavaScript parçası; altı boşluklu deklarasyon kalıbıyla 636 farklı ad adayı bulundu. Gölgeleme, yerel değişken, yorum ve string kaynaklı yanlış eşleşmeler olabileceğinden sayı gerçek binding sayısı olarak kullanılmaz. Config parçası düşük riskli aday; core/state, bot parçaları, input, render ve loop yüksek bağlantılı adaylar. Kesin bağlantılar aşağıdaki analiz ile doğrulanır.

## Tekrarlanabilir analiz
Node 22 ve TypeScript 5.9.3 (yalnız geliştirme/CI):
```sh
npm install --prefix /tmp/fo-mod02 --no-save --no-package-lock typescript@5.9.3
FO_TYPESCRIPT_PATH=/tmp/fo-mod02/node_modules/typescript node scripts/analyze-modular-dependencies.mjs /tmp/fo-mod02/dependencies.json
```
CI artifact: fo-mod02-dependencies. Analiz özgün IIFE'yi birleştirip AST ve lexical symbol çözümlemesi yapar; top-level ve function-scoped var bağlarını, tanım/başvuru konumlarını, parça bağlantılarını, güçlü bağlı bileşenleri, doğrudan yazımları, olası mutasyon çağrılarını ve seçili dış API referanslarını raporlar. Gölgeleme ve yazım için küçük sentetik fixture zorunludur. Kaynak/çıktı eşitliği mevcut CI'da ayrıca denetlenir.

Sınır: Statik grafik dinamik property/alias, runtime callback sırası, nesne içi dolaylı mutasyon, koşullu yollar veya gerçek kaynak yaşam süresini bütünüyle kanıtlamaz. outside-function etiketi çalışma zamanında kesin çağrılma sırası anlamına gelmez. Çoklu sahiplik varsa elle denetle. Parçaların sınırı semantik olarak karışık olabilir. AST sonuçları ve seçilmiş kritik bağlantılar doğrulanmadan modül izolasyonu kabul edilmez.

## MOD03 sırası
1. Config ve küçük saf yardımcılar için açık API/tek otorite; mevcut değerleri ve testleri koru.
2. Zaman/hesap yardımcılarını bağımsız testle, sonra harita-veri ve fizik sözleşmelerini değerlendir.
3. State, render, ekipman ve botlar yalnız dependency raporu ve regresyon kabulünden sonra aşamalı ayrılır. Döngüsel gruplar önce sözleşme ile kırılır; rastgele import veya scope değişikliği yok.
