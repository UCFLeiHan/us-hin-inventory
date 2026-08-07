# U.S. HIN Inventory / 美国 HIN 公开地图

An interactive bilingual map of public High Injury Network (HIN) materials in the United States. The inventory links each confirmed city, county, MPO, regional agency, or DOT case to public sources where available:

- Official website
- Technical report or methodology
- Dashboard or StoryMap
- GIS / open data source

The map is intended as a research and reference index, not as an official federal or state dataset.

## GitHub Pages

This is a static site. It can be published directly with GitHub Pages:

1. Push this repository to GitHub.
2. Open the repository settings.
3. Go to **Pages**.
4. Set **Source** to `Deploy from a branch`.
5. Select the `main` branch and the root folder `/`.

The main map is `index.html`; the review checklist is `audit.html`.

## 中文说明

这是一个美国 High Injury Network (HIN) 公开资料的交互式索引地图。每个案例按城市、County、MPO、区域机构或 DOT 整理，并尽量对应到四类公开入口：

- 官方网站
- 技术报告 / 方法说明
- Dashboard / StoryMap
- GIS / 开源数据

本项目适合用于快速查看哪些地区公开了 HIN、公开到什么程度，以及是否能追溯到方法说明或处理后的 GIS 数据。它不是官方全国数据库，链接和分类基于公开网页、报告、Dashboard、GIS 服务及人工核查结果整理。

## Scope

The inventory focuses on cases where a public source explicitly references a High Injury Network, High Crash Network, High Injury Corridor, Vision Zero priority network, or closely related SS4A safety network. Terminology varies by jurisdiction, so each case should be interpreted with the linked source material.

## Data Notes

- `app.js` contains the current curated inventory and map logic.
- `manual-reviewed.js` records links that have been manually reviewed.
- `hin_full_link_audit.json` and `audit-data.js` are generated audit outputs.
- Some sources are PDFs, some are ArcGIS items, and some are public dashboards without a separate downloadable GIS layer.

## Run Locally

```bash
node server.js
```

Then open:

```text
http://127.0.0.1:8027/
```

The review/audit page is available at:

```text
http://127.0.0.1:8027/audit.html
```

## Regenerate Audit Files

```bash
node tools/build-audit.mjs
```

This rebuilds:

- `hin_full_link_audit.json`
- `hin_full_link_audit.md`
- `audit-data.js`
