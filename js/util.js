// Небольшие утилиты: безопасный DOM, форматирование, скачивание файлов.
(function () {
  const App = (window.App = window.App || {});

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function download(filename, text, mime) {
    const blob = new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  function toCsvCell(v) {
    const s = String(v == null ? "" : v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function toast(msg, kind) {
    const host = document.getElementById("toasts");
    if (!host) return alert(msg);
    const t = el(`<div class="toast ${kind || ""}">${escapeHtml(msg)}</div>`);
    host.appendChild(t);
    setTimeout(() => t.classList.add("show"), 10);
    setTimeout(() => {
      t.classList.remove("show");
      setTimeout(() => t.remove(), 300);
    }, 3200);
  }

  function fmtDate(s) {
    if (!s) return "—";
    const d = new Date(s + (s.length === 10 ? "T00:00:00" : ""));
    if (isNaN(d)) return s;
    return d.toLocaleDateString("ru-RU", { day: "2-digit", month: "long", year: "numeric" });
  }

  function monthKey(dateStr) {
    return (dateStr || "").slice(0, 7); // ГГГГ-ММ
  }

  function monthLabel(key) {
    const [y, m] = key.split("-");
    const names = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
    return `${names[Number(m) - 1] || m} ${y}`;
  }

  App.util = { escapeHtml, el, download, toCsvCell, toast, fmtDate, monthKey, monthLabel };
})();
