#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderJobs } from "../src/render.js";
import { listTemplates } from "../src/templates.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const gallery = path.join(root, "gallery");
const templatesDir = path.join(gallery, "templates");
const sizesDir = path.join(gallery, "sizes");

fs.mkdirSync(templatesDir, { recursive: true });
fs.mkdirSync(sizesDir, { recursive: true });

const jobs = [];
for (const template of listTemplates()) {
  const sample = template.sample;
  jobs.push({
    style: template.id,
    size: "xhs",
    title: sample.title,
    subtitle: sample.subtitle,
    kicker: sample.kicker,
    brand: sample.brand,
    meta: sample.meta,
    score: sample.score || "",
    items: sample.items || [],
    out: path.join(templatesDir, `${template.id}.png`),
  });
}

const sizeDemo = [
  ["xhs", "editorial"],
  ["douyin", "impact"],
  ["bilibili", "tech"],
  ["wechat", "spring"],
  ["wechat-wide", "newyear"],
  ["square", "swiss"],
];
for (const [size, style] of sizeDemo) {
  const template = listTemplates().find((item) => item.id === style);
  const sample = template.sample;
  jobs.push({
    style,
    size,
    title: sample.title,
    subtitle: sample.subtitle,
    kicker: sample.kicker,
    brand: sample.brand,
    meta: sample.meta,
    score: sample.score || "",
    items: sample.items || [],
    out: path.join(sizesDir, `${style}-${size}.png`),
  });
}

const placeholderRun = spawnSync("python3", [path.join(root, "scripts", "make_placeholders.py")], { stdio: "inherit" });
if (placeholderRun.status !== 0) process.exit(placeholderRun.status || 1);

const placeholders = path.join(gallery, "placeholders");
const photoDir = path.join(gallery, "photo");
fs.mkdirSync(photoDir, { recursive: true });
const studio = path.join(placeholders, "studio.jpg");
const cool = path.join(placeholders, "cool.jpg");
const avatar = path.join(placeholders, "avatar.png");
if (fs.existsSync(studio) && fs.existsSync(avatar)) {
  jobs.push({
    style: "editorial",
    size: "xhs",
    title: "把复杂的事讲清楚",
    subtitle: "一张照片，也能把标题放稳",
    kicker: "照片封面",
    brand: "COVER SKILL",
    meta: "PHOTO",
    image: studio,
    avatar,
    imageFit: "full",
    out: path.join(photoDir, "editorial-photo.png"),
  });
}
if (fs.existsSync(cool)) {
  jobs.push({
    style: "impact",
    size: "xhs",
    title: "先把标题写短",
    subtitle: "照片做底，字要压得住",
    kicker: "别再绕了",
    brand: "IMPACT",
    meta: "FRAME",
    image: cool,
    imageFit: "framed",
    out: path.join(photoDir, "impact-photo-framed.png"),
  });
}

const results = await renderJobs(jobs);
for (const result of results) {
  process.stdout.write(`${result.out} ${result.width}x${result.height}\n`);
}

const compose = spawnSync("python3", [path.join(root, "scripts", "compose_gallery.py")], {
  stdio: "inherit",
});
if (compose.status !== 0) process.exit(compose.status || 1);
