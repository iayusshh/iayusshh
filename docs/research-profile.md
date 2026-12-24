# How this profile works

The banner is a pixel city drawn from real contributions, in the same world as
[ayushh.runs-on.dev](https://ayushh.runs-on.dev). Visitors can change its weather and sign the guestbook.

## What GitHub allows

| Limit | What it means here |
|---|---|
| READMEs run no scripts, and SVGs load through `<img>` | All motion is CSS inside the SVG |
| Images can't fetch fonts | Text is drawn from outlines in `data/glyphs.json` (Bricolage Grotesque 750, DM Sans 620, both OFL) |
| Light and dark themes are chosen with `<picture>` | Every image has a `-day` and a `-night` file |
| Repo images are cached for 5 minutes | Each weather has its own file, so a change only swaps the file name in the README |
| Floats survive the HTML filter, media queries on layout don't | Project pictures use `align="right"`, which sits beside the text on a desktop and above it on a phone |

## How it runs

`.github/workflows/city.yml` runs nightly, when a `weather:` or `guestbook:` issue is opened, and by hand.
It runs `scripts/profile.mjs`, which applies open visitor issues, fetches contributions, and redraws `assets/`
and the marked blocks in the README with `scripts/art.mjs`. No dependencies and no secrets beyond the built-in token.

## Decisions

- **No third-party stat cards.** The old ones missed private work, loaded slowly, and one had stopped working.
- **No badge wall.** Each project lists the tools it uses instead.
- **Building height is measured against the busiest week**, on a slightly softened scale (power 0.75). A straight scale flattens ordinary weeks.
- **The guestbook shows usernames only**, so nobody can post text or links on the page.

## FAQ

**Can a visitor inject anything?** Issue titles are matched against a fixed list and usernames against GitHub's own
format. Neither is passed to a shell. See `scripts/profile.test.mjs`.

**How do I remove a guest?** Delete the name from `data/state.json`, then run the workflow by hand.

**The run failed with "Total fell from…"?** Turn "Include private contributions on my profile" back on in GitHub's settings.

**How do I preview changes?** Run `node scripts/profile.mjs --offline`.
