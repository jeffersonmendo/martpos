# MartPOS

PNPM workspace with a Next.js web app and a Tauri desktop app powered by Vite.

## Shared UI

`packages/ui` exports the Base UI components and the shared Tailwind CSS v4 theme.
Both apps import the same component source:

```tsx
import { Button } from "@workspace/ui/components/button";
```

The shadcn preset is `b1aIaoui8`: Luma, neutral colors, blue charts, Hugeicons,
Geist, and small radii. The component library is explicitly Base UI (`base-luma`);
the preset code itself does not select a primitive library.

The theme lives in `packages/ui/src/styles/globals.css`. Both app stylesheets
import `@workspace/ui/globals.css` and register their own Tailwind sources. The
shared stylesheet registers the UI package sources. Geist and Geist Mono are
bundled locally through Fontsource, so both apps use the same fonts without
runtime Google Fonts requests.

After applying a preset from Next.js, keep `--font-sans` bound to the local
`"Geist Variable", sans-serif` family in the shared stylesheet. The CLI can
replace it with a Next.js-only CSS variable and add `next/font` to the web
layout, which leaves the Vite/Tauri app without a usable font binding. Both
apps must continue using the shared Fontsource fonts. Run `pnpm test` to
check this contract and keep the style in all three `components.json` files
aligned.

Add components from the web workspace; the CLI routes shared primitives to
`packages/ui` using the workspace aliases:

```sh
pnpm dlx shadcn@latest add @shadcn/button -c apps/web
```

## Color mode

`next-themes` is a dependency of `packages/ui`. Its client-side wrapper is
exported as `@workspace/ui/components/theme-provider`, and both app entry
points mount it around their content. It uses the HTML `class` attribute,
follows the system color scheme by default, and disables transitions during
theme changes. The Next.js root HTML element suppresses the expected theme
hydration warning; the layout itself remains a Server Component.

Both apps render the shared `@workspace/ui/components/theme-toggle` button.
It switches between light and dark mode and persists the choice locally.
Web and desktop keep independent preferences; they do not synchronize theme
state with each other.

## Commands

```sh
pnpm install
pnpm test
pnpm build
pnpm typecheck
pnpm lint
pnpm --filter web dev
pnpm --filter ./apps/pos dev
pnpm --filter ./apps/pos tauri dev
```

`pnpm build` builds Next.js and the desktop frontend (`tsc && vite build`).
Native desktop bundles use `pnpm --filter ./apps/pos tauri build` and require
the Tauri platform prerequisites. The existing Tauri configuration, Rust
commands, and Supabase files are preserved.

Dependency installation uses the root `pnpm-workspace.yaml` and `pnpm-lock.yaml`;
do not create a nested workspace or lockfile in an app.
