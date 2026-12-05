# Sandugash Kelgenbayeva — Personal Portfolio

A minimalist one-page academic portfolio for a third-year KBTU Information Systems student, with a portrait, education, subjects, academic projects, interests, future plans, and public contact links.

## Scope

Static frontend only. No backend, authentication, database, API keys, analytics, or form submissions. Full Kazakh, Russian, and English localization. Language changes update HTML `lang` without navigating away or resetting the selected section. No private identifiers, phone numbers, home addresses, or grades are collected or published.

## Structure

```text
src/routes/index.tsx                 Home route and page metadata
src/routes/__root.tsx                Document shell and font loading
src/components/portfolio.tsx         Sidebar and content sections
src/lib/portfolio-content.ts         Translations and public contact URLs
src/assets/                         Portrait asset pointer
src/styles.css                      Semantic tokens and responsive styles
src/test/                           Routing and language tests
scripts/export-static.mjs           Standalone static-host packaging
vite.config.ts                      Framework configuration and prerendering
```

## Development

Requires Bun and a supported Node.js version for the Vite toolchain.

```sh
bun install
bun run dev
bunx vitest run --maxWorkers=2
bun run build
```

In Lovable, builds and type checks run automatically. The framework remains TanStack Start with React and Tailwind v4, but this portfolio uses no server-side application features.

## InfinityFree hosting

The production build prerenders `/` to `index.html`. The export script copies the static output and downloads the portrait into its matching local path, eliminating reliance on Lovable's asset proxy after upload.

```sh
bun run build
bun scripts/export-static.mjs https://id-preview--78d47b40-59fc-4e07-82f7-e7c1c84bf09a.lovable.app
```

If the preview is not publicly accessible, use the published site URL instead. Upload **the contents** of `dist/static/` to InfinityFree's `htdocs/`, including the `__l5e` portrait directory and generated asset directories. No Node server, PHP, API keys, or database is needed. Do not upload the server bundle. Fonts use Google Fonts with serif/sans-serif fallbacks. Test the packaged output separately before deploying to a new static host.

## Conventions and acceptance

- Edit translations in the content module and maintain equivalent content in all languages.
- Keep anchors: `home`, `education`, `projects`, `activities`, `contact`.
- Use semantic CSS tokens and the shared Button.
- Respect reduced motion and readable Kazakh/Cyrillic typography.
- Verify the portrait, all languages, HTML language updates, navigation/scroll context, exact GitHub/email targets, sticky desktop sidebar, and no mobile horizontal overflow.
- Tests cover language attributes, navigation context, contact addresses, and route matching.
