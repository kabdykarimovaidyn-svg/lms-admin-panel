// Хранилище сайта — ЕДИНЫЙ ИСТОЧНИК ИСТИНЫ (PRD §2.1).
// Здесь живут мероприятия и зачисления. Дашборд строится отсюда, а не из LMS.
// Реализация на localStorage — для статического хостинга (GitHub Pages).
// API намеренно изолирует способ хранения: чтобы перейти на реальный бэкенд,
// достаточно заменить тело методов на HTTP-вызовы, не трогая остальной код.
(function () {
  const App = (window.App = window.App || {});
  const KEY = "lms_admin_db_v1";

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Не удалось прочитать БД, создаю пустую", e);
    }
    return { events: [], enrollments: [], seq: 1 };
  }

  function save(db) {
    localStorage.setItem(KEY, JSON.stringify(db));
  }

  let db = load();

  function nextId(prefix) {
    return prefix + "-" + db.seq++;
  }

  const Store = {
    // --- Мероприятия (PRD §4.2) ---
    listEvents() {
      return db.events.slice().sort((a, b) => a.date.localeCompare(b.date));
    },
    getEvent(id) {
      return db.events.find((e) => e.id === id) || null;
    },
    createEvent(data) {
      const event = {
        id: nextId("ev"),
        direction: data.direction,
        date: data.date,
        city: data.city,
        address: data.address || "",
        format: data.format,
        trainer: data.trainer || "",
        link: data.link || "",
        createdAt: new Date().toISOString(),
      };
      db.events.push(event);
      save(db);
      return event;
    },
    updateEvent(id, patch) {
      const ev = this.getEvent(id);
      if (!ev) return null;
      Object.assign(ev, patch);
      save(db);
      return ev;
    },
    deleteEvent(id) {
      db.events = db.events.filter((e) => e.id !== id);
      db.enrollments = db.enrollments.filter((en) => en.eventId !== id);
      save(db);
    },

    // --- Зачисления (PRD §4.4). Храним только табельный номер + способ записи. ---
    listEnrollments(eventId) {
      return db.enrollments.filter((en) => en.eventId === eventId);
    },
    listEnrollmentsByTab(tab) {
      return db.enrollments.filter((en) => en.tab === String(tab));
    },
    allEnrollments() {
      return db.enrollments.slice();
    },
    isEnrolled(eventId, tab) {
      return db.enrollments.some(
        (en) => en.eventId === eventId && en.tab === String(tab)
      );
    },
    // method: "list" (списочное из CSV) | "self" (самозапись)
    enroll(eventId, tab, method) {
      tab = String(tab);
      // Контроль дублей (PRD §4.4): один сотрудник — одно зачисление на мероприятие.
      if (this.isEnrolled(eventId, tab)) return { ok: false, reason: "duplicate" };
      const en = {
        id: nextId("en"),
        eventId,
        tab,
        method, // фиксируем способ записи для аналитики
        createdAt: new Date().toISOString(),
      };
      db.enrollments.push(en);
      save(db);
      return { ok: true, enrollment: en };
    },
    unenroll(eventId, tab) {
      tab = String(tab);
      db.enrollments = db.enrollments.filter(
        (en) => !(en.eventId === eventId && en.tab === tab)
      );
      save(db);
    },

    // --- Утилиты ---
    reset() {
      db = { events: [], enrollments: [], seq: 1 };
      save(db);
    },
    seedDemo() {
      if (db.events.length) return; // не перетираем существующие данные
      const mk = App.demoSeed;
      if (mk) mk(this);
    },
  };

  App.store = Store;
})();
