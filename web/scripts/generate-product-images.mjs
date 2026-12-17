// Generates the minimal placeholder product illustrations in public/images.
// Run with: node scripts/generate-product-images.mjs
// The output is committed, so this only needs to run when the mock catalog changes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images", "products");
mkdirSync(outDir, { recursive: true });

/** Each shape is drawn around (400, 500) on an 800×1000 canvas. */
const shapes = {
  tee: (c) => `
    <path d="M300 300 L230 330 L170 430 L240 470 L280 420 L280 720 L520 720 L520 420 L560 470 L630 430 L570 330 L500 300 Q400 350 300 300 Z" fill="${c.main}"/>
    <path d="M300 300 Q400 350 500 300" fill="none" stroke="${c.dark}" stroke-width="10" stroke-linecap="round"/>`,
  sweater: (c) => `
    <path d="M300 290 L220 320 L160 640 L230 655 L285 430 L280 720 L520 720 L515 430 L570 655 L640 640 L580 320 L500 290 Q400 340 300 290 Z" fill="${c.main}"/>
    <path d="M300 290 Q400 340 500 290" fill="none" stroke="${c.dark}" stroke-width="14" stroke-linecap="round"/>
    <rect x="280" y="690" width="240" height="30" fill="${c.dark}" opacity="0.5"/>`,
  tote: (c) => `
    <path d="M330 420 Q330 250 400 250 Q470 250 470 420" fill="none" stroke="${c.dark}" stroke-width="16"/>
    <path d="M260 400 L540 400 L560 730 L240 730 Z" fill="${c.main}"/>
    <rect x="320" y="500" width="160" height="90" rx="6" fill="${c.dark}" opacity="0.25"/>`,
  backpack: (c) => `
    <path d="M360 300 Q360 240 400 240 Q440 240 440 300" fill="none" stroke="${c.dark}" stroke-width="14"/>
    <rect x="270" y="290" width="260" height="440" rx="70" fill="${c.main}"/>
    <rect x="310" y="520" width="180" height="160" rx="30" fill="${c.dark}" opacity="0.35"/>
    <path d="M300 380 Q400 340 500 380" fill="none" stroke="${c.dark}" stroke-width="8" opacity="0.6"/>`,
  mug: (c) => `
    <path d="M500 430 Q610 430 610 530 Q610 630 500 630" fill="none" stroke="${c.main}" stroke-width="34"/>
    <rect x="250" y="380" width="270" height="340" rx="40" fill="${c.main}"/>
    <ellipse cx="385" cy="390" rx="135" ry="24" fill="${c.dark}" opacity="0.45"/>`,
  vase: (c) => `
    <path d="M360 260 L440 260 L440 330 Q560 420 540 560 Q520 710 400 730 Q280 710 260 560 Q240 420 360 330 Z" fill="${c.main}"/>
    <ellipse cx="400" cy="262" rx="40" ry="10" fill="${c.dark}" opacity="0.5"/>
    <path d="M300 520 Q400 560 500 520" fill="none" stroke="${c.dark}" stroke-width="8" opacity="0.35"/>`,
  lamp: (c) => `
    <path d="M300 250 L500 250 L570 440 L230 440 Z" fill="${c.main}"/>
    <rect x="390" y="440" width="20" height="240" fill="${c.dark}"/>
    <ellipse cx="400" cy="700" rx="110" ry="26" fill="${c.dark}"/>`,
  candle: (c) => `
    <path d="M400 300 Q425 340 400 370 Q375 340 400 300 Z" fill="#E8A23A"/>
    <rect x="396" y="365" width="8" height="40" fill="${c.dark}"/>
    <rect x="290" y="400" width="220" height="320" rx="24" fill="${c.main}"/>
    <rect x="290" y="520" width="220" height="110" fill="${c.dark}" opacity="0.25"/>`,
  watch: (c) => `
    <rect x="345" y="220" width="110" height="560" rx="30" fill="${c.dark}"/>
    <circle cx="400" cy="500" r="130" fill="${c.main}"/>
    <circle cx="400" cy="500" r="105" fill="#FAFAF9"/>
    <path d="M400 500 L400 425 M400 500 L455 520" stroke="${c.dark}" stroke-width="10" stroke-linecap="round"/>`,
  sunglasses: (c) => `
    <rect x="180" y="420" width="190" height="150" rx="60" fill="${c.main}"/>
    <rect x="430" y="420" width="190" height="150" rx="60" fill="${c.main}"/>
    <path d="M370 460 Q400 430 430 460" fill="none" stroke="${c.dark}" stroke-width="16"/>
    <path d="M200 450 Q260 430 300 450" fill="none" stroke="#FFFFFF" stroke-width="8" opacity="0.35" stroke-linecap="round"/>`,
  cap: (c) => `
    <path d="M250 560 Q250 350 420 350 Q560 360 570 560 Z" fill="${c.main}"/>
    <path d="M250 560 L660 560 Q640 610 540 610 L250 600 Z" fill="${c.dark}"/>
    <circle cx="415" cy="352" r="14" fill="${c.dark}"/>`,
  sneaker: (c) => `
    <path d="M190 600 Q200 470 300 450 Q350 520 430 520 L560 560 Q640 580 640 640 L190 640 Z" fill="${c.main}"/>
    <rect x="180" y="640" width="470" height="40" rx="18" fill="${c.dark}"/>
    <path d="M330 500 L370 470 M360 520 L400 490 M390 530 L430 500" stroke="${c.dark}" stroke-width="10" stroke-linecap="round"/>`,
  throw: (c) => `
    <rect x="220" y="340" width="360" height="340" rx="30" fill="${c.main}"/>
    <rect x="220" y="440" width="360" height="40" fill="${c.dark}" opacity="0.35"/>
    <rect x="220" y="540" width="360" height="40" fill="${c.dark}" opacity="0.35"/>
    <path d="M240 680 L240 720 M280 680 L280 720 M320 680 L320 720 M360 680 L360 720 M400 680 L400 720 M440 680 L440 720 M480 680 L480 720 M520 680 L520 720 M560 680 L560 720" stroke="${c.main}" stroke-width="8"/>`,
  wallet: (c) => `
    <rect x="220" y="380" width="360" height="260" rx="28" fill="${c.main}"/>
    <path d="M220 470 L580 470" stroke="${c.dark}" stroke-width="10" opacity="0.5"/>
    <rect x="470" y="500" width="110" height="70" rx="16" fill="${c.dark}"/>`,
};

/** [file name, shape, background, main, dark] */
const images = [
  ["essential-tee-white", "tee", "#F1EFEA", "#FFFFFF", "#D6D3CD"],
  ["essential-tee-black", "tee", "#E7E5E0", "#2A2927", "#11100F"],
  ["merino-sweater", "sweater", "#ECE7DF", "#B9A58A", "#8D7A61"],
  ["merino-sweater-navy", "sweater", "#E4E7EB", "#34445A", "#1F2A3A"],
  ["canvas-tote", "tote", "#EFEBE3", "#DCCDB4", "#9C8B6E"],
  ["everyday-backpack", "backpack", "#E6E9E4", "#5D6B5A", "#3B4639"],
  ["leather-wallet", "wallet", "#F0E9E2", "#9A6744", "#6B4429"],
  ["stoneware-mug", "mug", "#EEECE8", "#D9D4CB", "#A9A296"],
  ["ceramic-vase", "vase", "#ECE8E1", "#C9B79C", "#9A876B"],
  ["arc-table-lamp", "lamp", "#EDEAE4", "#E9E2D3", "#4A4743"],
  ["soy-candle", "candle", "#F1ECE6", "#E7DCCB", "#8E7F69"],
  ["wool-throw", "throw", "#E9E6E1", "#A8B0A3", "#6F786A"],
  ["minimal-watch", "watch", "#EBEAE7", "#3A3936", "#6E6A63"],
  ["round-sunglasses", "sunglasses", "#EEEBE6", "#2F2E2C", "#1A1918"],
  ["cotton-cap", "cap", "#E8EAE6", "#C8C2B5", "#8F887A"],
  ["court-sneaker", "sneaker", "#EFEDE9", "#FAFAF8", "#CFCAC2"],
];

for (const [name, shape, bg, main, dark] of images) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <rect width="800" height="1000" fill="${bg}"/>
  <ellipse cx="400" cy="790" rx="230" ry="22" fill="#000000" opacity="0.06"/>${shapes[shape]({ main, dark })}
</svg>
`;
  writeFileSync(join(outDir, `${name}.svg`), svg);
}

// Hero still life: lamp, vase and mug grouped on a shelf.
const hero = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1000" width="1200" height="1000">
  <rect width="1200" height="1000" fill="#ECE8E1"/>
  <rect x="0" y="760" width="1200" height="240" fill="#E2DDD4"/>
  <g transform="translate(120 70)">${shapes.lamp({ main: "#F4EFE6", dark: "#4A4743" })}</g>
  <g transform="translate(330 120) scale(0.9)">${shapes.vase({ main: "#C9B79C", dark: "#9A876B" })}</g>
  <g transform="translate(560 250) scale(0.62)">${shapes.mug({ main: "#D9D4CB", dark: "#A9A296" })}</g>
</svg>
`;
writeFileSync(join(root, "public", "images", "hero.svg"), hero);

console.log(`Wrote ${images.length} product images and hero.svg`);
