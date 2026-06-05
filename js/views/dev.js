// Dev-панель: служебные переключатели для демонстрации свойств PRD.
(function () {
  const App = (window.App = window.App || {});
  const { el, toast } = App.util;

  App.views = App.views || {};
  App.views.dev = function () {
    const node = el(`
      <div class="narrow">
        <div class="page-head"><h1>Служебная панель</h1><p class="muted">Только для демо. В проде отсутствует.</p></div>

        <div class="card">
          <h3>Устойчивость к недоступности витрины (PRD §5)</h3>
          <p class="muted">Включите, чтобы увидеть, как участники отображаются с пометкой
          «данные временно недоступны», а страница не блокируется.</p>
          <label class="switch">
            <input type="checkbox" id="outage" ${App.bigdata.isOutage() ? "checked" : ""}>
            <span>Имитировать недоступность Big Data</span>
          </label>
        </div>

        <div class="card">
          <h3>Данные сайта (источник истины)</h3>
          <div class="actions">
            <button class="btn" id="seed">Загрузить демо-данные</button>
            <button class="btn danger" id="reset">Очистить базу</button>
          </div>
        </div>
      </div>`);

    node.querySelector("#outage").addEventListener("change", (e) => {
      App.bigdata.setOutage(e.target.checked);
      App.bigdata.clearCache();
      toast(e.target.checked ? "Витрина «недоступна»" : "Витрина доступна", "warn");
    });
    node.querySelector("#seed").addEventListener("click", () => {
      App.store.seedDemo();
      toast("Демо-данные загружены (если база была пуста)", "ok");
      App.shell.rerender();
    });
    node.querySelector("#reset").addEventListener("click", () => {
      if (!confirm("Очистить все мероприятия и зачисления?")) return;
      App.store.reset();
      toast("База очищена");
      App.shell.rerender();
    });

    return node;
  };
})();
