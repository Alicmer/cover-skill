---
name: cover-skill
description: Render ready-to-post Chinese typography covers and posters for Xiaohongshu, Douyin, Bilibili, WeChat, and square posts. Use when the user asks for a 封面, 海报, cover, poster, or thumbnail and wants a local PNG with real Chinese fonts.
---

# cover-skill

Turn a title into a finished cover PNG. Rendering is local: HTML/CSS, bundled Chinese display fonts, and a headless browser. No paid API.

## When to use

- The user wants a Xiaohongshu, Douyin, Bilibili, or WeChat cover or poster.
- Chinese text must stay sharp. Do not ask an image model to draw the title.
- The user wants several templates or sizes from one command.

## Setup

From this skill directory:

```bash
npm install
npx playwright install chromium
```

If Chrome or Chromium is already installed, set `CHROME_PATH` and skip the browser download.

## Render one cover

```bash
node bin/cover-skill.js render \
  --title "把复杂的事讲清楚" \
  --subtitle "一份给创作者的写作方法" \
  --kicker "十二月刊" \
  --size xhs \
  --style editorial \
  --out cover.png
```

Required: `--title`.

Useful options:

- `--subtitle`, `--kicker`, `--brand`, `--meta`
- `--items "第一步|第二步|第三步"` for `tutorial`, `checklist`, and `howto`
- `--score 9.2` for `review`, or a short stat such as `3×` for `brief`
- `--image path.jpg` for a background photo. Default is full-bleed with a readable scrim.
- `--image-fit framed` to inset the photo in a frame
- `--avatar path.png` for a circular portrait
- `--size`: `xhs`, `douyin`, `bilibili`, `wechat`, `wechat-wide`, `square`
- `--style`: one template id from `node bin/cover-skill.js list`

Use a literal newline in `--title` only when the user wants a manual break. Otherwise the renderer breaks Chinese lines itself, including punctuation rules.

## Batch

One command can write every requested template and size:

```bash
node bin/cover-skill.js batch \
  --title "新春快乐" \
  --subtitle "愿作品比口号先到" \
  --kicker "春节" \
  --styles spring,editorial,impact \
  --sizes xhs,douyin,wechat,square \
  --out-dir ./out
```

`--styles all` and `--sizes all` are allowed. Prefer a short list unless the user asks to compare everything.

## Sizes

| id | pixels | use |
| --- | --- | --- |
| `xhs` | 1242×1660 | Xiaohongshu 3:4 |
| `douyin` | 1080×1920 | Douyin / video 9:16 |
| `bilibili` | 1920×1200 | Bilibili 16:10 |
| `wechat` | 900×383 | WeChat official account header |
| `wechat-wide` | 1080×460 | WeChat 2.35:1 |
| `square` | 1080×1080 | 1:1 |

Safe areas are built in. Douyin keeps the right rail and bottom caption clear. WeChat headers keep the title in the center band.

## How to choose a style

- Tutorial or steps: `tutorial`, `howto`
- Checklist: `checklist`
- Review or score: `review`, `brief`
- Festival: `christmas`, `newyear`, `spring`
- Quiet: `minimal`, `editorial`, `inkwash`, `aurora`
- Loud: `impact`, `brutal`, `neon`, `swiss`
- Magazine or print: `magazine`, `newsprint`, `retro`, `film`

Run `node bin/cover-skill.js list` for the full set.

## After rendering

Open the PNG and check three things before handing it over:

1. The title is fully visible and the Chinese glyphs are intact.
2. The subtitle does not collide with the footer.
3. The file size matches the platform table above.

If the title is long, shorten the copy or pass a manual line break. Do not switch to an image model for the lettering.
