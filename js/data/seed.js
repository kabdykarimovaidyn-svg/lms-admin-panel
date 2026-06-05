// Демо-наполнение для первого запуска (чтобы дашборд был не пустой).
// Вызывается из Store.seedDemo() только если БД пуста.
(function () {
  const App = (window.App = window.App || {});

  App.demoSeed = function (store) {
    const events = [
      { direction: "HSE", date: "2026-03-12", city: "Астана", address: "ул. Достык 1", format: "offline", trainer: "Иванов И.И.", link: "" },
      { direction: "HSE", date: "2026-04-18", city: "Атырау", address: "пр. Азаттык 5", format: "offline", trainer: "Жумабаев Е.С.", link: "" },
      { direction: "Sales", date: "2026-04-05", city: "Алматы", address: "", format: "online", trainer: "Ахметова Д.М.", link: "https://meet.corp.kz/sales-apr" },
      { direction: "Leadership", date: "2026-05-20", city: "Астана", address: "БЦ «Талан», эт. 12", format: "offline", trainer: "Орлова К.Р.", link: "" },
      { direction: "Digital", date: "2026-05-28", city: "Алматы", address: "", format: "online", trainer: "Бектуров А.Н.", link: "https://meet.corp.kz/digital-may" },
      { direction: "Compliance", date: "2026-06-02", city: "Шымкент", address: "ул. Тауке хана 10", format: "offline", trainer: "Попова С.А.", link: "" },
    ];

    const enroll = {
      0: [["10001", "list"], ["10006", "list"], ["10013", "list"], ["10018", "self"]],
      1: [["10003", "list"], ["10009", "list"], ["10017", "list"], ["10025", "self"]],
      2: [["10001", "list"], ["10006", "list"], ["10018", "list"], ["10023", "self"], ["10029", "self"]],
      3: [["10023", "list"], ["10028", "list"], ["10002", "self"]],
      4: [["10005", "list"], ["10011", "list"], ["10019", "self"], ["10026", "self"]],
      5: [["10002", "list"], ["10012", "list"], ["10020", "list"]],
    };

    events.forEach((data, i) => {
      const ev = store.createEvent(data);
      (enroll[i] || []).forEach(([tab, method]) => store.enroll(ev.id, tab, method));
    });
  };
})();
