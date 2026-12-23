import fs from "node:fs";
import path from "node:path";
import { renderJobs } from "./render.js";
import { listSizes, resolveSize } from "./sizes.js";
import { listTemplates, resolveTemplate } from "./templates.js";

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--") {
      args._.push(...argv.slice(i + 1));
      break;
    }
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        args[key] = true;
      } else {
        args[key] = next;
        i += 1;
      }
    } else {
      args._.push(token);
    }
  }
  return args;
}

function splitList(value, fallback) {
  if (!value || value === true) return fallback;
  if (value === "all") return fallback;
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function help() {
  return `cover-skill — local Chinese cover and poster renderer

Usage:
  cover-skill render --title "标题" --size xhs --style editorial --out cover.png
  cover-skill batch --title "标题" --styles all --sizes xhs,douyin,wechat --out-dir ./out
  cover-skill list
  cover-skill sizes

Options:
  --title         Cover title. Use \\n for a manual break.
  --subtitle      Secondary line
  --kicker        Small label above the title
  --items         Checklist or steps, separated by |
  --brand         Footer label
  --meta          Small footer or corner label
  --score         Score or short stat, used by review and brief
  --size          xhs | douyin | bilibili | wechat | wechat-wide | square
  --style         Template id, or all
  --styles        Comma-separated template ids, or all
  --sizes         Comma-separated sizes, or all
  --out           Output PNG path
  --out-dir       Output directory for batch
  --image         Optional background photo, jpg/png/webp
  --image-fit     full (default) or framed
  --avatar        Optional portrait, drawn as a circle
  --debug-safe    Draw the safe-area guide
`;
}

function specFromArgs(args) {
  return {
    title: args.title,
    subtitle: args.subtitle,
    kicker: args.kicker,
    items: args.items,
    brand: args.brand,
    meta: args.meta,
    score: args.score,
    image: args.image && args.image !== true ? args.image : "",
    avatar: args.avatar && args.avatar !== true ? args.avatar : "",
    imageFit: args["image-fit"] && args["image-fit"] !== true ? args["image-fit"] : "full",
    debugSafe: Boolean(args["debug-safe"]),
  };
}

export async function main(argv) {
  const args = parseArgs(argv);
  const command = args._[0] || "help";

  if (command === "help" || args.help) {
    process.stdout.write(help());
    return;
  }

  if (command === "list") {
    for (const template of listTemplates()) {
      process.stdout.write(`${template.id}\t${template.nameZh}\t${template.name}\n`);
    }
    return;
  }

  if (command === "sizes") {
    for (const size of listSizes()) {
      process.stdout.write(`${size.id}\t${size.width}x${size.height}\t${size.labelZh}\n`);
    }
    return;
  }

  if (command === "render") {
    const style = resolveTemplate(args.style || "editorial").id;
    const size = resolveSize(args.size || "xhs").id;
    const out = args.out || path.resolve(`cover-${style}-${size}.png`);
    const [result] = await renderJobs([{ ...specFromArgs(args), style, size, out }]);
    process.stdout.write(`${result.out}\n`);
    return;
  }

  if (command === "batch") {
    const styles = splitList(args.styles || args.style || "editorial", listTemplates().map((item) => item.id));
    const sizes = splitList(args.sizes || args.size || "xhs", listSizes().map((item) => item.id));
    const outDir = path.resolve(args["out-dir"] || "out");
    fs.mkdirSync(outDir, { recursive: true });
    const jobs = [];
    for (const style of styles) {
      resolveTemplate(style);
      for (const size of sizes) {
        resolveSize(size);
        jobs.push({
          ...specFromArgs(args),
          style,
          size,
          out: path.join(outDir, `${style}-${size}.png`),
        });
      }
    }
    const results = await renderJobs(jobs);
    for (const result of results) process.stdout.write(`${result.out}\n`);
    process.stdout.write(`wrote ${results.length} covers to ${outDir}\n`);
    return;
  }

  throw new Error(`Unknown command "${command}".\n\n${help()}`);
}
