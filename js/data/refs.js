// Справочники (Фаза 0). Направление = папка в LMS.
// В реальной системе подтягиваются из конфигурации/администрирования.
(function () {
  const App = (window.App = window.App || {});

  App.refs = {
    // Направления обучения. code соответствует папке в LMS.
    directions: [
      { code: "HSE", title: "HSE — охрана труда и безопасность" },
      { code: "Sales", title: "Sales — продажи" },
      { code: "Leadership", title: "Leadership — лидерство" },
      { code: "Digital", title: "Digital — цифровые навыки" },
      { code: "Compliance", title: "Compliance — комплаенс" },
    ],
    cities: ["Астана", "Алматы", "Шымкент", "Атырау", "Караганда"],
    formats: [
      { code: "online", title: "Онлайн" },
      { code: "offline", title: "Офлайн" },
    ],
  };

  App.refs.isDirection = (code) =>
    App.refs.directions.some((d) => d.code === code);
  App.refs.isCity = (name) => App.refs.cities.includes(name);
  App.refs.isFormat = (code) =>
    App.refs.formats.some((f) => f.code === code);

  App.refs.directionTitle = (code) =>
    (App.refs.directions.find((d) => d.code === code) || {}).title || code;
  App.refs.formatTitle = (code) =>
    (App.refs.formats.find((f) => f.code === code) || {}).title || code;
})();
