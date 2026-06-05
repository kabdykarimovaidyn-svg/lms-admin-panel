// Мок-набор витрины Big Data.
// ВАЖНО: эти данные НЕ хранятся в БД сайта. Сайт хранит только табельные номера
// в зачислениях, а ФИО/подразделение/должность подтягивает отсюда через адаптер
// (см. js/adapters/bigdata.js). В проде этот файл заменяется реальным коннектором.
(function () {
  const App = (window.App = window.App || {});

  App.mockEmployees = [
    { tab: "10001", fullName: "Иванов Иван Иванович", department: "Отдел продаж", position: "Менеджер по продажам", email: "i.ivanov@corp.kz", city: "Астана" },
    { tab: "10002", fullName: "Петрова Анна Сергеевна", department: "HR", position: "HR-партнёр", email: "a.petrova@corp.kz", city: "Алматы" },
    { tab: "10003", fullName: "Сидоров Пётр Алексеевич", department: "Производство", position: "Мастер участка", email: "p.sidorov@corp.kz", city: "Атырау" },
    { tab: "10004", fullName: "Кузнецова Мария Дмитриевна", department: "Финансы", position: "Финансовый аналитик", email: "m.kuznetsova@corp.kz", city: "Астана" },
    { tab: "10005", fullName: "Смирнов Алексей Викторович", department: "IT", position: "Системный администратор", email: "a.smirnov@corp.kz", city: "Алматы" },
    { tab: "10006", fullName: "Ахметова Дина Маратовна", department: "Отдел продаж", position: "Руководитель группы", email: "d.akhmetova@corp.kz", city: "Шымкент" },
    { tab: "10007", fullName: "Нурланов Тимур Бекович", department: "Логистика", position: "Логист", email: "t.nurlanov@corp.kz", city: "Караганда" },
    { tab: "10008", fullName: "Васильева Ольга Игоревна", department: "Маркетинг", position: "Маркетолог", email: "o.vasileva@corp.kz", city: "Астана" },
    { tab: "10009", fullName: "Жумабаев Ерлан Саматович", department: "Производство", position: "Инженер по ОТ", email: "e.zhumabaev@corp.kz", city: "Атырау" },
    { tab: "10010", fullName: "Морозова Екатерина Павловна", department: "Финансы", position: "Бухгалтер", email: "e.morozova@corp.kz", city: "Алматы" },
    { tab: "10011", fullName: "Бектуров Асхат Нурланович", department: "IT", position: "Разработчик", email: "a.bekturov@corp.kz", city: "Астана" },
    { tab: "10012", fullName: "Попова Светлана Андреевна", department: "HR", position: "Специалист по обучению", email: "s.popova@corp.kz", city: "Алматы" },
    { tab: "10013", fullName: "Серикбаев Данияр Маратулы", department: "Отдел продаж", position: "Менеджер по продажам", email: "d.serikbaev@corp.kz", city: "Шымкент" },
    { tab: "10014", fullName: "Новикова Татьяна Олеговна", department: "Маркетинг", position: "Контент-менеджер", email: "t.novikova@corp.kz", city: "Караганда" },
    { tab: "10015", fullName: "Оспанов Канат Болатович", department: "Логистика", position: "Начальник склада", email: "k.ospanov@corp.kz", city: "Атырау" },
    { tab: "10016", fullName: "Фёдорова Ирина Николаевна", department: "Финансы", position: "Казначей", email: "i.fedorova@corp.kz", city: "Астана" },
    { tab: "10017", fullName: "Алиев Рустам Тимурович", department: "Производство", position: "Технолог", email: "r.aliev@corp.kz", city: "Атырау" },
    { tab: "10018", fullName: "Захарова Юлия Максимовна", department: "Отдел продаж", position: "Менеджер по продажам", email: "y.zakharova@corp.kz", city: "Алматы" },
    { tab: "10019", fullName: "Тлеубердин Арман Жанатович", department: "IT", position: "DevOps-инженер", email: "a.tleuberdin@corp.kz", city: "Астана" },
    { tab: "10020", fullName: "Григорьева Наталья Сергеевна", department: "HR", position: "Рекрутер", email: "n.grigoreva@corp.kz", city: "Шымкент" },
    { tab: "10021", fullName: "Мукашев Бауыржан Серикович", department: "Производство", position: "Бригадир", email: "b.mukashev@corp.kz", city: "Караганда" },
    { tab: "10022", fullName: "Лебедева Алёна Викторовна", department: "Маркетинг", position: "SMM-специалист", email: "a.lebedeva@corp.kz", city: "Алматы" },
    { tab: "10023", fullName: "Касымов Нурлан Ержанович", department: "Отдел продаж", position: "Региональный директор", email: "n.kasymov@corp.kz", city: "Астана" },
    { tab: "10024", fullName: "Соколова Дарья Андреевна", department: "Финансы", position: "Аудитор", email: "d.sokolova@corp.kz", city: "Алматы" },
    { tab: "10025", fullName: "Ержанов Самат Кайратович", department: "Логистика", position: "Диспетчер", email: "s.erzhanov@corp.kz", city: "Атырау" },
    { tab: "10026", fullName: "Михайлова Вера Дмитриевна", department: "IT", position: "Аналитик данных", email: "v.mikhaylova@corp.kz", city: "Астана" },
    { tab: "10027", fullName: "Болатов Жанибек Талгатович", department: "Производство", position: "Электрик", email: "zh.bolatov@corp.kz", city: "Караганда" },
    { tab: "10028", fullName: "Орлова Ксения Романовна", department: "HR", position: "HR-директор", email: "k.orlova@corp.kz", city: "Астана" },
    { tab: "10029", fullName: "Сапаров Дамир Айбекович", department: "Отдел продаж", position: "Менеджер по продажам", email: "d.saparov@corp.kz", city: "Шымкент" },
    { tab: "10030", fullName: "Белова Анастасия Павловна", department: "Маркетинг", position: "Бренд-менеджер", email: "a.belova@corp.kz", city: "Алматы" },
  ];
})();
