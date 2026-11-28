# FRONT OPERATION — REDESIGN01 / RD-033 ve RD-014

Taban: MİLİS10 d2c9621387cec635cffc31fbe45d14e2bb848a5f, 28 Kasım 2026. Ana dal ve mevcut BOT-KISS adayı birleştirilmedi. Ayrı düzeltme dalı; canlı oyun/cihaz kabulü açık.

## Birinci geçiş
- RD-033: oyuncunun ölümünde puan ve eleme bildirimi sabit kırmızı/mavi yerine gerçek hasar sahibi ve kurban takımını kullanır. Üç mevcut çağrı gerçek takım bilgisini iletir. Mevcut kendine hasar istisnası, bot kill metriği ve mod galibiyet kuralları korunur. Eski çağrı imzası için takım bilgisi bot kaydından, yoksa mevcut düşman-hasar sözleşmesine göre karşı takımdan türetilir.
- RD-014: bomba canlı sayacı insanı gerçek takımına ve canlılık durumuna göre ekler; bot ve görev kuralları değişmez.

## İkinci geçiş ve doğrulama
- 36 izole ölüm/puan/eleme senaryosu (iki taraf, üç mod, normal ve alan hasarı, kendine hasar, gecikmiş sahiplik), 64 HUD senaryosu, 1 inline JavaScript parse PASS (aynı kaynak fonksiyonları ve sahte DOM ile). Altı hedefli değişiklik tersine çevrildiğinde kaynak birebir eski haline döner. Test: node scripts/check-redesign01.mjs.
- Canlı Chromium maçları ve mevcut tüm regresyonlar bu tur çalıştırılmadı. Bot kararları, haritalar, görsel modeller, istatistikler, hasar miktarı ve görev kuralları değiştirilmedi. RD-033 ve RD-014 kod adayı hazır; kullanıcı kabulü ve bütünleşik sürüm testi bekler. RD-049, RD-047 ve RD-041 açık. Diğer 54 RD kaydı silinmedi; kaynak denetim raporu ayrı tutulur.
