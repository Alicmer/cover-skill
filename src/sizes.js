/** Platform canvases and safe areas, in output pixels. */

export const SIZES = {
  xhs: {
    id: "xhs",
    label: "Xiaohongshu 3:4",
    labelZh: "小红书 3:4",
    width: 1242,
    height: 1660,
    orient: "portrait",
    // Feed chrome sits near the bottom edge; keep type inset.
    safe: { top: 108, right: 92, bottom: 132, left: 92 },
  },
  douyin: {
    id: "douyin",
    label: "Douyin / video 9:16",
    labelZh: "抖音 / 视频 9:16",
    width: 1080,
    height: 1920,
    orient: "tall",
    // Right rail holds like/comment controls; bottom holds caption and account.
    safe: { top: 168, right: 168, bottom: 360, left: 80 },
  },
  bilibili: {
    id: "bilibili",
    label: "Bilibili 16:10",
    labelZh: "B站 16:10",
    width: 1920,
    height: 1200,
    orient: "landscape",
    safe: { top: 84, right: 100, bottom: 84, left: 100 },
  },
  wechat: {
    id: "wechat",
    label: "WeChat header 900×383",
    labelZh: "公众号头图 900×383",
    width: 900,
    height: 383,
    orient: "banner",
    // Share cards crop toward the center; keep the title in the middle band.
    safe: { top: 40, right: 52, bottom: 40, left: 52 },
  },
  "wechat-wide": {
    id: "wechat-wide",
    label: "WeChat 2.35:1",
    labelZh: "公众号 2.35:1",
    width: 1080,
    height: 460,
    orient: "banner",
    safe: { top: 46, right: 60, bottom: 46, left: 60 },
  },
  square: {
    id: "square",
    label: "Square 1:1",
    labelZh: "方形 1:1",
    width: 1080,
    height: 1080,
    orient: "square",
    safe: { top: 76, right: 76, bottom: 76, left: 76 },
  },
};

const ALIASES = {
  xiaohongshu: "xhs",
  rednote: "xhs",
  "3:4": "xhs",
  "3x4": "xhs",
  dy: "douyin",
  tiktok: "douyin",
  video: "douyin",
  "9:16": "douyin",
  "9x16": "douyin",
  bili: "bilibili",
  "16:10": "bilibili",
  "16x10": "bilibili",
  "wechat-header": "wechat",
  gzh: "wechat",
  "900x383": "wechat",
  "2.35:1": "wechat-wide",
  "2.35": "wechat-wide",
  "1:1": "square",
  "1x1": "square",
};

export function resolveSize(name) {
  const key = String(name || "xhs").trim().toLowerCase();
  const id = SIZES[key] ? key : ALIASES[key];
  if (!id) {
    const known = [...Object.keys(SIZES), ...Object.keys(ALIASES)].join(", ");
    throw new Error(`Unknown size "${name}". Use one of: ${known}`);
  }
  return SIZES[id];
}

export function listSizes() {
  return Object.values(SIZES);
}
