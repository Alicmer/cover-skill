/**
 * Chinese-aware line breaking.
 * Loaded both by Node tests and by the cover page.
 */
(function (root) {
  const NO_LINE_START = "，。、；：？！）》」』】〉〕〗…—～·,.!?;:)]}%";
  const NO_LINE_END = "（《「『【〈〔〖([";

  function isLatinUnit(ch) {
    return /[A-Za-z0-9]/.test(ch);
  }

  function tokenize(text) {
    const units = [];
    const chars = Array.from(String(text || ""));
    for (let i = 0; i < chars.length; i += 1) {
      const ch = chars[i];
      if (ch === "\n") {
        units.push("\n");
        continue;
      }
      if (isLatinUnit(ch)) {
        let word = ch;
        while (i + 1 < chars.length && /[A-Za-z0-9._+\-/'’]/.test(chars[i + 1])) {
          i += 1;
          word += chars[i];
        }
        units.push(word);
        continue;
      }
      units.push(ch);
    }
    return units;
  }

  function measureUnits(units, measure) {
    return units.reduce((sum, unit) => sum + measure(unit), 0);
  }

  function wrapGreedy(units, maxWidth, measure) {
    const lines = [];
    let line = [];

    const widthOf = (parts) => measureUnits(parts, measure);

    const pushLine = () => {
      if (line.length) lines.push(line);
      line = [];
    };

    for (let i = 0; i < units.length; i += 1) {
      const unit = units[i];
      if (unit === "\n") {
        pushLine();
        continue;
      }
      if (unit === " " && line.length === 0) continue;

      const next = line.concat(unit);
      if (line.length && widthOf(next) > maxWidth) {
        // Keep closing punctuation with the previous line when it would
        // otherwise start the next line alone or lead it.
        if (NO_LINE_START.includes(unit) && line.length) {
          line.push(unit);
          pushLine();
          continue;
        }
        // Do not leave an opening mark stranded at the end of a line.
        if (line.length && NO_LINE_END.includes(line[line.length - 1])) {
          const opener = line.pop();
          pushLine();
          line = [opener, unit];
          continue;
        }
        pushLine();
        if (unit !== " ") line = [unit];
        continue;
      }
      line.push(unit);
    }
    pushLine();

    // If a line still starts with forbidden punctuation, pull it back.
    for (let i = 1; i < lines.length; i += 1) {
      while (lines[i].length && NO_LINE_START.includes(lines[i][0]) && lines[i - 1].length) {
        lines[i - 1].push(lines[i].shift());
      }
      if (!lines[i].length) {
        lines.splice(i, 1);
        i -= 1;
      }
    }
    return lines.map((parts) => parts.join("").replace(/\s+$/g, ""));
  }

  function wrapBalanced(text, maxWidth, measure) {
    const paragraphs = String(text || "").split("\n");
    const out = [];
    for (const paragraph of paragraphs) {
      const units = tokenize(paragraph).filter((unit) => unit !== "\n");
      if (!units.length) {
        out.push("");
        continue;
      }
      const greedy = wrapGreedy(units, maxWidth, measure);
      if (greedy.length <= 1) {
        out.push(...greedy);
        continue;
      }
      let lo = 0;
      let hi = maxWidth;
      let best = greedy;
      for (let step = 0; step < 14; step += 1) {
        const mid = (lo + hi) / 2;
        const candidate = wrapGreedy(units, mid, measure);
        if (candidate.length <= greedy.length && candidate.every((line) => measure(line) <= maxWidth + 0.5)) {
          best = candidate;
          hi = mid;
        } else {
          lo = mid;
        }
      }
      out.push(...best);
    }
    return out.filter((line, index, arr) => line.length || index < arr.length - 1);
  }

  function fitText(text, options) {
    const maxWidth = options.maxWidth;
    const maxHeight = options.maxHeight;
    const maxLines = options.maxLines;
    const minSize = options.minSize;
    const maxSize = options.maxSize;
    const lineHeight = options.lineHeight;
    const measureAt = options.measureAt;

    let lo = minSize;
    let hi = maxSize;
    let chosen = null;

    for (let step = 0; step < 16; step += 1) {
      const size = (lo + hi) / 2;
      const measure = (value) => measureAt(value, size);
      const lines = wrapBalanced(text, maxWidth, measure);
      const widest = lines.reduce((max, line) => Math.max(max, measure(line)), 0);
      const height = lines.length * size * lineHeight;
      const ok = lines.length <= maxLines && widest <= maxWidth + 0.75 && height <= maxHeight + 0.75;
      if (ok) {
        chosen = { size, lines, height };
        lo = size;
      } else {
        hi = size;
      }
    }

    if (!chosen) {
      const size = minSize;
      const measure = (value) => measureAt(value, size);
      let lines = wrapBalanced(text, maxWidth, measure);
      if (lines.length > maxLines) lines = lines.slice(0, maxLines);
      chosen = { size, lines, height: lines.length * size * lineHeight, overflow: true };
    }
    chosen.size = Math.floor(chosen.size * 10) / 10;
    return chosen;
  }

  root.CoverBreak = { tokenize, wrapGreedy, wrapBalanced, fitText, NO_LINE_START, NO_LINE_END };
})(typeof globalThis !== "undefined" ? globalThis : this);
