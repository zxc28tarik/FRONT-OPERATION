# FRONT OPERATION — GitHub yapısal denetim ve temizlik
**Tarih:** 2 Aralık 2026 | **Depo:** zxc28tarik/FRONT-OPERATION | **Denetim tabanı:** `e42eef2e8e8746083d622475fe57f76d23a70d93`

## 1. İncelemeler
İlk tarama: 152 dal (100+52+0), 68 açık PR (tamamı taslak). Main geçmişi: 996 benzersiz commit, 10 dolu sayfa; 11. boş. 143 geliştirme dalı geçmişte, 8 ayrı uç. Yazma öncesi dal sayısı 153 oldu; tekrar 996 commit tarandı; yeni dal başlangıçta main geçmişindeydi, ardından eşzamanlı modüler mimari PR #73 açıldı. Bu yeni aktif dal kapsam dışında bırakıldı. 413 ağaç girdisi, 55 workflow, README, AGENTS, RECOVERY ve Actions incelendi. Reachability, mevcut oyun özelliklerinin hepsinin korunmuş olduğunun kanıtı değildir.

| Bulgu | Kanıt | Çözüm |
|---|---|---|
| Dal birikimi | Başlangıç 152; son 153 | 151 eski dal kesin SHA'lı manifest; atomik lease kontrollü silme, 8 benzersiz uç arşiv etiketi. Uzak sonuç henüz doğrulanmadı. |
| PR birikimi | 68 eski taslak, 65 main geçmişinde, 3 eşdeğer | #3–#70 kapatıldı; ara sorgu 0 açık. Tekrar merge yok. Yeni aktif #73 korunur. |
| Zincirli dallar | Eski PR'lar başka dalları hedefliyor | AGENTS güncel main tabanı ve main hedefli PR; boş diff ve taban kontrolü. |
| Eski README | V24 güncelmiş gibi | Güncel main, tarihsel V24, tek export, kurallar. |
| Sıfır dal hatası | inventory rows.length>0 | Sıfır geliştirme dalına izin; main referansının kontrolü korunur. |
| Tarihsel dal bağımlılığı | browser-webgl 9 isimle git fetch | Aynı SHA'lara sabitlendi; test eşikleri değişmedi. |
| Export dalları | PR exporter eski tek head adına bağlı | Main push/manuel ve main hedefli PR export. |
| Çelişkili kural | RECOVERY07–08 eski dallar silinmez | 2 Aralık yeni kuralı AGENTS ve RECOVERY ek notu. |
| Yönetim | main protected=false; rulesets=[]; auto merge=false; protection GET 403 | CI yapısal kontrolü; zorunlu onay/check, main koruma ve otomatik dal silme Settings yetkisi doğrulanamadı. |
| Test borcu | RECOVERY03/04 sekiz eski test taban ve adayda aynı assertion FAIL | PASS diye yeniden etiketlenmedi; modern işlevsel kabul açık. |
| MG kabul ayrımı | MG01–09 teknik PASS, 1 Aralık görsel ret | Yeni kod main'e alınmadı; kaynak arşivlenip aktif daldan çıkarılacak. |
| Eşzamanlı çalışma | #73 MOD01, aktif taslak, main hedefli | `refactor/fo-modular-architecture` korunur; onay ve test olmadan birleştirilmez. |

## 2. Main geçmişinde olmayan 8 eski uç
| Dal | SHA | Karar ve arşiv |
|---|---|---|
| `ai/v75-objective-continuity` | `8ab8c6fc39ca7b84c0364dfed733ad7d1d977c54` | equivalent: V75 test and workflow already present; `archive/2026-12-02/ai/v75-objective-continuity` |
| `art/fo-mg01-02-character-fabric` | `4fe2f8789b7ff486d47d52ee13b936e1099593f1` | not-accepted: MG01–09 visual result rejected 1 December despite technical checks; `archive/2026-12-02/art/fo-mg01-02-character-fabric` |
| `art/fo-milis10-metal-reload-grip` | `6c96e7edfa42be0196061767280ba00e3485a58b` | partially-reconciled: cosmetics integrated; two old balance commits excluded; `archive/2026-12-02/art/fo-milis10-metal-reload-grip` |
| `art/v246-helmet-protection` | `64b891018ee3463c45f4f395f9e70a5b53b044d8` | equivalent: V246 later main equivalents; `archive/2026-12-02/art/v246-helmet-protection` |
| `art/v247-tailored-cloth-surfaces` | `76594e1c9496103fb096ccf1772dfa8c67e8d8da` | equivalent: V247 later main equivalents; `archive/2026-12-02/art/v247-tailored-cloth-surfaces` |
| `art/v292-crouch-transition-draft` | `dc7031a89be07f29daa0d23860551c4c183d11b6` | not-integrated: C5 prototype archived; equivalence not proven; `archive/2026-12-02/art/v292-crouch-transition-draft` |
| `export/fo-mg09-html` | `385bc5ad8d828493b84eaaee7ce44ce20de76ad1` | not-accepted-export: same rejected MG candidate plus export; `archive/2026-12-02/export/fo-mg09-html` |
| `export/visual05-html-20261130` | `f7dd6ddb691db740ba72a80dcb3b338f2297657e` | superseded-export: old fixed export replaced; `archive/2026-12-02/export/visual05-html-20261130` |

RECOVERY04 V75/V246/V247 eşdeğerlik kayıtları mevcut; C5 çalışma eşdeğerliği kanıtlanmadı. MİLİS35 kozmetik uzlaştırıldı ancak iki eski denge değişikliği dışarıda. MG adayları reddedildi; yeni oyun kodu merge edilmedi.

## 3. Kanıt ve sınır
Sabit main SHA üzerinde beş güncel kontrol başarılı: envanter 46456446460, genel CI 46456446314, MILIS02 46456446504, FACTION01 46456446386, REDESIGN 46456446202. MG teknik örnekleri 46608370949, 46608370892, 46608370848, 46608370825; export 46609282397. Bunlar yeni idari commit test sonucu değildir. Toplam Actions 4287, hepsi tek tek taranmadı.

Atılabilir yerel Git deposunda atomik push + kesin lease + arşiv etiketi ile silme mekanizması PASS. Pinned cleanup yalnız manifestteki eski dalları hedefler; değişmiş hedef, açık PR bağımlılığı, aktif hedef workflow'u, arşiv çakışması veya izin hatasında durur. Yeni dal/PR'lar hedef değildir. [Cleanup sonucu](https://github.com/zxc28tarik/FRONT-OPERATION/actions/workflows/repository-cleanup-2026-12-02.yml). İlk rapor uzak sonucu kanıtlamaz.

## 4. Kalıcı kural
Güncel main'den tek kısa ömürlü dal; main hedefli PR; kesin SHA ve test + kullanıcı kabulü. Onay → merge ve dal silme. Ret → PR kapatma ve dal silme. Boş/terk edilmiş dal ve PR yok. Benzersiz geçmiş SHA/etiketle saklanır; izinsiz oyun kodu eklenmez. Her kapanış sonrası canlı envanter.

## 5. Kapsam
İdari değişiklikler; index.html, oyun mekanikleri, denge, bot davranışı, görsel kaynak ve test assertion'ları değiştirilmez. Eski sekiz testin modern kabulü, fiziksel cihaz FPS ve görsel kabul açık. GitHub yönetim ayarları bu araçla değiştirilemedi. Aktif #73 yeni main tabanı ile uyumlu hâle getirilmeli; başka çalışmanın koduna müdahale edilmedi.

## 6. Kapanış — canlı doğrulama, 2 Aralık 2026
- Cleanup [46836053014](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46836053014) tamamlandı ve SUCCESS. API ile doğrulanan 151 eski dal silindi, 8 arşiv etiketi birebir beklenen SHA'ları gösteriyor. Başlangıç 152 dal, eşzamanlı açılan MOD01 ile 153; kapanış 2 dal: main ve refactor/fo-modular-architecture.
- 68 eski PR (#3–#70) kapalı; tek açık PR #73, aktif MOD01. Onay ve test olmadan merge edilmez. Terk edilmiş açık PR 0, eski dal 0.
- İdari commit `775a0e9e2118136a7800c42b3eeec2313f15d988` üzerinde index.html blob `56fc7f4f3d187bfd8d7a29192782e658b0b232b2` öncekiyle aynı; oyun kodu değiştirilmedi.
- İdari commit koşuları:
  - [46836053014](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46836053014) — Repository cleanup 2026-12-02 (pinned inventory): success
  - [46836053190](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46836053190) — FO MILIS02 isolated real WebGL visual and mesh acceptance: success
  - [46836052846](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46836052846) — Inline JavaScript syntax check: success
  - [46836052858](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46836052858) — REDESIGN final browser matrix: in_progress
  - [46836052852](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46836052852) — FO FACTION01 team choice and Molotov real Chromium acceptance: in_progress
  - [46836052887](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46836052887) — FRONT OPERATION downloadable HTML: success
  - [46836052954](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46836052954) — RECOVERY branch inventory: success
- Bekleyen koşular PASS sayılmaz. Arşiv kayıtları ve kapanışta doğrulanan dallar: 
  - `refs/tags/archive/2026-12-02/ai/v75-objective-continuity`: `8ab8c6fc39ca7b84c0364dfed733ad7d1d977c54`
  - `refs/tags/archive/2026-12-02/art/fo-mg01-02-character-fabric`: `4fe2f8789b7ff486d47d52ee13b936e1099593f1`
  - `refs/tags/archive/2026-12-02/art/fo-milis10-metal-reload-grip`: `6c96e7edfa42be0196061767280ba00e3485a58b`
  - `refs/tags/archive/2026-12-02/art/v246-helmet-protection`: `64b891018ee3463c45f4f395f9e70a5b53b044d8`
  - `refs/tags/archive/2026-12-02/art/v247-tailored-cloth-surfaces`: `76594e1c9496103fb096ccf1772dfa8c67e8d8da`
  - `refs/tags/archive/2026-12-02/art/v292-crouch-transition-draft`: `dc7031a89be07f29daa0d23860551c4c183d11b6`
  - `refs/tags/archive/2026-12-02/export/fo-mg09-html`: `385bc5ad8d828493b84eaaee7ce44ce20de76ad1`
  - `refs/tags/archive/2026-12-02/export/visual05-html-20261130`: `f7dd6ddb691db740ba72a80dcb3b338f2297657e`
- Yönetim ayarlarına erişim sınırı sürüyor; zorunlu PR onayı, ruleset/branch protection ve otomatik head silme gerçek Settings ayarları olarak ayrıca etkinleştirilmelidir. Eski 8 test borcu, fiziksel cihaz FPS ve görsel kabul ayrıca açık. Yeni aktif PR #73 idari değişiklikleri de içeren güncel main ile uyumlu hale getirilmelidir.
