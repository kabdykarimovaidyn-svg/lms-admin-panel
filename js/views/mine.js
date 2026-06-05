// «Мои записи» (PRD §4.1 «Работник»: просмотр своих записей).
(function () {
  const App = (window.App = window.App || {});
  const { el, escapeHtml, fmtDate } = App.util;

  App.views = App.views || {};
  App.views.mine = function () {
    const session = App.sso.current();
    const mine = App.store.listEnrollmentsByTab(session.tab);

    const node = el(`
      <div>
        <div class="page-head"><h1>Мои записи</h1></div>
        <div id="mine-body"></div>
      </div>
    `);

    const body = node.querySelector("#mine-body");
    if (!mine.length) {
      body.appendChild(el(`<div class="empty">У вас пока нет записей. Загляните в каталог.</div>`));
      return node;
    }

    const rows = mine
      .map((en) => {
        const ev = App.store.getEvent(en.eventId);
        if (!ev) return "";
        return `
          <tr>
            <td><span class="badge dir-${escapeHtml(ev.direction)}">${escapeHtml(ev.direction)}</span></td>
            <td>${escapeHtml(App.refs.directionTitle(ev.direction))}</td>
            <td>${fmtDate(ev.date)}</td>
            <td>${escapeHtml(ev.city)}</td>
            <td>${escapeHtml(App.refs.formatTitle(ev.format))}</td>
            <td>${en.method === "self" ? "самозапись" : "список"}</td>
          </tr>`;
      })
      .join("");

    body.appendChild(el(`
      <div class="card">
        <table class="table">
          <thead><tr><th></th><th>Направление</th><th>Дата</th><th>Город</th><th>Формат</th><th>Способ записи</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `));

    return node;
  };
})();
