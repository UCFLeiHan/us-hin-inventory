import fs from "node:fs";
import vm from "node:vm";
import { performance } from "node:perf_hooks";

const root = process.cwd();
const appPath = `${root}/app.js`;
const appSource = fs.readFileSync(appPath, "utf8");
const manualReviewedPath = `${root}/manual-reviewed.js`;
const cutoff = appSource.lastIndexOf('document.getElementById("searchInput")');
const inventorySource = cutoff > 0 ? appSource.slice(0, cutoff) : appSource;

const fakeElements = new Proxy({}, {
  get(target, id) {
    if (!target[id]) target[id] = { value: "", textContent: "", addEventListener() {} };
    return target[id];
  }
});

const sandbox = {
  window: {},
  document: { getElementById: (id) => fakeElements[id] },
  console
};
vm.createContext(sandbox);
vm.runInContext(`${inventorySource}\nwindow.__auditInventory = { states, cityGroups, resources };`, sandbox);

const inventory = sandbox.window.__auditInventory;
const manualReviewedUrls = loadManualReviewedUrls();
const keywords = [
  "high injury", "high-injury", "hin", "vision zero", "safe streets",
  "severe injur", "fatal", "crash", "safety action"
];

function normalizeUrl(url) {
  return String(url || "")
    .trim()
    .replace(/#$/, "")
    .replace(/[)\]）。，,;；]+$/g, "");
}

function loadManualReviewedUrls() {
  if (!fs.existsSync(manualReviewedPath)) return new Set();
  const source = fs.readFileSync(manualReviewedPath, "utf8");
  const match = source.match(/window\.hinManualReviewedUrls = (\[[\s\S]*?\]);/);
  if (!match) return new Set();
  try {
    return new Set(JSON.parse(match[1]).map(normalizeUrl));
  } catch {
    return new Set();
  }
}

function isManualReviewed(url) {
  const normalized = normalizeUrl(url);
  return manualReviewedUrls.has(normalized) || manualReviewedUrls.has(`${normalized}#`);
}

function categoryFromUrl(url) {
  const lower = url.toLowerCase();
  if (lower.endsWith(".pdf") || lower.includes(".pdf?") || lower.includes("showpublisheddocument") || lower.includes("/documentcenter/view/") || lower.includes("#docaccess")) return "report";
  if (lower.includes("officeapps.live.com")) return "report";
  if (lower.includes("visionzero.dc.gov/pages/2022-update")) return "report";
  if (lower.includes("fairhopeal.gov/community/safe-streets-and-roads-for-all")) return "report";
  if (lower.includes("psrc.org/media/9265")) return "report";
  if (lower.includes("oahumpo.org/?wpfb_dl=3393")) return "report";
  if (lower.includes("user-kcmpnye.cld.bz/vision-zero-greensboro")) return "report";
  if (lower.includes("drive.google.com/drive/folders/1nygmd")) return "report";
  if (lower.includes("github.com/dvrpc/high-injury-network")) return "report";
  if (lower.includes("data.cityofnewyork.us/transportation/vision-zero-base-report")) return "report";
  if (lower.includes("tigard-or.gov/home/showdocument")) return "report";
  if (lower.includes("austin.widen.net/s/dmjlf7rwjj/austin-strategic-mobility-plan")) return "report";
  if (lower.includes("drive.google.com/file/d/1umqg2rnrwhublxc7k-tsph-2uyx04n1f")) return "report";
  if (lower.includes("dashboard") || lower.includes("experience.arcgis") || lower.includes("storymaps.arcgis") || lower.includes("maps.arcgis.com/apps") || lower.includes("showcase.infocommunity") || lower.includes("survey123.arcgis") || lower.includes("reports.mysidewalk.com")) return "dashboard";
  if (lower.includes("featureserver") || lower.includes("mapserver") || lower.includes("opendata") || lower.includes("geohub") || lower.includes("/datasets/") || lower.includes("/dataset/") || lower.includes("/maps/")) return "gis";
  if (lower.includes("arcgis.com/home/item.html")) return "arcgis_item";
  return "official";
}

function plainText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function titleFromHtml(html, fallback) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? plainText(match[1]).slice(0, 140) : fallback;
}

function arcgisId(url) {
  const match = url.match(/[?&]id=([a-f0-9]{32})/i) || url.match(/\/items\/([a-f0-9]{32})/i);
  return match?.[1] || "";
}

async function fetchText(url, timeoutMs = 14000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent": "Mozilla/5.0 HIN public-source audit",
        "accept": "text/html,application/json,application/pdf;q=0.9,*/*;q=0.8"
      }
    });
    const contentType = response.headers.get("content-type") || "";
    let body = "";
    if (!contentType.includes("pdf")) {
      body = await response.text();
    }
    return {
      reachable: response.ok,
      httpStatus: response.status,
      finalUrl: response.url,
      contentType,
      body
    };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchArcgisItem(id) {
  if (!id) return null;
  try {
    const response = await fetch(`https://www.arcgis.com/sharing/rest/content/items/${id}?f=json`);
    if (!response.ok) return null;
    const data = await response.json();
    if (data.error) return null;
    return {
      itemId: id,
      title: data.title || "",
      type: data.type || "",
      url: data.url || "",
      tags: data.tags || [],
      snippet: data.snippet || "",
      description: plainText(data.description || "")
    };
  } catch {
    return null;
  }
}

function classify(link, category, fetchResult, arcgis) {
  const manualReviewed = isManualReviewed(link.url);
  const issues = [];
  const guessedCategory = categoryFromUrl(link.url);
  const urlLower = link.url.toLowerCase();
  const isPdf = urlLower.endsWith(".pdf") || urlLower.includes(".pdf?") || urlLower.includes("showpublisheddocument") || urlLower.includes("/documentcenter/view/");
  const isReportPage = urlLower.includes("fairhopeal.gov/community/safe-streets-and-roads-for-all");
  const isDocumentAnchor = urlLower.includes("#docaccess");
  const isOfficeMethod = urlLower.includes("officeapps.live.com");
  const isDcUpdate = urlLower.includes("visionzero.dc.gov/pages/2022-update");
  const isPsrcMediaReport = urlLower.includes("psrc.org/media/9265");
  const isOahuMpoDownload = urlLower.includes("oahumpo.org/?wpfb_dl=3393");
  const isGreensboroReport = urlLower.includes("user-kcmpnye.cld.bz/vision-zero-greensboro");
  const isChcrpaReportFolder = urlLower.includes("drive.google.com/drive/folders/1nygmd");
  const isDvrpcMethodCode = urlLower.includes("github.com/dvrpc/high-injury-network");
  const isNycBaseReport = urlLower.includes("data.cityofnewyork.us/transportation/vision-zero-base-report");
  const isTigardReport = urlLower.includes("tigard-or.gov/home/showdocument");
  const isAustinWidenReport = urlLower.includes("austin.widen.net/s/dmjlf7rwjj/austin-strategic-mobility-plan");
  const isMagDriveReport = urlLower.includes("drive.google.com/file/d/1umqg2rnrwhublxc7k-tsph-2uyx04n1f");
  const categoryOk =
    category === guessedCategory ||
    (category === "gis" && guessedCategory === "arcgis_item") ||
    (category === "dashboard" && guessedCategory === "arcgis_item");

  if (!categoryOk) {
    issues.push(`分类可能不一致：当前为 ${category}，链接形态像 ${guessedCategory}`);
  }
  if (category === "report" && !isPdf && !isReportPage && !isDocumentAnchor && !isOfficeMethod && !isDcUpdate && !isPsrcMediaReport && !isOahuMpoDownload && !isGreensboroReport && !isChcrpaReportFolder && !isDvrpcMethodCode && !isNycBaseReport && !isTigardReport && !isAustinWidenReport && !isMagDriveReport) {
    issues.push("技术报告栏只应放 PDF");
  }
  if (category === "official" && isPdf) {
    issues.push("官网栏不应直接放 PDF");
  }

  let title = "";
  let evidence = "";
  let text = "";
  if (arcgis) {
    title = arcgis.title;
    text = `${arcgis.title} ${arcgis.type} ${arcgis.tags.join(" ")} ${arcgis.snippet} ${arcgis.description}`;
  } else if (fetchResult.body) {
    title = titleFromHtml(fetchResult.body, "");
    text = plainText(fetchResult.body);
  } else if (isPdf && fetchResult.reachable) {
    title = decodeURIComponent(link.url.split("/").pop() || "PDF");
    text = title;
  }

  const lowerText = text.toLowerCase();
  const keywordHit = keywords.some((word) => lowerText.includes(word));
  if (text && keywordHit) {
    const hit = keywords.find((word) => lowerText.includes(word));
    const index = Math.max(0, lowerText.indexOf(hit) - 140);
    evidence = text.slice(index, index + 360);
  }
  if (!fetchResult.reachable) {
    issues.push(`无法直接访问：HTTP ${fetchResult.httpStatus || "fetch failed"}`);
  }
  if (!keywordHit && !arcgis && !isPdf && !isReportPage && !isDocumentAnchor && !isOfficeMethod && !isDcUpdate && !isPsrcMediaReport && !isOahuMpoDownload && !isGreensboroReport && !isChcrpaReportFolder) {
    issues.push("扫描文本未找到 HIN / Vision Zero / safety 关键词");
  }

  let confidence = "High";
  let verdict = "Confirmed";
  if (!fetchResult.reachable) {
    confidence = "Low";
    verdict = "Needs review";
  } else if (issues.length) {
    confidence = "Medium";
    verdict = "Likely ok";
  }
  if (issues.some((issue) => issue.includes("只应放") || issue.includes("不应直接放"))) {
    confidence = "Low";
    verdict = "Needs review";
  }

  if (manualReviewed) {
    confidence = "High";
    verdict = "Confirmed";
  }

  return {
    guessedCategory,
    title,
    evidence,
    issues,
    confidence,
    verdict,
    manualReviewed
  };
}

async function auditLink(group, category, link) {
  const id = arcgisId(link.url);
  const arcgis = id ? await fetchArcgisItem(id) : null;
  let fetchResult = { reachable: false, httpStatus: null, finalUrl: link.url, contentType: "", body: "" };
  try {
    if (arcgis) {
      fetchResult = { reachable: true, httpStatus: 200, finalUrl: link.url, contentType: "application/json", body: "" };
    } else {
      fetchResult = await fetchText(link.url);
    }
  } catch (error) {
    fetchResult = { ...fetchResult, error: error.message };
  }
  const classified = classify(link, category, fetchResult, arcgis);
  return {
    state: group.state,
    place: group.place,
    category,
    label: link.label,
    url: link.url,
    expectedCategory: category,
    reachable: fetchResult.reachable,
    httpStatus: fetchResult.httpStatus,
    finalUrl: fetchResult.finalUrl,
    contentType: fetchResult.contentType,
    arcgis,
    ...classified
  };
}

async function main() {
  const started = performance.now();
  const cases = [];
  const allAudits = [];
  for (const group of inventory.cityGroups) {
    const linkAudits = [];
    for (const category of ["official", "report", "dashboard", "gis"]) {
      for (const link of group.links[category]) {
        const audit = await auditLink(group, category, link);
        linkAudits.push(audit);
        allAudits.push(audit);
      }
    }
    const issues = [...new Set(linkAudits.flatMap((audit) => audit.issues))];
    const verdict = linkAudits.some((audit) => audit.verdict === "Needs review")
      ? "Needs review"
      : linkAudits.some((audit) => audit.verdict === "Likely ok")
        ? "Likely ok"
        : "Confirmed";
    cases.push({
      ...group,
      categoryCounts: {
        official: group.links.official.length,
        report: group.links.report.length,
        dashboard: group.links.dashboard.length,
        gis: group.links.gis.length
      },
      linkAudits,
      issues,
      verdict
    });
  }

  const summary = {
    generatedAt: new Date().toISOString(),
    elapsedSeconds: Number(((performance.now() - started) / 1000).toFixed(1)),
    caseCount: cases.length,
    linkCount: allAudits.length,
    confirmedCases: cases.filter((item) => item.verdict === "Confirmed").length,
    likelyCases: cases.filter((item) => item.verdict === "Likely ok").length,
    reviewCases: cases.filter((item) => item.verdict === "Needs review").length,
    confirmedLinks: allAudits.filter((item) => item.verdict === "Confirmed").length,
    likelyLinks: allAudits.filter((item) => item.verdict === "Likely ok").length,
    reviewLinks: allAudits.filter((item) => item.verdict === "Needs review").length
  };

  const payload = { summary, cases };
  fs.writeFileSync(`${root}/hin_full_link_audit.json`, JSON.stringify(payload, null, 2));
  fs.writeFileSync(`${root}/audit-data.js`, `window.hinAuditData = ${JSON.stringify(payload)};\n`);
  const lines = [
    "# HIN Full Link Audit",
    "",
    `Generated: ${summary.generatedAt}`,
    `Cases: ${summary.caseCount}`,
    `Links: ${summary.linkCount}`,
    `Confirmed cases: ${summary.confirmedCases}`,
    `Likely cases: ${summary.likelyCases}`,
    `Needs review cases: ${summary.reviewCases}`,
    "",
    "## Needs Review",
    ""
  ];
  for (const item of cases.filter((caseItem) => caseItem.verdict === "Needs review")) {
    lines.push(`### ${item.state} | ${item.place}`);
    for (const audit of item.linkAudits.filter((link) => link.verdict === "Needs review")) {
      lines.push(`- ${audit.category}: ${audit.url}`);
      audit.issues.forEach((issue) => lines.push(`  - ${issue}`));
    }
    lines.push("");
  }
  fs.writeFileSync(`${root}/hin_full_link_audit.md`, `${lines.join("\n")}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
