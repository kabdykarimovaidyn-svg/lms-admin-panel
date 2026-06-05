// Ручное создание и редактирование мероприятия (PRD §4.2, §4.1 «Администратор»).
(function () {
  const App = (window.App = window.App || {});
  const { el, escapeHtml, toast } = App.util;

  function form(ev) {
    const dirOpts = App.refs.directions
      .map((d) => `<option value="${d.code}" ${ev && ev.direction === d.code ? "selected" : ""}>${escapeHtml(d.code)} — ${escapeHtml(d.title)}</option>`)
      .join("");
    const cityOpts = App.refs.cities
      .map((c) => `<option value="${escapeHtml(c)}" ${ev && ev.city === c ? "selected" : ""}>${escapeHtml(c)}</option>`)
      .join("");
    const fmtOpts = App.refs.formats
      .map((f) => `<option value="${f.code}" ${ev && ev.format === f.code ? "selected" : ""}>${escapeHtml(f.title)}</option>`)
      .join("");

    return `
      <div class="grid two">
        <label class="field"><span>Направление *</span><select name="direction">${dirOpts}</select></label>
        <label class="field"><span>Дата *</span><input type="date" name="date" value="${escapeHtml(ev ? ev.date : "")}"></label>
        <label class="field"><span>Город *</span><select name="city">${cityOpts}</select></label>
        <label class="field"><span>Формат *</span><select name="format">${fmtOpts}</select></label>
        <label class="field"><span>Тренер</span><input type="text" name="trainer" value="${escapeHtml(ev ? ev.trainer : "")}"></label>
        <label class="field"><span>Адрес (для офлайна)</span><input type="text" name="address" value="${escapeHtml(ev ? ev.address : "")}"></label>
        <label class="field span2"><span>Ссылка на онлайн-обучение</span><input type="url" name="link" placeholder="https://…" value="${escapeHtml(ev ? ev.link : "")}"></label>
      </div>`;
  }

  function collect(node) {
    const get = (n) => node.querySelector(`[name="${n}"]`).value.trim();
    return {
      direction: get("direction"),
      date: get("date"),
      city: get("city"),
      format: get("format"),
      trainer: get("trainer"),
      address: get("address"),
      link: get("link"),
    };
  }

  function validate(data) {
    // Те же правила, что у CSV-валидатора — единый контракт (PRD §4.3.1).
    return App.csv.validateEvent(data);
  }

  App.views = App.views || {};

  App.views.create = function () {
    const node = el(`
      <div class="narrow">
        <div class="page-head"><h1>Создать мероприятие</h1><p class="muted">Ручное создание администратором.</p></div>
        <div class="card"><div id="f"></div>
          <div class="form-actions">
            <button class="btn" id="cancel">Отмена</button>
            <button class="btn primary" id="save">Создать</button>
          </div>
        </div>
      </div>`);
    node.querySelector("#f").innerHTML = form(null);
    node.querySelector("#cancel").addEventListener("click", () => App.router.go("events"));
    node.querySelector("#save").addEventListener("click", () => {
      const data = collect(node);
      const errs = validate(data);
      if (errs.length) return toast(errs[0], "warn");
      const ev = App.store.createEvent(data);
      toast("Мероприятие создано", "ok");
      App.router.go("detail", { id: ev.id });
      App.shell.rerender();
    });
    return node;
  };

  App.views.edit = function (params) {
    const ev = App.store.getEvent(params.id);
    if (!ev) return el(`<div class="empty">Мероприятие не найдено.</div>`);
    const node = el(`
      <div class="narrow">
        <div class="page-head"><h1>Редактирование мероприятия</h1></div>
        <div class="card"><div id="f"></div>
          <div class="form-actions">
            <button class="btn" id="cancel">Отмена</button>
            <button class="btn primary" id="save">Сохранить</button>
          </div>
        </div>
      </div>`);
    node.querySelector("#f").innerHTML = form(ev);
    node.querySelector("#cancel").addEventListener("click", () => App.router.go("detail", { id: ev.id }));
    node.querySelector("#save").addEventListener("click", () => {
      const data = collect(node);
      const errs = validate(data);
      if (errs.length) return toast(errs[0], "warn");
      App.store.updateEvent(ev.id, data);
      toast("Сохранено", "ok");
      App.router.go("detail", { id: ev.id });
      App.shell.rerender();
    });
    return node;
  };
})();
