const auditData = window.hinAuditData;
let currentLang = localStorage.getItem("hinLang") || localStorage.getItem("hinAuditLang") || localStorage.getItem("hinInventoryLang") || "zh";

const els = {
  search: document.getElementById("searchInput"),
  state: document.getElementById("stateFilter"),
  category: document.getElementById("categoryFilter"),
  uncheckedOnly: document.getElementById("uncheckedOnly"),
  clearManualChecks: document.getElementById("clearManualChecks"),
  exportManual: document.getElementById("exportManual"),
  importManual: document.getElementById("importManual"),
  caseCount: document.getElementById("caseCount"),
  linkCount: document.getElementById("linkCount"),
  reviewCount: document.getElementById("reviewCount"),
  checkedCount: document.getElementById("checkedCount"),
  resultTitle: document.getElementById("resultTitle"),
  resultMeta: document.getElementById("resultMeta"),
  list: document.getElementById("caseList"),
  langZh: document.getElementById("langZh"),
  langEn: document.getElementById("langEn")
};

const i18n = {
  zh: {
    title: "HIN 核查清单",
    backMap: "返回地图",
    search: "搜索",
    searchPlaceholder: "州、城市、URL、标题、备注关键词",
    state: "州",
    category: "链接类别",
    uncheckedOnly: "只看未核查",
    all: "全部",
    official: "官网",
    report: "报告",
    dashboard: "仪表盘",
    gis: "GIS",
    cases: "案例",
    links: "链接",
    needsReview: "需复核",
    checked: "已核查",
    import: "导入记录",
    export: "导出记录",
    clear: "清除标记",
    allCases: "全部案例",
    filtered: "筛选结果",
    generated: (date, links, review) => `生成：${date} | 自动核查 ${links} 个链接，${review} 个需复核`,
    noResult: "没有符合当前筛选条件的案例。",
    reviewed: "已核查",
    markReviewed: "标记核查",
    open: "打开",
    details: "详情",
    note: "备注",
    addLink: "新增链接",
    url: "URL",
    linkTitle: "标题",
    description: "说明",
    delete: "删除",
    manualAdded: "人工新增",
    noStatus: "无状态",
    confirmed: "Confirmed",
    likely: "Likely ok",
    review: "Needs review"
  },
  en: {
    title: "HIN Review Checklist",
    backMap: "Back to Map",
    search: "Search",
    searchPlaceholder: "State, city, URL, title, or note keyword",
    state: "State",
    category: "Link Type",
    uncheckedOnly: "Unchecked only",
    all: "All",
    official: "Website",
    report: "Report",
    dashboard: "Dashboard",
    gis: "GIS",
    cases: "Cases",
    links: "Links",
    needsReview: "Needs review",
    checked: "Reviewed",
    import: "Import",
    export: "Export",
    clear: "Clear marks",
    allCases: "All Cases",
    filtered: "Filtered Results",
    generated: (date, links, review) => `Generated: ${date} | ${links} links checked automatically, ${review} need review`,
    noResult: "No cases match the current filters.",
    reviewed: "Reviewed",
    markReviewed: "Mark reviewed",
    open: "Open",
    details: "Details",
    note: "Note",
    addLink: "Add link",
    url: "URL",
    linkTitle: "Title",
    description: "Description",
    delete: "Delete",
    manualAdded: "Manual",
    noStatus: "No status",
    confirmed: "Confirmed",
    likely: "Likely ok",
    review: "Needs review"
  }
};

const verdictClass = {
  Confirmed: "confirmed",
  "Likely ok": "likely",
  "Needs review": "review",
  Manual: "manual"
};

const defaultReviewedUrls = new Set(window.hinManualReviewedUrls || []);

function tr(key, ...args) {
  const value = i18n[currentLang][key] ?? i18n.zh[key] ?? key;
  return typeof value === "function" ? value(...args) : value;
}

function categoryLabel(category) {
  return tr(category);
}

function storageKey(url) {
  return `hin-audit-checked:${url}`;
}

function caseKey(item) {
  return `${item.state}|${item.place}`;
}

function manualKey(kind, id) {
  return `hin-audit-${kind}:${id}`;
}

function getManualJson(kind, id, fallback) {
  try {
    return JSON.parse(localStorage.getItem(manualKey(kind, id)) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function setManualJson(kind, id, value) {
  localStorage.setItem(manualKey(kind, id), JSON.stringify(value));
}

function getManualText(kind, id) {
  return localStorage.getItem(manualKey(kind, id)) || "";
}

function setManualText(kind, id, value) {
  if (value.trim()) localStorage.setItem(manualKey(kind, id), value);
  else localStorage.removeItem(manualKey(kind, id));
}

function isChecked(url) {
  return defaultReviewedUrls.has(url) || localStorage.getItem(storageKey(url)) === "1";
}

function setChecked(url, checked) {
  if (checked) localStorage.setItem(storageKey(url), "1");
  else localStorage.removeItem(storageKey(url));
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function applyLanguage() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = tr(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = tr(node.dataset.i18nPlaceholder);
  });
  els.langZh.classList.toggle("active", currentLang === "zh");
  els.langEn.classList.toggle("active", currentLang === "en");
  populateStateFilter();
}

function caseSearchText(item) {
  const key = caseKey(item);
  const manualLinks = getManualJson("links", key, []);
  return [
    item.state,
    item.place,
    item.method,
    item.gis,
    item.verdict,
    getManualText("case-note", key),
    ...item.notes,
    ...manualLinks.flatMap((link) => [link.category, link.title, link.url, link.note]),
    ...item.linkAudits.flatMap((link) => [
      link.category,
      link.label,
      link.url,
      link.title,
      link.evidence,
      getManualText("link-note", link.url),
      ...link.issues
    ])
  ].join(" ").toLowerCase();
}

function relevantLinks(item) {
  const category = els.category.value;
  const key = caseKey(item);
  const manualLinks = getManualJson("links", key, []).map((link, index) => ({
    state: item.state,
    place: item.place,
    manualCaseKey: key,
    manualIndex: index,
    category: link.category,
    label: tr("manualAdded"),
    url: link.url,
    title: link.title || link.url,
    evidence: link.note || "",
    issues: [],
    confidence: "Manual",
    verdict: "Manual",
    httpStatus: null
  }));
  return [...item.linkAudits, ...manualLinks].filter((link) => category === "all" || link.category === category);
}

function hasUncheckedVisibleLink(item) {
  return relevantLinks(item).some((link) => !isChecked(link.url));
}

function filteredCases() {
  const search = els.search.value.trim().toLowerCase();
  const state = els.state.value;
  return auditData.cases
    .filter((item) => state === "all" || item.state === state)
    .filter((item) => !search || caseSearchText(item).includes(search))
    .filter((item) => !els.uncheckedOnly.checked || hasUncheckedVisibleLink(item))
    .map((item) => ({ ...item, visibleLinks: relevantLinks(item) }))
    .filter((item) => item.visibleLinks.length > 0)
    .sort((a, b) => a.state.localeCompare(b.state) || a.place.localeCompare(b.place));
}

function populateStateFilter() {
  const selected = els.state.value || "all";
  const states = [...new Set(auditData.cases.map((item) => item.state))].sort();
  els.state.innerHTML = `<option value="all">${tr("all")}</option>${states.map((state) => `<option value="${state}">${state}</option>`).join("")}`;
  els.state.value = states.includes(selected) ? selected : "all";
}

function renderSummary(cases) {
  const links = cases.flatMap((item) => item.visibleLinks);
  const checked = links.filter((link) => isChecked(link.url)).length;
  const hasFilter = els.search.value.trim() || els.state.value !== "all" || els.category.value !== "all" || els.uncheckedOnly.checked;
  els.caseCount.textContent = cases.length;
  els.linkCount.textContent = links.length;
  els.reviewCount.textContent = links.filter((link) => link.verdict === "Needs review").length;
  els.checkedCount.textContent = checked;
  els.resultTitle.textContent = hasFilter ? tr("filtered") : tr("allCases");
  els.resultMeta.textContent = tr(
    "generated",
    new Date(auditData.summary.generatedAt).toLocaleString(),
    auditData.summary.linkCount,
    auditData.summary.reviewLinks
  );
}

function renderCategoryCounts(item) {
  return ["official", "report", "dashboard", "gis"]
    .map((category) => {
      const count = item.categoryCounts?.[category] || 0;
      return `<span class="resource-count ${category}">${categoryLabel(category)} ${count}</span>`;
    })
    .join("");
}

function renderIssues(link) {
  const parts = [];
  if (link.httpStatus) parts.push(`HTTP ${link.httpStatus}`);
  if (link.confidence) parts.push(link.confidence);
  if (link.evidence) parts.push(link.evidence);
  if (link.issues?.length) parts.push(link.issues.join("; "));
  const note = getManualText("link-note", link.url);
  return `
    <details class="link-details">
      <summary>${tr("details")}</summary>
      <p>${escapeHtml(parts.join(" | ") || tr("noStatus"))}</p>
      <label class="manual-note compact-note">
        <span>${tr("note")}</span>
        <textarea data-link-note="${escapeHtml(link.url)}">${escapeHtml(note)}</textarea>
      </label>
    </details>`;
}

function renderLink(link) {
  const checked = isChecked(link.url);
  const title = link.title || link.label || link.url;
  const removeManual = link.verdict === "Manual"
    ? `<button class="button small" type="button" data-remove-manual="${escapeHtml(link.manualCaseKey)}" data-manual-index="${link.manualIndex}">${tr("delete")}</button>`
    : "";
  return `
    <article class="link-row ${link.category}">
      <span class="link-kind">${categoryLabel(link.category)}</span>
      <a class="link-title" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(title)}</a>
      <div class="link-actions">
        <span class="badge ${verdictClass[link.verdict]}">${escapeHtml(link.verdict === "Manual" ? tr("manualAdded") : link.verdict)}</span>
        <a class="button small" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${tr("open")}</a>
        <button class="button small ${checked ? "checked" : ""}" type="button" data-check-url="${escapeHtml(link.url)}">${checked ? tr("reviewed") : tr("markReviewed")}</button>
        ${removeManual}
      </div>
      ${renderIssues(link)}
    </article>`;
}

function renderManualAddForm(item) {
  const key = caseKey(item);
  return `
    <details class="add-link-details">
      <summary>${tr("addLink")}</summary>
      <form class="add-link-form" data-add-link="${escapeHtml(key)}">
        <label>
          <span>${tr("category")}</span>
          <select name="category">
            <option value="official">${tr("official")}</option>
            <option value="report">${tr("report")}</option>
            <option value="dashboard">${tr("dashboard")}</option>
            <option value="gis">${tr("gis")}</option>
          </select>
        </label>
        <label>
          <span>${tr("url")}</span>
          <input name="url" type="url" placeholder="https://..." required />
        </label>
        <label>
          <span>${tr("linkTitle")}</span>
          <input name="title" type="text" />
        </label>
        <label>
          <span>${tr("description")}</span>
          <input name="note" type="text" />
        </label>
        <button class="button primary" type="submit">${tr("addLink")}</button>
      </form>
    </details>`;
}

function renderCase(item) {
  const key = caseKey(item);
  const caseNote = getManualText("case-note", key);
  return `
    <article class="case-card">
      <div class="case-top">
        <div>
          <h3>${escapeHtml(item.place)}</h3>
          <p class="case-meta">${escapeHtml(item.state)} | PDF ${escapeHtml(item.method)} | GIS ${escapeHtml(item.gis)}</p>
        </div>
        <div class="resource-counts">${renderCategoryCounts(item)}</div>
      </div>
      <div class="link-table">${item.visibleLinks.map(renderLink).join("")}</div>
      <details class="case-note-details">
        <summary>${tr("note")}</summary>
        <textarea data-case-note="${escapeHtml(key)}">${escapeHtml(caseNote)}</textarea>
      </details>
      ${renderManualAddForm(item)}
    </article>`;
}

function render() {
  const cases = filteredCases();
  renderSummary(cases);
  els.list.innerHTML = cases.length ? cases.map(renderCase).join("") : `<div class="empty">${tr("noResult")}</div>`;
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("hinLang", lang);
  localStorage.setItem("hinAuditLang", lang);
  applyLanguage();
  render();
}

applyLanguage();
render();

[els.search, els.state, els.category, els.uncheckedOnly].forEach((element) => {
  element.addEventListener("input", render);
});

els.langZh.addEventListener("click", () => setLanguage("zh"));
els.langEn.addEventListener("click", () => setLanguage("en"));

els.list.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-manual]");
  if (removeButton) {
    const key = removeButton.dataset.removeManual;
    const index = Number(removeButton.dataset.manualIndex);
    const links = getManualJson("links", key, []);
    links.splice(index, 1);
    setManualJson("links", key, links);
    render();
    return;
  }

  const button = event.target.closest("[data-check-url]");
  if (!button) return;
  const url = button.dataset.checkUrl;
  setChecked(url, !isChecked(url));
  render();
});

els.list.addEventListener("input", (event) => {
  const caseNote = event.target.closest("[data-case-note]");
  const linkNote = event.target.closest("[data-link-note]");
  if (caseNote) setManualText("case-note", caseNote.dataset.caseNote, caseNote.value);
  if (linkNote) setManualText("link-note", linkNote.dataset.linkNote, linkNote.value);
});

els.list.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-add-link]");
  if (!form) return;
  event.preventDefault();
  const key = form.dataset.addLink;
  const data = new FormData(form);
  const url = String(data.get("url") || "").trim();
  if (!url) return;
  const links = getManualJson("links", key, []);
  links.push({
    id: window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    category: String(data.get("category") || "official"),
    url,
    title: String(data.get("title") || "").trim(),
    note: String(data.get("note") || "").trim(),
    addedAt: new Date().toISOString()
  });
  setManualJson("links", key, links);
  form.reset();
  render();
});

els.clearManualChecks.addEventListener("click", () => {
  Object.keys(localStorage)
    .filter((key) => key.startsWith("hin-audit-checked:"))
    .forEach((key) => localStorage.removeItem(key));
  render();
});

els.exportManual.addEventListener("click", () => {
  const records = auditData.cases.map((item) => {
    const key = caseKey(item);
    const linkNotes = item.linkAudits
      .map((link) => ({ url: link.url, note: getManualText("link-note", link.url), checked: isChecked(link.url) }))
      .filter((link) => link.note || link.checked);
    return {
      state: item.state,
      place: item.place,
      caseNote: getManualText("case-note", key),
      addedLinks: getManualJson("links", key, []),
      linkNotes
    };
  }).filter((item) => item.caseNote || item.addedLinks.length || item.linkNotes.length);
  const payload = {
    exportedAt: new Date().toISOString(),
    records
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `hin-manual-review-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
});

els.importManual.addEventListener("change", async () => {
  const file = els.importManual.files?.[0];
  if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    for (const record of payload.records || []) {
      const key = `${record.state}|${record.place}`;
      if (record.caseNote) setManualText("case-note", key, record.caseNote);
      if (Array.isArray(record.addedLinks) && record.addedLinks.length) setManualJson("links", key, record.addedLinks);
      for (const link of record.linkNotes || []) {
        if (link.note) setManualText("link-note", link.url, link.note);
        if (link.checked) setChecked(link.url, true);
      }
    }
    render();
  } finally {
    els.importManual.value = "";
  }
});
