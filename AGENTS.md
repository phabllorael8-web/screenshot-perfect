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

## Portal architecture

- Keep public portal reads in server functions using a publishable client and public read policies; this makes news available during SSR without privileged access.
- Manage content with the authenticated browser client under admin-only database policies; UI guards never replace database authorization.
- Keep profiles separate from protected role assignments; only the verified designated initial email receives the initial administrator role through a database trigger.
- Keep storage reads owner/admin-scoped; sign only editorial paths allow-listed from publicly readable posts inside the server handler for five minutes, never profile or caller-supplied paths, so public news images do not require direct storage access.
- Keep shared portal types, filtering, and validation in src/features/portal/model.ts and route-specific metadata on each leaf; public pages share one portal query.
- Store imported news as attributed summaries with a trailing HTTPS source in the body, parsed by the shared model; this preserves provenance without changing editorial forms.
