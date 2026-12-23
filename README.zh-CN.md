![cover-skill 样张](gallery/hero.png)

# cover-skill

在本地生成小红书、抖音、B站和公众号封面：中文字体正确，尺寸对准平台，不调用付费接口。

[English](README.md)

cover-skill 是一个 Agent Skill，外加一个本地渲染器。输入标题、平台尺寸和风格，输出 PNG。标题使用仓库内的中文展示字体，会自动断行，并避开各平台的安全区。也可以垫一张照片。

## 安装

```bash
npx skills add Alicmer/cover-skill
```

这条命令会获取 GitHub 仓库并安装 `SKILL.md`。命令访问不到 GitHub 时，先克隆再从本地目录安装：

```bash
git clone https://github.com/Alicmer/cover-skill.git
cd cover-skill
npx skills add .
npm install
npx playwright install chromium
```

机器上已有 Chrome 或 Chromium 时，也可以设置 `CHROME_PATH`。

## 使用

```bash
node bin/cover-skill.js render \
  --title "把复杂的事讲清楚" \
  --subtitle "一份给创作者的写作方法" \
  --kicker "十二月刊" \
  --size xhs \
  --style editorial \
  --out cover.png
```

一次导出多个风格和尺寸：

```bash
node bin/cover-skill.js batch \
  --title "新春快乐" \
  --subtitle "愿作品比口号先到" \
  --styles spring,christmas,newyear \
  --sizes xhs,douyin,wechat,bilibili,square \
  --out-dir ./out
```

查看模板和尺寸：

```bash
node bin/cover-skill.js list
node bin/cover-skill.js sizes
```

教程和清单用 `--items "第一步|第二步|第三步"`。测评封面用 `--score 9.2`。

照片可以铺满画布，也可以放进画框。`--avatar` 会加上圆形头像：

```bash
node bin/cover-skill.js render \
  --title "把复杂的事讲清楚" \
  --subtitle "一张照片，也能把标题放稳" \
  --size xhs \
  --style editorial \
  --image ./photo.jpg \
  --avatar ./avatar.png \
  --out cover.png

node bin/cover-skill.js render \
  --title "先把标题写短" \
  --size xhs \
  --style impact \
  --image ./photo.jpg \
  --image-fit framed \
  --out cover-framed.png
```

渲染器会在照片上加一层遮罩，保证标题能读清。

## 尺寸

| 参数 | 像素 | 平台 |
| --- | --- | --- |
| `xhs` | 1242×1660 | 小红书 3:4 |
| `douyin` | 1080×1920 | 抖音 / 视频 9:16 |
| `bilibili` | 1920×1200 | B站 16:10 |
| `wechat` | 900×383 | 公众号头图 |
| `wechat-wide` | 1080×460 | 公众号 2.35:1 |
| `square` | 1080×1080 | 1:1 |

![各平台尺寸样张](gallery/sizes.png)

## 样张

26 套模板，均按小红书 3:4 渲染：

| | | | |
| --- | --- | --- | --- |
| ![editorial](gallery/templates/editorial.png) | ![swiss](gallery/templates/swiss.png) | ![impact](gallery/templates/impact.png) | ![tutorial](gallery/templates/tutorial.png) |
| 杂志编辑 | 瑞士网格 | 大字冲击 | 教程步骤 |
| ![checklist](gallery/templates/checklist.png) | ![review](gallery/templates/review.png) | ![howto](gallery/templates/howto.png) | ![christmas](gallery/templates/christmas.png) |
| 清单核对 | 测评打分 | 手把手 | 圣诞 |
| ![newyear](gallery/templates/newyear.png) | ![spring](gallery/templates/spring.png) | ![minimal](gallery/templates/minimal.png) | ![magazine](gallery/templates/magazine.png) |
| 新年 2027 | 春节 | 极简留白 | 封面杂志 |
| ![retro](gallery/templates/retro.png) | ![tech](gallery/templates/tech.png) | ![cute](gallery/templates/cute.png) | ![neon](gallery/templates/neon.png) |
| 复古印刷 | 科技暗色 | 可爱贴纸 | 霓虹夜色 |
| ![kraft](gallery/templates/kraft.png) | ![duotone](gallery/templates/duotone.png) | ![quote](gallery/templates/quote.png) | ![brief](gallery/templates/brief.png) |
| 牛皮手帐 | 双色分割 | 金句卡片 | 数据简报 |
| ![film](gallery/templates/film.png) | ![memphis](gallery/templates/memphis.png) | ![inkwash](gallery/templates/inkwash.png) | ![brutal](gallery/templates/brutal.png) |
| 电影海报 | 孟菲斯几何 | 水墨留白 | 粗野主义 |
| ![aurora](gallery/templates/aurora.png) | ![newsprint](gallery/templates/newsprint.png) | | |
| 柔光渐变 | 报纸头版 | | |

![动态样张](gallery/showcase.gif)

照片样张使用可公开使用的实拍图。书桌和图书馆照片为 CC0。头像裁切来自 Shixart1985 的 CC BY 2.0 肖像。来源和署名见 [gallery/photos/ATTRIBUTION.md](gallery/photos/ATTRIBUTION.md)。

| 铺满照片和头像 | 画框照片 |
| --- | --- |
| ![照片封面](gallery/photo/editorial-photo.png) | ![画框封面](gallery/photo/impact-photo-framed.png) |

重新生成样张：`npm run gallery`。

## 模板

`editorial`、`swiss`、`impact`、`tutorial`、`checklist`、`review`、`howto`、`christmas`、`newyear`、`spring`、`minimal`、`magazine`、`retro`、`tech`、`cute`、`neon`、`kraft`、`duotone`、`quote`、`brief`、`film`、`memphis`、`inkwash`、`brutal`、`aurora`、`newsprint`。

## 和常见封面 Skill 的差别

常见做法是让图像模型直接画封面，或者做小红书组图。图像模型仍然容易把汉字画坏。cover-skill 在本地排中文，按平台画布出图，并且一条命令就能批量导出。相近项目见 [docs/competitors.md](docs/competitors.md)。

## 字体

标题使用可再分发的展示字体，比正文更重：站酷庆科黄油体、站酷小薇体、马善政毛笔楷书、刘建毛草。Noto Sans SC 与 Noto Serif SC 继续用于副标题和缺字回退。六套字体都是 SIL Open Font License 1.1。说明见 [fonts/README.md](fonts/README.md) 和 `licenses/`。OFL 允许把字体随本软件一起再分发。

## 相关项目

- [recap-skill](https://github.com/Alicmer/recap-skill) — 把笔记、Markdown 或 CSV 做成可滚动的回顾页、长图和社交卡片。
- [repo-launch-kit](https://github.com/Alicmer/repo-launch-kit) — 生成 README 横幅、社交预览卡片、终端演示 GIF，以及中英双语发布草稿。
- [carousel-skill](https://github.com/Alicmer/carousel-skill) — 把一份提纲做成小红书风格的多图轮播：一张封面，加上内容页。
- [deck-skill](https://github.com/Alicmer/deck-skill) — 把一份 Markdown 提纲做成 16:9 演示幻灯片，导出每页 PNG 和整套 PDF。

## 许可证

MIT。附带字体仍遵循 SIL Open Font License 1.1。样张照片沿用 [gallery/photos/ATTRIBUTION.md](gallery/photos/ATTRIBUTION.md) 中的原许可证。
