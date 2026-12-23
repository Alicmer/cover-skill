![cover-skill hero grid](gallery/hero.png)

# cover-skill

Local Chinese covers and posters for Xiaohongshu, Douyin, Bilibili, and WeChat — real fonts, exact platform sizes, no paid API.

[中文说明](README.zh-CN.md)

cover-skill is an Agent Skill plus a small renderer. Give it a title, a platform size, and a style. It writes a PNG with Noto Sans SC or Noto Serif SC, automatic Chinese line breaks, and safe areas for each platform.

## Install

```bash
npx skills add cover-skill
```

From a local clone, install the skill from this directory, then install the renderer:

```bash
npm install
npx playwright install chromium
```

Chrome or Chromium on the machine also works. Point `CHROME_PATH` at the binary if the renderer cannot find it.

## Use

```bash
node bin/cover-skill.js render \
  --title "把复杂的事讲清楚" \
  --subtitle "一份给创作者的写作方法" \
  --kicker "十二月刊" \
  --size xhs \
  --style editorial \
  --out cover.png
```

Batch several templates and sizes at once:

```bash
node bin/cover-skill.js batch \
  --title "新春快乐" \
  --subtitle "愿作品比口号先到" \
  --styles spring,christmas,newyear \
  --sizes xhs,douyin,wechat,bilibili,square \
  --out-dir ./out
```

List templates and sizes:

```bash
node bin/cover-skill.js list
node bin/cover-skill.js sizes
```

Tutorial and checklist covers take steps with `--items "第一步|第二步|第三步"`. Review covers take `--score 9.2`.

## Sizes

| Size | Pixels | Platform |
| --- | --- | --- |
| `xhs` | 1242×1660 | Xiaohongshu 3:4 |
| `douyin` | 1080×1920 | Douyin / video 9:16 |
| `bilibili` | 1920×1200 | Bilibili 16:10 |
| `wechat` | 900×383 | WeChat official account header |
| `wechat-wide` | 1080×460 | WeChat 2.35:1 |
| `square` | 1080×1080 | 1:1 |

![Platform size samples](gallery/sizes.png)

## Gallery

Every template, rendered at Xiaohongshu 3:4:

| | | | |
| --- | --- | --- | --- |
| ![editorial](gallery/templates/editorial.png) | ![swiss](gallery/templates/swiss.png) | ![impact](gallery/templates/impact.png) | ![tutorial](gallery/templates/tutorial.png) |
| editorial | swiss | impact | tutorial |
| ![checklist](gallery/templates/checklist.png) | ![review](gallery/templates/review.png) | ![howto](gallery/templates/howto.png) | ![christmas](gallery/templates/christmas.png) |
| checklist | review | howto | christmas |
| ![newyear](gallery/templates/newyear.png) | ![spring](gallery/templates/spring.png) | ![minimal](gallery/templates/minimal.png) | ![magazine](gallery/templates/magazine.png) |
| newyear | spring | minimal | magazine |
| ![retro](gallery/templates/retro.png) | ![tech](gallery/templates/tech.png) | ![cute](gallery/templates/cute.png) | ![neon](gallery/templates/neon.png) |
| retro | tech | cute | neon |
| ![kraft](gallery/templates/kraft.png) | ![duotone](gallery/templates/duotone.png) | ![quote](gallery/templates/quote.png) | ![brief](gallery/templates/brief.png) |
| kraft | duotone | quote | brief |
| ![film](gallery/templates/film.png) | ![memphis](gallery/templates/memphis.png) | ![inkwash](gallery/templates/inkwash.png) | ![brutal](gallery/templates/brutal.png) |
| film | memphis | inkwash | brutal |
| ![aurora](gallery/templates/aurora.png) | ![newsprint](gallery/templates/newsprint.png) | | |
| aurora | newsprint | | |

![Showcase](gallery/showcase.gif)

Rebuild the gallery with `npm run gallery`.

## Templates

`editorial`, `swiss`, `impact`, `tutorial`, `checklist`, `review`, `howto`, `christmas`, `newyear`, `spring`, `minimal`, `magazine`, `retro`, `tech`, `cute`, `neon`, `kraft`, `duotone`, `quote`, `brief`, `film`, `memphis`, `inkwash`, `brutal`, `aurora`, `newsprint`.

## Why this exists

Most cover skills either prompt an image model or lay out a Xiaohongshu carousel. Image models still break Chinese characters. cover-skill sets the type locally, at the canvas size the platform asks for, and can export a batch in one command. Notes on nearby projects are in [docs/competitors.md](docs/competitors.md).

## Fonts

Noto Sans SC and Noto Serif SC are bundled under the SIL Open Font License 1.1. See [fonts/README.md](fonts/README.md) and `licenses/`. The OFL allows redistribution with this software.

## License

MIT. The bundled fonts stay under the SIL Open Font License 1.1.
