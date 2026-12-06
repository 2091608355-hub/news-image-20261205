// 2026-12-05 world news in one image.
// Generator: builds entry.png (1024x1024) from the six stories below.
// Run: node main.ts   (needs python3 + Pillow + Noto Sans CJK on this machine)
import { writeFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outPng = join(here, "entry.png");
const renderPy = join(here, "render.py");

type NewsItem = { tag: string; color: string; title: string; body: string };

const NEWS: NewsItem[] = [
  {
    tag: "俄乌冲突",
    color: "#C0392B",
    title: "乌克兰遭大规模空袭",
    body: "俄军一夜发射123架无人机、25枚巡航导弹，基辅等地遇袭，至少4人死亡、17人受伤，卡尼夫水电站受损。",
  },
  {
    tag: "巴基斯坦",
    color: "#B7791F",
    title: "矿场遇袭 多人被劫持",
    body: "分离武装袭击雷科迪克铜金矿营地，5人死亡、14人受伤，20多人一度被劫持，950多名工人最终获救。",
  },
  {
    tag: "中东局势",
    color: "#2471A3",
    title: "美军战机坠落霍尔木兹",
    body: "一架F-16在阿曼附近海域坠毁，飞行员获救；美军同周击落第二架疑似在海峡布雷的伊朗无人艇。",
  },
  {
    tag: "美国",
    color: "#6C3483",
    title: "博尔顿被判六个月监禁",
    body: "前国家安全顾问因违规保留国防信息认罪，被判六个月联邦监禁，处罚金225万美元。",
  },
  {
    tag: "非洲",
    color: "#1E8449",
    title: "冈比亚举行总统大选",
    body: "114万选民在1773个投票站投票，现任总统巴罗谋求第三个任期，面临六名挑战者。",
  },
  {
    tag: "中国航天",
    color: "#CA6F1E",
    title: "天问二号成功取样小行星",
    body: "中国探测器在距小行星约30米处完成取样，样品计划2027年返回地球，这是人类首次对这颗小行星取样。",
  },
];

const dataJson = JSON.stringify(NEWS);

const pythonCode = [
  "import json, sys",
  "from PIL import Image, ImageDraw, ImageFont",
  "W, H = 1024, 1024",
  "BOLD = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'",
  "REG = '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'",
  "def font(path, size):",
  "    return ImageFont.truetype(path, size)",
  "news = json.loads(sys.argv[1])",
  "img = Image.new('RGB', (W, H))",
  "d = ImageDraw.Draw(img)",
  "top = (15, 30, 52)",
  "bot = (20, 52, 84)",
  "for y in range(H):",
  "    t = y / max(1, H - 1)",
  "    c = tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3))",
  "    d.line([(0, y), (W, y)], fill=c)",
  "d.text((36, 34), 'WORLD NEWS  |  \\u4e16\\u754c\\u65b0\\u95fb', font=font(REG, 24), fill=(150, 190, 220))",
  "d.text((36, 64), '2026\\u5e7412\\u67085\\u65e5 \\u4e16\\u754c\\u5934\\u6761', font=font(BOLD, 56), fill=(255, 255, 255))",
  "d.text((36, 132), '\\u516d\\u6761\\u6700\\u503c\\u5f97\\u77e5\\u9053\\u7684\\u5927\\u4e8b  \\u00b7  \\u661f\\u671f\\u516d', font=font(REG, 24), fill=(170, 200, 225))",
  "d.line([(36, 168), (988, 168)], fill=(212, 175, 55), width=3)",
  "def wrap(text, f, maxw):",
  "    lines, cur = [], ''",
  "    for ch in text:",
  "        if d.textlength(cur + ch, font=f) <= maxw:",
  "            cur += ch",
  "        else:",
  "            lines.append(cur); cur = ch",
  "    if cur: lines.append(cur)",
  "    return lines",
  "mx, my, gap = 28, 188, 20",
  "cw = (W - mx * 2 - gap) // 2",
  "chh = (H - my - 58 - gap * 2) // 3",
  "for i, item in enumerate(news):",
  "    col, row = i % 2, i // 2",
  "    x0 = mx + col * (cw + gap)",
  "    y0 = my + row * (chh + gap)",
  "    x1, y1 = x0 + cw, y0 + chh",
  "    d.rounded_rectangle([x0, y0, x1, y1], radius=18, fill=(246, 248, 251))",
  "    d.rounded_rectangle([x0, y0, x0 + 10, y1], radius=5, fill=item['color'])",
  "    tag = item['tag']",
  "    tf = font(BOLD, 20)",
  "    tw = d.textlength(tag, font=tf) + 24",
  "    d.rounded_rectangle([x0 + 24, y0 + 18, x0 + 24 + tw, y0 + 52], radius=17, fill=item['color'])",
  "    d.text((x0 + 36, y0 + 24), tag, font=tf, fill=(255, 255, 255))",
  "    d.text((x0 + 24, y0 + 64), item['title'], font=font(BOLD, 27), fill=(18, 38, 60))",
  "    bf = font(REG, 21)",
  "    lines = wrap(item['body'], bf, cw - 48)",
  "    yy = y0 + 106",
  "    for ln in lines[:4]:",
  "        d.text((x0 + 24, yy), ln, font=bf, fill=(52, 68, 88))",
  "        yy += 30",
  "d.text((36, 982), '2026-12-05  \\u00b7  \\u65b0\\u95fb\\u8981\\u70b9\\u6574\\u7406  \\u00b7  \\u4ec5\\u4f9b\\u8d44\\u8baf\\u53c2\\u8003', font=font(REG, 20), fill=(160, 190, 215))",
  "img.save(sys.argv[2], 'PNG')",
  "print('saved', sys.argv[2], img.size)",
].join("\n");

writeFileSync(renderPy, pythonCode, "utf8");
execSync("python3 " + JSON.stringify(renderPy) + " " + JSON.stringify(dataJson) + " " + JSON.stringify(outPng), { stdio: "inherit" });

// Validation: the PNG must exist, be 1024x1024, and carry real content.
if (!existsSync(outPng)) throw new Error("entry.png was not created");
const buf = readFileSync(outPng);
if (buf.length < 50000) throw new Error("entry.png too small: " + buf.length + " bytes");
if (buf.readUInt32BE(16) !== 1024 || buf.readUInt32BE(20) !== 1024) {
  throw new Error("entry.png is not 1024x1024");
}
if (NEWS.length !== 6) throw new Error("expected 6 news items, got " + NEWS.length);
for (const n of NEWS) {
  if (!n.title || !n.body || n.body.length < 20) throw new Error("bad news item: " + n.title);
}
console.log("done:", outPng, "exists:", existsSync(outPng));
console.log("checked: 1024x1024, size " + statSync(outPng).size + " bytes, 6 items ok");
