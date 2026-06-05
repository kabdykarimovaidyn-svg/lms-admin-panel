// Экран входа — имитация корпоративного SSO (PRD §4.1).
// Реальный провайдер вернул бы табельный номер и роль; здесь выбираем вручную.
(function () {
  const App = (window.App = window.App || {});
  const { el, escapeHtml } = App.util;

  App.views = App.views || {};
  App.views.login = function () {
    const emps = App.mockEmployees;
    const opts = emps
      .map((e) => `<option value="${e.tab}">${e.tab} — ${escapeHtml(e.fullName)}</option>`)
      .join("");

    const node = el(`
      <div class="login-wrap">
        <div class="card login-card">
          <h1>LMS Admin Panel</h1>
          <p class="muted">Демо-вход через корпоративный SSO (заглушка). В проде —
          SAML/OIDC с передачей табельного номера.</p>

          <label class="field">
            <span>Сотрудник (табельный номер из витрины)</span>
            <select id="login-tab">${opts}</select>
          </label>

          <label class="field">
            <span>Роль</span>
            <select id="login-role">
              <option value="worker">Работник</option>
              <option value="admin">Администратор</option>
            </select>
          </label>

          <button class="btn primary" id="login-btn">Войти</button>

          <div class="login-hint">
            <strong>Подсказка:</strong> войдите администратором, чтобы создавать
            мероприятия и видеть дашборд; работником — чтобы записаться через каталог.
          </div>
        </div>
      </div>
    `);

    node.querySelector("#login-btn").addEventListener("click", () => {
      const tab = node.querySelector("#login-tab").value;
      const role = node.querySelector("#login-role").value;
      App.sso.login(tab, role);
      App.router.go(role === "admin" ? "dashboard" : "catalog");
      App.shell.rerender();
    });

    return node;
  };
})();
