import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

const requireFromWeb = createRequire(
  new URL("./apps/web/package.json", import.meta.url),
);

export default defineConfig([
  globalIgnores([
    "**/node_modules/**",
    ".pnpm-store/**",
    "**/.next/**",
    "**/dist/**",
    "**/out/**",
    "**/build/**",
    "**/target/**",
    "**/gen/**",
    "**/next-env.d.ts",
    "patches/**",
    "supabase/**",
  ]),
  {
    linterOptions: { reportUnusedDisableDirectives: "error" },
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["apps/web/**/*.{js,mjs,cjs,ts,tsx}"],
    extends: [nextVitals, nextTypescript],
    settings: {
      next: { rootDir: fileURLToPath(new URL("./apps/web/", import.meta.url)) },
      react: { version: requireFromWeb("react/package.json").version },
    },
  },
  {
    files: ["apps/pos/**/*.{ts,tsx}", "packages/ui/**/*.{ts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  {
    files: ["apps/pos/src/**/*.{ts,tsx}", "packages/ui/src/**/*.{ts,tsx}"],
    extends: [reactHooks.configs.flat.recommended],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["apps/pos/*.ts"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["apps/pos/src/**/*.{ts,tsx}"],
    extends: [reactRefresh.configs.vite],
  },
]);
