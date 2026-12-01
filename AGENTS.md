<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Rules

- Keep every project's cover and drawing source in src/lib/project-images.ts, keyed by project slug; project data reads from this registry so image changes have one editing location.

- Navigation preloads primary pages on render and project details when their cards enter the viewport; keep route scroll restoration instant and entrance animations brief to avoid perceived navigation delay.

- Contact inquiries go into a database table that grants visitors no access; only the contact form's server function writes it. Keeping the write path server-side means a submission can't be bypassed, spam-injected from the open API, or read back from a browser.
