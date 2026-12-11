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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Imported application
- Preserve the target TanStack runtime and pinned routing packages when importing modules, to retain hosting compatibility.
- Keep the source compiler compatibility settings with strict mode enabled, because the imported suite predates the template’s additional optional/indexed access checks.
- The imported suite is browser-local and has no real authentication; do not treat prototype roles or examples as secure access boundaries.
- Reuse the Workspace Chats view and storage key in its floating window so messages remain available in the full page.
- Keep editing fields and popup surfaces opaque through shared semantic theme tokens; glass page backgrounds must not reduce their readability.
- Reuse AgentConcessionPanel in agent detail, portal and panel views so each agent's existing concession records stay consistent across entry points.
- Fill Agent Panel demo rows in presentation data without overwriting stored agents; admission form sharing must target the standalone application page, not an agent portal.
