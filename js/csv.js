// Парсер и двухэтапный валидатор CSV (PRD §2.2, §4.3).
// CSV — это СПОСОБ ВВОДА, а не хранилище. Файл разбирается, проверяется,
// показывается предпросмотр; в БД попадают только подтверждённые данные.
//
// Формат шаблона (две секции):
//   # строки-комментарии игнорируются
//   direction,HSE
//   date,2026-07-15
//   city,Астана
//   address,ул. Достык 1
//   format,offline
//   trainer,Иванов И.И.
//   link,
//   tab_number        <- заголовок секции участников
//   10001
//   10002
(function () {
  const App = (window.App = window.App || {});

  const EVENT_FIELDS = ["direction", "date", "city", "address", "format", "trainer", "link"];

  // Минимальный, но корректный разбор строки CSV (поддержка кавычек и запятых).
  function parseLine(line) {
    const out = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"') {
          if (line[i + 1] === '"') {
            cur += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          cur += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        out.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out.map((s) => s.trim());
  }

  function isValidDate(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    // Сравниваем по локальным компонентам, без toISOString (иначе часовой пояс
    // со смещением может сдвинуть дату на сутки и забраковать корректное значение).
    const [y, m, d] = s.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  const CSV = {
    EVENT_FIELDS,

    // Разбирает текст файла в { fields, tabs[] }.
    parse(text) {
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length && !l.startsWith("#"));

      const fields = {};
      const tabs = [];
      let inParticipants = false;

      for (const line of lines) {
        const cells = parseLine(line);
        const key = (cells[0] || "").toLowerCase();

        if (!inParticipants && key === "tab_number") {
          inParticipants = true;
          continue;
        }
        if (inParticipants) {
          const tab = (cells[0] || "").trim();
          if (tab) tabs.push(tab);
          continue;
        }
        if (EVENT_FIELDS.includes(key)) {
          fields[key] = (cells[1] || "").trim();
        }
      }
      return { fields, tabs };
    },

    // Этап 1: детали мероприятия (PRD §4.3.1).
    validateEvent(fields) {
      const errors = [];
      const required = ["direction", "date", "city", "format"];
      for (const f of required) {
        if (!fields[f]) errors.push(`Не заполнено обязательное поле «${f}»`);
      }
      if (fields.direction && !App.refs.isDirection(fields.direction)) {
        errors.push(`Неизвестное направление «${fields.direction}»`);
      }
      if (fields.city && !App.refs.isCity(fields.city)) {
        errors.push(`Неизвестный город «${fields.city}»`);
      }
      if (fields.format && !App.refs.isFormat(fields.format)) {
        errors.push(`Формат должен быть online или offline (получено «${fields.format}»)`);
      }
      if (fields.date && !isValidDate(fields.date)) {
        errors.push(`Некорректная дата «${fields.date}», ожидается ГГГГ-ММ-ДД`);
      }
      if (fields.format === "online" && !fields.link) {
        errors.push("Для онлайн-формата требуется ссылка (link)");
      }
      return errors;
    },

    // Этап 2: сверка табельных номеров с витриной Big Data (PRD §4.3.2).
    // Возвращает { recognized[], problems[] } для построчного предпросмотра.
    validateParticipants(tabs) {
      const recognized = [];
      const problems = [];
      const seen = new Set();

      tabs.forEach((tab, idx) => {
        const row = idx + 1;
        if (seen.has(tab)) {
          problems.push({ row, tab, reason: "повтор в файле" });
          return;
        }
        seen.add(tab);

        if (!/^\d+$/.test(tab)) {
          problems.push({ row, tab, reason: "табельный номер должен быть числом" });
          return;
        }
        const r = App.bigdata.lookup(tab);
        if (r.status === "ok") {
          recognized.push({ row, tab, employee: r.employee });
        } else if (r.status === "not_found") {
          problems.push({ row, tab, reason: "не найден в витрине" });
        } else if (r.status === "ambiguous") {
          problems.push({ row, tab, reason: "неоднозначный номер" });
        } else {
          problems.push({ row, tab, reason: "витрина недоступна" });
        }
      });
      return { recognized, problems };
    },

    // Текст CSV-шаблона для скачивания.
    template() {
      return [
        "# Шаблон создания мероприятия (LMS Admin Panel)",
        "# 1) Заполните детали мероприятия (key,value)",
        "# 2) Перечислите табельные номера участников после строки tab_number",
        "direction,HSE",
        "date,2026-07-15",
        "city,Астана",
        "address,ул. Достык 1",
        "format,offline",
        "trainer,Иванов И.И.",
        "link,",
        "tab_number",
        "10001",
        "10002",
        "10003",
      ].join("\n");
    },
  };

  App.csv = CSV;
})();
