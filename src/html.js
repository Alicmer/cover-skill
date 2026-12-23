import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { decorFor } from "./decor.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const FACES = {
  sans: { family: "Noto Sans SC", stack: '"Noto Sans SC", sans-serif', weight: null },
  serif: { family: "Noto Serif SC", stack: '"Noto Serif SC", "Noto Sans SC", serif', weight: null },
  qingke: { family: "ZCOOL QingKe HuangYou", stack: '"ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif', weight: 400 },
  xiaowei: { family: "ZCOOL XiaoWei", stack: '"ZCOOL XiaoWei", "Noto Serif SC", serif', weight: 400 },
  mashan: { family: "Ma Shan Zheng", stack: '"Ma Shan Zheng", "Noto Serif SC", serif', weight: 400 },
  liujian: { family: "Liu Jian Mao Cao", stack: '"Liu Jian Mao Cao", "Noto Serif SC", serif', weight: 400 },
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fontUrl(file) {
  return pathToFileURL(path.join(ROOT, "fonts", file)).href;
}

function fontFaceCss() {
  return `
@font-face {
  font-family: "Noto Sans SC";
  src: url("${fontUrl("NotoSansSC-VF.ttf")}") format("truetype");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "Noto Serif SC";
  src: url("${fontUrl("NotoSerifSC-VF.ttf")}") format("truetype");
  font-weight: 200 900;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "ZCOOL QingKe HuangYou";
  src: url("${fontUrl("ZCOOLQingKeHuangYou-Regular.ttf")}") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "ZCOOL XiaoWei";
  src: url("${fontUrl("ZCOOLXiaoWei-Regular.ttf")}") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "Ma Shan Zheng";
  src: url("${fontUrl("MaShanZheng-Regular.ttf")}") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "Liu Jian Mao Cao";
  src: url("${fontUrl("LiuJianMaoCao-Regular.ttf")}") format("truetype");
  font-weight: 400;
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

function mediaHtml(spec) {
  const fit = spec.imageFit === "framed" ? "framed" : "full";
  const photo = spec.imageUrl
    ? `<div class="photo photo-${fit}" style="background-image:url('${escapeHtml(spec.imageUrl)}')"></div><div class="photo-scrim photo-scrim-${fit}"></div>`
    : "";
  const avatar = spec.avatarUrl
    ? `<img class="avatar" src="${escapeHtml(spec.avatarUrl)}" alt="" />`
    : "";
  return photo + avatar;
}

function titleBudget(size, template) {
  const scale = template.titleScale || 1;
  let base;
  if (size.orient === "banner") base = Math.round(size.height * 0.34);
  else if (size.orient === "landscape") base = Math.round(size.height * 0.17);
  else if (size.orient === "tall") base = Math.round(size.width * 0.20);
  else base = Math.round(size.width * 0.168);
  return Math.round(base * scale);
}

export function buildHtml({ spec, size, template, debugSafe = false }) {
  const css = fs.readFileSync(path.join(ROOT, "src", "styles.css"), "utf8");
  const breaker = fs.readFileSync(path.join(ROOT, "src", "linebreak.js"), "utf8");
  const face = FACES[template.face] || FACES[template.family] || FACES.sans;
  const weight = face.weight || template.weight;
  const maxLines = size.orient === "banner" ? 2 : size.orient === "landscape" ? 3 : 4;
  const titleMax = titleBudget(size, template);
  const titleMin = size.orient === "banner" ? 28 : 48;
  const subMax = size.orient === "banner" ? 28 : Math.round(size.width * 0.038);
  const items = spec.items || [];
  const showPoints = items.length > 0 && size.orient !== "banner";
  const brush = template.face === "mashan" || template.face === "liujian";
  const lineHeight = brush
    ? 1.18
    : template.id === "impact" || template.id === "brutal" || template.id === "swiss" || template.id === "aurora"
      ? 1.04
      : 1.12;

  const payload = {
    title: spec.title,
    subtitle: spec.subtitle || "",
    maxLines,
    titleMax,
    titleMin,
    subMax,
    subMin: size.orient === "banner" ? 16 : 24,
    weight,
    family: face.family,
    lineHeight,
  };

  const mediaClass = `${spec.imageUrl ? " has-photo" : ""}${spec.avatarUrl ? " has-avatar" : ""}`;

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
      --weight: ${weight};
      --font: ${face.stack};
    }
    ${css}
  </style>
</head>
<body>
  <article class="cover style-${template.id} orient-${size.orient} align-${template.align}${mediaClass}${debugSafe ? " debug-safe" : ""}">
    ${mediaHtml(spec)}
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
      await document.fonts.load("800 32px 'Noto Sans SC'");

      const titleEl = document.getElementById("title");
      const subEl = document.getElementById("subtitle");
      const main = document.querySelector(".main");
      const titleWidth = titleEl.clientWidth || main.clientWidth;
      const points = document.querySelector(".points");
      const reserved = (points ? points.offsetHeight + 24 : 0) + (payload.subtitle ? 88 : 0);
      const titleBudget = Math.max(96, main.clientHeight - reserved);

      const fitOpts = {
        maxWidth: Math.floor(titleWidth * 0.96),
        maxHeight: titleBudget,
        minSize: payload.titleMin,
        maxSize: payload.titleMax,
        lineHeight: payload.lineHeight,
        measureAt: (text, size) => measureAt(text, size, payload.family, payload.weight),
      };
      // Keep a short title on one line only when it can stay close to full size.
      // Otherwise wrap, so a long line does not shrink into a thin strip.
      let fitted = CoverBreak.fitText(payload.title, { ...fitOpts, maxLines: 1 });
      const oneLineFloor = payload.maxLines <= 2 ? 0.72 : 0.78;
      if (fitted.overflow || fitted.size < payload.titleMax * oneLineFloor) {
        fitted = CoverBreak.fitText(payload.title, { ...fitOpts, maxLines: payload.maxLines });
      }
      titleEl.style.lineHeight = String(payload.lineHeight);

      function paintTitle(result) {
        titleEl.style.fontSize = result.size + "px";
        paint(titleEl, result.lines);
      }
      function titleClipped() {
        if (titleEl.scrollWidth > titleEl.clientWidth + 1) return true;
        return [...titleEl.querySelectorAll(".line")].some((line) => line.scrollWidth > titleEl.clientWidth + 1);
      }
      function shrinkUntilFits(result) {
        paintTitle(result);
        let fitGuard = 0;
        while (titleClipped() && fitGuard < 14) {
          result.size = Math.max(payload.titleMin, result.size * 0.94);
          paintTitle(result);
          fitGuard += 1;
          if (result.size <= payload.titleMin) break;
        }
        return result;
      }

      fitted = shrinkUntilFits(fitted);
      // If a one-line title had to shrink hard, wrap instead so the type stays large.
      if (fitted.lines.length === 1 && payload.maxLines > 1 && fitted.size < payload.titleMax * oneLineFloor) {
        fitted = shrinkUntilFits(CoverBreak.fitText(payload.title, { ...fitOpts, maxLines: payload.maxLines }));
      }

      if (payload.subtitle) {
        const sub = CoverBreak.fitText(payload.subtitle, {
          maxWidth: subEl.clientWidth || titleWidth,
          maxHeight: payload.subMax * 3.2,
          maxLines: document.querySelector(".orient-banner") ? 1 : 2,
          minSize: payload.subMin,
          maxSize: payload.subMax,
          lineHeight: 1.4,
          measureAt: (text, size) => measureAt(text, size, "Noto Sans SC", 600),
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
