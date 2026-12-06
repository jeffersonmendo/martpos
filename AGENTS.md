# MartPOS Agent Instructions

## Current phase

- This project is still being configured. Do not introduce business logic or
  product features unless explicitly requested.
- Validate configuration with temporary checks outside the repository, such as
  `/tmp`. Do not leave test files, test scripts, test frameworks, or test
  infrastructure in the project during this phase unless explicitly requested.
- Once feature development begins, use focused tests for meaningful business
  behavior and regressions when justified. Do not automatically add tests for
  every dependency or setup detail.
- Do not add CI pipelines, commit hooks, or other tooling without a concrete need
  or an explicit request.

## Communication and changes

- Match the user's language and keep replies short.
- Ask at most one question at a time. After asking, stop and wait.
- Verify technical claims against the code or current documentation before
  agreeing or proposing changes. Acknowledge mistakes with evidence.
- Keep identifiers, comments, and technical artifacts in English, except for
  explicitly requested translations or an established file language.
- Preserve unrelated user changes. Do not commit, publish, or change repository
  visibility unless requested.
- Use conventional commits. Never add AI attribution or `Co-Authored-By` lines.

## Workspace boundaries

- Use PNPM and the root lockfile. Do not create nested workspaces or lockfiles.
- `apps/web`: Next.js App Router. Read its nested `AGENTS.md` and the installed
  Next.js documentation before modifying framework-specific behavior.
- `apps/pos`: Tauri with a React/Vite frontend and native Rust code in
  `src-tauri`. Preserve its native settings unless the task requires changes.
- `packages/ui`: shared Base UI components, Hugeicons, and the common theme.
- `supabase`: database configuration and migrations. Do not modify these as a
  side effect of frontend setup.

## UI and localization

- Follow the installed shadcn skill. Select app workspaces explicitly with the
  CLI's `-c` flag, for example `-c apps/web`.
- Shared UI components live in `packages/ui`, not duplicated in each app.
- Use semantic theme tokens and the shared stylesheet. Keep Geist local;
  do not replace its shared font binding with a Next.js-only variable.
- Keep the versioned `next-themes` patch until an upstream upgrade is verified
  to fix client-mounted script warnings. Do not filter console errors.
- Spanish is the default language; English is also supported.
- Each app owns its own `messages/es.json` and `messages/en.json` catalogs.
  Use `next-intl` in web and `use-intl` in POS. Do not create shared catalogs.
- Shared UI receives translated strings through props instead of importing
  either app's translation configuration.

## Quality tools

- ESLint is configured once at the repository root, with scoped rules for
  Next.js, the Vite frontend, and shared UI. Do not duplicate configuration.
- Keep semantic linting separate from formatting. Use Prettier for supported
  frontend/configuration files and rustfmt for Rust.
- `pnpm lint`: ESLint across the workspace and Clippy for native Rust.
- `pnpm lint:js`: ESLint only. `pnpm lint:rust`: Clippy only.
- `pnpm typecheck`: TypeScript checks for both apps and shared UI.
- `pnpm format:check`: Prettier and rustfmt checks.
- `pnpm format`: apply formatting. Review the diff and avoid unrelated changes.
- `pnpm build`: build web and the POS frontend; it does not package a native
  installer.
- Put one-off validation artifacts outside the repository. Stop only the
  temporary processes you started, not the user's development sessions.

## Documentation and privacy

- `README.md` describes MartPOS as a product. Do not turn it into a technical
  manual with commands, local ports, testing instructions, or setup internals.
- Keep relevant development constraints in this file or scoped agent
  instructions, rather than in the product README.
- This code is private and proprietary. Keep all JS packages marked
  `private: true` with `license: "UNLICENSED"`, and native Cargo publishing
  disabled. Preserve third-party license notices.
- Never commit secrets, real credentials, local environment files, dependency
  stores, generated builds, or native build artifacts.
