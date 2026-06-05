// Адаптер корпоративного входа SSO (PRD §4.1, Фаза 1).
// На статическом хостинге настоящий SAML/OIDC невозможен — это ЗАГЛУШКА:
// пользователь выбирает «кем войти». В проде заменяется на реальный провайдер,
// который обязан передавать ТАБЕЛЬНЫЙ НОМЕР вошедшего (ключ связки с Big Data).
(function () {
  const App = (window.App = window.App || {});
  const KEY = "lms_admin_session_v1";

  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  const SSO = {
    // session: { tab, role: 'admin'|'worker' }. Имя НЕ хранится — берётся из Big Data.
    current() {
      return read();
    },
    isAuthenticated() {
      return !!read();
    },
    hasRole(role) {
      const s = read();
      return !!s && s.role === role;
    },
    isAdmin() {
      return this.hasRole("admin");
    },
    // Имитация ответа провайдера: «вход выполнен, вот табельный номер и роль».
    login(tab, role) {
      const session = { tab: String(tab), role };
      localStorage.setItem(KEY, JSON.stringify(session));
      return session;
    },
    logout() {
      localStorage.removeItem(KEY);
    },
  };

  App.sso = SSO;
})();
