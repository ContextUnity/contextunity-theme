#!/usr/bin/env node
// Verifies INV-THEME-COMPLETENESS and INV-THEME-CONTRAST for every theme in src/themes/*.css
import fs from "node:fs";
import path from "node:path";

const THEMES_DIR = path.resolve("src/themes");

const CONTRAST_PAIRS = [
  ["--cu-text", "--cu-bg", 4.5],
  ["--cu-text", "--cu-surface", 4.5],
  ["--cu-text-muted", "--cu-bg", 4.5],
  ["--cu-text-muted", "--cu-surface", 4.5],
  ["--cu-primary-fg", "--cu-primary", 4.5],
  ["--cu-primary-fg", "--cu-primary-hover", 4.5],
];

function parseHex(hex) {
  const m = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  let s = m[1];
  if (s.length === 3) s = s.split("").map((c) => c + c).join("");
  return [
    parseInt(s.slice(0, 2), 16),
    parseInt(s.slice(2, 4), 16),
    parseInt(s.slice(4, 6), 16),
  ];
}

function luminance([r, g, b]) {
  const ch = [r, g, b].map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrast(hexA, hexB) {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  if (!a || !b) return null;
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function parseModeBlocks(css) {
  const modes = { light: {}, dark: {} };
  const blockRe = /([^{}]+)\{([^{}]+)\}/g;
  let match;
  while ((match = blockRe.exec(css)) !== null) {
    const sel = match[1];
    const body = match[2];
    const target = sel.includes('data-color-scheme="light"')
      ? "light"
      : sel.includes('data-color-scheme="dark"')
        ? "dark"
        : null;
    if (!target) continue;
    for (const line of body.split(";")) {
      const m = line.match(/(--cu-[a-z0-9-]+)\s*:\s*([^;]+)/i);
      if (m) modes[target][m[1]] = m[2].trim();
    }
  }
  return modes;
}

const files = fs.readdirSync(THEMES_DIR).filter((f) => f.endsWith(".css"));
let failed = false;

for (const file of files) {
  const css = fs.readFileSync(path.join(THEMES_DIR, file), "utf8");
  const modes = parseModeBlocks(css);
  const lightKeys = Object.keys(modes.light).sort();
  const darkKeys = Object.keys(modes.dark).sort();

  const missingInLight = darkKeys.filter((k) => !(k in modes.light));
  const missingInDark = lightKeys.filter((k) => !(k in modes.dark));
  if (missingInLight.length || missingInDark.length) {
    console.error(`[FAIL] ${file}: incomplete tokens`, { missingInLight, missingInDark });
    failed = true;
  }

  for (const mode of ["light", "dark"]) {
    for (const [fg, bg, min] of CONTRAST_PAIRS) {
      const ratio = contrast(modes[mode][fg] || "", modes[mode][bg] || "");
      if (ratio !== null && ratio < min) {
        console.error(`[FAIL] ${file} (${mode}): ${fg} on ${bg} = ${ratio.toFixed(2)}:1 (< ${min}:1)`);
        failed = true;
      }
    }
  }

  if (!failed) {
    console.log(`[OK] ${file}: ${lightKeys.length} tokens in light + dark, contrast pairs pass`);
  }
}

process.exit(failed ? 1 : 0);
