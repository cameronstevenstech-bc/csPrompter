# >cs_ csPrompter

A browser teleprompter for **PromptMark** (`.prompt.md`) scripts: plain-text, Markdown-style files that carry their own timings, pauses, cues and delivery notes.

**▶ Try it now: [https://cameronstevenstech-bc.github.io/csPrompter/](https://cameronstevenstech-bc.github.io/csPrompter/)** · [Open the Poe example](https://cameronstevenstech-bc.github.io/csPrompter/?file=examples/tell-tale-heart.prompt.md)

[![csPrompter demo](media/csPrompter-thumbnail.jpg)](media/csPrompter-demo.mp4)

*Demo video (1:46) — click the picture to watch.*

- **Edit** the script on the left; the preview and the timing table update as you type.
- **Preview** the scroll at 0.5×–8×, scrub to any point, or click a word to jump to it.
- **Retime** in the table: type a start time (`Start @`) or a length (`Length ~`) and the matching `[@…]` / `[~…]` directive is written into the script for you.
- **Rehearse ●** reads at your pace: tap Space / Z / Num 3 as you begin each block, and your real timings are written back into the script.
- **Download** saves the script with every annotation intact.
- **Play ▶** opens the full-screen prompter.

The script format is specified in [PROTOCOL.md](PROTOCOL.md). See [sample.prompt.md](sample.prompt.md) for a worked example.

## Prompter keys

| Action | Keypad | Keyboard | Also |
|---|---|---|---|
| Back one line | 9 | Q | Page Up, tap top quarter |
| Forward one line | 3 | Z | Page Down, tap bottom quarter |
| Pause / resume | 6 | A | Space, tap middle |
| Faster / slower | 8 / 2 (or + / −) | ↑ / ↓ | |
| Whole block back / forward | Shift + the keys above | | |
| Text size | | [ and ] | |
| Mirror, full screen, restart, close | | M, F, Home, Esc | |

Keypad keys work with Num Lock on or off. Most wireless presentation clickers send Page Up / Page Down, so they work as back / forward.

## Running it

### Online

Use the hosted copy at **[https://cameronstevenstech-bc.github.io/csPrompter/](https://cameronstevenstech-bc.github.io/csPrompter/)**. Nothing is uploaded: your script and settings stay in your own browser. Use **Download** to keep a copy.

### On GitHub Pages (your own copy)

1. Fork or copy this repository (it must be public on a free GitHub account).
2. **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
3. Your copy appears at `https://<your-username>.github.io/<repository-name>/` within a minute or two.

The empty `.nojekyll` file is important: it stops GitHub Pages running Jekyll, which would otherwise turn the `.prompt.md` scripts into web pages instead of serving them as text.

### On your own computer or server

csPrompter is one HTML file with no dependencies, no build step and no external requests. Any static web server works:

```bash
cd csPrompter
python3 -m http.server 8080          # then open http://localhost:8080
# or: busybox httpd -f -p 8080
# or: php -S 0.0.0.0:8080
```

Or copy the folder into any nginx / Apache / Caddy web root.

**Loading a script from the server:** put `.prompt.md` files next to `index.html` (or in a sub-folder) and open `index.html?file=scripts/talk.prompt.md`.

Opening `index.html` straight from disk (`file://`) also works, except for `?file=`.

Your current script and settings are kept in the browser's local storage. Use **Download** to keep a real copy.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (HTML, CSS and JavaScript in one file) |
| `PROTOCOL.md` | PromptMark format specification |
| `sample.prompt.md` | Example script showing every feature |
| `examples/tell-tale-heart.prompt.md` | Opening of Poe's *The Tell-Tale Heart* (1843, public domain), annotated for reading aloud |
| `media/` | Demo video and thumbnail |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |
| `LICENSE` | MIT License |

## Licence

MIT. See [LICENSE](LICENSE). Copyright © 2026 Cameron Stevens / csTechnologies — [cstevens.ca](https://www.cstevens.ca)
