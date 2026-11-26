import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

import { describe, expect, it } from "vitest";

const tokensPath = resolve(process.cwd(), "app/styles/tokens.css");
const tokensCss = readFileSync(tokensPath, "utf8");
const darkBlock = tokensCss.split('[data-theme="dark"]')[1] ?? "";

function token(name: string, source = tokensCss): string {
  const match = source.match(
    new RegExp(`--aurel-${name}:\\s*(#[0-9a-fA-F]{6})`),
  );
  if (!match) throw new Error(`Missing token --aurel-${name}`);
  return match[1];
}

function luminance(hex: string): number {
  const channels = hex
    .slice(1)
    .match(/../g)!
    .map((part) => parseInt(part, 16) / 255)
    .map((value) =>
      value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
    );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a: string, b: string): number {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

describe("Midnight Titanium token contrast", () => {
  const light = {
    canvas: token("canvas"),
    surface: token("surface"),
    ink: token("ink"),
    muted: token("ink-muted"),
    accent: token("accent"),
  };
  const dark = {
    canvas: token("canvas", darkBlock),
    surface: token("surface", darkBlock),
    ink: token("ink", darkBlock),
    muted: token("ink-muted", darkBlock),
    accent: token("accent", darkBlock),
  };

  it("keeps light-theme body text at AA or better", () => {
    expect(contrast(light.ink, light.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light.muted, light.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light.muted, light.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps light-theme interactive text at AA or better", () => {
    expect(contrast(light.accent, light.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light.accent, light.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps dark-theme text at AA or better", () => {
    expect(contrast(dark.ink, dark.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark.muted, dark.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark.accent, dark.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark.muted, dark.surface)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("dark theme token binding", () => {
  it("rebinds Tailwind semantic colours inside dark sections", () => {
    for (const variable of [
      "--color-canvas",
      "--color-surface",
      "--color-ink",
      "--color-muted",
      "--color-accent",
      "--color-line",
    ]) {
      expect(darkBlock).toContain(`${variable}: var(`);
    }
  });
});

describe("colour token discipline", () => {
  it("keeps raw hex values inside tokens.css", () => {
    const appDirectory = resolve(process.cwd(), "app");
    const files = readdirSync(appDirectory, {
      recursive: true,
      encoding: "utf8",
    })
      .filter(
        (entry) =>
          /\.(ts|tsx|css)$/.test(entry) &&
          !entry.endsWith("styles/tokens.css"),
      )
      .map((entry) => join(appDirectory, entry));

    const offenders = files.filter((file) =>
      /#[0-9a-fA-F]{3,8}\b/.test(readFileSync(file, "utf8")),
    );

    expect(offenders).toEqual([]);
  });
});
