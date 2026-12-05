<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Portfolio conventions

- Keep the application frontend-only with no authentication, databases, API calls, or private information; the portfolio must work on static hosting.
- Keep the one-page portfolio at `/` with stable section anchors; explicit anchor navigation preserves context during language changes.
- Keep localized content in `src/lib/portfolio-content.ts` and presentation in `src/components/portfolio.tsx`; translation changes remain independent of layout.
- Update `document.documentElement.lang` from a client effect; avoid browser-global access during prerendering.
- Define semantic colors, typography, and shared styles in `src/styles.css`; use the shared Button for interactive buttons.
- Import media through asset JSON pointers; standalone packaging mirrors the asset path to remove dependency on Lovable hosting.
- Keep `/` explicitly prerendered in `vite.config.ts`; static hosting cannot execute a server bundle.

## Commands and acceptance criteria

- Development: `bun install`, then `bun run dev`.
- Production: `bun run build`; static packaging: `bun scripts/export-static.mjs <accessible-site-url>`.
- Tests: `bunx vitest run --maxWorkers=2`. Do not manually run builds/typechecks inside Lovable; its harness handles them.
- Acceptance: three complete languages, updated HTML language, retained anchors and scroll context, correct contact URLs, loaded portrait, and no mobile horizontal overflow.
