// Карточка мероприятия с участниками (PRD §2.4, §4.4, §5, §6).
// ФИО/подразделение НЕ хранятся в БД — подтягиваются из витрины при отображении.
(function () {
  const App = (window.App = window.App || {});
  const { el, escapeHtml, fmtDate, download, toCsvCell, toast } = App.util;

  App.views = App.views || {};
  App.views.detail = function (params) {
    const ev = App.store.getEvent(params.id);
    if (!ev) return el(`<div class="empty">Мероприятие не найдено.</div>`);

    const enrollments = App.store.listEnrollments(ev.id);

    const node = el(`
      <div>
        <div class="page-head row">
          <div>
            <button class="btn sm ghost" id="back">← К списку</button>
            <h1>${escapeHtml(App.refs.directionTitle(ev.direction))}</h1>
            <p class="muted">${fmtDate(ev.date)} · ${escapeHtml(ev.city)} · ${escapeHtml(App.refs.formatTitle(ev.format))}${ev.trainer ? " · " + escapeHtml(ev.trainer) : ""}</p>
          </div>
          <div class="actions">
            <button class="btn" id="edit">Изменить</button>
            <button class="btn" id="export">Экспорт CSV</button>
            <button class="btn" id="lms">Выгрузить в LMS</button>
          </div>
        </div>

        <div class="card add-row">
          <strong>Добавить участника</strong>
          <div class="inline-form">
            <input type="text" id="add-tab" placeholder="Табельный номер" inputmode="numeric">
            <button class="btn primary" id="add-btn">Зачислить (списком)</button>
          </div>
          <p class="muted sm">Дубли блокируются. Самозапись сотрудники делают через каталог.</p>
        </div>

        <div class="card">
          <div class="table-head"><strong>Участники</strong> <span class="pill">${enrollments.length}</span></div>
          <div id="part-table"></div>
        </div>
      </div>`);

    function renderParticipants() {
      const list = App.store.listEnrollments(ev.id);
      const host = node.querySelector("#part-table");
      if (!list.length) {
        host.innerHTML = `<div class="empty sm">Пока никто не зачислен.</div>`;
        return;
      }
      const rows = list
        .map((en) => {
          const d = App.bigdata.display(en.tab); // подтяжка из витрины (§2.4/§5)
          const cls = d.available ? "" : "unavail";
          const note = d.note ? `<span class="tag">${escapeHtml(d.note)}</span>` : "";
          return `
            <tr class="${cls}">
              <td>${escapeHtml(en.tab)}</td>
              <td>${escapeHtml(d.fullName)} ${note}</td>
              <td>${escapeHtml(d.department)}</td>
              <td>${escapeHtml(d.position)}</td>
              <td>${en.method === "self" ? "самозапись" : "список"}</td>
              <td class="row-actions"><button class="btn sm danger" data-tab="${escapeHtml(en.tab)}">Убрать</button></td>
            </tr>`;
        })
        .join("");
      host.innerHTML = `
        <table class="table">
          <thead><tr><th>Табельный</th><th>ФИО</th><th>Подразделение</th><th>Должность</th><th>Способ</th><th></th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`;
      host.querySelectorAll("button[data-tab]").forEach((b) =>
        b.addEventListener("click", () => {
          App.store.unenroll(ev.id, b.dataset.tab);
          renderParticipants();
          toast("Участник удалён");
        })
      );
    }

    node.querySelector("#back").addEventListener("click", () => App.router.go("events"));
    node.querySelector("#edit").addEventListener("click", () => App.router.go("edit", { id: ev.id }));

    node.querySelector("#add-btn").addEventListener("click", () => {
      const tab = node.querySelector("#add-tab").value.trim();
      if (!tab) return;
      const look = App.bigdata.lookup(tab);
      if (look.status === "not_found")
        return toast("Номер не найден в витрине — проверьте табельный номер", "warn");
      const r = App.store.enroll(ev.id, tab, "list");
      if (!r.ok) return toast("Этот сотрудник уже зачислен", "warn");
      node.querySelector("#add-tab").value = "";
      renderParticipants();
      toast("Зачислен", "ok");
    });

    node.querySelector("#export").addEventListener("click", () => {
      const list = App.store.listEnrollments(ev.id);
      const header = ["tab_number", "fio", "department", "position", "method"];
      const lines = [header.join(",")];
      list.forEach((en) => {
        const d = App.bigdata.display(en.tab);
        lines.push([en.tab, d.fullName, d.department, d.position, en.method].map(toCsvCell).join(","));
      });
      download(`event_${ev.id}_participants.csv`, lines.join("\n"), "text/csv");
    });

    node.querySelector("#lms").addEventListener("click", () => {
      const payload = App.lms.buildExport(ev, App.store.listEnrollments(ev.id));
      const res = App.lms.push(payload);
      toast(`Выгрузка в LMS (мок): принято ${res.accepted} зачислений. Папка: ${payload.folder}`, "ok");
    });

    renderParticipants();
    return node;
  };
})();
