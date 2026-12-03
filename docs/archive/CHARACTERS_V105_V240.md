# Karakter ve rig geliştirme geçmişi — V105–V240

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/V105_CHARACTER_PRODUCTION.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V105_CHARACTER_PRODUCTION.md)

# V102–V105 — Character production

- V102: role-specific helmet and kit silhouette layers; both teams retain their original identification colors.
- V103: visual-only gait, directional stepping and smooth crouched/idle leg transitions.
- V104: shared indexed material batches inside the existing animated pivots. Original detail meshes: 860; merged detail batches: 270 across 10 role/team combinations. Full enhanced model mesh counts: 1274; equivalent without batching: 1864.
- V105: five independently shaped helmet meshes and role-specific carrier fits.

Actual Three.js r128 geometry tests passed for all 10 classes/teams (finite vertex and normal arrays, outward lathe normals, index bounds, shared batches and intact pivots). Structural soldier and gait tests passed. Real WebGL render and full game frame rate require browser acceptance; that workflow is enabled for this branch. Base V25 factory, gameplay colliders, damage, weapons, and bot AI are unchanged.


---

## Kaynak: [docs/V109_CHARACTER_FIDELITY.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V109_CHARACTER_FIDELITY.md)

# V106–V109 — Character fidelity

V106 fitted facial contours and redesigned protective eyewear; V107 rounded equipment and fitted gloves; V108 visual-only weapon-pitch hand/forearm alignment; V109 three bounded appearance variants per class/team. Shared batch geometry, base V25 factory, collision, aim, weapons, damage and AI remain intact. Actual Three.js r128 validation: 30 class/team/variant models constructed, 10 representative models checked at five pitch angles, finite vertices/normals and shared geometry verified. Browser render/FPS not yet verified.


---

## Kaynak: [docs/V111_VISUAL_RIG_AND_LOD.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V111_VISUAL_RIG_AND_LOD.md)

# V110–V111

Two-segment visual arm fit uses a stable elbow bend plane and the existing weapon pitch. No gameplay weapon transform or hitbox changes. Distance detail tiers hide only glove overlays and lower-leg/trouser overlays, retaining class equipment, weapon and facial silhouette. Near/mid/far thresholds include hysteresis. Real Three.js geometry, grip and LOD checks saved in scripts/check-soldier-real-geometry.mjs; WebGL and FPS acceptance remain pending.


---

## Kaynak: [docs/V118_CHARACTER_COMBAT.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V118_CHARACTER_COMBAT.md)

# V112–V118 character combat production

V112 tileable tonal camouflage, V113 class-specific body width/depth, V114 shot-timer recoil translation, V115 reload-timer support hand and magazine movement, V116 eased hit/fall animation, V117 matte surface finish, V118 real-geometry and pure animation regression coverage. Existing gameplay damage, ammo, aim, firing direction, bot AI and map code unchanged. Actual Three.js r128 and structural tests passed. Full browser visual and FPS acceptance remain pending.


---

## Kaynak: [docs/V127_CHARACTER_MOTION.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V127_CHARACTER_MOTION.md)

# V120–V127 character motion and fidelity

V120 fitted waist and boot silhouette, V121 waist/armor transitions and role-specific kit, V122 class stance, V123 quiet movement carry, V124 turn-in-place steps, V125 close-range stitching and headset, V126 shared textured roughness, V127 three-angle QA of both teams. Real Three.js and visual pose tests passed; no changes to game movement, ammo, hitboxes, map geometry or AI decisions. Prior V119 WebGL acceptance passed. Historical V38 full-suite test still has an unresolved failure. V127 browser workflow enabled; final render/FPS remain pending.


---

## Kaynak: [docs/V135_CHARACTER_REFINEMENT.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V135_CHARACTER_REFINEMENT.md)

# V128–V135 character refinement

Anatomical mesh cloth folds, subtle face shape variants, rounded existing third-person weapon surfaces, ankle articulation and terrain-responsive gait. No changes to damage, ammunition, firing mechanics, AI decisions or map geometry. V127 browser acceptance passed. V135 real geometry and terrain gait tests passed. Full browser visual/FPS acceptance pending; historical V71B regression failure remains open.


---

## Kaynak: [docs/V145_CHARACTER_COHESION.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V145_CHARACTER_COHESION.md)

# V137–V145 character cohesion

Denser sculpted cloth surfaces; refined brow, eye sockets, chin and jaw geometry; five fitted carrier profiles; subtle team-compatible textile tint maps; continuous visual acceleration/braking and cover/peek stance envelopes. No AI decision, collision, ammo or damage changes. Fixed signed-zero stationary gait output. V136 browser acceptance passed. V145 real geometry and transition tests passed; final WebGL and full suite pending.


---

## Kaynak: [docs/V146_GEOMETRY_LOD.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V146_GEOMETRY_LOD.md)

# V146 geometry LOD

Near geometry is identical to V145. At far distance the ten sculpted body meshes use a cached lower-resolution folded profile, switching back with existing distance hysteresis. Across 10 representative models, near triangles 335876, far triangles 217276 (V145 far: 281516). These are geometry counts, not measured FPS. Real Three.js tests confirm restoration and cached mesh geometry. No changes to AI or gameplay.


---

## Kaynak: [docs/V153_V200_CHARACTER_PRODUCTION_ROADMAP_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V153_V200_CHARACTER_PRODUCTION_ROADMAP_TR.md)

# FRONT OPERATION — V153–V200 karakter üretim yol haritası (TR)

## Amaç ve başlangıç
V152 (70bfda6fe51ca71b53fcd16b509368f27ce1c3de) referansıdır. V152 syntax/regresyon ve WebGL kabul testleri başarılı (45515257999, 45515257845). War Rock/CS okunabilirliği ile modern stilize taktik asker estetiği; fotogerçekçilik şart değil. Öncelik aksesuar sayısı değil silüet, anatomik bütünlük ve malzeme kalitesi. Mevcut beş sınıf, iki takım, oyun hitbox'ları, hasar, silah işlevi, harita ve bot AI kararları korunacak. HUD/menü bu kapsamda değil. Tek HTML dağıtım biçimi korunacak; yeni zorunlu uzak model/doku bağımlılığı yok.

## 48 aşama (aday sürümler, tamamlanmış sayılmaz)
| Sürüm | İş | Kabul |
|---|---|---|
| V153 | Anatomik birleşim denetimi: gövde, bel, kalça, omuz, diz | Üç açı ve hareketli pozda boşluk/çakışma kontrolü; temel rig ölçüleri sabit |
| V154 | Diz ve kalça çevresinde sürekli kumaş hacmi | Eklem konumu ve uzunluğu korunur; aşırı açı kontrolü |
| V155 | Dirsek ve omuz eklem geçişleri | Silah tutuşu ve mevcut el hedefleri korunur |
| V156 | Göğüs ve bel şekillendirme | Üst bedenin bütünlüğü; zırhla çakışma kontrolü |
| V157 | Pantolon kesimleri ve sınıfa göre hacim | Uzaktan okunabilir beş silüet |
| V158 | Bot ve paça birleşimi | Ayak animasyonu ve zemin ilişkisi korunur |
| V159 | Dikişler, kumaş panel sınırları | Desen ve dikişler doğal yüzeyde, gereksiz mesh yok |
| V160 | Doku UV ölçeği | Tekrarlama, eklem dikişleri ve bulanıklık kontrolü |
| V161 | Normal/bump mikro detay | Kumaş/deri farkı; aşırı parlama yok |
| V162 | Kıyafet roughness ve albedo ayrımı | Kumaş mat, metal/deri farklı; takım işareti korunur |
| V163 | Prosedürel temas gölgeleri | Zırh/kumaş birleşiminde kontrollü AO, kararma yok |
| V164 | Sınırlı kir ve aşınma | Yakında fark edilir, uzakta gürültü yaratmaz |
| V165 | Kafa ve çene anatomisi | Kask/maske ile uyum, 3 varyant |
| V166 | Göz çevresi ve yüz örtüsü | Gözlük oturuşu ve yüz silüeti |
| V167 | Kask biçimi ve kaplama | Beş sınıfın koruma profili |
| V168 | Gözlük ve vizör optik materyali | Okunabilir, yansımalar abartısız |
| V169 | Kulaklık/çene askısı oturuşu | Bağlantılar kafa hareketini takip eder |
| V170 | Baş detay LOD kontrolü | Dürbünde detay, normal uzaklıkta bütçe |
| V171 | Gövdeye oturan yelek | Ön/arka/yan panel hizası |
| V172 | Şarjör cebi ve yardımcı cep hacimleri | Kumaş görünümü, asılı parça yok |
| V173 | Kemer ve askı bütünlüğü | Omuz-bel bağlantısı |
| V174 | Sınıfa özel çanta ve ekipman bağlantısı | Sağlık simgesi ve sınıf tanımları korunur |
| V175 | Eldiven/parmak görsel şekli | Tutuş hedefi ve mevcut silah değişmez |
| V176 | Diz/dirsek koruması | Eklemde yapay küre görünümü azaltılır |
| V177 | Assault sınıf tasarımı | Dengeli, atletik silüet |
| V178 | Medic sınıf tasarımı | Kompakt, sağlık işareti net |
| V179 | Engineer sınıf tasarımı | Teknik ekipman, okunabilirlik |
| V180 | Sniper sınıf tasarımı | İnce profil, baş/omuz silüeti |
| V181 | Heavy sınıf tasarımı | Geniş omuz ve ağırlık hissi |
| V182 | Takım/kişisel görünüm varyasyonu | IFF renkleri ve sınıf tanınması bozulmaz |
| V183 | İskelet prototipi, bağımsız aday | Mevcut rig ile aynı dinlenme pozunda |
| V184 | Birleşik skinning: alt beden prototipi | Ağırlık toplamı 1, geçerli indeksler |
| V185 | Birleşik skinning: üst beden prototipi | El/baş/silah bağlantı toleransı |
| V186 | Ağırlık boyama ve eklem deformasyonu | 0–90° bükülmelerde yırtılma yok |
| V187 | Görsel rig adaptörü | AI/hitbox değişmeden eski rig geri dönüşü |
| V188 | Performans A/B kapısı | Yakın/orta/uzak ve 15+ bot profili |
| V189 | Ayak IK prototipi | Rampada/merdivende zemine yakınlık; oyun hareketi sabit |
| V190 | El IK tutarlılığı | Mevcut tutuş hedefleri; görsel düzeltme |
| V191 | Yürüme/koşma geçişi | Kayma ve ani poz değişimi azalır |
| V192 | Yan/geri hareket | Yön uyumu, bacak çakışması kontrolü |
| V193 | Çömelme/kalkma ve dönüş | Akıcı geçiş; göz/silah yönü korunur |
| V194 | Ağırlık aktarımı/nefes | Çatışmada gereksiz salınım yok |
| V195 | Ekipman ikincil hareketi | Sınırlı genlik, çakışmasız, LOD uyumlu |
| V196 | Görsel ölüm animasyonu adayları | Ölüm/yeniden doğma kuralları değişmez |
| V197 | Geometri, materyal ve gölge bütçesi | Paylaşılan kaynaklar, yakın/uzak LOD |
| V198 | 30 model ve hareket pozları QA | 2 takım × 5 sınıf × 3 varyant |
| V199 | Gerçek maç ve karşılaştırmalı görseller | 3 açı, yakın/orta/uzak, hareket, dürbün, 6v6 ve yüksek bot sayısı |
| V200 | En iyi adayların birleştirilmesi | Onaylı farklar, geri dönüş noktası ve sürüm notları |

## Uygulama paketleri
A V153–158 anatomik süreklilik; B V159–164 tekstil ve malzeme; C V165–170 baş; D V171–176 ekipman; E V177–182 sınıflar; F V183–188 alternatif rig; G V189–196 animasyon; H V197–200 kalite ve optimizasyon. Paketler bölünebilir; sürüm numarası tek başına tamamlanma kanıtı değildir.

## Mimari ve kalite kapıları
- V25 base factory ve önceki onaylı modüller değişmeden, yalnız enhanced görsel yolunda çalış. Yeni şekiller/material cache ile paylaşılmalı. Geometri değişimi hitbox/AI veya silah işlevine taşınmamalı.
- Önce mevcut modelin statik ve dinamik incelemesi; ardından küçük ve bağımsız değişiklikler. Eski V152 sürümü karşılaştırma ve geri dönüş noktası.
- Geometri testleri: tüm position/normal değerleri sonlu; LOD geri dönüşü, baş/silah/eklem parent ilişkileri; el hedefleri; paylaşılan kaynaklar; takım işaretleri; deforme pozlar. Yakın detay draw-call artışı gerekçeli olmalı; uzak detay bütçesi korunmalı. Hedef: eşdeğer sahnede medyan frame time en fazla %10 artış (ölçülmemişse geçmedi olarak işaretle), uzak mesh/üçgen sayısında gereksiz artış yok.
- Görsel kontrol: aynı ışık, kamera, sınıf, poz ve açı; önden, yandan, arkadan ve yakın plan; 0/45/90° eklem örnekleri; farklı FOV. V152 ile yan yana görüntüler. Görsel onay olmadan kalite iddiası kesinleşmez.
- Eski testler + gerçek Three.js r128 + Chromium/WebGL. 6v6 ve 15+ botta performans ölçümü, iki harita, ölüm/respawn, izleme, dürbün. Test sonucu bekleniyorsa açık yaz. Önce aday dal; main'e otomatik merge yok.
- Skinning/IK: prototip olarak ilerle, mevcut rig ile eşdeğerlik ve bütçe sağlanırsa entegre et. Fiziksel ragdoll zorunlu değil; güvenilir görsel animasyon tercih edilebilir.
- Her paket: değişiklik özeti, commit SHA, test bağlantısı, görsel kanıt ve kalan kusurlar. Başarısız aday geri alınır, önceki en iyi bileşen korunur.

## İlk uygulama
V153–155 adayında mevcut V152 geometrisini incele, gerçek eklem pozlarında görülebilecek sert küre biçimini azaltmak üzere yalnız görsel eklem yüzeylerini düzenle; yeni iskelet/IK tamamlandı iddiasında bulunma. İleriki aşamalar ölçüm ve görsel karşılaştırma sonrası.


---

## Kaynak: [docs/V200_CHARACTER_ACCEPTANCE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V200_CHARACTER_ACCEPTANCE_TR.md)

# V200 — F/G/H kabul adayı
- V188 temel sürümü: 9657dea4d724e8c2dc05caf88bdc78c4b06a23b9; CI/WebGL/30 model testleri başarılı.
- F: alternatif 10 kemikli uzuv ve gövde kaplaması; mevcut pozlara bağlı, aç/kapat ve geri dönüş; baş, silah, ekipman ve işaretler mevcut rig'de. Varsayılan HTML'de etkin değil. Birleşik tam anatomik mesh, fiziksel ragdoll ve donanım GPU kabulü tamamlanmış sayılmamalı.
- G: mevcut el hedefleri korunur; analitik görsel bacak teması, 10 Hz yakın/orta zemin örneği, yürüyüş yönü geçişi, çömelmeye göre adım frekansı, ikincil ekipman hareketi ve son pozdan ölüm animasyonu. Gerçek ayak kilitleme veya fizik çözümü değil; gameplay pos, damage, AI, hitbox, ölüm süreleri değişmez.
- H: uzak kask geometrisi, 30 model geometri ve deformasyon testleri, 15 karakterli yazılım WebGL A/B (yakın/orta/uzak; 2 sıra; medyan frame time, draw calls, triangles), V155 karşılaştırmalı görseller, Marien 6v6 ve Tersane smoke testi. Donanım FPS ölçümü ayrı; yazılım WebGL sonucu kalite onayı değildir.
- Kabul: mevcut model ile alternatif arasında eşit kamera ve ışık; software median ratio <=1.10 her bantta; donanım ve görünüm onaylanmadan deneysel rig aktive edilmez. Main değişmeden kalır. Testler bu commit sonrasında çalıştırılacak.


---

## Kaynak: [docs/V216_RING_RIG_ACCEPTANCE_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V216_RING_RIG_ACCEPTANCE_TR.md)

# V216 iskelet kabul durumu
V210 birleşik WebGL testi başarısız: bir eklem halkası oranı 0.138706. Buna rağmen V210 15 botlu yazılım WebGL A/B raporu başarılı: yakın 5.8→6.2 ms, orta 4.9→5.0 ms, uzak 4.2→4.5 ms. Donanım ölçümü değildir.
V216 alternatif çözüm: her kumaş halkasının tek bir rijit dönüşüme bağlı olduğu, komşu halkalar arasında sürekli geometri bulunan örneklemeli rig. 24 adımda 125 kemik, 16 adımda 85 kemik. Hedef: ring çevresi %98–102, merkez sapması <0.2 mm model birimi kabulü. Boyuna gerilme ayrıca ölçülür; bu yöntemin dikişlerin gerçekten birleştiğini, çakışma veya hacim kaybının tamamen önlendiğini kanıtlamaz.
Oynanabilir mevcut rig: diz, dirsek ve kalça eklemlerinde sınırlı bükülme ölçeklemesi; yeni doğuşta görsel bacak pozlarının sıfırlanması. Yeni rig varsayılan oyuna eklenmedi, deneysel QA sahnesinde aç/kapat çalışır. Yeni kemik sayısının maliyeti tekrar ölçülmelidir.
V216 QA: 30 karakter, 4 poz, çember çevresi/merkezi ve boyuna gerilme; 15 bot yakın/orta/uzak A/B; beş sınıf yandan, nişan ve çömelme görüntüleri. Maç testleri deneysel rig testi başarısız olsa da çalışır. Sonuçlar bu commit ile tetiklenir; görsel kabul ve donanım kabulü açık.


---

## Kaynak: [docs/V222_COMPACT_RIG_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V222_COMPACT_RIG_TR.md)

# V217–V222 kompakt iskelet
V216 son doğrulama: tüm CI/WebGL adımları geçti (45590274950). Kesit çevresi 1.0; merkez sapması 5.88e-8; boyuna kenar oranı maksimum 6.59. 15 botta yazılım WebGL performans sınırı geçilemedi (yakın 8→9 ms, orta 7.5→9.2 ms, uzak 8.8→8 ms). Donanım FPS ölçümü değil.
V217–222 deneysel rig: düz bölgelerde boyuna ölçeklenen ortak kemikler, eklem çevresinde ayrı kesit kemikleri. 24 adımda 125→45, 16 adımda 85→35. Kıyafet için beş materyal grubu yerine iki bitişik grup. Dünya matrisi tersini her update'te bir kez hesaplama. Eklem merkez çizgisi kuadratik Bezier ile yuvarlatılır. Kesit çevresi ve merkez testleri korunur; boyuna gerilme ölçülür, düşüşü doğrulanmadan başarı sayılmaz.
Mevcut model: değişmeyen eklem ölçeklerinin tekrar yazılmasını engelleyen eşik ve kalça testi. Deneysel rig varsayılan oyuna dahil edilmedi; haritalar, silah ve AI değiştirilmedi.
Kabul: tüm testler geçmeli, %10 yazılım A/B sınırı, görsel inceleme ve donanım karşılaştırması ayrı açık kriterlerdir.


---

## Kaynak: [docs/V228_ADAPTIVE_RIG_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V228_ADAPTIVE_RIG_TR.md)

# V228 — Uyarlamalı görsel iskelet
V222 ilk birleşik CI 45597435796 başarıyla tamamlandı: 30 model, kesit oranı 1.0, maksimum merkez sapması 5.91e-8, boyuna kenar oranı 5.87. 15 botlu CPU poz güncellemesi 0.625 ms; önceki V216 ayrı çalıştırmada 1.115 ms. V222 35 kemikli 16 adımlı A/B: 6.2→6.4, 5.5→5.8, 4.5→4.8 ms; üç yazılım WebGL bandı <=%10. V222 önceki karşılaştırmasında kapalı rig sahne ağacında kalıyordu, dolayısıyla yeni V228 ölçümü ile doğrudan eşdeğer değildir.
V223–228: yalnızca ilgili eklem zincirlerinin yerel dönüşümlerini hesapla, kapalı rig'i sahne ağacından ayır, gerçek A/B temelini düzelt. Uyarlamalı denetleyici yakın tam güncelleme, orta dönüşümlü güncelleme, uzakta eski model; mesafe histerezisi 21/25 ve 42/48. Testte tam rig ve uyarlamalı rig ayrı raporlanır. Denetleyici yalnızca deneysel modüle ve QA sahnesine bağlı; index.html varsayılan oyun modeli değişmez.
Kalan açıklar: boyuna gerilme, ayrı kumaş yüzeylerinin birleşimi, görüntülerin insan tarafından incelenmesi ve donanım FPS karşılaştırması. V228 sonuçları henüz kabul edilmedi.

---

## Kaynak: [docs/V234_LIVE_RIG_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V234_LIVE_RIG_TR.md)

# V234 — İsteğe bağlı oyun içi iskelet
V228 son birleşik CI 45598182147 başarılı; yazılım A/B tam ve adaptif sınırları geçti; CPU poz güncellemesi 0.241 ms / 15 bot. Maksimum boyuna kenar oranı 5.868; görsel kalite ve donanım FPS kabulü açık.
V229–232: kök yerel sabit enine referansla eklem çerçevesi, eğri teğetine göre kesit yönü, kalça/omuz köprülerinin korunması, p95 ve maksimum boyuna gerilme tanısı. Önceki setFromUnitVectors antipodal yön kararsızlığı önlenmeye çalışılır; sonuç ölçülmeden iyileşme varsayılmaz.
V233: index.html tek dosya içinde modülün eş kopyası; yalnız ?rig=experimental ile etkinleşir. Varsayılan kapalı, uzak mesafede eski model, hata durumunda eski modele dönüş, bot sıfırlamada dispose. Oyunun AI, hasar, koordinat ve silah mekanikleri değişmez.
V234: test gerçek oyun yüklemesi, opt-in, yakın/uzak geçiş, görünür ekipman, bot pozisyon ve HP değişmezliği, yeniden maç başlangıcı ve canlı adım. Modül/HTML eşitliği kontrol edilir. Testler ve gerçek görsel inceleme açık; varsayılan entegrasyon yok.
V234 ek düzeltme: yalnız opt-in oturumunda, maç başında 11 botun nötr bind pozları hazırlanır ve iskeletler ilk uzaklık değerlendirmesine kadar sahne ağacına bağlı değildir. Normal açılışta yeni iskelet oluşturulmaz. URL bayrağı bir kez okunur.

---

## Kaynak: [docs/V240_CHARACTER_POLISH_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V240_CHARACTER_POLISH_TR.md)

# V235–V240 karakter kalite paketi
V234 ilk gerçek geometri, deformasyon, maç ve yazılım A/B geçti. p95 boyuna gerilme 1.02845, maksimum 1.2863, CPU 0.287 ms. Canlı opt-in testinin son kontrolünde aktif bot yoktu; önceki kontrollü lifecycle başarılıydı. V235: gerçek updateBots 150 adım, kamera yaşayan bota yakın, aktif rig tepe sayısı ve hata kontrolü.
V236: mevcut karakterlerde omuz/kalça geçiş yakası. V237: bükülmede eklem hacmi, ölüm ve drone pozunda da güncellenir. V238: sınıfa göre omuz/kalça kumaş kesimi. V239: yakın eklem geometri 24 radyal dilim, 15 profil noktası; uzak geometri 10 dilimde kalır. V240: yürüyüş pozlu A/B, p95 <1.10 ve maksimum <1.45 gerilme regresyon sınırları, geometri kabulü. 
Normal oyun korunur; deneysel mod ?rig=experimental. Sonuçlar bu commit ile tetiklenir. Görüntülerin insan gözüyle kabulü ve donanım FPS ölçümü ayrı gerekliliklerdir.
V240 son kontrol: test gerçek updateBots çağrısının tek başına iskeletleri etkinleştirdiğini doğrular; ikinci manuel güncelleme yoktur. Bot AI saatinin gerçekten 150 adım ilerlemesi ayrıca doğrulanır. V234 ikinci çalıştırması adaptif performans sınırını geçemedi; performans koşulları tekrar ölçülmelidir.