// Дашборд (PRD §4.5). Строится НАПРЯМУЮ из БД сайта — без выгрузок и парсинга
// имён курсов: данные изначально структурированы по полям мероприятия.
// Дата берётся из поля мероприятия, а не из имени курса.
(function () {
  const App = (window.App = window.App || {});
  const { el, escapeHtml, monthKey, monthLabel } = App.util;

  function groupCount(enrollments, keyFn) {
    const m = new Map();
    enrollments.forEach((en) => {
      const ev = App.store.getEvent(en.eventId);
      if (!ev) return;
      const k = keyFn(ev, en);
      m.set(k, (m.get(k) || 0) + 1);
    });
    return m;
  }

  // Горизонтальные бары на чистом CSS — без внешних библиотек.
  function barChart(map, opts) {
    opts = opts || {};
    let entries = [...map.entries()];
    if (opts.sortByKey) entries.sort((a, b) => a[0].localeCompare(b[0]));
    else entries.sort((a, b) => b[1] - a[1]);
    const max = entries.reduce((mx, [, v]) => Math.max(mx, v), 0) || 1;
    const rows = entries
      .map(([k, v]) => {
        const label = opts.labelFn ? opts.labelFn(k) : k;
        const pct = Math.round((v / max) * 100);
        return `
          <div class="bar-row">
            <div class="bar-label" title="${escapeHtml(label)}">${escapeHtml(label)}</div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
            <div class="bar-val">${v}</div>
          </div>`;
      })
      .join("");
    return `<div class="barchart">${rows || '<div class="empty sm">Нет данных</div>'}</div>`;
  }

  function donut(selfPct) {
    const deg = Math.round(selfPct * 3.6);
    return `
      <div class="donut" style="--deg:${deg}deg">
        <div class="donut-hole"><span>${selfPct}%</span><small>самозапись</small></div>
      </div>`;
  }

  App.views = App.views || {};
  App.views.dashboard = function () {
    const enr = App.store.allEnrollments();
    const events = App.store.listEvents();

    const total = enr.length;
    const selfCount = enr.filter((e) => e.method === "self").length;
    const selfPct = total ? Math.round((selfCount / total) * 100) : 0;

    const byMonth = groupCount(enr, (ev) => monthKey(ev.date));
    const byDir = groupCount(enr, (ev) => ev.direction);
    const byCity = groupCount(enr, (ev) => ev.city);
    const byFormat = groupCount(enr, (ev) => App.refs.formatTitle(ev.format));

    const node = el(`
      <div>
        <div class="page-head"><h1>Дашборд</h1><p class="muted">Строится из базы сайта — единого источника истины.</p></div>

        <div class="grid kpis">
          <div class="card kpi"><div class="kpi-num">${total}</div><div class="kpi-lbl">Зачислений всего</div></div>
          <div class="card kpi"><div class="kpi-num">${events.length}</div><div class="kpi-lbl">Мероприятий</div></div>
          <div class="card kpi"><div class="kpi-num">${selfCount}</div><div class="kpi-lbl">Самозаписей</div></div>
          <div class="card kpi"><div class="kpi-num">${App.refs.directions.length}</div><div class="kpi-lbl">Направлений</div></div>
        </div>

        <div class="grid two">
          <div class="card"><h3>Обучено по месяцам</h3>${barChart(byMonth, { sortByKey: true, labelFn: monthLabel })}</div>
          <div class="card"><h3>По направлениям</h3>${barChart(byDir)}</div>
          <div class="card"><h3>По городам</h3>${barChart(byCity)}</div>
          <div class="card"><h3>По формату</h3>${barChart(byFormat)}</div>
          <div class="card center"><h3>Доля самозаписей</h3>${donut(selfPct)}</div>
        </div>
      </div>`);

    return node;
  };
})();
