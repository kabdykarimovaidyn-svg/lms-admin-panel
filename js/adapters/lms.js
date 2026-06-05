// Адаптер LMS (PRD §6, Фаза 5) — ОПЦИОНАЛЬНО.
// После исключения LMS из отчётности связь односторонняя: выгрузка зачислений.
// Здесь — заглушка: формирует выгрузку, которую можно отдать в LMS.
// В проде заменяется на реальный коннектор (API или файловая загрузка).
(function () {
  const App = (window.App = window.App || {});

  const LMS = {
    // Готовит payload выгрузки зачислений мероприятия в формат «папка LMS = направление».
    buildExport(event, enrollments) {
      return {
        folder: event.direction, // направление = папка в LMS (PRD §4.2, §9)
        course: `${event.direction}.${event.city}.${event.date}`,
        date: event.date,
        format: event.format,
        trainer: event.trainer,
        participants: enrollments.map((en) => ({
          tab: en.tab,
          method: en.method,
        })),
      };
    },
    // Заглушка отправки. Реальный коннектор: POST в API LMS или выгрузка файла.
    push(payload) {
      console.info("[LMS mock] получена выгрузка:", payload);
      return { ok: true, accepted: payload.participants.length };
    },
  };

  App.lms = LMS;
})();
