// Оболочка приложения: роутер, навигация, контроль доступа по ролям (PRD §4.1).
(function () {
  const App = (window.App = window.App || {});

  // --- Простой роутер на хэше ---
  const Router = {
    current: { name: "catalog", params: {} },
    go(name, params) {
      this.current = { name, params: params || {} };
      const q = params && params.id ? `/${encodeURIComponent(params.id)}` : "";
      location.hash = `#${name}${q}`;
      Shell.render();
    },
    parse() {
      const raw = (location.hash || "#catalog").slice(1);
      const [name, id] = raw.split("/");
      return { name: name || "catalog", params: id ? { id: decodeURIComponent(id) } : {} };
    },
  };
  App.router = Router;

  // Какие экраны доступны какой роли.
  const ADMIN_ONLY = new Set(["dashboard", "events", "create", "edit", "detail", "csv", "dev"]);
  const WORKER_OK = new Set(["catalog", "mine"]);

  const NAV = {
    admin: [
      ["dashboard", "Дашборд"],
      ["events", "Мероприятия"],
      ["catalog", "Каталог"],
      ["mine", "Мои записи"],
      ["dev", "Служебная"],
    ],
    worker: [
      ["catalog", "Каталог"],
      ["mine", "Мои записи"],
    ],
  };

  const Shell = {
    rerender() {
      this.render();
    },
    render() {
      const root = document.getElementById("app");
      const session = App.sso.current();

      // Не вошли — экран логина.
      if (!session) {
        root.innerHTML = "";
        root.appendChild(App.views.login());
        return;
      }

      let { name, params } = Router.parse();

      // Контроль доступа: работник не попадёт на админские экраны.
      const isAdmin = session.role === "admin";
      const allowed = isAdmin ? new Set([...ADMIN_ONLY, ...WORKER_OK]) : WORKER_OK;
      if (!allowed.has(name)) {
        name = isAdmin ? "dashboard" : "catalog";
        params = {};
      }

      const viewFn = App.views[name] || App.views.catalog;
      const me = App.bigdata.display(session.tab);

      root.innerHTML = "";
      root.appendChild(
        App.util.el(`
        <div class="layout">
          <aside class="sidebar">
            <div class="brand">LMS <span>Admin</span></div>
            <nav class="nav">
              ${NAV[session.role]
                .map(
                  ([k, label]) =>
                    `<a href="#${k}" class="nav-link ${k === name ? "active" : ""}" data-nav="${k}">${label}</a>`
                )
                .join("")}
            </nav>
            <div class="who">
              <div class="who-name">${App.util.escapeHtml(me.available ? me.fullName : session.tab)}</div>
              <div class="who-role">${isAdmin ? "Администратор" : "Работник"} · таб. ${App.util.escapeHtml(session.tab)}</div>
              <button class="btn sm ghost" id="logout">Выйти</button>
            </div>
          </aside>
          <main class="content" id="view"></main>
        </div>
      `)
      );

      const view = root.querySelector("#view");
      view.appendChild(viewFn(params));

      root.querySelectorAll("[data-nav]").forEach((a) =>
        a.addEventListener("click", (e) => {
          e.preventDefault();
          Router.go(a.dataset.nav);
        })
      );
      root.querySelector("#logout").addEventListener("click", () => {
        App.sso.logout();
        location.hash = "";
        Shell.render();
      });
    },
  };
  App.shell = Shell;

  // Старт.
  window.addEventListener("hashchange", () => {
    if (App.sso.current()) Shell.render();
  });

  document.addEventListener("DOMContentLoaded", () => {
    App.store.seedDemo(); // наполняем демо-данными при первом запуске
    Shell.render();
  });
})();
