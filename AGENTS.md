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

## Portfolio architecture
- Keep shared portfolio sections in the portfolio module and reuse them on public leaf routes so navigation and home content stay consistent.
- Store uploaded and downloaded media as Lovable Assets pointers to avoid committing binary media.
- Use Motion for entrance and draggable-sticker interactions, respecting reduced-motion preferences.
- Keep shareable content pages on distinct TanStack routes with route-specific metadata.
- Keep dock artwork, decorative paper details, and pointer-following eyes in a shared presentation module so all portfolio pages use the same lightweight effects.
- Use Motion springs for pointer movement and CSS easing for control feedback, disabling decorative tracking for reduced motion and coarse pointers to preserve accessibility.
