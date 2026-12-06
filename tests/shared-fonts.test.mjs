import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the shared sans font resolves locally without a Next.js variable", () => {
  const css = read("packages/ui/src/styles/globals.css");
  assert.match(css, /@import\s+"@fontsource-variable\/geist"/);
  assert.match(css, /--font-sans:\s*"Geist Variable",\s*sans-serif\s*;/);
  assert.doesNotMatch(css, /--font-sans:\s*var\(--font-sans\)/);
});

test("both apps load the shared fonts without a separate Next.js font loader", () => {
  for (const path of ["apps/web/src/app/globals.css", "apps/pos/src/App.css"]) {
    assert.match(read(path), /@import\s+"@workspace\/ui\/globals\.css"/);
  }
  assert.doesNotMatch(read("apps/web/src/app/layout.tsx"), /next\/font\//);
});
