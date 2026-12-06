import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the shared UI package owns the next-themes dependency", () => {
  const ui = JSON.parse(read("packages/ui/package.json"));
  assert.ok(ui.dependencies["next-themes"]);
  for (const app of ["web", "pos"]) {
    const manifest = JSON.parse(read(`apps/${app}/package.json`));
    assert.equal(manifest.dependencies["@workspace/ui"], "workspace:*");
    assert.equal(manifest.dependencies["next-themes"], undefined);
  }
});

test("the shared provider defaults to class-based system theme support", () => {
  const provider = read("packages/ui/src/components/theme-provider.tsx");
  assert.match(provider, /^"use client"/);
  assert.match(provider, /attribute="class"/);
  assert.match(provider, /defaultTheme="system"/);
  assert.match(provider, /enableSystem/);
  assert.match(provider, /disableTransitionOnChange/);
});

test("both app roots mount the shared provider", () => {
  const layout = read("apps/web/src/app/layout.tsx");
  const main = read("apps/pos/src/main.tsx");
  for (const entry of [layout, main]) {
    assert.match(entry, /from "@workspace\/ui\/components\/theme-provider"/);
    assert.match(entry, /<ThemeProvider>/);
  }
  assert.match(layout, /suppressHydrationWarning/);
  assert.doesNotMatch(layout, /^"use client"/);
});
