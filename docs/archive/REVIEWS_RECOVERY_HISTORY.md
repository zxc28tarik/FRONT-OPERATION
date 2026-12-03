# İnceleme, kurtarma ve dal denetimi geçmişi

Tarihsel kayıt; güncel talimat değildir. Orijinal dosyalar ve bağlantılar sabit sürümde korunur. Aşağıdaki metinler eksiksiz birleştirilmiştir.

---

## Kaynak: [docs/BRANCH_PR_AUDIT_2026-11-26_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/BRANCH_PR_AUDIT_2026-11-26_TR.md)

# FRONT OPERATION — 124 dal / 68 PR denetimi

Tarih: 26 Kasım 2026. Sabit denetim referansı: V292 `3b835bd1fd054cc8de45fc3d37393aaa7727937a`. Bu rapor mevcut V292 geliştirme dalına yalnız belge olarak kaydedilir; yeni dal, oyun kodu, AI veya ana dal değişikliği yoktur.

## Özet

124/124 dal ayrı GitHub compare çağrısıyla denetlendi: 118 geçmişi içerilen eski dal, 1 referans, 5 ayrışan dal (main dahil). 68/68 açık taslak PR'ın son commitine bağlı PR tetiklemeli workflow sonucu incelendi: 64 başarılı, 3 başarısız, 1 sonuç bulunamadı. PR tetiklemeli CI, push tetiklemeli WebGL kabulünü kapsamaz. Geçmişin içerilmesi, tüm eski özelliklerin daha sonra değiştirilmediğini veya görsel olarak en iyi durumda olduğunu kanıtlamaz.

## 1. Her dal için ayrı karşılaştırma

İleri: referans V292'de dalın ortak geçmişinden sonra bulunan commit sayısı. Dala özgü: karşılaştırılan dalda bulunan ancak V292'nin commit geçmişinde bulunmayan commit sayısı. Sıfır, geçmişin kapsandığını gösterir; özellik düzeyinde regresyon kabulü değildir.

| No | Dal | V292 ileri | Dala özgü | Sonuç |
|---:|---|---:|---:|---|
| 1 | `ai/v32-bot-consistency` | 573 | 0 | Geçmişi içeriliyor |
| 2 | `ai/v33-fire-lane-discipline` | 561 | 0 | Geçmişi içeriliyor |
| 3 | `ai/v34-squad-passage-cover` | 553 | 0 | Geçmişi içeriliyor |
| 4 | `ai/v35-difficulty-mix-medium-aim` | 545 | 0 | Geçmişi içeriliyor |
| 5 | `ai/v36-natural-movement-steering` | 539 | 0 | Geçmişi içeriliyor |
| 6 | `ai/v37-observed-target-tracking` | 530 | 0 | Geçmişi içeriliyor |
| 7 | `ai/v38-squad-tactics` | 521 | 0 | Geçmişi içeriliyor |
| 8 | `ai/v39-acoustic-investigation` | 513 | 0 | Geçmişi içeriliyor |
| 9 | `ai/v40-bot-telemetry-balance` | 494 | 0 | Geçmişi içeriliyor |
| 10 | `ai/v41-gate-navigation-fix` | 487 | 0 | Geçmişi içeriliyor |
| 11 | `ai/v42-collider-aware-nav-edges` | 476 | 0 | Geçmişi içeriliyor |
| 12 | `ai/v43-stuck-context-diagnostics` | 468 | 0 | Geçmişi içeriliyor |
| 13 | `ai/v44-medic-walkable-support` | 461 | 0 | Geçmişi içeriliyor |
| 14 | `ai/v45-reachable-nav-origin` | 453 | 0 | Geçmişi içeriliyor |
| 15 | `ai/v46-target-cover-consistency` | 443 | 0 | Geçmişi içeriliyor |
| 16 | `ai/v47-cover-lifecycle-reliability` | 415 | 0 | Geçmişi içeriliyor |
| 17 | `ai/v48-cover-route-recovery` | 395 | 0 | Geçmişi içeriliyor |
| 18 | `ai/v49-cover-route-hysteresis` | 376 | 0 | Geçmişi içeriliyor |
| 19 | `ai/v52-coherent-movement` | 326 | 0 | Geçmişi içeriliyor |
| 20 | `ai/v54-behavior-controller` | 322 | 0 | Geçmişi içeriliyor |
| 21 | `ai/v55-look-controller` | 317 | 0 | Geçmişi içeriliyor |
| 22 | `ai/v56-locomotion` | 313 | 0 | Geçmişi içeriliyor |
| 23 | `ai/v57-navigation` | 308 | 0 | Geçmişi içeriliyor |
| 24 | `ai/v58-map-awareness` | 303 | 0 | Geçmişi içeriliyor |
| 25 | `ai/v59-combat-discipline` | 297 | 0 | Geçmişi içeriliyor |
| 26 | `ai/v60-team-coordination` | 292 | 0 | Geçmişi içeriliyor |
| 27 | `ai/v61-bomb-objectives` | 288 | 0 | Geçmişi içeriliyor |
| 28 | `ai/v62-personalities` | 284 | 0 | Geçmişi içeriliyor |
| 29 | `ai/v63-integrated-validation` | 265 | 0 | Geçmişi içeriliyor |
| 30 | `ai/v64-target-stability` | 264 | 0 | Geçmişi içeriliyor |
| 31 | `ai/v65-friendly-spacing` | 263 | 0 | Geçmişi içeriliyor |
| 32 | `ai/v66-corner-momentum` | 262 | 0 | Geçmişi içeriliyor |
| 33 | `ai/v67-combat-spacing` | 260 | 0 | Geçmişi içeriliyor |
| 34 | `ai/v68-bot-ammo` | 258 | 0 | Geçmişi içeriliyor |
| 35 | `ai/v69-class-objectives` | 257 | 0 | Geçmişi içeriliyor |
| 36 | `ai/v70-phase-continuity` | 256 | 0 | Geçmişi içeriliyor |
| 37 | `ai/v71a-corner-ablation` | 255 | 0 | Geçmişi içeriliyor |
| 38 | `ai/v71b-active-weapon` | 254 | 0 | Geçmişi içeriliyor |
| 39 | `ai/v71c-target-continuity` | 252 | 0 | Geçmişi içeriliyor |
| 40 | `ai/v71d-cover-context` | 250 | 0 | Geçmişi içeriliyor |
| 41 | `ai/v71e-map-navigation` | 249 | 0 | Geçmişi içeriliyor |
| 42 | `ai/v72-integrated-acceptance` | 248 | 0 | Geçmişi içeriliyor |
| 43 | `ai/v73-ammo-role-audit` | 247 | 0 | Geçmişi içeriliyor |
| 44 | `ai/v74-objective-diagnostics` | 246 | 0 | Geçmişi içeriliyor |
| 45 | `ai/v75-objective-continuity` | 245 | 1 | CI/test düzeltmesi içerikte mevcut |
| 46 | `ai/v76-friendly-space` | 243 | 0 | Geçmişi içeriliyor |
| 47 | `ai/v77-isolated-movement` | 241 | 0 | Geçmişi içeriliyor |
| 48 | `ai/v78-objective-reservations` | 240 | 0 | Geçmişi içeriliyor |
| 49 | `ai/v79-investigation-route` | 239 | 0 | Geçmişi içeriliyor |
| 50 | `ai/v80-retreat-route` | 238 | 0 | Geçmişi içeriliyor |
| 51 | `ai/v81-recovery-ownership` | 237 | 0 | Geçmişi içeriliyor |
| 52 | `ai/v82-heavy-gustav-discipline` | 234 | 0 | Geçmişi içeriliyor |
| 53 | `ai/v83-fire-readiness` | 230 | 0 | Geçmişi içeriliyor |
| 54 | `ai/v84-combat-commitment` | 226 | 0 | Geçmişi içeriliyor |
| 55 | `ai/v85-uninterrupted-contact` | 222 | 0 | Geçmişi içeriliyor |
| 56 | `ai/v86-long-range-contact` | 219 | 0 | Geçmişi içeriliyor |
| 57 | `ai/v97-active-map-defense` | 182 | 0 | Geçmişi içeriliyor |
| 58 | `ai/v98-team-sector-defense` | 181 | 0 | Geçmişi içeriliyor |
| 59 | `art/v99-soldier-detail` | 180 | 0 | Geçmişi içeriliyor |
| 60 | `art/v101-anatomy-textiles` | 179 | 0 | Geçmişi içeriliyor |
| 61 | `art/v104-character-production` | 177 | 0 | Geçmişi içeriliyor |
| 62 | `art/v109-character-fidelity` | 175 | 0 | Geçmişi içeriliyor |
| 63 | `art/v118-character-combat` | 172 | 0 | Geçmişi içeriliyor |
| 64 | `art/v127-character-motion` | 170 | 0 | Geçmişi içeriliyor |
| 65 | `art/v135-character-refinement` | 168 | 0 | Geçmişi içeriliyor |
| 66 | `art/v145-character-cohesion` | 166 | 0 | Geçmişi içeriliyor |
| 67 | `art/v152-character-surface-motion` | 164 | 0 | Geçmişi içeriliyor |
| 68 | `art/v155-character-continuity` | 162 | 0 | Geçmişi içeriliyor |
| 69 | `art/v170-anatomy-textile-head` | 158 | 0 | Geçmişi içeriliyor |
| 70 | `art/v188-equipment-class-rig` | 153 | 0 | Geçmişi içeriliyor |
| 71 | `art/v200-character-acceptance` | 149 | 0 | Geçmişi içeriliyor |
| 72 | `art/v205-rig-acceptance-hardening` | 148 | 0 | Geçmişi içeriliyor |
| 73 | `art/v210-joint-deformation` | 147 | 0 | Geçmişi içeriliyor |
| 74 | `art/v216-ring-rig` | 145 | 0 | Geçmişi içeriliyor |
| 75 | `art/v222-compact-rig` | 143 | 0 | Geçmişi içeriliyor |
| 76 | `art/v228-adaptive-rig` | 141 | 0 | Geçmişi içeriliyor |
| 77 | `art/v234-optional-live-rig` | 139 | 0 | Geçmişi içeriliyor |
| 78 | `art/v240-character-polish` | 137 | 0 | Geçmişi içeriliyor |
| 79 | `art/v245-anatomy-face-rebuild` | 131 | 0 | Geçmişi içeriliyor |
| 80 | `art/v246-helmet-protection` | 127 | 3 | Kask userData koruması ve iki test dosyası mevcut |
| 81 | `art/v247-tailored-cloth-surfaces` | 123 | 4 | userData + traverse koruması ve iki test dosyası mevcut |
| 82 | `art/v248-equipment-carrier-fit` | 114 | 0 | Geçmişi içeriliyor |
| 83 | `art/v249-physical-surface-finish` | 107 | 0 | Geçmişi içeriliyor |
| 84 | `art/v250-assault-medic-identity` | 103 | 0 | Geçmişi içeriliyor |
| 85 | `art/v251-engineer-sniper-identity` | 98 | 0 | Geçmişi içeriliyor |
| 86 | `art/v252-heavy-armor-identity` | 93 | 0 | Geçmişi içeriliyor |
| 87 | `art/v253-grounded-locomotion` | 87 | 0 | Geçmişi içeriliyor |
| 88 | `art/v254-combat-pose-continuity` | 81 | 0 | Geçmişi içeriliyor |
| 89 | `art/v255-character-integrated-acceptance` | 78 | 0 | Geçmişi içeriliyor |
| 90 | `art/v256-viewmodel-surface-foundation` | 74 | 0 | Geçmişi içeriliyor |
| 91 | `art/v258-weapon-profile-and-finish` | 70 | 0 | Geçmişi içeriliyor |
| 92 | `art/v260-viewmodel-detail-continuity` | 66 | 0 | Geçmişi içeriliyor |
| 93 | `art/v262-optic-worldmodel-refinement` | 62 | 0 | Geçmişi içeriliyor |
| 94 | `art/v264-weapon-visual-cohesion` | 57 | 0 | Geçmişi içeriliyor |
| 95 | `art/v270-weapon-integrated-release` | 52 | 0 | Geçmişi içeriliyor |
| 96 | `art/v271-muzzle-visual-fx` | 47 | 0 | Geçmişi içeriliyor |
| 97 | `art/v273-distinct-muzzle-designs` | 39 | 0 | Geçmişi içeriliyor |
| 98 | `art/v277-combat-feedback` | 33 | 0 | Geçmişi içeriliyor |
| 99 | `art/v281-combat-acceptance` | 26 | 0 | Geçmişi içeriliyor |
| 100 | `art/v287-weapon-animation` | 18 | 0 | Geçmişi içeriliyor |
| 101 | `art/v291-directional-gait-draft` | 6 | 0 | Geçmişi içeriliyor |
| 102 | `art/v292-crouch-transition` | 0 | 0 | Denetim referansı |
| 103 | `art/v292-crouch-transition-draft` | 10 | 2 | Eski prototip ve belge; V292 entegre eşdeğeri mevcut |
| 104 | `gemini/v25-qe-roll-drone-110hp` | 644 | 0 | Geçmişi içeriliyor |
| 105 | `main` | 647 | 3 | Üç belge commit'i; kurallar ve yol haritası güncelde mevcut |
| 106 | `map/v88-compact-tersane` | 214 | 0 | Geçmişi içeriliyor |
| 107 | `map/v89-tersane-cover` | 212 | 0 | Geçmişi içeriliyor |
| 108 | `map/v90-hostage-rescue` | 207 | 0 | Geçmişi içeriliyor |
| 109 | `map/v91-branching-rescue` | 202 | 0 | Geçmişi içeriliyor |
| 110 | `map/v92-asymmetric-prison` | 198 | 0 | Geçmişi içeriliyor |
| 111 | `map/v93-prison-interiors` | 190 | 0 | Geçmişi içeriliyor |
| 112 | `map/v94-prison-room-expansion` | 186 | 0 | Geçmişi içeriliyor |
| 113 | `map/v95-cs-style-prison` | 185 | 0 | Geçmişi içeriliyor |
| 114 | `map/v96-prison-final` | 184 | 0 | Geçmişi içeriliyor |
| 115 | `mode/v51-bomb-depot` | 331 | 0 | Geçmişi içeriliyor |
| 116 | `plan/v241-v290-quality-rebuild` | 134 | 0 | Geçmişi içeriliyor |
| 117 | `restore/v25-approved-components-20261122` | 610 | 0 | Geçmişi içeriliyor |
| 118 | `ui/v87-pause-map-switch` | 216 | 0 | Geçmişi içeriliyor |
| 119 | `visual/v26-soldier-detail-pass` | 601 | 0 | Geçmişi içeriliyor |
| 120 | `visual/v27-calm-hud-menu` | 598 | 0 | Geçmişi içeriliyor |
| 121 | `visual/v28-kiss-hud-menu` | 595 | 0 | Geçmişi içeriliyor |
| 122 | `visual/v29-kiss-pause-scoreboard` | 588 | 0 | Geçmişi içeriliyor |
| 123 | `visual/v30-reference-class-menu` | 585 | 0 | Geçmişi içeriliyor |
| 124 | `visual/v31-horizontal-class-tabs` | 582 | 0 | Geçmişi içeriliyor |

## 2. Ayrışan dalların dosya içerik denetimi

- V75: 1 ayrı commit; bot-ai-v75.yml ve bot_ai_v75_comparison_coverage.cjs birebir aynı. check.yml eski dalın bütün boş olmayan satırlarını içeriyor. V292 CI'da V75/V76 seed coverage başarılı. AI kodu eksikliği saptanmadı.
- V246: 3 ayrı commit; index.html içinde eklenen helmetMesh.userData koruması mevcut. character-turntable.mjs ve check-soldier-scene.mjs birebir aynı.
- V247: 4 ayrı commit; index.html eklenen helmetMesh.userData ve typeof model.root.traverse koruması mevcut. İki görsel test dosyası birebir aynı. Eski korumasız traverse ifadesi başka kodda da görülebilir; bu metin taraması her kullanımın güvenli olduğunu kanıtlamaz.
- V292 eski prototip: 2 ayrı commit, sadece taslak doküman ve sayısal test. Entegre sürümde prototip eşitliği daha önce 118.080 pozda doğrulandı; eski iki dosya ayrıca aktarılmasına ihtiyaç duyulmayan tarihsel taslaktır.
- main: 3 ayrı commit, yalnız AGENTS.md ve iki yol haritası. AGENTS.md birebir aynı, bot yol haritasının bütün boş olmayan satırları mevcut, geliştirme yol haritası aynı kuralları içeriyor ve durum kaydı güncellenmiş. Ana dal oyun kodu eski.

Dala özgü oyun kodu eklemelerinden incelenen satırlarda gerçekten eksik görsel geliştirme bulunmadı. Ancak 118 geçmişi içerilen dalın tüm işlevlerinin tek tek kaynak ve canlı sahne düzeyinde tekrar kabulü bu denetim kapsamında tamamlanmadı.

## 3. Her açık PR için son committe PR tetiklemeli CI

| PR | Paket | Sonuç | Workflow |
|---|---|---|---|
| [#1](https://github.com/zxc28tarik/FRONT-OPERATION/pull/1) | V25 (TASLAK): Q/E takla ve 110 HP drone — inceleme düzeltmesi gerekli | Başarılı | [45049506681](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45049506681) |
| [#2](https://github.com/zxc28tarik/FRONT-OPERATION/pull/2) | V25 RESTORE (DRAFT): 6v6 WebGL QA + kask düzeltmesi + gelişmiş asker/V11 detayları | Başarılı | [45081073875](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45081073875) |
| [#3](https://github.com/zxc28tarik/FRONT-OPERATION/pull/3) | V41 — Üs kapısı navigasyonu: 3/39 fiziksel bariyer rota düzeltmesi | Başarılı | [45254097733](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45254097733) |
| [#4](https://github.com/zxc28tarik/FRONT-OPERATION/pull/4) | V42 — Fiziksel engellere göre A* bağlantı doğrulaması | Başarılı | [45371083952](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45371083952) |
| [#5](https://github.com/zxc28tarik/FRONT-OPERATION/pull/5) | V43 — Sıhhiye botu sıkışmalarında gerçek hareket hedefi teşhisi | Başarılı | [45371624701](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45371624701) |
| [#6](https://github.com/zxc28tarik/FRONT-OPERATION/pull/6) | V44 — Sıhhiye botlarında çarpışma kontrollü doğrudan yardım rotası | Başarılı | [45371979409](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45371979409) |
| [#7](https://github.com/zxc28tarik/FRONT-OPERATION/pull/7) | V45 — Duvar arkasındaki A* başlangıcına kilitlenmeyi önleme | Başarılı | [45372821423](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45372821423) |
| [#8](https://github.com/zxc28tarik/FRONT-OPERATION/pull/8) | V46 — Hedef değişimi, siper kullanımı ve takım odağı davranış ölçümü | Başarılı | [45374479919](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45374479919) |
| [#9](https://github.com/zxc28tarik/FRONT-OPERATION/pull/9) | V47 — Siper karar sürekliliği, güvenli hedef yeniden edinme ve kontrollü stres karşılaştırması | Başarılı | [45378132844](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45378132844) |
| [#10](https://github.com/zxc28tarik/FRONT-OPERATION/pull/10) | V48 — Siper A* rota ilerlemesi, gerçek erişilebilir alternatif ve sıkışma kurtarması | Başarılı | [45382400677](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45382400677) |
| [#11](https://github.com/zxc28tarik/FRONT-OPERATION/pull/11) | V49 — A* rotasında ilerleyen botun güvenli siperini erken bırakmasını önleme | Başarılı | [45384837998](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45384837998) |
| [#12](https://github.com/zxc28tarik/FRONT-OPERATION/pull/12) | Tersane — klasik A/B bomba modu, tek can ve asimetrik yeni harita | Başarılı | [45396574619](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45396574619) |
| [#13](https://github.com/zxc28tarik/FRONT-OPERATION/pull/13) | V52 — Coherent bot movement and combat intent | Başarılı | [45401226551](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45401226551) |
| [#14](https://github.com/zxc28tarik/FRONT-OPERATION/pull/14) | V54 — CS-inspired behavior controller foundation | Başarılı | [45401754634](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45401754634) |
| [#15](https://github.com/zxc28tarik/FRONT-OPERATION/pull/15) | V55 — CS-inspired independent look and turn controller | Başarılı | [45402189513](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45402189513) |
| [#16](https://github.com/zxc28tarik/FRONT-OPERATION/pull/16) | V56 — CS-inspired locomotion and controlled dodge | Başarılı | [45402619362](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45402619362) |
| [#17](https://github.com/zxc28tarik/FRONT-OPERATION/pull/17) | V57 — Active route following and obstacle recovery | Başarılı | [45403030675](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45403030675) |
| [#18](https://github.com/zxc28tarik/FRONT-OPERATION/pull/18) | V58 — Static map awareness and controlled corner/guard looks | Başarılı | [45403884006](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45403884006) |
| [#19](https://github.com/zxc28tarik/FRONT-OPERATION/pull/19) | V59 — Consistent combat and cover cycle | Başarılı | [45404287665](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45404287665) |
| [#20](https://github.com/zxc28tarik/FRONT-OPERATION/pull/20) | V60 — Stable team roles and squad spacing | Başarılı | [45404894425](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45404894425) |
| [#21](https://github.com/zxc28tarik/FRONT-OPERATION/pull/21) | V61 — Stable bomb objective assignments and rotations | Başarılı | [45406379637](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45406379637) |
| [#22](https://github.com/zxc28tarik/FRONT-OPERATION/pull/22) | V62 — Stable bot personalities separate from difficulty | Başarılı | [45406971291](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45406971291) |
| [#23](https://github.com/zxc28tarik/FRONT-OPERATION/pull/23) | V63 — Paired long-match validation of V54–V62 | Başarılı | [45412021257](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45412021257) |
| [#24](https://github.com/zxc28tarik/FRONT-OPERATION/pull/24) | V64 — Stable visible target selection | Başarılı | [45412815082](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45412815082) |
| [#25](https://github.com/zxc28tarik/FRONT-OPERATION/pull/25) | V65 — Natural friendly route following | Başarılı | [45414172154](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45414172154) |
| [#26](https://github.com/zxc28tarik/FRONT-OPERATION/pull/26) | V66 — Momentum-aware corner navigation | Başarılı | [45414517588](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45414517588) |
| [#27](https://github.com/zxc28tarik/FRONT-OPERATION/pull/27) | V67 — Class-aware combat dodge spacing | Başarılı | [45415952725](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45415952725) |
| [#28](https://github.com/zxc28tarik/FRONT-OPERATION/pull/28) | V68 — Weapon ammo and match-role reload discipline | Başarılı | [45417047254](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45417047254) |
| [#29](https://github.com/zxc28tarik/FRONT-OPERATION/pull/29) | V69 — Class-aware objective assignments | Başarılı | [45417274138](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45417274138) |
| [#30](https://github.com/zxc28tarik/FRONT-OPERATION/pull/30) | V70 — Objective phase and reservation continuity | Başarılı | [45417764188](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45417764188) |
| [#31](https://github.com/zxc28tarik/FRONT-OPERATION/pull/31) | V71A — Controlled rollback of V66 corner experiment | Başarılı | [45418468760](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45418468760) |
| [#32](https://github.com/zxc28tarik/FRONT-OPERATION/pull/32) | V71B — Active game weapon and movement consistency | Başarılı | [45419041212](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45419041212) |
| [#33](https://github.com/zxc28tarik/FRONT-OPERATION/pull/33) | V71C — Visible target continuity | Başarılı | [45443957936](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45443957936) |
| [#34](https://github.com/zxc28tarik/FRONT-OPERATION/pull/34) | V71D — Context-aware game cover preferences | Başarılı | [45445252881](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45445252881) |
| [#35](https://github.com/zxc28tarik/FRONT-OPERATION/pull/35) | V71E — Map-specific navigation comparison | Başarılı | [45445394761](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45445394761) |
| [#36](https://github.com/zxc28tarik/FRONT-OPERATION/pull/36) | V72 — Integrated candidate and expanded validation | Başarılı | [45446604757](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45446604757) |
| [#37](https://github.com/zxc28tarik/FRONT-OPERATION/pull/37) | V73 — Class inventory ownership and behavior audit | Başarılı | [45447093012](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45447093012) |
| [#38](https://github.com/zxc28tarik/FRONT-OPERATION/pull/38) | V74 — Held-out round diagnostics and quality decision | Başarılı | [45447398910](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45447398910) |
| [#39](https://github.com/zxc28tarik/FRONT-OPERATION/pull/39) | V75 — Bound stationary game-objective delay | Başarılı | [45453406288](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45453406288) |
| [#40](https://github.com/zxc28tarik/FRONT-OPERATION/pull/40) | V76 — Physical friendly-space consistency | Bulunamadı | — |
| [#41](https://github.com/zxc28tarik/FRONT-OPERATION/pull/41) | V77 — Isolate movement policies and recovery diagnostics | Başarılı | [45456725514](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45456725514) |
| [#42](https://github.com/zxc28tarik/FRONT-OPERATION/pull/42) | V78 — Preserve game objective reservations and clear stale assignments | Başarılı | [45456904802](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45456904802) |
| [#43](https://github.com/zxc28tarik/FRONT-OPERATION/pull/43) | V79 — Acoustic route ownership | Başarılı | [45461897653](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45461897653) |
| [#44](https://github.com/zxc28tarik/FRONT-OPERATION/pull/44) | V80 — Retreat route consistency | Başarılı | [45462171965](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45462171965) |
| [#45](https://github.com/zxc28tarik/FRONT-OPERATION/pull/45) | V81 — Actual route recovery ownership | Başarısız | [45462426015](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45462426015) |
| [#46](https://github.com/zxc28tarik/FRONT-OPERATION/pull/46) | V246 — Helmet shell and protection fit | Başarılı | [45610961513](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45610961513) |
| [#47](https://github.com/zxc28tarik/FRONT-OPERATION/pull/47) | V247 — Tailored cloth silhouette, seams and surface wear | Başarılı | [45610950532](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45610950532) |
| [#48](https://github.com/zxc28tarik/FRONT-OPERATION/pull/48) | V248 — Armor carrier, pouch and role-pack fitting | Başarılı | [45611052886](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45611052886) |
| [#49](https://github.com/zxc28tarik/FRONT-OPERATION/pull/49) | V249 — Shared physical material differentiation and low-cost wear | Başarılı | [45614994046](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45614994046) |
| [#50](https://github.com/zxc28tarik/FRONT-OPERATION/pull/50) | V250 — Assault and Medic class-specific silhouette refit | Başarılı | [45615649146](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45615649146) |
| [#51](https://github.com/zxc28tarik/FRONT-OPERATION/pull/51) | V251 — Engineer load-bearing kit and Sniper low-profile silhouette | Başarılı | [45617890352](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45617890352) |
| [#52](https://github.com/zxc28tarik/FRONT-OPERATION/pull/52) | V252 — Heavy armor and ammunition-carry silhouette | Başarılı | [45618959648](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45618959648) |
| [#53](https://github.com/zxc28tarik/FRONT-OPERATION/pull/53) | V253 — Distance-synced gait, planted feet and crouch transitions | Başarılı | [45620876081](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45620876081) |
| [#54](https://github.com/zxc28tarik/FRONT-OPERATION/pull/54) | V254 — Class-specific weapon posture, reload stages and death continuity | Başarılı | [45621479115](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45621479115) |
| [#55](https://github.com/zxc28tarik/FRONT-OPERATION/pull/55) | V255 — Integrated character release acceptance | Başarılı | [45623670562](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45623670562) |
| [#56](https://github.com/zxc28tarik/FRONT-OPERATION/pull/56) | V256 — First-person weapon surface foundation | Başarılı | [45625129606](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45625129606) |
| [#57](https://github.com/zxc28tarik/FRONT-OPERATION/pull/57) | V257–V258 — Weapon profile and surface differentiation | Başarılı | [45625832749](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45625832749) |
| [#58](https://github.com/zxc28tarik/FRONT-OPERATION/pull/58) | V259–V260 — Shared surface detail and visual reload continuity | Başarılı | [45627042163](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45627042163) |
| [#59](https://github.com/zxc28tarik/FRONT-OPERATION/pull/59) | V261–V262 — Optical housings and third-person visual contours | Başarılı | [45628490143](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45628490143) |
| [#60](https://github.com/zxc28tarik/FRONT-OPERATION/pull/60) | V263–V264 — Weapon appearance cohesion and microtexture refinement | Başarısız | [45628759943](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45628759943) |
| [#61](https://github.com/zxc28tarik/FRONT-OPERATION/pull/61) | V265–V270 — Complete weapon visual package and integrated acceptance | Başarısız | [45629329338](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45629329338) |
| [#62](https://github.com/zxc28tarik/FRONT-OPERATION/pull/62) | V271 — Soft warm muzzle flash and shared visual effects | Başarılı | [45631076185](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45631076185) |
| [#63](https://github.com/zxc28tarik/FRONT-OPERATION/pull/63) | V272–V273 — Seven distinct muzzle effect designs | Başarılı | [45697188543](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45697188543) |
| [#64](https://github.com/zxc28tarik/FRONT-OPERATION/pull/64) | V274–V277 — Verified baseline and visual-only combat feedback | Başarılı | [45702472636](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45702472636) |
| [#65](https://github.com/zxc28tarik/FRONT-OPERATION/pull/65) | V278–V281 — Combat feedback continuity and three-mode acceptance | Başarılı | [45703844072](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45703844072) |
| [#66](https://github.com/zxc28tarik/FRONT-OPERATION/pull/66) | V282–V287 — Isolated weapon presentation animations | Başarılı | [45704603144](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45704603144) |
| [#67](https://github.com/zxc28tarik/FRONT-OPERATION/pull/67) | V291 / C4 — Directional character gait presentation | Başarılı | [45712232088](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45712232088) |
| [#68](https://github.com/zxc28tarik/FRONT-OPERATION/pull/68) | V292 / C5 — Crouch transition presentation | Başarılı | [45713286878](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45713286878) |

## 4. Başarısız eski CI ve güncel kanıt

- #45 / V81: 45462426015, V38 takım koordinasyonu regresyonu başarısız.
- #60 / V264: 45628759943, onaylı V5–V25 bileşen koruması başarısız.
- #61 / V270: 45629329338, 3D asker rig ve namlu yerleşimi testi başarısız.
- #40 / V76: erişilebilir PR tetiklemeli workflow bulunmadı.
- Güncel V292 45713286878: 83/83 adım başarılı; yukarıdaki üç başarısız adım ile V75/V76 coverage ve V81 recovery kontrolü de başarılı. Eski branch koşuları tarihsel olarak başarısız kalır; bu, son sürümün statik regresyonunun geçtiğini gösterir.
- V281 için daha önce kayıtlı WebGL 45703821239 başarılı. V287/C4/C5 push WebGL kabulü bu bağlantının yalnız PR tetiklemeli koşuları döndürmesi nedeniyle doğrulanamadı. V288–V290 için ayrı kabul kanıtı da bulunmadı. FPS ve insan gözü görsel kabulü açık.

## 5. Birleştirme kararı

Yeni özellik veya AI geliştirmesi yapılmadı. Bu rapor PR kapatma/ana dala birleştirme onayı değildir. Öncelik güncel V292'nin gerçek WebGL ve üç mod regresyonunu doğrulamak, V288–V290 kabul boşluğunu incelemek, eski özelliklerin güncel işlevsel ve görsel durumunu bölüm bölüm karşılaştırmak, sonra tek güncel sürüm olarak birleştirmeyi açık kullanıcı kararıyla gerçekleştirmektir. Tarihsel dallar kanıt olmadan silinmez.


---

## Kaynak: [docs/FO_GITHUB_STRUCTURE_AUDIT_2026-12-02_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_GITHUB_STRUCTURE_AUDIT_2026-12-02_TR.md)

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


---

## Kaynak: [docs/FO_RECOVERY01_INTEGRATION_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/FO_RECOVERY01_INTEGRATION_TR.md)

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


---

## Kaynak: [docs/V71_RETROSPECTIVE_AUDIT_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V71_RETROSPECTIVE_AUDIT_TR.md)

# V71 — Geriye dönük kalite denetimi ve adaylar
V70 teknik ve eşlenik maç PASS; Marien aynı, Tersane sıkışma 5→3, isabet %12.01→%13.48, 3/3 kurulum ve çözme, yakın çift .0333→.0483 (uyarı). Kullanıcı kararı gereği V54–V67'de sınıf/aktif silah/evre eksikleri artık ayrı doğrulanabilir paketlerle ele alınır.
## V71A (bu commit)
V66 ek momentum veto + fren sınırı ilk testte Marien sıkışma 64→78, Tersane 3→6, yakın çift .03→.0417; sebep kesin değil. Kontrollü ablasyon: yalnız iki V66 ek kuralı varsayılan canlı yol takibinde kapat; V65 öncesi gövde açıklığı ve eski dönüş sınırı korunur. Eski V66 testleri açık opt-in ile tarihsel deney olarak çalışır; canlı varsayılanın test edildiği iddia edilmez. Yeni 9 kontrol canlı varsayılanı doğrular. V57 24 kontrol ve V66 14 tarihsel kontrol yerelde. V70/V71A eşlenik 12 maçla ölç; sonuç kötü ise geri al veya iki kuralı ayrı dene. Önceki sürümün tüm diğer değişiklikleri korunur.
## Sonraki adaylar / açık konular
- V71B: Aktif silah bilgisi V67 mesafe/pozisyon tercihlerinde yok; V68 mühimmat ve görev önceliği ile uyum denetimi. Mevcut nişan ve zorluk korunur.
- V71C: Hedef değişim oranı V68 ile .0927→.1041, önceki V64 iyileşmesi korunmalı. Sınıf ve durum farklılıkları gerçekten gerekli mi, oyun içi gözlemle değerlendir.
- V71D: Tersane yakın çift, görev rezervasyonu, geçmiş V54–V62 hareket/algı/siper sınıf bağlamı; mevcut geometrik noktalar ve geçerli görev kuralları korunur.
- V72: Birleşik adayın karşılaştırması (V53, V65, V70 ve seçilen aday), gerçek WebGL, kullanıcı oynanış onayı; ana dal birleştirme için kalite kapısı.
Bu liste tam denetim tamamlandı anlamına gelmez. Testler pasif insan slotu ve üç sabit başlangıç tohumu kullanır; insan oynanışının yerini tutmaz. Ana dal değişmez.


---

## Kaynak: [docs/V73_AMMO_ROLE_AUDIT_TR.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/V73_AMMO_ROLE_AUDIT_TR.md)

# V73 — Sınıf ve mühimmat ölçüm paketi
V72 genel CI PASS; geniş 60 maç ve WebGL kabulü bu paket başlatılırken açık. V73 ayrı deneysel dal, ana dal değişmez. Amaç davranış tetiklenmesini kanıtlamak ve envanter bütünlüğünü denetlemek, isabeti arttırmak değil.
1. Mevcut sınıfın yalnız iki ateşli silah yuvası envanter oluşturabilir. Yanlış bir kimlik yeni mühimmat vermez; mevcut 3 ateş yolu aynı kapıdan geçer.
2. Tüketilen mermi, tabanca mermisi, silah değişimi, doldurma başlatma/bitirme/iptal, boş mühimmat denemesi ve örneklenen doldurma saniyeleri sınıf/takım/aktör bazında ölçülür. Ölümde yarım kalan doldurma iptal sayısına eklenmez; başlatılanların tamamı bitmek zorunda değildir.
3. Bomba rol saniyeleri ve aktif silah/görev siper tercihi değerlendirmeleri ölçülür. Siper sayaçları gerçek seçim değil, tercih değerlendirmesi sayısıdır. Rol ve doldurma saniyesi bir saniyelik örneklem, kesin süre değil.
4. Mevcut Chromium Marien ve Tersane raporları bu alanları ayrı verir, mühimmat/rol tutarlılığını kontrol eder. Eski sürümde ölçüm yoksa null; sahte sıfır yok. Destek ateşi dahil ammoRounds, normal+drone atışlarından az olamaz.
5. Gerçek WEAPONS/CLASSES tanımlarından beş sınıfın tüm ana/yan silah mühimmatı tükenene kadar doğrulanır; yeni ikmal, görsel değişiklik veya silah dengesi yok. V68 davranış ve V40 telemetri testleri korunur.
6. V72/V73 eşlenik maçlar gereklidir, V72 geniş test kararı beklenir. Görsel tabanca/doldurma animasyonu ve insan oynanış kabulü açık.


---

## Kaynak: [docs/reviews/PR2_EN_IYI_HAL_MI_FINAL_DENETIM_2026-11-22.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/PR2_EN_IYI_HAL_MI_FINAL_DENETIM_2026-11-22.md)

# FRONT OPERATION — “Her şey en iyi ve en ileri sürümünde mi?” denetimi

**Tarih:** 22.11.2026  
**Kaynak:** restorasyon dalı `restore/v25-approved-components-20261122`, PR #2  
**Karar: HAYIR — en kapsamlı/restorasyonlu aday fakat henüz en iyi/üretime hazır sürüm olarak onaylanamaz.**

## GitHub ve gerçek CI

- `main` V24, commit `c029cb8999e3de1bf1cf12c38962926cf8433476`.
- PR #1 yalnız V25 adayı; PR #2 V25 üstüne geçmişte seçilen bileşenlerin restorasyonlarını içeriyor.
- PR #2, `main` tabanlı, **DRAFT**, açık ve birleştirilmemiş.
- Son PR #2 HEAD: `8bc336d338316c286482b3a1f6a901ac44b75a91`.
- GitHub Actions koşusu **45058158082**, sonuç **SUCCESS**. `js-syntax` işinde iki doğrulama adımı da başarıyla tamamlandı: `Check game JavaScript syntax`, `Verify best approved V5-V25 components`.
- **Önemli kapsam sınırı:** Bu CI, programın derlenmesi/kaynak koruma string ve fonksiyon eşleştirmelerini kontrol ediyor; gerçek 6v6/WebGL, ekran görüntüsü, BOT atış görselleri, temas/çarpışma, FPS ölçmüyor.

## KRİTİK / ÖNEMLİ denetim bulguları

### ÖNEMLİ 1 — Restorasyonlu V5 askerde kafa animasyonu parçalanmış

- `index.html` yaklaşık satır **4463–4484**: Kafa (head), kask (helmet), kask bandı, gözlük (goggles) ve kulaklar doğrudan `upperBody` içine **kardeş mesh'ler** olarak ekleniyor: `upperBody.add(neck, head, helmet, helmetBand, goggles, earL, earR)`.
- Geri dönen nesne `head` yalnız tek cilt/kafa mesh'i; altında kask/gözlük yok.
- Yaklaşık satır **9160**: `bot.mesh.head.rotation.x = -bot.aimPitch * 0.65`. Bu yalnız cilt/kafa mesh'ini döndürüyor; kask ve gözlük aynı eğimi almıyor.
- Orijinal V25 askerde `headGroup` vardı; kask ve gözlük de bu grubun içindeydi; onun dönüşü tutarlıydı.
- İzole Three.js benzeri grafik-sahne mock testinde beş sınıfın tamamında `head.children.length===0`, `head.parent===upperBody`, kafayla aynı düzeyde **7 kardeş parça** mevcut.
- **Öneri:** V5 kimliğini ve ölçeği koruyup bir kafa pivot grubu altında birlikte hareket etmelerini sağla; bot animasyonunun `head` referansını bu pivota bağla.

### ÖNEMLİ 2 — Kafa hedef bölgesi ile yeni modelin kafa merkezi farklı

- `upperBody.position.y` ayakta temel **0.93** (yaklaşık satır 4389), `head.position.y` **0.49** (yaklaşık satır 4465): görünür cilt/kafa mesh'inin merkez yüksekliği **1.42 m**.
- Mevcut hitscan kafa merkezi yaklaşık satır **8117**: `b.pos.y + 1.54 - crouchDrop`; yakın dövüşte referans kafa noktası `1.56`.
- Orijinal V25 `headGroup` pivot yerleşimi `0.93 + 0.61 = 1.54 m`; orijinal model/hitbox tutarlıydı.
- Restorasyonda oluşan **~0.12 m merkez hizası farkı**, kafa isabetinin görünen kafa üzerinde optimum hizalı olduğunu kanıtlamıyor. Bu, kafa isabetini tamamen bozduğunu **göstermez**, fakat A/B görsel ve atış testi gerektirir.
- **Öneri:** Model/hitbox kalibrasyonunu aynı seviyeye getir; yeni modelin görsel/nişan duyarlılığını doğrula.

### ÖNEMLİ 3 — BOT atış izinin çıkış yüksekliği ile V5 görsel namlu farklı

- V5 modelinde `weaponGroup.position.y=0.03`, `muzzleFlash.position.y=0.012`; bot `upperBody.y=0.93`. Düz/ayakta görsel namlu efekti yaklaşık **0.972 m**.
- Mevcut bot ateşi yaklaşık satır **8751** `botEye` noktasını `bot.pos.y + 1.45` seviyesinde kuruyor; yaklaşık satır **8799** tracer başlangıcı bu göz noktasından ileri 0.55 m.
- Düz yatay hedeflemede başlangıç yükseklik farkı **~0.48 m**. Animasyon/eğim değiştikçe farklılaşabilir. Bu, namludan değil karakterin üstünden ateş çıkması gibi görülebilir.
- **Öneri:** V5 modelin elle/omuzla tutuşunu ve görsel namlu dünya koordinatını mevcut atış grafiğiyle hizala; AI isabet/LOS kurallarını körlemesine değiştirme.

## Kısmen uyarlanmış, “birebir en iyi” denemeyecek alanlar

| Bölüm | Sonuç |
|---|---|
| **V5 harita** | Özgün konteyner detayları, kum torbaları, bariyer dikişleri, çit/tabela ve sniper bina örtü/cepheleri **uyarlandı**; V5'in bütün eski `buildMarienCQCMap` yerleşimi **birebir aynı değil**. Bu yeni yerleşimin daha iyi/çirkin olduğunu görmeden söylemeyelim |
| **V12 1C dokular** | Ana doku üretici fonksiyonu birebir korunuyor. Beton/konteyner malzemesi birebir uyarlanmış; ancak örn. V12 `matWood` roughness 0.78 / güncel 0.84, `matSandbag` bump 0.06 / güncel 0.08, `matHazard` metalness 0.15 / güncel 0.25, `matWindowGlass` opacity 0.38 / güncel 0.68. **Malzeme görüntüsü tam birebir değil**, hangisi iyi A/B gerek |
| **V14 2B efektler** | V14 gövde/kafa 5/7 parçacığı geri geldi, ancak V14'ün eski metal-kıvılcım toz/chip oluşturucu fonksiyonu tek parça halinde aktarılmadı. O adayın tümü nihai onaylı olmak zorunda da değil |
| **V17 silah ve nişan** | Kod kaynak karşılaştırmasında nişan/recoil ve 11 silah dengesi korunuyor; gerçek ADS/tetik/sniper nişangâhı oyun ekranında test edilmedi |
| **V18–V22 BOT zekâsı** | Esas fonksiyon kaynakları eşleşiyor; ancak gerçek 6v6 hedef/cover/engel durumlarında davranış henüz test edilmedi |
| **V24/V25 drone** | V24 çekirdeği ve 110 HP korunuyor, kaynak testleri geçiyor. Gerçek FPV, çarpışma, kullanıcı/BOT drone maç testi yapılmadı |
| **HUD / oyun arayüzü** | Oyun adı FRONT OPERATION, temel HUD mevcut. Önceki tüm görsel arayüz sürümleriyle ekran kalitesi karşılaştırması yok |
| **Performans** | FPS, yükleme, parça sayısı render etkisi ölçülmedi; performansın en iyi halinde olduğu savunulamaz |

## Doğrulanmış iyi alanlar

- GitHub Actions son koşusu yeşil (kaynak test + syntax).
- V5 asker kaynağının kimlik kodu adaptör hariç korunuyor (yalnız animasyon/hizalama kusurları var).
- V12 doku üretici fonksiyonu onaylı kaynakla aynı.
- V17 manuel recoil fonksiyonu aynı; eski silah değerleri korunuyor.
- V20 üç siper ve V22 yedi takım fonksiyonu kaynak düzeyinde aynı.
- V24 drone yatay kontrolünün düzeltilmesi, V25 Q/E + 110 HP mevcut.
- `main` dalı bozulmamış ve PR #2 draft durumda.

## Önerilen düzeltme / onay sırası

1. V5 askerin **kafa pivot, kask/gözlük eş hareketi** ve kafa hitbox hizası düzeltilecek.
2. **Görsel namlu/iz** hizası düzeltilecek; BOT atış/LOS/damage fiziği korunacak.
3. 1C malzeme A/B ve V5/son harita görsel A/B; kabul edilen görünümler kilitlenecek.
4. Gerçek Chromium/WebGL'de 6v6, MRAD, recoil, BOT siper, drone/FPV, çatı erişimi, VFX animasyonları test edilecek.
5. Bunlardan sonra kullanıcı onayıyla merge kararı. **PR #2 merge edilmemeli**.

**Kod değişikliği yapılmadı**: Bu belge QA bulgularını içerir. Proje kararı gereği oyun kodunda düzeltmeyi Gemini uygular, ChatGPT inceler.


---

## Kaynak: [docs/reviews/PR2_EN_IYI_SURUM_DOGRULAMA_2026-11-22.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/PR2_EN_IYI_SURUM_DOGRULAMA_2026-11-22.md)

# FRONT OPERATION — PR #2 En iyi korunan sürüm kontrolü

**Tarih:** 22.11.2026  
**Denetlenen dal:** `restore/v25-approved-components-20261122` (PR #2, DRAFT)  
**Ana dal:** `main` (V24)  
**Hüküm:** **TAM DEĞİL.** En güçlü kaynaklar büyük ölçüde korunuyor, ancak V5'in eski harita ayrıntıları tamamen aktarılmadı; V14 isabet VFX adayının bazı parçaları hâlâ yok. Canlı görsel/oynanış testi yapılmadan “tüm özellikler en iyi sürüm” denemez.

## A. Gerçek kod karşılaştırması

| Modül | Tercih edilen kaynak | Kaynak karşılaştırması | Karar |
|---|---|---|---|
| 1A — Silah geometrisi | V17 (V10 eski aday) | V17 `buildViewmodel` içindeki **8 mevcut silah/eşya koşul dalının 8'i aynı** (yorum/biçim farkları hariç), drone dalı yeni | KORUNMUŞ |
| 1B — Asker modeli | V5 altın görsel kaynak (V11 başka aday) | V5 `createBotSoldierMesh` gövdesi, V25 malzeme ve `leftHip/rightHip/weaponPivot` animasyon bağlantısı adaptörleri haricinde aynı | **UYARLANDI; görsel QA bekliyor** |
| 1C — Doku üretimi | V12 onaylı | `makeProceduralTextureSet` birebir aynı, 10/10 oyunda kullanılan türler Canvas taklit testinden geçti. V25 malzemelerinde `bumpMap` mevcut fakat V12 ile bütün roughness/metalness/bumpScale sayıları aynı değil | **KAYNAK KORUNDU; render QA bekliyor** |
| 2A/2D — Recoil & nişan | V17 nişan/recoil referansı | `applyManualRecoilCompensation` birebir. ADS ve MRAD temel çizim dalları korunmuş; FPV için dürbünü gizleyen ek kontrol var | KORUNMUŞ |
| 2B — VFX | V14 aday | `spawnImpactFX` V14 5.179 karakter, PR2 3.757. V14'teki ayrı kan/kafa parçacıkları PR2'de yok. HUD headshot işareti mevcut | **EKSİK ADAY ÖZELLİĞİ** |
| 2C — Ses | V17 sabitlenmiş kaynak | V17'nin 16 temel ses metodu eşleşiyor; V24'ün mevcut 21 ses metodu PR2'de eşleşiyor | KORUNMUŞ |
| 3A — Algılama | V18 | `hasLineOfSight`, `evaluateCandidatePerception`, `computeReactionDelay`, `scoreEnemyCandidate` birebir. `updateBotPerception` V22 takım bilgisi genişlemeleri nedeniyle farklı | ÇEKİRDEK KORUNMUŞ |
| 3B — Siper | V20 | `findBestCoverNode`, `getCoverOccupancyCount`, `setBotState` 3/3 eşleşiyor (yorum farkları hariç) | KORUNMUŞ |
| 3C — Takım AI | V22 | `buildSquadLeadership`, `reportTeamVisualSighting`, `getSharedTeamSighting`, `broadcastRetreatCoverRequest`, `findCoveringFireOpportunity`, `getTeamLaneCounts`, `assignBotTacticalGoal` 7/7 eşleşiyor | KORUNMUŞ |
| 4A/4B — Drone | V24 üzerinde V25 geliştirmesi | V24'teki **33/33 drone metodu** PR2 ile eşleşiyor (yorum farkları hariç); Q/E ve 110 HP yeni özellikleri korundu. `DRONE_CONFIG.maxHp` bilinçli 55→110 | KORUNMUŞ |
| Oyun HUD ve menüler | Birleşik V24/V25 | Temel menu, scoreboard, crosshair DOM alanları var; görsel kalite için önceki sürümlerle gerçek ekran görüntüsü karşılaştırması yok | **DOĞRULANMADI** |

Not: V10 (1A), V11 (1B), V13 (2A), V14 (2B), V15 (2C) arşivlerin tamamı kullanıcıca nihai “en iyi” olarak seçilmiş sürümler değildir. Kaynaklarının farklı oluşu tek başına regresyon kanıtı değildir. V14 VFX'nin geri eklenmesi görsel karar gerektirir.

## B. V5 Marien görsel kayıpları

- **V5 orijinal** harita `buildMarienCQCMap` uzunluğu 17.299 karakter; PR2 güncel haritası 24.497 karakter ve farklı nesne yordamları kullanıyor. Uzunluk görsel kaliteyi kanıtlamaz.
- Eski `detailShippingContainer`, `detailSniperBuilding`, `detailSandbagWall`, `detailJerseyBarrier` PR2'de bulunmuyor. Yerlerine V17 mimarisinden gelen `buildDetailedContainer`, `buildDetailedSandbagWall`, `buildJerseyBarrier` ve farklı bina düzenleri var.
- V5 özgün asker kodu V25'e adaptörle alındı; özgün `makeFenceAlphaTexture` birebir. Ayrıca tel-çit panelleri ve taktik karargâh tabelaları eklendi. Ama **V5 haritanın bütün detayları ve geometri dengesi aktarılmış değil**.
- Korunan V5 dosyasının Git blob SHA'sı `7b320454b1e58f552803f10cae107047d036f504`; yerel V5 aslıyla `git hash-object` değeri birebir eşleşti.

## C. Doğrulama düzeyleri

- V25 PR2 HTML inline JavaScript sözdizimi: PASS
- V5 asker kurulum: 5 sınıf × 2 takım = 10/10, Three.js taklit nesneleriyle (gerçek WebGL değil)
- V12 512×512 texture: Oyunda çağrılan 10/10 tür taklit Canvas ile üretildi; diffuse+bump ve UV/anizotropi alanları kontrol edildi
- V22 lider seçimi: İzole davranış testi liderin konumunu korudu
- V17 recoil işlevi: İzole davranış testi tamamlandı
- 3B siper filtre ve 3C bildirimi: Kaynak fonksiyonu eşlemesi PASS
- V24 drone 33 metot ve ses motoru kaynak karşılaştırması PASS
- **Gerçek WebGL 6v6 oyuncu/BOT maç testi, görsel karşılaştırma ve performans ölçümü: YAPILMADI**

## D. Birleştirme kararı

PR #2 **DRAFT kalmalı.** Kaynak açısından restore edilenler iyi durumda; ama V5'in kalan harita ayrıntılarının görsel denetimi, animasyon/silah hizalaması, sonradan eklenen VFX tercihleri ve gerçek Chromium/WebGL testleri tamamlanmadan **her şey en iyi sürüm** onayı verilmemeli. `main` hâlâ V24'tür; PR #2'nin onarımları varsayılan oyunda henüz yoktur.

Ek not: HTML başlığı hâlâ `WAR ROCK: CQC MODERN — MARIEN`. FRONT OPERATION isim değişikliği ayrıca ele alınmalı; bu kontrol oyunun adını değiştirmedi.


---

## Kaynak: [docs/reviews/V11_UZERINDEN_V25_ASKER_KALITE_KATMANI_2026-11-22.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/V11_UZERINDEN_V25_ASKER_KALITE_KATMANI_2026-11-22.md)

# FRONT OPERATION — V11 asker ayrıntılarını V25'e kontrollü taşıma

Tarih: 22.11.2026  
Dal: `restore/v25-approved-components-20261122`, PR #2 (taslak)

## Kaynak karşılaştırmasının sonucu

- `references/1B_asker.html` V11 1B modelinde V25'te olmayan estetik ayrıntılar görüldü: iki yandaki kargo cepleri, arka kemer çantası, göğüs taşıyıcı omuz kayışları, sıhhiye çantası yan rulosu.
- V11'in tüm kafasını, silahını, gövde oranlarını, daha eski isabet/animasyon bağlantılarını **kopyalamadık**. Bunlar ileriki V25 modelinin kimliğini ve davranışını bozabilirdi.
- V25'in orijinal `createBotSoldierMesh(team, classId)` fonksiyonu **referanstakiyle birebir aynı** kaldı.

## Yapılan gerçek kod değişikliği

`index.html`:
- `enhanceV25SoldierWithV11Details(model, team, classId)` eklendi. Aynı dört geometri tipini tüm sınıf ve takımlarda tekrar kullanır.
- **Kargo cepleri:** Sol/sağ bacak üstüne bağlı 2 parça; bacaklar yürürken birlikte hareket eder, nötr duruşta yüzeyden görünür.
- **Taktik arka kemer çantası:** `model.root` üstüne 1 parça.
- **Plaka taşıyıcı omuz kayışı:** Göğüs zırhının üstünden geçen 2 parça, `model.upperBody` üzerinde.
- **Sıhhiye sınıfı:** Mevcut V25 sırt çantasının yanına 1 malzeme rulosu.
- `createEnhancedBotSoldierMesh` yeni oluşturan ara katman oldu. Mavi BOT, kırmızı BOT ve drone oyuncu görünümündeki asker stand-in çağrıları bu katmanı kullanıyor.
- Fazladan **5 görsel mesh/normal asker**, **6/sıhhiye**; orijinal zırh, kafa, hitbox, collider, silah, mermi izi, animasyon veya sağlık değeri değişmedi.

## Güvenlik ve regresyon testleri

`scripts/check-soldier-scene.mjs`:
- İki takım × beş sınıf = **10 ayrı model**: orijinal V25 ile yeni V11 ayrıntılı V25 modelini yan yana oluşturur.
- `root +1`, `upperBody +2/+3`, `leftHip +1`, `rightHip +1` yapısal nesne kontrolleri.
- Kargo ceplerinin her bacağın dış yanına bağlı olduğunu kontrol eder.
- Kafa pivotu, kask/NVG/gözlük, vuruş merkezinin **1.54 m** yüksekliği ve namlu bağlantısı korunur.
- Üç üretim noktasında yeni asker üreticisinin kullanıldığı kontrol edilir.
- `scripts/check-best-components.mjs` hâlâ V25 orijinal model kodunu arşivdeki onaylı kaynakla birebir kıyaslar.

### Hâlâ tamamlanmamış QA

Gerçek Chromium/WebGL görüntü A/B, oyun içinde yürüme/çömelme, yakın/uzak siluet, yeni ceplerin gövdeyle görsel kesişimi ve 6v6 performans testi **henüz yapılmadı**. Sırf kod testi görsel anlamda daha güzel olduğunun kanıtı değildir.

**Birleştirme kararı:** PR #2 taslak kalır, `main` değiştirilmez. Kullanıcının görsel onayı ve gerçek tarayıcı kabul testi sonrası değerlendirilir.


---

## Kaynak: [docs/reviews/V25_APPROVED_COMPONENTS_RESTORATION.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/V25_APPROVED_COMPONENTS_RESTORATION.md)

# FRONT OPERATION — V25 onaylı parça geri yüklemesi

Tarih: 22 Kasım 2026  
Kaynak: V25 taslak dalı `gemini/v25-qe-roll-drone-110hp`  
Çalışma dalı: `restore/v25-approved-components-20261122`  
**`main` ve önceki V25 dalı değiştirilmedi; bu çalışma ayrı bir adaydır.**

## Geri yüklenenler

| Sistem | Korunan en iyi referans | V25'e uygulanan |
|---|---|---|
| Marien görseli / asker | **V5** | V5 orijinal asker mesh'i geri alındı; V25'in `leftHip/rightHip/weaponPivot` animasyon API'sine adaptör eklendi. Beş sınıf × iki takım için oluşturma mock testi yapıldı |
| Marien görsel ayrıntısı | **V5** | Özgün tel-çit kanvas dokusu ve üç çit paneli; iki eski karargâh tabelası yeni haritaya görsel-only eklendi |
| Harita / beton / konteyner dokuları | **V12 1C** | Onaylı `makeProceduralTextureSet` doğrudan taşındı. V25 harita çarpışmaları ve koordinatları değiştirilmedi |
| Silah, nişan, ADS, MRAD | **V17** | V25'te zaten mevcut temel sistem korundu, diğer silah parametrelerine dokunulmadı |
| Manuel recoil telafisi | **V17** | V17 `applyManualRecoilCompensation` fonksiyonu tekrar kullanıldı |
| BOT görüş | **V18 3A** | Algı çekirdeği olduğu gibi bırakıldı |
| BOT siper | **V20 3B** | Gerçek örtüsü olmayan aday düğümü reddeden eski kontrol geri alındı |
| Manga liderliği | **V22 3C** | `buildSquadLeadership` ve lider odaklı toplanma noktası hesaplaması geri alındı |
| Takım istihbaratı | **V22 3C** | Canlı düşman, geçerli takım ve sonlu konum kontrolleri geri geldi |
| Drone çekirdeği | **V24** | İleri/geri eksenine ait `horizAlpha` geri alındı. FPV, tek hak, Space/C, RMB ve kamikaze sistemleri değişmedi |
| V25 | **Q/E + 110 HP** | Q/E takla ve 110 HP korunuyor; yere basma koşulu V17 kuralına geri döndü, drone kontrol engeli korundu |

V5'in bozulmamış asıl kaynağı depoya **`references/V5_MARIEN_GORSEL_ORIJINAL.html`** adıyla ayrıca kaydedildi.

## Açık görsel kapsam

V5 **`buildMarienCQCMap` fonksiyonu bütünüyle üzerine yazılmadı.** V5 eski `addBox/addRamp` fizik/çarpışma veri düzenini kullanır; V25 ise `addSolidBox/addWalkableRamp` ve yeni bot yol bulma/geometri mantığına dayanıyor. Doğrudan bütün V5 haritasını kopyalamak oyuncuyu görünmez duvarlarda tutabilir veya yol bulmayı bozabilir. Bu nedenle V5'in asker mesh'i ve sahneye çarpışmasız uygulanabilen özgün görsel ayrıntıları alındı; kalan özgün harita geometrisinin birebir yeniden kurulması ayrı uyarlama gerektirir. V5'in kaynak dosyası korunmuştur.

**V10 1A, V11 1B, V13 2A, V14 2B, V15 2C:** Bunların hepsi kullanıcı tarafından nihai seçilmiş "en iyi" modüller olarak kabul edilmediği için daha yeni onaylı modüllerin üzerine körlemesine yazılmadı. V17 silah/nişan ve ses motoru ana kaynaklar olarak korundu. V14'ün ayrı kan/kafa parçacıkları hâlâ eklenmedi.

## Kaynak ve test sınırları

- V25 güncel tek HTML kaynak; inline JS sözdizimi: **PASS** (V8 parser)
- 11 temel koruma koşulu: **11/11 doğru**
- Lider seçimi pozisyon testi: **PASS** (lider x=0; başka BOT x=10)
- V5 asker mesh oluşturma: **10/10** (5 sınıf × 2 takım, taklit Three.js ortamı)
- V17 recoil telafi fonksiyon testi: **PASS**
- V25 BOT görüş, MRAD kapsamlı yöntem ve drone hum kaynakları: önceki V25 ile **aynı**
- **Gerçek Chromium/WebGL 6v6 maç testi: YAPILMADI.** Görsel karşılaştırma/FPS testi: **YAPILMADI**. Bu rapor oyunun canlı tarayıcı testini geçtiğini iddia etmez.

## Birleştirme kararı

`main` hâlâ V24. Bu dal V25 + geri yüklemeleri içerir, **taslak PR olarak** tutulur. Kullanıcı onayı ve tarayıcı QA olmadan ana dala birleştirilmesin.


---

## Kaynak: [docs/reviews/V25_CODE_REVIEW.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/V25_CODE_REVIEW.md)

# FRONT OPERATION — V25 kod denetimi (2026-11-22)

## Sonuç: DÜZELTME GEREKİYOR — main'e birleştirme

Kaynak V24: `index.html` (SHA256: `9ac15cc468369a5d1828930986e4ddc0ad98cb7763b62aa07a807431771318a0`).
Aday V25: `war_rock_cqc_v25_q_e_takla_ve_110_hp_drone.html` (SHA256: `cc05f96ee84fdffea6dadeda96dcedbb47a301b996196efb93054526d311a64d`).

## İstenen değişiklikler — kodda doğrulandı

- `DRONE_CONFIG.maxHp: 55 → 110`; oyuncu ve BOT dronları aynı yapılandırmadan üretiliyor.
- Drone başlangıç HUD metni `110 / 110`.
- `keydown` içinde takla yalnız `KeyQ` ve `KeyE` için çağrılıyor.
- `!e.repeat && !wasKeyDown` ile basılı tuş tekrarı engelleniyor.
- `lastTapA`, `lastTapD` ve Shift+A/D ile takla tetikleme kaldırılmış.
- Mobil bağımsız takla düğmesi korunmuş.
- Patlama hasarı `85`, yarıçap `3.0`; hız `9.5` ve diğer V24 drone kullanım hakları korunmuş.

## ÖNEMLİ — Kapsam dışı oynanış değişikliği

V24:
```js
drone.vel.z += (targetVel.z - drone.vel.z) * horizAlpha;
```
V25:
```js
drone.vel.z += (targetVel.z - drone.vel.z) * vertAlpha;
```

`horizAlpha` yatay hareket için hesaplanırken `vertAlpha` yükselme-alçalma için farklı tepki katsayıları kullanıyor. Bu değişiklik drone'un ileri/geri ivmelenmesini ve frene basılmadığında süzülme/yavaşlama tepkisini sağ/sol hareketten farklılaştırır. İstenen iki V25 göreviyle ilgisiz olduğundan **Gemini bu satırı V24'teki şekline döndürmeli**.

Önem derecesi: ÖNEMLİ (kanıtlanmış beklenmedik kod/davranış değişikliği; gerçek maçtaki hissiyatı ayrıca doğrulanmalı).

## KRİTİK

Kod düzeyindeki karşılaştırma ile kesinleşen kritik hata görülmedi. Bu, oyunun gerçek 6v6 testlerini geçtiği anlamına gelmez.

## İSTEĞE BAĞLI

Yok. Bu aşamada ekstra özellik veya görsel düzenleme istenmiyor.

## Testler

- V24 ve V25 gömülü JS: `node --check` **PASS**.
- Statik kontrol: İki istenen V25 değişikliği **mevcut**.
- Tam Chromium/WebGL maçı: **ÇALIŞTIRILAMADI**. `file://` ve yerel HTTP üzerinden açma girişimleri `net::ERR_BLOCKED_BY_ADMINISTRATOR` ile engellendi. Bu yüzden gerçek oynanış PASS iddiası yok.

## Gemini düzeltme görevi

1. V25'teki yalnızca kapsam dışı `drone.vel.z` satırını V24'teki `horizAlpha` kullanımıyla eski hâline getir.
2. Diğer tüm V25 Q/E takla ve 110 HP değişikliklerini birebir koru.
3. Tam HTML, PATCH, gerçek test raporu sun; test edilmeyen alanlara PASS yazma.
4. V17 nişangâh, V21/V24 drone, 3A/3B/3C AI, silah ve harita sistemlerine dokunma.
5. Bu taslak incelemeden sonra kullanıcı onayı gelmeden `main` dalına birleştirme yapma.

---

## Kaynak: [docs/reviews/V25_EKSIK_PARCA_GERI_YUKLEME_2026-11-22.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/V25_EKSIK_PARCA_GERI_YUKLEME_2026-11-22.md)

# FRONT OPERATION — Eksik en iyi parçaların geri yüklenmesi

**Tarih:** 22 Kasım 2026  
**Dal:** `restore/v25-approved-components-20261122` (taslak PR #2)  
**Temel:** V25 Q/E takla ve 110 HP drone; `main` V24 değişmedi.

## Uygulanan eksik restorasyonlar

| Referans | Geri getirilen unsur | Uygulama ve koruma sınırı |
|---|---|---|
| V5 — Marien | Konteyner üst/alt ISO yapısal rayları, çift kapı açıklığı, kapı kolları/kilit parçaları | `detailShippingContainer` görsel-only yeniden uyarlanarak `buildDetailedContainer` içine bağlandı. Mevcut tek konteyner collider'ı korunuyor. |
| V5 — Marien | Döndürülmüş konteyner kapılarında koordinat onarımı | V25'te kapı çubukları yanlışlıkla `d/2` X ofsetine gidiyordu; gerçek gövde X yarı genişliği `w/2` kullanıldı. |
| V5 — Marien | Tek tek görünür, şaşırtmalı kum torbası kursları ve burlap dikiş/hem çizgileri | V25'teki eski küçük torbalar aynı solid kutunun içinde kalıyordu; `buildDetailedSandbagWall` yenilendi. Collider yalnız mevcut yekpare çekirdekte. |
| V5 — Marien | Jersey bariyer döküm/seam ayrıntıları | `detailJerseyBarrier`, mevcut `buildJerseyBarrier` üstüne görsel-only yüzey çizgileri ekliyor. |
| V5 — Marien | 2 katlı sniper binaları: cephe söveleri, mullion, üst çatı kanopisi, HVAC, vent, balkon rayı | `detailSniperBuilding` her iki V25 mevcut bina ayak izine uyarlanarak çağrılıyor. V5'in eski koordinatları ve fizik mimarisi kopyalanmadı. |
| V5 — Marien | Eksik dört sektör yön tabelası | V5'in özgün `addTacticalSign` sanatı (V25'te `addV5TacticalSign`) ile dört sektör tabelası eklendi; toplam V5 tarzı altı tabela. |
| V12 — 1C | Onaylı beton, eskimiş beton, konteyner boya/pas parlaklık ve normal kabarıklık ayarları | Önceden geri alınan V12 `makeProceduralTextureSet` yanında ilgili `bumpScale/roughness/metalness` V12 değerlerine yaklaştırıldı. |
| V14 — 2B | Gövde ve kafa isabet parçacıkları | V14'ün `bloodDropGeo`, `matBloodBody`, `matBloodHead` öğeleri ve 5/7 parçacık dengesi V25 VFX kuyruğuna uyarlandı. Oyuncu yakın dövüş/tüfek ve BOT-BOT direkt atış isabetlerine eklendi; patlama/hasar hesabı değişmedi. |
| Marka | Eski WAR ROCK oyun/tarayıcı başlığı | İstenilen yeni `FRONT OPERATION` adıyla değiştirildi. Harita adı Marien olarak kaldı. |

## Kaynak eşdeğerliği / koruma

- **V5 özgün asker modeli:** Mevcut V25 içinde, gereken malzeme eşlemeleri ve V25 animasyon alanları dışında orijinal V5 kimliğine eşdeğer.
- **V5 çit dokusu:** Orijinal `makeFenceAlphaTexture` kaynak eşdeğeri.
- **V12:** `makeProceduralTextureSet` birebir; kullanılan on doku türü Canvas taklit nesneleriyle oluşturulabiliyor.
- **V17:** `applyManualRecoilCompensation` birebir, silah ayarlarından V17'de bulunan 11 silah korunuyor, ADS/MRAD eski dalları korunuyor.
- **V18:** Temel görüş/algılama işlemleri korunuyor.
- **V20:** `findBestCoverNode`, `getCoverOccupancyCount`, `setBotState` birebir.
- **V22:** Yedi takım/koordinasyon temel fonksiyonu korunuyor.
- **V24/V25:** Drone kontrolü `horizAlpha` ile yatay olarak aynı; 110 HP, yalnız Q/E takla, yere basma koşulu ve tek drone/yaşam mantığı korunuyor. Kullanıcı/BOT drone hasar ve hareket kuralı değiştirilmedi.
- **Ses:** Daha önce V17'nin 16 çekirdek metodu ve V24'ün 21 ses metodu kontrol edilmişti; bu restorasyonda ses sınıfına dokunulmadı.

## Testler

- Güncel inline JavaScript sözdizimi: **PASS**
- Yeni `scripts/check-best-components.mjs`: **11/11 PASS** (kaynak, işlev eşleştirme, eski V5 asker adaptör doğrulaması, VFX/hareket kaynağı, adlandırma; sahte fs ile aynı script çalıştırılarak doğrulandı)
- V5 görsel helper'larının taklit sahne çağrıları: **PASS**
  - Normal konteyner 1 collider; dönmüş konteyner de 1 collider, yeni kapı donanımı gövde yakınında
  - Torbaların iki dış yüzünde 70 adet torba ve 70 hem görsel detayı oluşturulabildi
  - Bariyer 1 mevcut collider ve +4 görsel ek ayrıntı
  - İki sniper binasında +30 dekoratif parça ve 0 yeni collider
- V14 direkt isabet emiteri taklit testi: Gövde 5, kafa 7, toplam parçacık sınırı 145: **PASS**
- `.github/workflows/check.yml` yeni restorasyon kontrollerini CI adımı olarak çağıracak şekilde güncellendi. **GitHub Actions çalışmasının başarı sonucu henüz doğrulanmadı.**
- **Gerçek Chromium/WebGL tarayıcı yükleme, 6v6 maç, görsel A/B ve FPS testi yapılmadı.** Dolayısıyla son oyun çalışır ve her görsel kesinlikle daha iyi diye iddia edilmiyor.

## Hâlâ aynı olmayan / kararı bekleyen şeyler

1. V5 `buildMarienCQCMap` geometri/yerleşimi tümüyle V25'le birebir değil. Mevcut harita, çarpışma ve NAV planı korunarak eski görsel karakteristikler eklendi; tüm V5 sahnesinin birebir aktarılması **bilinçli olarak yapılmadı**.
2. V10 silah ve V11 asker adayları, nihai “en iyi” oldukları kanıtlanmadan V17 silah/V5 asker üzerine yazılmadı. V13 recoil adayı, onaylı V17 yerini almadı.
3. Yaşanan sahnede asker/eller, nişan görüşü, bina çatıları ve isabet efektlerinin gerçek görüntüsü A/B kontrol edilmedi.
4. Gerçek tarayıcı 6v6 maç, görünürlük, çarpışma, BOT siper kullanımı ve performans/fps kabul testleri yapılmadı.

**Birleştirme:** PR #2 DRAFT, `main` V24 korunuyor. Kullanıcı izni ve canlı QA olmadan merge yapılmamalı.

**Önceki denetim** `PR2_EN_IYI_SURUM_DOGRULAMA_2026-11-22.md` eksiklerin geri yüklenmesinden *önceki* anı temsil eder; mevcut durum için bu belge esas alınmalıdır.


---

## Kaynak: [docs/reviews/V25_GELISMIS_ASKER_GERI_KAZANIMI_2026-11-22.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/V25_GELISMIS_ASKER_GERI_KAZANIMI_2026-11-22.md)

# FRONT OPERATION — V25 gelişmiş askerin geri kazanımı ve namlu hizası

**Dal:** `restore/v25-approved-components-20261122` — PR #2 taslak  
**Durum:** Daha önceki V5 askerinin son V25'e kopyalanmasının oluşturduğu görsel/animasyon gerilemesini düzeltme.

## Karar ve uygulama

1. **Asker:** `createBotSoldierMesh(team, classId)` eski V5 gövde kaynak uyarlamasından çıkarıldı; restorasyon öncesi `gemini/v25-qe-roll-drone-110hp` dalının **birebir V25 gövde ve ekipman modeli** geri yüklendi. Orijinal kaynağın yalnız fonksiyonu ayrıca `references/V25_3D_BOT_SOLDIER_APPROVED.js` olarak arşivlendi.
2. **V5 kalıcı referans:** `references/V5_MARIEN_GORSEL_ORIJINAL.html` ve V5'in onaylı harita/çit/tabela ayrıntıları olduğu gibi korunuyor. Eski V5 askerinin aktif oyuna geri getirilmesi **kalite düşüşüne sebep olduğundan** kaynak testi artık V25 askeri doğruluyor.
3. **Kafa pivot:** V25 `headGroup` içinde kafatası, çene, kask, kask bandı, gece görüş montajı, gözlük ve kulaklıklar birlikte hareket ediyor. Beş sınıfın hem mavi hem kırmızı versiyonu test edildi. V5 aktarmasında kafa mesh'i ayrı dönüyor ve gözlük/kask hareketi kopuyordu.
4. **Kafa geometrisi:** V25'te `upperBody.position.y=0.93`, `headGroup.position.y=0.61` ve bunların toplamı **1.54**. Bu, mevcut standart kafa hitscan merkezine eşit; V5 aktarmasındaki **1.42** kafa merkeziyle arasındaki 0.12 fark kapatıldı.
5. **BOT görsel mermi izi:** Yeni `getBotVisibleMuzzlePosition(bot, fallback)` yalnız çizim başlangıcını `muzzleFlash.getWorldPosition` ile gerçek silaha taşıyor. Üç atış biçimi: normal rakip, drone, siper baskı ateşi. **BOT göz/LOS, isabet şansı, yayılma, silah hasarı, drone hasarı korunuyor.**
6. **Silah birinci şahıs görünümü:** `buildViewmodel` ve V17 onaylı ADS/MRAD/manuel recoil'e dokunulmadı.
7. **Harita/dokular:** V5 çit, tabelalar, konteyner/kum torbası ve binalar, V12 dokular, V20 siper, V22 takım ve V25 Q/E 110 HP drone mevcut.

## Doğrulama

- V25 paylaşımlı asker geometrisi/asset fonksiyonu restorasyon öncesi kaynakla birebir kontrol edildi.
- 5 rol × 2 takım: **10/10** model oluşturma testi; parçalar ve kafa/namlu grup bağları olumlu.
- V25 kafa toplam yüksekliği: **1.54 m**; 8 kafa bağlı aksesuar/parça.
- Namlu dünya koordinatı görsel testi: geri dönüş/fallback ve çömelme yüksekliği olumlu.
- Güncel `scripts/check-best-components.mjs` kaynak eşdeğerliğini artık onaylı **V25** asker referansına göre doğruluyor (**12** kontrol).
- Yeni `scripts/check-soldier-scene.mjs`: gerçek Three.js yerine mock grafik sahnesiyle 10 sınıf/takım modelini, kafa parçalarını, hedef merkezini ve namlu çıkışını çalıştırır.
- `.github/workflows/check.yml` artık üç test adımı içeriyor: inline JS syntax, en iyi kaynak parçaları, karakter sahne grafiği.
- **Gerçek tarayıcı WebGL, FPS ve oyun içi animasyon testi henüz yapılmadı.** A/B görüntü onayı da bekliyor.

## Sıradaki görsel kalite değerlendirmesi

- V25 ve V11 asker modellerinin aynı poz, ışık, sınıf ve açıda gerçek karşılaştırması. V11'in iyi ayrıntıları seçilirse V25 ana gövdesine yalıtılmış şekilde uygulanmalı.
- Ellerle silah temasları, koşma/çömelme, namlu parlaması, hitbox ve HUD görünümü için gerçek 6v6 testleri.
- Başarılı CI tek başına görsel kalite garantisi değildir.

**Not:** Önceki `PR2_EN_IYI_HAL_MI_FINAL_DENETIM_2026-11-22.md` ve `V25_EKSIK_PARCA_GERI_YUKLEME_2026-11-22.md` raporlarının V5 askerin aktif olduğu yönündeki kısımları **tarihseldir**; bu belge daha güncel durumu temsil eder. `main` değiştirilmemiştir, PR #2 draft.


---

## Kaynak: [docs/reviews/V25_GERCEK_WEBGL_KARAKTER_QA_2026-11-23.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/V25_GERCEK_WEBGL_KARAKTER_QA_2026-11-23.md)

# FRONT OPERATION — Gerçek Chromium/WebGL ve asker görsel karşılaştırma raporu

**Tarih:** 23 Kasım 2026 (Türkiye), GitHub Action zaman damgaları 22.11.2026 UTC  
**Dal:** `restore/v25-approved-components-20261122` | **PR #2: DRAFT**, `main` değişmedi.

## 1. Gerçek tarayıcı kabul

GitHub Actions **45080781087** üzerinde Ubuntu 24.04, Playwright Chromium **140.0.7339.16**, WebGL 2 (SwiftShader) ile gerçek HTML oyunu çalıştırıldı. Aşağıdakilerin tamamı **PASS**:

1. Menü açıldı; FRONT OPERATION başlığı ve beş sınıf kartı; **1440×900 WebGL 2**.
2. Maç başlatıldı; TAB skor tablosu **6 mavi / 6 kırmızı**.
3. Sniper MRAD dürbününde ADS arayüzü göründü.
4. FPV drone açıldı, 110/110 HP paneli ve geri çağırma arayüzü çalıştı.
5. Oyun sırasında **0 uncaught JavaScript hatası, 0 console error** kaydedildi.

Kaynak ve sahne grafiği testleri ayrı olarak yeşil. Bu test **gerçek oyuncu deneyimi, FPS veya uzun maç bot zekâsı kabulü** yerine geçmez.

## 2. Asker modelini bu kez gerçekten görüntüledik

`scripts/character-turntable.mjs` özel test sahnesi, **aktif koddan doğrudan** `getSoldierSharedAssets`, `createBotSoldierMesh` ve V11 zenginleştirici katmanını alır. Her sınıfın:
- **Orijinal V25** (solda);
- **V25 + seçili V11 ayrıntıları** (sağda)

aynı ışıkta, aynı kamera/ölçekte renderı yapılır.

**20 ekran görüntüsü** elde edildi: Mavi takım beş rol için ön/sağ/arka, kırmızı takım beş rol için ön görünüm. Mesh sayısı farkları 5/6 ve kafa merkezi 1.54m testleri PASS.

## 3. GERÇEK GÖRSEL HATA DÜZELTİLDİ — kask

**Önce:** V25 normal askerlerinin kask kubbesinin ön tarafı dışarıdan görünmüyor, baş üstü ten rengi açık kalıyordu. V5 restorasyonundan kaynaklanmayan, V25'in paylaşımlı `LatheGeometry` geometrisinden miras kalan bir hata.

**Kök neden:** `getSoldierSharedAssets` içindeki `helmetPoints` dizisi yukarıdan aşağı sıralıydı. `new THREE.LatheGeometry(helmetPoints, 16)` dış normals/ön yüz yönünü ters bıraktığından kask kubbesinin ön yüzü backface culling ile kayboluyordu.

**Düzeltme:** `new THREE.LatheGeometry(helmetPoints.slice().reverse(), 16)`. Kaskın geometrisinin dış yüzü artık görünür. Nokta dizisinin kendisi bozulmuyor. `scripts/character-turntable.mjs` artık pozisyon-normal vektörlerinin radial dot toplamının pozitif olduğunu gerçek Three.js WebGL koşusunda doğruluyor.

**Görsel kanıt:** 22 Kasım CI 45080479512 kask öncesi, 45080781087 kask sonrası. Yeni assault front görüntüsünde baş üstü açık ten rengi değil, koyu taktik kaskla kaplı.

## 4. İleride giderilecek GÖRSEL kalite açıkları

Görüntülere bakınca **maddi kalite artırımı hâlâ gerekiyor**:
- Gövde zırhı özellikle önden çok geniş/düz kutu gibi; omuz-gövde geçişleri mekanik.
- Uzun açık boyun ile çene/kask arasında kıyafet bütünlüğü zayıf; V11'in taktik boyun yakası gibi bir detay denenebilir.
- Eller, bilek ve silah kabzası bağlantısı silahı gerçekten tutmaktan çok önde tutuyormuş hissi verebiliyor.
- V11'den seçilen 5/6 küçük aksesuar yapısal olarak çalışıyor ama silueti yalnız hafif zenginleştiriyor; bu tek başına ileri kalite seviyesi değil.
- Birinci şahıs ilk oyun ekranı görüntüsünde geniş boş gökyüzü/tek duvar var; otomatik kamera bakışı haritayı sergilemiyor. Ayrı yönlü harita kamera/güzergâh QA gerekir; bunu otomatik olarak spawn bug ilan etmiyoruz.
- Yürüyüş, çömelme, koşma ve BOT çatışma animasyonlarının A/B videolu/dinamik görsel testi henüz yok.
- 6v6 FPS yük testi, çarpışma ve uzun süreli stabilite testi henüz yok.

## 5. Kaydedilen araçlar

- `.github/workflows/browser-webgl.yml`: gerçekte Playwright/Chromium çalıştırır, PNG + rapor ZIP kaydeder.
- `scripts/browser-webgl-smoke.mjs`: 5 senaryo; gerçek 6v6 ve FPV.
- `scripts/character-turntable.mjs`: 20 adet aynı koşullu asker karşılaştırması + kask geometrisi normale testi.
- Son başarılı runner: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45080781087
- PNG/report arşivi: https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/45080781087/artifacts/14777221896

## Öncelik

**Önce gövde-silah tutuşu ve boyun-zırh görsel bütünlüğü**, sonra haritayı uygun kamera/açıyla gerçek 6v6 gezinti QA'sı, daha sonra çatışma hissiyatı ve performans. `main` ile birleştirme için kullanıcı onayı beklenecek.


---

## Kaynak: [docs/reviews/V5_V25_FULL_PRESERVATION_AUDIT.md](https://github.com/zxc28tarik/FRONT-OPERATION/blob/e14a1280ea4b00549211500318aadecd03722600/docs/reviews/V5_V25_FULL_PRESERVATION_AUDIT.md)

# FRONT OPERATION — Tüm korunan kaynakların V25 ile kapsamlı karşılaştırması

**Tarih:** 22 Kasım 2026  
**Son genel oyun:** `war_rock_cqc_v25_q_e_takla_ve_110_hp_drone.html`  
**GitHub'daki korunan ana sürüm:** `main/index.html` = V24  
**GitHub V25:** `gemini/v25-qe-roll-drone-110hp` dalı, taslak PR #1  
**Karar:** V25 henüz ana dala birleştirilmemeli. Oyun koduna bu denetimde dokunulmadı.

## 1. Yöntem ve sınırlar

Doğrudan **15 tam HTML kaynak** incelendi: V5 görsel referans, V9; 1A V10, 1B V11, 1C V12, 2A V13, 2B V14, 2C V15, 2D V17; 3A V18, 3B V20, V21, 3C V22; V24 ve V25. V5+Gunplay 3.0 ek kaynağı da kontrol edildi. Eski modül karar/koruma raporlarıyla çapraz denetim yapıldı.

- HTML içerisindeki gerçek JavaScript, TypeScript sözdizimi ayrıştırıcısıyla fonksiyon/sınıf/metot düzeyinde analiz edildi.
- Token tabanlı eşitlik kontrolünde yalnız yorum/biçimlendirme kaynaklı farklar ayrıldı; ayrıca önemli değişiklikler doğrudan satır-satır incelendi.
- `WEAPONS`, `CLASSES`, `WEAPON_MATS`, `DRONE_CONFIG` nesneleri özellik düzeyinde karşılaştırıldı.
- **15/15 kaynakta `node --check` PASS**. Bu yalnız sözdizimi kontrolüdür, oynanışın doğru olduğu anlamına gelmez.
- **Tam 6v6 Chromium/WebGL oynanış testi ve yan yana görsel/FPS testi bu denetimde yapılmadı.** Bu nedenle görünüş veya oynanış hissi hakkında kesin iyileşme/bozulma iddiası yok.
- Eski 1A, 1B, 2A, 2B, 2C modüllerinin bir kısmı **ayrı aday** olarak korunmuştu; kullanıcı tarafından tamamı nihai olarak onaylanmış sayılmaz. **V5 harita/asker görselleri**, **V12 duvar/konteyner dokuları**, **V17 nişan/ADS** ve **V21 drone oynanışı** özel olarak korunması gereken başlıca referanslardır.

## 2. Korunmuş modüller: genel tablo

| Kaynak / modül | V25'teki durum | Kanıt / yorum | Öncelik |
|---|---|---|---|
| **V5 altın görsel temel: Marien harita** | **Birebir korunmamış** | V5 `buildMarienCQCMap` (17.299 karakter) ile V25 (22.327 karakter) farklı işlevsel içerik. `detailShippingContainer`, `detailSniperBuilding`, `detailSandbagWall`, `detailJerseyBarrier` yerine yeni yapı yordamları kullanılıyor. Daha iyi/kötü olduğu görüntüsüz bilinemez. | **Yüksek görsel denetim** |
| **V5 altın görsel temel: asker modeli** | **Birebir korunmamış** | V5 `createBotSoldierMesh` 12.199 karakter, V25 12.731; token içerikleri farklı. Modelin tamamen kaybolduğu değil, yeniden kurgulandığı kesin. | **Yüksek görsel denetim** |
| **1A V10 gelişmiş silah görselleri** | **Yeniden yazılmış / farklı aday** | V10 `buildViewmodel` 434 satır, V25 718 satır. Sonraki V17'deki gelişmiş silah yapısı ise V25'te korunmuş; yalnız drone kumandası eklenmiş. V10'a birebir eşdeğer değil. | Orta |
| **1B V11 asker görsel adayı** | **Yeniden yazılmış / farklı aday** | V11 `createBotSoldierMesh` 369 satır, V25 323 satır. V17'deki asker geometri mantığı V25'te aynı; V11 adayıyla eşdeğerliği kanıtlanmış değil. | Orta |
| **1C V12 beğenilen duvar/konteyner dokusu** | **Birebir korunmamış** | V12 `makeProceduralTextureSet` 589 satır / 4.982 token, V25 450 satır / 4.748 token. Her ikisinde detaylı yüzey üretimi var ama yöntem, parametreler ve çizim sırası farklı. | **Yüksek görsel denetim** |
| **2A V13 recoil adayı** | **Birebir korunmamış** | V13 ile V25 farklı recoil akışları kullanıyor. V17'de sabitlenen recoil telafi fonksiyonu da V21 sırasında değiştirilmiş. Silahların V17'deki `recoilProfile` değerleri V25'te aynı. | **Önemli oynanış** |
| **2B V14 isabet efektleri** | **Kısmen var, bir özellik eksik** | VFX limitleri hâlâ 28 tracer / 145 parçacık / 38 iz / 32 kovan. V25'te kıvılcım, toz ve metal/zemin izi mevcut; **V14'ün ayrı kan ve kafa isabet parçacıkları bulunmuyor**. Bu adayın tamamı son sürüme aktarılmamış. | Görsel tercih |
| **2C V15 ses adayı** | **Sonradan yeniden uygulanmış** | V15 ve V25 `SoundEngine` metotları birebir aynı değil. Ancak **V17'deki 16 temel ses metodu V25'te token düzeyinde aynı**; V21'de eklenen 4 drone ses metodu da korunmuş. | Düşük/işitsel QA |
| **2D V17 nişangâh, ADS, MRAD** | **Ana hesaplar korunmuş** | V17'nin 11 silah tanımı **11/11 eşit**; 20 ortak materyal tanımı **20/20 eşit**, `droneCyan` eklenmiş. `buildViewmodel` eski silah dalları aynı, yalnız drone kumandası eklenmiş. `updateSniperScopeUI` yalnız FPV'de dürbünü kapatan beklenen koşulu ekliyor. | **Korumaya devam** |
| **3A V18 BOT algılama / görüş** | **Çekirdek korunmuş, takım paylaşımı eklendi** | `hasLineOfSight`, `evaluateCandidatePerception`, `computeReactionDelay`, `scoreEnemyCandidate` token-eşit. `updateBotPerception` takım paylaşımı nedeniyle değişmiş; temel hedef algısı kaldırılmamış. | İyi ama oyun testi gerekli |
| **3B V20 BOT siper** | **KANITLANMIŞ GERİLEME** | `findBestCoverNode`'dan gerçek örtü yoksa adayı reddeden tek satır kaldırılmış. Siper doluluk hesabı ve `setBotState` korunmuş. | **Önemli** |
| **V21 oyuncu/BOT drone** | **Kasti V24 yenilikleriyle korunmuş** | FPV, işaretleme, kamera, kamikaze, BOT drone ve tekil imha sistemleri bulunuyor. V24'te yaşam başına tek hak, RMB anında patlama, 9,5 hız ve Space/C kontrolü bilinçli geliştirildi. | Korumaya devam |
| **3C V22 manga liderliği** | **KANITLANMIŞ GERİLEME** | V22'nin `buildSquadLeadership()` fonksiyonu V24 ve V25'te yok. `updateBots` tekrar görünür düşmanı olan her BOT'un manga toplanma noktasını yeniden yazmasına izin veriyor. | **Önemli** |
| **3C V22 güvenli hedef paylaşımı** | **KANITLANMIŞ GERİLEME** | `reportTeamVisualSighting` içinde takım varlığı, hedefin canlılığı, dost-hedef reddi ve sonlu koordinat kontrolleri kaldırılmış. | **Önemli** |
| **V24 ana drone ve hata düzeltmeleri** | **Büyük ölçüde korunmuş** | V24'teki 33 drone nesnesi metodundan **32'si V25'te birebir aynı**; V25'in tek farklı drone metodu `update`. `getSafeDeployPosition`, `distSqPointToSegment`, `clearAllMatchEntities` de korunuyor. | İyi |
| **V25 Q/E + drone 110 HP** | **İstekler mevcut, ek fark var** | Q/E takla, 110 HP ve HUD doğru. Fakat ileri-geri drone sürüşünde `horizAlpha` yanlışlıkla `vertAlpha` yapılmış. | **Önemli** |

## 3. Kanıtlanan kapsam dışı davranış sapmaları

### A — 3B: Gerçek siper olmayan noktanın seçilebilmesi (önemli)

**Korunan V20:** `.../3B/V20_3B_SIPER_IZOLE_V17_3A_TABANLI.html`, **satır ~4660**.  
**V25:** `findBestCoverNode`, **satır 5958**.

V20'de bulunan ve V25'te bulunmayan satır:

```js
if (!isFullCover && !isPartialCover) continue;
```

Siper örtüsü sağlamayan konum artık +24 skor cezasıyla yine de seçilebiliyor. İhlal, başlangıçta V21'in kodu yeniden düzenlenirken ortaya çıkmış; V24/V25'e taşınmış. `getCoverOccupancyCount()` ve `setBotState()` ise korunmuş.

### B — 3C: Manga liderliğinin V22'den eski davranışa dönmesi (önemli)

**V22:** `buildSquadLeadership()` **satır 6099**, `updateBots()` **satır 8176**.  
**V25:** `updateBots()` **satır 8179–8206**.

V22 toplanma noktası için yalnızca canlı manga liderinin konumunu esas alıyordu. V25 ise öncelikli lideri belirlese bile şu kodla başka bir BOT'un toplanma noktasını üzerine yazabiliyor:

```js
if (b.visibleEnemy) {
  squadRallyPos[key] = b.pos.clone();
}
```

Bu satır, V22'de giderilen “rastgele BOT'a kayan toplanma noktası” hatasını geri getiriyor.

### C — 3C: Takım istihbarat doğrulamasının kaybı (önemli)

**V22:** `reportTeamVisualSighting` **satır 6152**.  
**V25:** aynı fonksiyon **satır 6111**.

V22 yalnız canlı rakip hedefleri, geçerli takımları ve sonlu koordinatları kabul ediyordu. V25 sadece `!team || !targetId || !frozenPos` kontrolünü yapıyor. Böylece sistem yanlış takım/ölü hedef/geçersiz konumu girişte reddetmiyor. Doğal oyun akışında her zaman tetikleneceği kanıtlanmadı, ancak güvenlik/kararlılık garantisi geri alınmış.

### D — 2A / V17: Recoil telafisi değişmiş (oynanış hissi riski)

**V17:** `applyManualRecoilCompensation`, **satır 5738**.  
**V25:** aynı fonksiyon **satır 7506**.

V17 fare aşağı çekişinin önce kalan `recoilVelPitch`'i karşılamasını, yalnız artan çekiş varsa `recoilRecoveryPitch`'e işlemesini sağlıyordu. V25 ise hız azaltımı yapsa da `recoilRecoveryPitch`'ten **tam çekiş miktarını** ayrıca düşürüyor. Yatay telafi hesabı da farklı. Bu eşdeğer olmayan davranışın iyi/kötü hissedilmesi oyun testi gerektirir; onaylı V17'nin birebir korunduğu söylenemez.

### E — V17: Havada takla engeli kaldırılmış (oynanış kuralı değişmiş)

**V17:** `triggerCombatRoll`, **satır 5483**: `!player.grounded` koruması var.  
**V25:** aynı fonksiyon **satır 7846**: `!player.grounded` yok.

Q/E tuş kısıtı doğru olsa da oyuncu hava durumundayken SP yetiyorsa takla başlatabilme ihtimali oluşuyor. Kuralın değişmesi istenmemişti. V21–V25 arasında taşınmış bir fark.

### F — V25: Drone ileri/geri hızlanması kapsam dışında değiştirilmiş (önemli)

**V24 satır 5564:**

```js
drone.vel.z += (targetVel.z - drone.vel.z) * horizAlpha;
```

**V25 satır 5563:**

```js
drone.vel.z += (targetVel.z - drone.vel.z) * vertAlpha;
```

`horizAlpha = 1 - exp(-(11.5 ya da 7.2) × dt)`, `vertAlpha = 1 - exp(-(13 ya da 11) × dt)` olduğundan ileri/geri ekseninin ivme ve frenlemesi sağ/sol ile ayrışıyor. İstenmeyen V25 değişikliği; V24'e geri döndürülmeli.

## 4. Eski görsel kalite neden otomatik “korunmuş” sayılmaz?

**V5** kaynak `buildMarienCQCMap` ve `createBotSoldierMesh` fonksiyonları V25 ile token eşit değil. V5'te ayrıntılı konteyner/kum torbası/bariyer/sniper binası yordamları ayrı iken V25 farklı fonksiyon ve şekiller kullanıyor. V5 ve V25'in aynı ayrıntı düzeyini, görüş çizgilerini, ışığı ve harita siluetini sunduğu **kanıtlanmadı**.

**V12'nin kullanıcı tarafından beğenilen duvar/konteyner kodu** V25'te doğrudan kullanılmıyor. V25 yine ayrıntılı 512×512 dokular, pas/derz/darbe çizimleri kullanıyor; fakat V12 piksel çizimleriyle aynı değil. Yan yana sahne/nesne ekran görüntüsü ve gerçek WebGL değerlendirmesi gereklidir. **Görsel kaliteyi iyileştirme bahanesiyle V25'in tamamını V5/V12 ile otomatik değiştirmek de doğru olmaz.**

**V14 2B adayı:** Kafa/gövde kan isabet parçacıkları V14'te var; V25'te `spawnImpactFX` metal/beton ile sınırlı; bununla birlikte HUD'da kafa isabet hitmarker'ı korunuyor. Eksikliğin geri eklenip eklenmemesi görsel tercih olarak ayrıca kararlaştırılmalı.

## 5. Gerçekten aynı kalan çok önemli sistemler

- **Silah dengesi:** V17'deki 11 silahın tanımları V25'te özellik/token bazında **11/11 aynı**, sadece `drone` ilavesi var. Beş sınıftan yalnız `engineer` artık Drone Operator olarak değişmiş.
- **Silah materyalleri:** V17 `WEAPON_MATS` içindeki **20/20 mevcut alan aynı**, yeni `droneCyan` eklenmiş.
- **Gelişmiş silah çizimi:** V17'nin eski silahları için `buildViewmodel()` bloklarında yapılan değişiklikler yorum silinmesinden ibaret; yeni `drone` kontrolcüsü eklendi. V17 nişan geometrisi korunmuş.
- **MRAD dürbünü:** V17 `updateSniperScopeUI()` yalnız aktif FPV sırasında dürbünü gizleyen erken çıkışla genişletilmiş.
- **Harita ve dokular:** V17 `makeProceduralTextureSet`, `buildMarienCQCMap` ve `NAV_NODES`, V25'te token düzeyinde **aynı**. *Bu, eski V5/V12 ile aynı oldukları anlamına gelmez.*
- **Asker:** V17'nin `createBotSoldierMesh` modeli V25'te kod tokenları açısından **aynı**; V21'den itibaren içerik aynı kalmış.
- **Ses:** V17'nin **16/16 SoundEngine metodu** V25'te aynen korunuyor. V21'de eklenen drone bip/hum kontrolü de korunmuş.
- **3A algılama:** `hasLineOfSight`, `evaluateCandidatePerception`, `computeReactionDelay`, `scoreEnemyCandidate` V18 ile aynı. Görülen hedefin timle paylaşılması 3C genişlemesi.
- **3B'nin kalanları:** Siper doluluğu ve durum kilidi fonksiyonları V20 ile aynı. *Gerçek siper reddi kaybı bunun istisnası.*
- **3C'nin kalanları:** `TEAM_INTEL`, `getSharedTeamSighting`, takım kapsamlı hafıza ve zaman aşımı kontrolleri mevcut. *V22 lider ve bildirim doğrulaması bunun istisnası.*
- **V24 drone:** 33 metodun **32/33'ü V25'te aynı**. Bir yöntem olan `update` içindeki tek hareket katsayısı kapsam dışı fark. V25 `maxHp` 55→110 doğru.
- **V23–V24 onarım yordamları:** `getSafeDeployPosition`, `distSqPointToSegment`, `clearAllMatchEntities` V25'te korunmuş. Tam maç testi yapılmadan bunların tüm uç durumları doğrulandı denmez.

## 6. En güvenli düzeltme sırası (Gemini kod yazacak, ChatGPT denetleyecek)

1. **P0 / minimal, zorunlu:** V25'in `drone.vel.z` satırını V24'teki `horizAlpha` hâline geri döndür; Q/E ve 110 HP'yi koru.
2. **P1 / 3B:** V20'deki örtüsüz siper reddi koşulunu, diğer siper mantığını değiştirmeden geri ekle; birim testleriyle örtüsüz düğümün seçilmediğini göster.
3. **P1 / 3C:** V22 `buildSquadLeadership` ve `reportTeamVisualSighting` doğrulamalarını V25'e **uyarlayarak** geri getir. V24'ün 1 drone/can, V23 güvenli spawn ve BOT drone koridor düzenlemelerini koru. V22 dosyasının tamamını V25 üzerine körü körüne kopyalama.
4. **P1 / onay gerektiren davranış:** V17'deki grounded takla şartını ve recoil telafisini ayrı karşılaştırmalı test et. Oyuncu hissi ve kontrol onayını almadan otomatik değiştirme.
5. **P2 / görsel kabul:** V5 harita ve asker, V12 konteyner/duvar, V10 silah modeli, V11 asker adayı, V14 VFX ile **V25'in gerçek sahnelerini** yan yana görüntüle. Sadece daha iyi bulunan alt sistemleri minimal ve kontrollü taşı; yeni görsel kodu bir bütün olarak eski sürümle değiştirme.
6. **Kayıt:** V5 görsel referans **yerel yedekte var fakat FRONT OPERATION GitHub'daki başlangıçtaki 28 dosya arasında yok**. Uzun vadeli koruma için bunu da ayrı, değiştirilmemiş kaynak arşivi olarak depoya eklemek uygundur. GitHub `main/index.html` ise şu anda V24 olarak korunmalıdır.

## 7. Hüküm

**Gemini her şeyi bozmadı.** V17 silah/nişan, V17 tabanlı harita ve asker kodu, ses sistemi, 3A görüş ve V24 drone çekirdeği önemli ölçüde doğru kalmış. Ancak **3B siper doğrulaması, 3C V22 lider/doğrulama düzeltmeleri** açıkça geri alınmış; **V17 recoil ve havada takla kuralı** değişmiş, **V25 drone ileri/geri kontrolünde** onaysız bir değişiklik var. **V5 altın görselleri ve V12 onaylı dokular** son oyunda birebir değil, bu nedenle görsel kalite farkı canlı karşılaştırılmadan güvenle onaylanamaz.

**Son karar:** V25 kodu korunacak, ancak PR #1 taslak kalacak; önce az sayıdaki kesin hata ayrı Gemini dalında düzeltilmeli ve görsel/oynanış kabul ayrı ele alınmalı.

## 8. Ek davranış doğrulaması — 5/5 hedefli izole test PASS

Yalnız satır farkına dayanmakla yetinilmedi: **eski ve yeni oyun dosyalarından ayrıştırılmış gerçek işlevler** küçük, açıkça tanımlanmış Node VM taklit nesneleri üzerinde karşılaştırıldı. Bu testler yapay senaryolardır, 6v6 WebGL oyunu değildir.

| Senaryo | Korunan referans davranışı | V25 gerçek kod davranışı | Sonuç |
|---|---|---|---|
| Tek adayın düşmana karşı hiç koruma sağlamadığı siper seçimi | V20: `-1` (siper yok) | V25: `0` (örtüsüz adayı seçiyor) | **Gerileme yeniden üretildi** |
| Aşağı fare çekişinde recoil telafisi | V17: recovery pitch `0,30` | V25: `0,28` | **Fark yeniden üretildi** |
| Oyuncu havadayken Q/E takla çağrısı | V17: takla başlamıyor | V25: rollTimer `0,42` | **Kural değişikliği yeniden üretildi** |
| Lider (x=0), düşman gören sıradan tim üyesi (x=10) | V22: manga toplanma x=`0` | V25: x=`10` | **Gerileme yeniden üretildi** |
| Dost asker yanlışlıkla görülmüş hedef olarak bildirilirse | V22: dost hedefi reddediyor | V25: istihbarata kaydediyor | **Doğrulama kaybı yeniden üretildi** |

Çalıştırılan yardımcı test betiği: `FRONT_OPERATION_AUDIT/test_regressions.js`. Diğer modüllerin gerçek oyun performansıyla ilgili sonuç çıkarılmaz.
