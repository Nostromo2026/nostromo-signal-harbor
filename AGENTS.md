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

## Website architecture
- Shared site navigation and language context wrap the root Outlet; keep every content page as a typed file route so navigation and SSR stay consistent.
- Solution detail routes use an un-nested filename so they render independently of the solution overview.
- Centralize translated content and CDN media pointers in browser-safe modules; never hardcode unverified company claims.
- Resolve Lovable asset paths through the shared assetUrl helper using a verified public Lovable origin, so external hosts do not request their own nonexistent asset endpoints.
- Keep service photographs keyed by solution slug in the shared media module and opt into them on the services page; this prevents image-order drift and leaves solution imagery unchanged.
- Contact requests are validated in a public server function and written with the server-only client; RLS exposes no visitor reads, and request keys prevent duplicate retries.
- The hero uses a single static data-center photograph on every viewport; do not reintroduce background video or motion-dependent media.
- Keep the hero's bottom controls in normal flex flow so longer translations and narrow screens cannot overlap primary actions.
- Exempt Cloud-generated integration modules only from formatting lint; retain semantic checks because those files cannot be edited directly.
- Owner notifications use the contact request key for email idempotency, and email failure never discards a saved submission.
