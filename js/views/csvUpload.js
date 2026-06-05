// Загрузка мероприятия из CSV (PRD §2.2, §4.3): два этапа проверки + предпросмотр.
// Мероприятие создаётся ТОЛЬКО после подтверждения корректного предпросмотра.
(function () {
  const App = (window.App = window.App || {});
  const { el, escapeHtml, fmtDate, download, toast } = App.util;

  App.views = App.views || {};
  App.views.csv = function () {
    const node = el(`
      <div class="narrow">
        <div class="page-head row">
          <div><h1>Загрузка мероприятия из CSV</h1>
          <p class="muted">CSV — способ ввода, не хранилище. Данные попадут в базу только после подтверждения.</p></div>
          <button class="btn" id="tmpl">Скачать шаблон</button>
        </div>

        <div class="card drop" id="drop">
          <input type="file" id="file" accept=".csv,text/csv" hidden>
          <p><strong>Перетащите CSV-файл сюда</strong> или <button class="btn sm" id="pick">выберите файл</button></p>
          <p class="muted">Формат: детали мероприятия (key,value) + табельные номера после строки <code>tab_number</code>.</p>
        </div>

        <div id="preview"></div>
      </div>`);

    const fileInput = node.querySelector("#file");
    const drop = node.querySelector("#drop");
    const preview = node.querySelector("#preview");

    node.querySelector("#tmpl").addEventListener("click", () =>
      download("event_template.csv", App.csv.template(), "text/csv")
    );
    node.querySelector("#pick").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      if (fileInput.files[0]) readFile(fileInput.files[0]);
    });
    ["dragover", "dragenter"].forEach((ev) =>
      drop.addEventListener(ev, (e) => {
        e.preventDefault();
        drop.classList.add("over");
      })
    );
    ["dragleave", "drop"].forEach((ev) =>
      drop.addEventListener(ev, (e) => {
        e.preventDefault();
        drop.classList.remove("over");
      })
    );
    drop.addEventListener("drop", (e) => {
      const f = e.dataTransfer.files[0];
      if (f) readFile(f);
    });

    function readFile(file) {
      const reader = new FileReader();
      reader.onload = () => renderPreview(String(reader.result || ""));
      reader.readAsText(file, "utf-8");
    }

    function renderPreview(text) {
      const { fields, tabs } = App.csv.parse(text);
      const eventErrors = App.csv.validateEvent(fields); // этап 1
      const { recognized, problems } = App.csv.validateParticipants(tabs); // этап 2

      const eventBlock = eventErrors.length
        ? `<div class="alert error">
             <strong>Детали мероприятия: ошибки (${eventErrors.length})</strong>
             <ul>${eventErrors.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}</ul>
           </div>`
        : `<div class="alert ok"><strong>Детали мероприятия корректны</strong>
             <dl class="kv inline">
               <div><dt>Направление</dt><dd>${escapeHtml(fields.direction)}</dd></div>
               <div><dt>Дата</dt><dd>${fmtDate(fields.date)}</dd></div>
               <div><dt>Город</dt><dd>${escapeHtml(fields.city)}</dd></div>
               <div><dt>Формат</dt><dd>${escapeHtml(App.refs.formatTitle(fields.format))}</dd></div>
               <div><dt>Тренер</dt><dd>${escapeHtml(fields.trainer || "—")}</dd></div>
             </dl>
           </div>`;

      const recRows = recognized
        .map((r) => `<tr><td class="num">${r.row}</td><td>${escapeHtml(r.tab)}</td><td>${escapeHtml(r.employee.fullName)}</td><td>${escapeHtml(r.employee.department)}</td><td>${escapeHtml(r.employee.position)}</td></tr>`)
        .join("");
      const probRows = problems
        .map((p) => `<tr><td class="num">${p.row}</td><td>${escapeHtml(p.tab)}</td><td class="err">${escapeHtml(p.reason)}</td></tr>`)
        .join("");

      const canConfirm = eventErrors.length === 0 && recognized.length > 0;

      preview.innerHTML = "";
      preview.appendChild(el(`
        <div class="card preview-card">
          ${eventBlock}

          <div class="grid two preview-tables">
            <div>
              <h3>Распознанные участники <span class="pill ok">${recognized.length}</span></h3>
              ${recognized.length ? `<table class="table compact"><thead><tr><th class="num">#</th><th>Табельный</th><th>ФИО</th><th>Подразделение</th><th>Должность</th></tr></thead><tbody>${recRows}</tbody></table>` : `<div class="empty sm">Нет распознанных номеров.</div>`}
            </div>
            <div>
              <h3>Проблемные строки <span class="pill ${problems.length ? "warn" : "ok"}">${problems.length}</span></h3>
              ${problems.length ? `<table class="table compact"><thead><tr><th class="num">#</th><th>Табельный</th><th>Причина</th></tr></thead><tbody>${probRows}</tbody></table>` : `<div class="empty sm">Все номера распознаны.</div>`}
            </div>
          </div>

          <div class="form-actions">
            <span class="muted">${canConfirm ? `Будет создано мероприятие и зачислено ${recognized.length} участник(ов). Проблемные строки пропускаются.` : "Исправьте ошибки в файле и загрузите снова."}</span>
            <button class="btn primary" id="confirm" ${canConfirm ? "" : "disabled"}>Создать мероприятие</button>
          </div>
        </div>
      `));

      const confirmBtn = preview.querySelector("#confirm");
      if (confirmBtn && canConfirm) {
        confirmBtn.addEventListener("click", () => {
          const ev = App.store.createEvent(fields); // в БД сайта (источник истины)
          let added = 0;
          recognized.forEach((r) => {
            const res = App.store.enroll(ev.id, r.tab, "list"); // способ записи = список
            if (res.ok) added++;
          });
          toast(`Создано мероприятие, зачислено ${added} участник(ов)`, "ok");
          App.router.go("detail", { id: ev.id });
          App.shell.rerender();
        });
      }
    }

    return node;
  };
})();
