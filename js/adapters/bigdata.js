// Адаптер витрины Big Data (PRD §2.3, §2.4, §5).
// Платформа НИКОГДА не обращается к мок-массиву напрямую — только через этот интерфейс.
// Чтобы подключить реальную витрину, заменяется только тело fetchFromSource().
//
// Свойства, заданные PRD:
//  - ПДн не дублируются: сайт хранит лишь табельный номер, данные берутся здесь по запросу;
//  - кратковременное кеширование с заданным TTL (§2.4, §5);
//  - устойчивость к недоступности витрины: возвращаем статус, а не падаем (§5).
(function () {
  const App = (window.App = window.App || {});

  const CACHE_TTL_MS = 60 * 1000; // срок жизни кеша ПДн
  const cache = new Map(); // tab -> { at, employee }

  // Управляемая из dev-панели имитация недоступности витрины (для проверки §5).
  let simulateOutage = false;

  // === Точка замены на реальный коннектор ===
  function fetchFromSource(tab) {
    if (simulateOutage) {
      throw new Error("Витрина Big Data временно недоступна");
    }
    const list = (App.mockEmployees || []).filter((e) => e.tab === String(tab));
    if (list.length === 0) return { status: "not_found" };
    if (list.length > 1) return { status: "ambiguous" }; // неоднозначный номер (§4.3)
    return { status: "ok", employee: list[0] };
  }

  const BigData = {
    setOutage(v) {
      simulateOutage = !!v;
    },
    isOutage() {
      return simulateOutage;
    },
    clearCache() {
      cache.clear();
    },

    // Возвращает { status: 'ok'|'not_found'|'ambiguous'|'unavailable', employee? }
    lookup(tab) {
      tab = String(tab).trim();
      const cached = cache.get(tab);
      if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
        return { status: "ok", employee: cached.employee, cached: true };
      }
      try {
        const res = fetchFromSource(tab);
        if (res.status === "ok") {
          cache.set(tab, { at: Date.now(), employee: res.employee });
        }
        return res;
      } catch (e) {
        // §5: не блокируем страницу целиком — отдаём статус недоступности.
        return { status: "unavailable", error: String(e.message || e) };
      }
    },

    // Удобное представление для отображения (§5: подстановка при недоступности).
    display(tab) {
      const r = this.lookup(tab);
      if (r.status === "ok") {
        return {
          tab,
          ...r.employee,
          available: true,
          note: r.cached ? "из кеша" : "",
        };
      }
      const notes = {
        not_found: "номер не найден в витрине",
        ambiguous: "неоднозначный номер",
        unavailable: "данные временно недоступны",
      };
      return {
        tab,
        fullName: tab,
        department: "—",
        position: "—",
        email: "—",
        available: false,
        status: r.status,
        note: notes[r.status] || "нет данных",
      };
    },
  };

  App.bigdata = BigData;
})();
