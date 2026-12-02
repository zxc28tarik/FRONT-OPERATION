> **Tarihsel kayıt — güncel talimat değildir.** Bu belgedeki sürüm, dosya yolu, bekleyen aşama ve test şartları yazıldığı tarihe aittir. Güncel kurallar için [AGENTS.md](../AGENTS.md), kaynak düzeni için [README.md](../README.md) ve [src/AGENTS.md](../src/AGENTS.md) kullan.

# MOD03A — İlk bağımsız kaynak modülleri

MOD02: 23 JS parçası, 637 lexical binding, 168 yönlü bağlantı, 19 parçalı güçlü bağlı grup, 0 belirsiz sahiplik. [Analiz CI](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46837174277), [genel CI](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46837174160), [JSON](https://github.com/zxc28tarik/FRONT-OPERATION/actions/runs/46837174277/artifacts/15582567389).

Config (8 export), timing (2 export) doğrudan ESM import edilebilir. Zaman yardımcıları loop'tan ayrıldı. Manifest v2 ve source-linker yalnız kayıtlı export footer'ını kaldırır; eski çalışma kapsamı ve HTML baytları korunur. Genel ESM bundler değildir; çalışma zamanı izolasyonu henüz yoktur. Bağımsız Node testleri, API, veri eşitliği, zaman hesabı ve çıktı eşitliğini kontrol eder. CI kabulü açık. MOD03B: gerçek runtime sınırını düşük bağımlılıklı bileşenlerde değerlendir. Oyun davranışı ve diğer dallar korunur.

MOD03A genel CI PASS (46837797262); AST CI PASS (46837797428).
