# AGENTS.md — Magic Portfolio (Once UI)

This file is the operating guide for AI coding agents working in this repository.
The project is a customized **Magic Portfolio** template built with **Next.js 16 (App Router)** and **Once UI** (`@once-ui-system/core` 2.1.0).

> **Ringkasan (ID):** Jangan pernah mengarang komponen, prop, token, icon, import, path, atau hasil perintah Once UI. Selalu cek harness Once UI yang terpasang di `node_modules/@once-ui-system/core/ai/`, ikuti konvensi template Magic Portfolio/`src/resources`, lalu verifikasi dengan typecheck, validator Once UI, dan build. Detail aturan ada di bahasa Inggris di bawah, dengan ringkasan bahasa Indonesia di bagian akhir.

---

## 1. Anti-Hallucination Protocol (mandatory)

Before writing or changing any Once UI code, verify the API against the **installed** package. Do not rely on memory or on older Once UI examples.

1. Read `node_modules/@once-ui-system/core/AGENTS.md`.
2. Read the harness entry point: `node_modules/@once-ui-system/core/ai/manifest.json`.
3. Load the bootstrap files together in one read: `ai/rules.compact.md` and `ai/catalog.json`.
4. Match the task intent with `ai/tasks/index.json`, then read the matching bundle in `ai/bundles/{id}.json` (it contains the relevant slices, types, and gotchas).
5. Only if a component is missing from the bundle, read that component's slice from `ai/components/{Name}.json`.
6. For production-quality composition, inspect relevant examples/blocks in `ai/examples/` and `ai/examples/blocks/manifest.json`.
7. **Never open `ai/spec.json`** — it is a tooling file; use the bundles, slices, `tokens.json`, and `functions.json` instead.
8. If a symbol is still unclear, inspect the installed TypeScript declarations in `node_modules/@once-ui-system/core/dist/`. If it cannot be verified, stop and ask the user; do not guess.

Non-negotiable rules:

- **Never invent** a Once UI component, prop, variant, spacing token, icon name, import path, config key, file path, or command.
- Never cast an icon name with `as IconName` to silence a type error. Use a name provided by the core catalog or register it properly in `src/resources/icons.ts`.
- Use only import entry points listed in `ai/manifest.json`. Key ones: `LayoutProvider` in Next.js from `@once-ui-system/core/next`; charts/gauges from `/data`; `CodeBlock` from `/code`; MDX map from `/mdx`; `MediaUpload` from `/media`; `MediaAudioPlayer`/`MediaVideoPlayer` from `/components/<Name>`; `defineConfig` from `/config`.
- Do not add Tailwind, shadcn/ui, another component library, or global CSS frameworks. Once UI is the design system.
- Do not use hex/rgb/hsl color values. Use Once UI color tokens (`background`, `onBackground`, `solid`, `onSolid`, `border`, etc.) or CSS variables such as `var(--brand-solid-strong)`.
- If `node_modules/@once-ui-system/core` is unavailable, the remote fallback is `https://docs.once-ui.com/ai/manifest.json` and `https://docs.once-ui.com/ai/rules.compact.md`. Never silently trust external docs that conflict with the installed version.
- Never claim a command or check passed without actually running it. Report failures and skipped checks honestly.

### Required verification after edits

Run the relevant checks for every change:

```bash
npx once-ui-validate-ai-code path/to/changed-file.tsx   # every changed Once UI TSX file
npx tsc --noEmit                                        # project-wide typecheck
npx @biomejs/biome check path/to/changed-file.tsx       # targeted format/lint (or Biome format)
npm run build                                           # routes/MDX/content changes; before finishing
```

Note: use Biome for lint/format. Prefer targeted Biome checks; avoid running repo-wide auto-format unless requested, because it rewrites unrelated files.

---

## 2. Repository Map and Conventions

```
src/
  app/                      # Next.js routes + API only
    about/ blog/ experience/ gallery/ locked/ api/
    layout.tsx page.tsx not-found.tsx robots.ts sitemap.ts favicon.ico
  content/
    blog/*.mdx              # blog posts, read at build time
    experience/*.mdx        # project case studies, read at build time
  components/
    layout/                 # Header, Footer, ThemeToggle, Providers
    about/                  # TableOfContents + about.module.scss
    blog/                   # Post, Posts, ShareSection
    experience/             # Projects, ProjectCard, Projects.module.scss
    gallery/                # GalleryView
    shared/                 # RouteGuard, ScrollToHash, HeadingLink, mdx, shared barrel
    breakpoints.scss
    index.ts                # public component barrel
  resources/                # Magic Portfolio source of truth (keep these paths)
    content.tsx             # person, social, home, about, blog, experience, gallery content
    once-ui.config.ts       # routes, display, protectedRoutes, fonts, style, effects, schema
    icons.ts                # react-icons iconLibrary + typed IconName registration
    custom.css              # project-specific CSS additions
    index.ts                # barrel for resources
  types/                    # TypeScript types for content/config
  utils/
    content.ts              # server-only MDX readers: getBlogPosts(), getProjects()
    formatDate.ts
    pageAccess.ts           # page-access signing helpers (server)
    pageAccessServer.ts     # canViewPath() helper for protected pages
  proxy.ts                  # Next.js 16 proxy: redirects protected routes to /locked
public/images/              # static images referenced by content/MDX
```

Project rules:

- **Keep `src/resources` paths and names unchanged.** Magic Portfolio/Once UI documentation and the template treat these files as the configuration surface. Edit content/config there instead of hardcoding copy inside page components.
- **`src/app` contains routes and API handlers only.** MDX content lives in `src/content/blog` and `src/content/experience`. Add new posts/projects there.
- **Content flow:** `getBlogPosts()` / `getProjects()` in `src/utils/content.ts` are the single source of truth for content paths. They use `fs` and are server-only; never import them into a `"use client"` module.
- **MDX frontmatter** supports: `title`, `subtitle`, `publishedAt`, `summary`, `image`, `images`, `tag`, `team`, `link`. Follow existing files in `src/content/`.
- **Components:** build product-specific components from Once UI primitives; group by feature under `src/components/<feature>/`; use the `@/` path alias. Shared exports go through `src/components/index.ts`.
- **Styling:** prefer Once UI props/tokens. Use SCSS modules only for selectors/states that props cannot express. Keep existing CSS module naming conventions.
- **Existing configuration matters:** `routes["/blog"]` is currently disabled and content/paths were customized (e.g. `work` → `experience`). Do not re-enable routes, restore template demo content, or rename sections unless the user asks.
- **Protected pages:** `protectedRoutes` in `src/resources/once-ui.config.ts` + `src/proxy.ts` + `src/utils/pageAccess*.ts` enforce server-side password protection. Do not bypass, weaken, or move these without explicit approval.
- **Footer attribution:** do not remove the Once UI/Magic Portfolio credit link unless the user has a Pro license and explicitly asks.
- **Preserve user work:** check `git status` before editing. There may be uncommitted changes; do not revert, overwrite, or reformat unrelated files. Keep diffs minimal.
- Server Components are the default. Add `"use client"` only when hooks/browser APIs are required, and keep those components small.

### Adding content

- New blog post: add `src/content/blog/<slug>.mdx` with valid frontmatter.
- New project/case study: add `src/content/experience/<slug>.mdx` with valid frontmatter.
- Copy changes: edit `src/resources/content.tsx`. Site/theme/route changes: edit `src/resources/once-ui.config.ts`.

---

## 3. Once UI Rules (condensed from `ai/rules.compact.md`)

Always prefer the installed harness when details conflict; this section is a quick reference.

**Layout**

- Use `<Column>` for vertical stacks, `<Row>` for horizontal layouts, and `<Grid>` for grids. Avoid raw `<div>` wrappers and avoid `<Flex>` unless direction changes at breakpoints.
- Use shorthands: `fill` (not `fillWidth fillHeight`), `fit` (not `fitWidth fitHeight`), `center` (not `horizontal="center" vertical="center"`), and `maxWidth` on the content column rather than `fillWidth` beside `maxWidth`.
- Do not write default props that Once UI already applies (e.g. `position="relative"` or default direction/variant/size) unless overriding something.
- Responsive props `xl/l/m/s/xs` exist only on `Flex`, `Row`, `Column`, `Grid`. To change any other component at a breakpoint, wrap it in one of those.
- Vertical/horizontal alignment accepts `start | center | end | between | around | even | stretch` — there is no `"baseline"`.
- Absolute decorative layers need `position="absolute" top="0" left="0"` and non-content layers `pointerEvents="none"`; keep content at `zIndex={1}`.

**Surfaces and color**

- Static panel recipe: `<Column background="surface" border radius="l" padding="24" gap="16">`.
- `Card` is interactive-only (`href` or `onClick`). For static cards/panels, use `Column` with the surface recipe.
- Colors use `{scheme}-{weight}` or `{scheme}-alpha-{weight}` tokens. Never hex/rgb, including inside inline SVG (`currentColor` or CSS variables are fine).
- `background` also accepts `surface | overlay | page | transparent`.

**Typography**

- Hero headings: `display-strong-l` or `display-strong-xl`. Section titles: `display-strong-xs` or `display-strong-s` (not `heading-*` for section titles).
- Eyebrow labels: `<Text variant="label-default-s" onBackground="brand-medium">`.
- Prefer `textVariant` + `onBackground` on layout components over nesting extra `Text` elements.

**Motion**

- Timing props on `RevealFx`/`ShineFx`/`CountFx`/`TypeFx` etc. are in **milliseconds**: stagger with `delay={index * 100}`, never `index * 0.1`.
- `RevealFx` `translateY` as a number is in rem; prefer tokens `"8"`–`"16"`.
- Do not wrap primary content (headlines, prices, KPIs, CTAs) in `RevealFx`; it stays blurred until revealed. Use it on secondary sections with `speed="fast"`.
- Animate all siblings in a set or none.

**Component choices**

- Images: `Media`; links: `SmartLink` or `Button href`; loading: `Spinner`/`Skeleton`; status dot: `StatusIndicator`; scroll fade: `Fade` as an edge strip, not a wrapper; mobile nav/side sheet: `Drawer`; page trail: `Breadcrumbs`; screen-reader text/skip links: `VisuallyHidden`.
- Charts, gauges, chart chrome: `@once-ui-system/core/data`. `CodeBlock`: `@once-ui-system/core/code`. MDX map: `@once-ui-system/core/mdx`.
- Spacing values must exist in `ai/tokens.json` (e.g. `"4"`, `"8"`, `"12"`, `"16"`, `"20"`, `"24"`, `"32"`, `"40"` — not arbitrary guesses such as `"6"` or `"10"`).
- Icons: use only names in `ai/catalog.json` (`iconNames`) or names registered in `src/resources/icons.ts`. Never cast icon names.

---

## 4. Agent Workflow

1. Read this file, relevant files, and the Once UI harness before editing.
2. Inspect `git status`/`git diff` if the repo is in an unusual state; preserve uncommitted work.
3. Make the smallest change that satisfies the request. Do not refactor unrelated code.
4. When moving files, update every import and barrel; search for old paths before finishing.
5. Verify with the commands in Section 1. Fix errors yourself before reporting back.
6. In the final message, list changed files, checks run, and any remaining caveats.

If the user asks for a change that conflicts with these rules (e.g. another UI framework or a new color system), explain the conflict and confirm before proceeding.

---

## Ringkasan Bahasa Indonesia

**Tujuan file ini:** mencegah AI berhalusinasi saat mengerjakan proyek portfolio Once UI ini.

**Aturan inti:**

- Jangan mengarang komponen, prop, token, ikon, import, path, atau perintah Once UI. Cek dulu harness terpasang di `node_modules/@once-ui-system/core/ai/manifest.json`, lalu `rules.compact.md` + `catalog.json`, lalu bundle task sesuai `tasks/index.json`. Jangan buka `spec.json`.
- Verifikasi perubahan dengan `npx once-ui-validate-ai-code <file>`, `npx tsc --noEmit`, cek Biome, dan `npm run build` bila perlu.
- Patuhi gaya Once UI: `Column`/`Row`/`Grid`, shorthand `fill`/`fit`/`center`, `Card` hanya untuk interaktif, warna pakai token (tanpa hex), `LayoutProvider` dari `@once-ui-system/core/next`, timing animasi dalam milidetik, ikon dari katalog atau `src/resources/icons.ts` (jangan cast `as IconName`).
- Jangan tambahkan Tailwind/UI library lain.
- struktur folder: route/API di `src/app`, konten MDX di `src/content/blog` dan `src/content/experience`, komponen per fitur di `src/components/<fitur>`, konfigurasi/konten utama tetap di `src/resources`.
- `src/utils/content.ts` hanya untuk server (menggunakan `fs`), jangan diimpor ke komponen client.
- Jangan ubah logika proteksi password (`proxy.ts`, `pageAccess*.ts`), atribusi footer, atau route/konfigurasi yang sedang dinonaktifkan tanpa izin.
- Pertahankan perubahan pengguna yang belum di-commit; buat diff seminimal mungkin.
- Jika tidak yakin sebuah API Once UI ada atau tidak, berhenti dan tanya — jangan menebak.
