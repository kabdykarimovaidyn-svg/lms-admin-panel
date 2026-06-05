// Каталог мероприятий (PRD §4.1 «Работник»): просмотр + самозапись.
(function () {
  const App = (window.App = window.App || {});
  const { el, escapeHtml, fmtDate, toast } = App.util;

  App.views = App.views || {};
  App.views.catalog = function () {
    const session = App.sso.current();
    const events = App.store.listEvents();

    const node = el(`
      <div>
        <div class="page-head">
          <h1>Каталог мероприятий</h1>
          <p class="muted">Записывайтесь сами — ваши данные подтянутся из витрины по табельному номеру.</p>
        </div>
        <div class="grid cards" id="cat-grid"></div>
      </div>
    `);

    const grid = node.querySelector("#cat-grid");
    if (!events.length) {
      grid.appendChild(el(`<div class="empty">Пока нет мероприятий.</div>`));
      return node;
    }

    events.forEach((ev) => {
      const count = App.store.listEnrollments(ev.id).length;
      const enrolled = App.store.isEnrolled(ev.id, session.tab);
      const card = el(`
        <div class="card event-card">
          <div class="badge dir-${escapeHtml(ev.direction)}">${escapeHtml(ev.direction)}</div>
          <h3>${escapeHtml(App.refs.directionTitle(ev.direction))}</h3>
          <dl class="kv">
            <div><dt>Дата</dt><dd>${fmtDate(ev.date)}</dd></div>
            <div><dt>Город</dt><dd>${escapeHtml(ev.city)}</dd></div>
            <div><dt>Формат</dt><dd>${escapeHtml(App.refs.formatTitle(ev.format))}</dd></div>
            <div><dt>Тренер</dt><dd>${escapeHtml(ev.trainer || "—")}</dd></div>
          </dl>
          ${ev.format === "online" && ev.link ? `<a class="link" href="${escapeHtml(ev.link)}" target="_blank" rel="noopener">Ссылка на онлайн-обучение</a>` : ""}
          <div class="event-card-foot">
            <span class="muted">${count} записан${count % 10 === 1 && count % 100 !== 11 ? "" : "о"}</span>
            <button class="btn ${enrolled ? "" : "primary"}" data-act="${enrolled ? "leave" : "join"}" data-id="${ev.id}">
              ${enrolled ? "Отписаться" : "Записаться"}
            </button>
          </div>
        </div>
      `);
      grid.appendChild(card);
    });

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.act === "join") {
        const r = App.store.enroll(id, session.tab, "self"); // фиксируем способ = самозапись
        if (r.ok) toast("Вы записаны на мероприятие", "ok");
        else toast("Вы уже записаны на это мероприятие", "warn");
      } else {
        App.store.unenroll(id, session.tab);
        toast("Запись отменена");
      }
      App.shell.rerender();
    });

    return node;
  };
})();
