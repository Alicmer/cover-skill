# Competitors

Search date: 2026-12-23. Star counts are GitHub stargazer counts on that date. This note records nearby Agent Skills for covers, posters, thumbnails, and social cards. cover-skill does not copy their code.

The gap cover-skill is built for: a local, deterministic renderer that outputs ready-to-post PNGs at Chinese platform sizes, with real Chinese typography, and one command that batches several templates and sizes. No paid image API.

## Closest projects

| Project | Stars | What it does | Where cover-skill differs |
| --- | ---: | --- | --- |
| [op7418/guizang-social-card-skill](https://github.com/op7418/guizang-social-card-skill) | 8628 | Xiaohongshu carousels, Live Photos, and WeChat 21:9 + 1:1 cover pairs. Editorial and Swiss systems, 28 layouts, HTML to PNG with Playwright. AGPL-3.0. | Carousel and deck layouts, not a one-shot cover batch. Sizes stop at XHS 1080×1440, WeChat 21:9, and 1:1. cover-skill targets single covers and posters: XHS 1242×1660, Douyin 9:16, Bilibili 16:10, WeChat 900×383 and 2.35:1, plus square, and renders many templates and sizes in one command. MIT. |
| [SpaceZephyr/creator-buddy](https://github.com/SpaceZephyr/creator-buddy) | 2128 | A creator toolbox. Cover skills such as `space-xhs-cover` and `space-gzh-cover` lean on the host agent's image generation. | Image-model covers can garble Chinese glyphs. cover-skill sets type with bundled OFL fonts and never calls a paid API. |
| [joeseesun/qiaomu-mondo-poster-design](https://github.com/joeseesun/qiaomu-mondo-poster-design) | 1481 | Prompt skill for Mondo-like posters, book covers, and album art. Default 9:16. Mentions WeChat and Xiaohongshu. | Prompt and style transfer for an image model. No local Chinese typesetting, no platform-size batch. |
| [pyang5166/gbro-cover-design](https://github.com/pyang5166/gbro-cover-design) | 1070 | Asks three rounds of questions, then writes a 3:4 cover prompt with a consistent face. | Prompt generator for portrait covers. Does not render a PNG. |
| [axtonliu/smart-illustrator](https://github.com/axtonliu/smart-illustrator) | 580 | Article illustrations plus a cover mode for YouTube, WeChat, and Xiaohongshu. Gemini, Excalidraw, or Mermaid backends. | Illustration pipeline with an external model API. cover-skill is offline typography. |
| [geekjourneyx/claude-design-card](https://github.com/geekjourneyx/claude-design-card) | 481 | Design cards in 14 formats, including platform covers, following an Anthropic-like visual system. Playwright. | Broader card formats and one house style. cover-skill is Chinese-platform cover sizes, CJK line breaking, and 24+ distinct cover templates. |
| [oil-oil/oil-cover](https://github.com/oil-oil/oil-cover) | 356 | Video-frame covers for Xiaohongshu 3:4, Bilibili 4:3, and 16:9. Script mode uses a ZenMux key; agent mode uses the host image tool. | Needs a source video or screenshot and usually an image model. Bilibili output is 4:3 / 16:9, not 16:10. cover-skill starts from title text. |
| [hongfamonvAI/oh-my-cover-design](https://github.com/hongfamonvAI/oh-my-cover-design) | 307 | Reads an article and returns a Xiaohongshu cover prompt in one of 10 composition styles. | Prompt only. |
| [Vivixiao980/xhs-cover-skill](https://github.com/Vivixiao980/xhs-cover-skill) | 242 | Xiaohongshu covers, 18 preset styles. Prefers Codex image generation, with a Gemini fallback. | Image generation, Xiaohongshu-first, API fallback. |
| [ponyodong2026/ponyo-cover-anchor-system](https://github.com/ponyodong2026/ponyo-cover-anchor-system) | 241 | Xiaohongshu cover skill organized around information density and visual anchors. | Design method for XHS covers, not a multi-size local renderer. |

## Smaller or narrower skills

| Project | Stars | Notes |
| --- | ---: | --- |
| [howardz27/poster-generator-skill](https://github.com/howardz27/poster-generator-skill) | 59 | Text-to-poster skill using visual grammar cards. Not Chinese platform sizes. |
| [EwingYangs/social-media-cover](https://github.com/EwingYangs/social-media-cover) | 6 | HTML screenshot covers for Xiaohongshu, Douyin, Bilibili, and WeChat. Same general rendering idea, much smaller scope, no bundled gallery of 24 templates. |
| [buptweixin/xiaohongshu_skills](https://github.com/buptweixin/xiaohongshu_skills) | 2 | Xiaohongshu text cards as SVG, PNG, and JPG. |
| [stimQQ/coverbean-skill](https://github.com/stimQQ/coverbean-skill) | 1 | Multi-platform crops after a paid `gpt-image-2-all` render. |
| [AI-CiCi-544/xhs-cover-aisisi](https://github.com/AI-CiCi-544/xhs-cover-aisisi) | — | XHS 3:4 tech covers: model paints a text-free background, Python overlays a real Chinese font. One visual system, needs a persona photo and an image tool. |
| [peituka/skills](https://github.com/peituka/skills) | 0 | Art-direction skill for headers, social covers, and thumbnails, using whatever image generation the agent already has. |
| [jigneshis/typography-mastery-skill](https://github.com/jigneshis/typography-mastery-skill) | 0 | Typography advice and image-editing prompts for thumbnails, covers, and posters. No renderer. |

## Difference, in one line

Most popular cover skills either write an image-model prompt or generate a Xiaohongshu carousel. cover-skill renders the finished PNG locally: Chinese platform canvases, OFL Chinese fonts, automatic title breaks, safe areas, and batch output across templates and sizes.
