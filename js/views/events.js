// Список мероприятий для администратора (PRD §4.1 «Администратор»).
(function () {
  const App = (window.App = window.App || {});
  const { el, escapeHtml, fmtDate, download, toCsvCell, toast } = App.util;

  App.views = App.views || {};
  App.views.events = function () {
    const events = App.store.listEvents();

    const node = el(`
      <div>
        <div class="page-head row">
          <div><h1>Мероприятия</h1><p class="muted">Создание, редактирование и зачисление.</p></div>
          <div class="actions">
            <button class="btn" id="dl-template">Скачать CSV-шаблон</button>
            <button class="btn" id="new-csv">Загрузить CSV</button>
            <button class="btn primary" id="new-manual">Создать вручную</button>
          </div>
        </div>
        <div class="card" id="events-table"></div>
      </div>
    `);

    const table = node.querySelector("#events-table");
    if (!events.length) {
      table.appendChild(el(`<div class="empty">Мероприятий ещё нет. Создайте первое.</div>`));
    } else {
      const rows = events
        .map((ev) => {
          const count = App.store.listEnrollments(ev.id).length;
          return `
            <tr>
              <td><span class="badge dir-${escapeHtml(ev.direction)}">${escapeHtml(ev.direction)}</span></td>
              <td>${fmtDate(ev.date)}</td>
              <td>${escapeHtml(ev.city)}</td>
              <td>${escapeHtml(App.refs.formatTitle(ev.format))}</td>
              <td>${escapeHtml(ev.trainer || "—")}</td>
              <td class="num">${count}</td>
              <td class="row-actions">
                <button class="btn sm" data-act="open" data-id="${ev.id}">Участники</button>
                <button class="btn sm" data-act="edit" data-id="${ev.id}">Изменить</button>
                <button class="btn sm danger" data-act="del" data-id="${ev.id}">Удалить</button>
              </td>
            </tr>`;
        })
        .join("");
      table.appendChild(el(`
        <table class="table">
          <thead><tr><th></th><th>Дата</th><th>Город</th><th>Формат</th><th>Тренер</th><th class="num">Участники</th><th></th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `));
    }

    node.querySelector("#dl-template").addEventListener("click", () =>
      download("event_template.csv", App.csv.template(), "text/csv")
    );
    node.querySelector("#new-csv").addEventListener("click", () => App.router.go("csv"));
    node.querySelector("#new-manual").addEventListener("click", () => App.router.go("create"));

    table.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.act === "open") App.router.go("detail", { id });
      else if (btn.dataset.act === "edit") App.router.go("edit", { id });
      else if (btn.dataset.act === "del") {
        if (confirm("Удалить мероприятие и все его зачисления?")) {
          App.store.deleteEvent(id);
          toast("Мероприятие удалено");
          App.shell.rerender();
        }
      }
    });

    return node;
  };
})();
