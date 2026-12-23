import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { decorFor } from "./decor.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fontFaceCss() {
  const sans = pathToFileURL(path.join(ROOT, "fonts", "NotoSansSC-VF.ttf")).href;
  const serif = pathToFileURL(path.join(ROOT, "fonts", "NotoSerifSC-VF.ttf")).href;
  return `
@font-face {
  font-family: "Noto Sans SC";
  src: url("${sans}") format("truetype");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "Noto Serif SC";
  src: url("${serif}") format("truetype");
  font-weight: 200 900;
  font-style: normal;
  font-display: block;
}`;
}

function pointsHtml(items) {
  if (!items || !items.length) return "";
  const rows = items.slice(0, 4).map((item, index) => {
    const n = String(index + 1).padStart(2, "0");
    return `<li><span class="n">${n}</span><span>${escapeHtml(item)}</span></li>`;
  });
  return `<ul class="points">${rows.join("")}</ul>`;
}

function badgeHtml(spec, template) {
  if (spec.score) {
    return `<div class="badge"><div class="badge-card"><div class="score">${escapeHtml(spec.score)}</div></div></div>`;
  }
  if (template.id === "spring") {
    return `<div class="badge"><div class="seal">春</div></div>`;
  }
  if (template.id === "newyear") {
    return `<div class="badge"><div class="badge-card"><div class="score">2027</div></div></div>`;
  }
  const label = spec.meta || template.sample.meta || template.nameZh;
  return `<div class="badge"><div class="badge-card"><div class="brand">${escapeHtml(label)}</div></div></div>`;
}

export function buildHtml({ spec, size, template, debugSafe = false }) {
  const css = fs.readFileSync(path.join(ROOT, "src", "styles.css"), "utf8");
  const breaker = fs.readFileSync(path.join(ROOT, "src", "linebreak.js"), "utf8");
  const family = template.family === "serif" ? "Noto Serif SC" : "Noto Sans SC";
  const maxLines = size.orient === "banner" ? 2 : size.orient === "landscape" ? 3 : 4;
  const titleMax = size.orient === "banner"
    ? Math.round(size.height * 0.30)
    : size.orient === "landscape"
      ? Math.round(size.height * 0.13)
      : Math.round(size.width * 0.118);
  const titleMin = size.orient === "banner" ? 28 : 42;
  const subMax = size.orient === "banner" ? 26 : Math.round(size.width * 0.034);
  const items = spec.items || [];
  const showPoints = items.length > 0 && size.orient !== "banner";

  const payload = {
    title: spec.title,
    subtitle: spec.subtitle || "",
    maxLines,
    titleMax,
    titleMin,
    subMax,
    subMin: size.orient === "banner" ? 16 : 22,
    weight: template.weight,
    family,
    lineHeight: template.id === "impact" || template.id === "brutal" || template.id === "swiss" ? 1.05 : 1.14,
  };

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <style>
    ${fontFaceCss()}
    :root {
      --w: ${size.width}px;
      --h: ${size.height}px;
      --safe-top: ${size.safe.top}px;
      --safe-right: ${size.safe.right}px;
      --safe-bottom: ${size.safe.bottom}px;
      --safe-left: ${size.safe.left}px;
      --weight: ${template.weight};
      --font: "${family}", "Noto Sans SC", sans-serif;
    }
    ${css}
  </style>
</head>
<body>
  <article class="cover style-${template.id} orient-${size.orient} align-${template.align}${debugSafe ? " debug-safe" : ""}">
    <div class="wash"></div>
    <div class="decor">${decorFor(template.id)}</div>
    ${spec.score && size.orient !== "banner" && template.id === "review" ? `<div class="score">${escapeHtml(spec.score)}</div>` : ""}
    <div class="safe">
      <div class="copy">
        <div class="topline">
          <div class="kicker">${escapeHtml(spec.kicker || "")}</div>
          <div class="index">${escapeHtml(spec.index || "")}</div>
        </div>
        <div class="main">
          ${template.id === "brief" && spec.score && size.orient !== "banner" ? `<div class="score">${escapeHtml(spec.score)}</div>` : ""}
          <h1 class="title" id="title"></h1>
          <p class="subtitle" id="subtitle"></p>
          ${showPoints ? pointsHtml(items) : ""}
        </div>
        <div class="foot">
          <div class="brand">${escapeHtml(spec.brand || "")}</div>
          <div class="meta">${escapeHtml(spec.meta || "")}</div>
        </div>
      </div>
      ${badgeHtml(spec, template)}
    </div>
  </article>
  <script>${breaker}</script>
  <script>
    const payload = ${JSON.stringify(payload)};
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    function measureAt(text, size, family, weight) {
      ctx.font = weight + " " + size + "px '" + family + "'";
      return ctx.measureText(text).width;
    }

    function paint(el, lines) {
      el.innerHTML = lines.map((line) => '<span class="line">' + line.replaceAll("&", "&amp;").replaceAll("<", "&lt;") + "</span>").join("");
    }

    async function run() {
      await document.fonts.ready;
      await document.fonts.load(payload.weight + " 64px '" + payload.family + "'");
      await document.fonts.load("500 32px 'Noto Sans SC'");

      const titleEl = document.getElementById("title");
      const subEl = document.getElementById("subtitle");
      const main = document.querySelector(".main");
      const titleWidth = titleEl.clientWidth || main.clientWidth;
      const points = document.querySelector(".points");
      const reserved = (points ? points.offsetHeight + 24 : 0) + (payload.subtitle ? 80 : 0);
      const titleBudget = Math.max(80, main.clientHeight - reserved);

      const fitOpts = {
        maxWidth: titleWidth,
        maxHeight: titleBudget,
        minSize: payload.titleMin,
        maxSize: payload.titleMax,
        lineHeight: payload.lineHeight,
        measureAt: (text, size) => measureAt(text, size, payload.family, payload.weight),
      };
      // Keep a short title on one line only when it can stay close to full size.
      // Otherwise wrap, so a long line does not shrink into a thin strip.
      let fitted = CoverBreak.fitText(payload.title, { ...fitOpts, maxLines: 1 });
      const oneLineFloor = payload.maxLines <= 2 ? 0.72 : 0.84;
      if (fitted.overflow || fitted.size < payload.titleMax * oneLineFloor) {
        fitted = CoverBreak.fitText(payload.title, { ...fitOpts, maxLines: payload.maxLines });
      }
      titleEl.style.fontSize = fitted.size + "px";
      titleEl.style.lineHeight = String(payload.lineHeight);
      paint(titleEl, fitted.lines);

      if (payload.subtitle) {
        const sub = CoverBreak.fitText(payload.subtitle, {
          maxWidth: subEl.clientWidth || titleWidth,
          maxHeight: payload.subMax * 3.2,
          maxLines: document.querySelector(".orient-banner") ? 1 : 2,
          minSize: payload.subMin,
          maxSize: payload.subMax,
          lineHeight: 1.4,
          measureAt: (text, size) => measureAt(text, size, "Noto Sans SC", 500),
        });
        subEl.style.fontSize = sub.size + "px";
        paint(subEl, sub.lines);
      } else {
        subEl.style.display = "none";
      }

      const copy = document.querySelector(".copy");
      let guard = 0;
      while (copy.scrollHeight > copy.clientHeight + 2 && guard < 10) {
        const current = parseFloat(titleEl.style.fontSize || "48");
        titleEl.style.fontSize = Math.max(payload.titleMin, current * 0.92) + "px";
        document.querySelectorAll(".points li").forEach((item) => {
          const size = parseFloat(getComputedStyle(item).fontSize);
          item.style.fontSize = Math.max(18, size * 0.94) + "px";
        });
        guard += 1;
      }

      window.__coverReady = true;
      window.__coverReport = {
        titleSize: fitted.size,
        titleLines: fitted.lines,
        overflow: Boolean(fitted.overflow),
      };
    }

    run().catch((error) => {
      window.__coverError = String(error && error.stack || error);
    });
  </script>
</body>
</html>`;
}

export function packageRoot() {
  return ROOT;
}
