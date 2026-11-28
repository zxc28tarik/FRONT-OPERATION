# REDESIGN02 — RD-049 / RD-047 / RD-041 / RD-013

Taban: REDESIGN01 90f0274ecf3f791acc267af5890ad1ce4132aaf7, MİLİS10 çizgisi. REDESIGN01 GitHub syntax PASS 46185490729. Ayrı düzeltme dalı; ana dal, bot adayı, silah/harita görselleri ve hasar değişmedi.

## Birinci geçiş
- RD-049: ölüm maçında sınıf seçimi sonraki normal doğuş için sıraya alınır. Aynı sınıfı onaylamak stok doldurmaz; ölü oyuncunun menü onayı erken respawn yapmaz. Yeni maç kendi seçimiyle başlar ve eski bekleyen sınıf temizlenir. Menü bunu açıkça bildirir. Kullanıcı tercihi olmayan tasarım kararı: canlı sınıf değişimi yerine sonraki doğuş; alternatif yaşam boyunca ortak stok takibi gereksiz karmaşıklık getirirdi.
- RD-047: tabanda zaten bulunan mapSwitchPending B/Escape/P koruması muhafaza edilir. B ve sınıf onay düğmesi aynı izin/işlem yolunu kullanır; yalnız gerçek duraklatılmış ölüm maçı sınıf menüsü onaylanabilir. Yeni maç düğmesi ayrı akışta kalır.
- RD-041: F316 ekipman sunumu ana HUD'un gerçek factionSlots sonucunu paylaşır; eski yardımcı imzası test uyumluluğu için korunur. M67/Molotof ve Carl Gustaf/RPG-7 durumları gerçek envanterden gelir. Drone metni korunur.
- RD-013: mobil bomba/esir görevinde mevcut F basılı tutma eylemine bağımsız dokunmatik giriş eklenir; ölüm maçı/drone/ölü durumda görünmez. Touchend/touchcancel ve mevcut input reset temizler. Mevcut takım, konum, süre, hareket ve görüş koşulları aynı. Birden çok parmak ve klavye aynı eylemi birbirini silmeden kullanabilir. Görev HUD metinleri (RD-012/RD-034) ayrı açık kalır.

## İkinci geçiş
{"classCases":30,"menuCases":96,"equipmentCases":56,"touchCases":48,"parsed":1}; REDESIGN01 yeniden {"deaths":36,"hud":64,"parsed":1}. Kaynak tersine çevrildiğinde önceki sürümle birebir. İzole kaynak fonksiyonu testleri ve sözdizimi geçer; gerçek tarayıcı, mobil cihaz ve tam maç kabulü yapılmadı. RD-047'nin tabandaki önceden mevcut guard'ı yeni düzeltme diye sayılmadı; ortak onay yolu yeni. Bot davranışı ve mekanikler korunur; yalnız sınıf değişim zamanlaması bilinçli tasarım kararıdır. Sonraki RD-012/034/037/035 iletişim paketi önerilir.
