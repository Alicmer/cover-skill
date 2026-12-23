import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { renderJobs } from "../src/render.js";

function pngSize(file) {
  const buf = fs.readFileSync(file);
  assert.equal(buf.toString("ascii", 1, 4), "PNG");
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

test("renders a Xiaohongshu cover at 1242x1660", async () => {
  const out = path.join(os.tmpdir(), `cover-skill-${Date.now()}.png`);
  const [result] = await renderJobs([
    {
      title: "把复杂的事讲清楚",
      subtitle: "一份给创作者的写作方法",
      kicker: "十二月刊",
      style: "editorial",
      size: "xhs",
      out,
    },
  ]);
  assert.equal(result.report.overflow, false);
  assert.ok(result.report.titleLines.join("").includes("讲清楚"));
  assert.deepEqual(pngSize(out), { width: 1242, height: 1660 });
  fs.unlinkSync(out);
});
