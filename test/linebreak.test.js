import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { resolveSize } from "../src/sizes.js";
import { listTemplates, resolveTemplate } from "../src/templates.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = fs.readFileSync(path.join(root, "src", "linebreak.js"), "utf8");
const context = { globalThis: {} };
context.globalThis = context;
vm.runInNewContext(source, context);
const { tokenize, wrapBalanced, fitText } = context.CoverBreak;

const measure = (text) => Array.from(text).reduce((sum, ch) => sum + (/[A-Za-z0-9]/.test(ch) ? 0.55 : 1), 0);

test("keeps a Latin word together", () => {
  assert.equal(tokenize("本地 Claude 封面").join("|"), "本|地| |Claude| |封|面");
});

test("does not start a line with closing punctuation", () => {
  const lines = wrapBalanced("先完成，再完美。", 4, measure);
  for (const line of lines) {
    assert.equal("，。".includes(line[0]), false, line);
  }
});

test("fits a long title into the line budget", () => {
  const fitted = fitText("把复杂的事情讲清楚并且还能发出去", {
    maxWidth: 8,
    maxHeight: 40,
    maxLines: 4,
    minSize: 2,
    maxSize: 6,
    lineHeight: 1.1,
    measureAt: (text, size) => measure(text) * size,
  });
  assert.ok(fitted.lines.length <= 4);
  assert.ok(fitted.size <= 6);
});

test("ships the requested platform sizes", () => {
  assert.deepEqual([resolveSize("xhs").width, resolveSize("xhs").height], [1242, 1660]);
  assert.deepEqual([resolveSize("9:16").width, resolveSize("douyin").height], [1080, 1920]);
  assert.deepEqual([resolveSize("bilibili").width, resolveSize("16:10").height], [1920, 1200]);
  assert.deepEqual([resolveSize("wechat").width, resolveSize("wechat").height], [900, 383]);
  assert.equal(resolveSize("2.35:1").id, "wechat-wide");
  assert.equal(resolveSize("1:1").width, 1080);
});

test("includes at least 24 templates", () => {
  assert.ok(listTemplates().length >= 24);
  assert.equal(resolveTemplate("spring").nameZh, "春节");
});
