<p align="center"><img src="assets/logo.png" alt="csPrompter logo" width="520"></p>

# csPrompter

**A free, open-source teleprompter that runs in your browser.**
Write your script as plain text, mark the pace, pauses and emphasis, and play it back at exactly the timing you planned.

**▶ Try it now: [cameronstevenstech-bc.github.io/csPrompter](https://cameronstevenstech-bc.github.io/csPrompter/)** · [Open the Poe example](https://cameronstevenstech-bc.github.io/csPrompter/?file=examples/tell-tale-heart.prompt.md)

[![Watch the csPrompter demo on YouTube](media/csPrompter-thumbnail.jpg)](https://youtu.be/Cj_5N1KV8NM)

*Watch the 1:46 demo on YouTube: [youtu.be/Cj_5N1KV8NM](https://youtu.be/Cj_5N1KV8NM)*

---

## Contents

- [What it does](#what-it-does)
- [Quick start](#quick-start)
- [Prompter controls](#prompter-controls)
- [Writing scripts: the PromptMark format](#writing-scripts-the-promptmark-format)
- [How timing works](#how-timing-works)
- [Editing timings and rehearsing](#editing-timings-and-rehearsing)
- [Settings](#settings)
- [Install it and use it offline](#install-it-and-use-it-offline)
- [Running your own copy](#running-your-own-copy)
- [Files in this repository](#files-in-this-repository)
- [Privacy](#privacy)
- [Licence](#licence)

---

## What it does

- **Edit** the script on the left. The preview and the timing table update as you type.
- **Preview** the scroll at 0.5×–8×, scrub to any point, or click a word to jump to it.
- **Retime** in the table: type a start time or a length for any block, and the matching mark is written into the script for you.
- **Rehearse ●**: read aloud and tap as each block begins. Your real timings are written back into the script.
- **Play ▶**: the full-screen prompter, with a count-in and a reading line high on the screen so the script ahead stays in view.
- **Download** saves the script as a `.prompt.md` file with every annotation intact.

## Quick start

1. Open **[the app](https://cameronstevenstech-bc.github.io/csPrompter/)**. It starts with a sample script.
2. Replace the text with your own, or use **Open…** to load a `.prompt.md` or `.txt` file. You can also drag a file onto the editor.
3. Press **Play ▶** in the preview pane to check the pacing, and fix anything the timing table warns about.
4. Press **Play ▶** at the top right for the full-screen prompter.
5. Press **Download** to keep your script.

## Prompter controls

| Action | Keypad | Keyboard | Also |
|---|---|---|---|
| Back one line | 9 | Q | Page Up, tap top quarter |
| Forward one line | 3 | Z | Page Down, tap bottom quarter |
| Pause / resume | 6 | A | Space, tap middle |
| Faster / slower (5% steps) | 8 / 2 (or + / −) | ↑ / ↓ | |
| Whole block back / forward | Shift + the keys above | | |
| Text size | | `[` and `]` | |
| Mirror for beam-splitter glass | | M | |
| Full screen | | F | |
| Restart | | Home | |
| Close | | Esc | ✕ button |

Keypad keys work with Num Lock on or off. Most wireless presentation clickers send Page Up / Page Down, so they work as back / forward. The mouse wheel also steps line by line.

---

## Writing scripts: the PromptMark format

A PromptMark script (`.prompt.md`) is plain UTF-8 text in a small superset of Markdown. It reads cleanly in any text editor or Markdown viewer, and the annotations live in the text, so a script round-trips through csPrompter (edit → retime → download) with nothing lost.

```
---
title: Council update
wpm: 145
---

# Opening

> Smile. Look straight down the lens.

Good evening, and **welcome**. / Tonight I want to talk about
three things. [pause 1]

[~12s] This block always takes twelve seconds.
```

### Front matter (optional)

A block of `key: value` lines between two `---` lines at the very top.

| Key | Default | Meaning |
|---|---|---|
| `title` | Untitled | Shown in the prompter; used for the download file name |
| `wpm` | 150 | Starting pace in words per minute (40–400) |
| `lead` | 3 | Count-in seconds before playback starts from 0:00 |
| `target` | — | Total running time to fit, e.g. `3:00`. Acts as an anchor at the very end |
| `comma` | 0.1 | Extra seconds after a word ending in `, ; : — –` |
| `stop` | 0.25 | Extra seconds after a word ending in `. ! ? …` |
| `beat` | 0.5 | Seconds for a `/` beat |
| `longbeat` | 1.0 | Seconds for a `//` beat |

Unknown keys are kept in the file and ignored by the player.

### Blocks

A **block** is a run of lines with no blank line between them.

| Source | Block type | Spoken? | Timed? |
|---|---|---|---|
| `# Heading` … `###### Heading` | Section heading | No | No |
| `> text` | Note to the reader (consecutive `>` lines join) | No | No |
| `---`, `***` or `___` alone on a line | Scene break | No | No |
| `%% text` | Comment, never displayed | No | No |
| anything else | **Paragraph**, the spoken text | Yes | Yes |

Lines inside a paragraph are joined with spaces; the prompter re-wraps text to fit the screen.

### Timing marks (whole block)

Put these anywhere in a paragraph; by convention, at the start.

| Mark | Meaning |
|---|---|
| `[@1:30]` | **Anchor.** This block starts at 1:30 on the clock. |
| `[~12s]` | **Fixed length.** This block lasts exactly 12 seconds. |

A mark placed on a heading (`## Intro [@0:45]`), or on a line of its own followed by a blank line, carries forward to the next paragraph.

Times can be written `90`, `90s`, `1:30`, `1:30.5`, `1m30s` or `1:02:03`.

### Inline marks

| Mark | Meaning | Effect on timing |
|---|---|---|
| `[wpm 130]` | Change the pace from this point on (carries into later blocks) | Following words |
| `[pause 2]` (also `hold`, `wait`) | The scroll stops for 2 s. `[pause]` alone = 1 s | Fixed, never stretched |
| `/` and `//` | Short and long breath beats. Need a space on both sides | Stretchable |
| `[beat]`, `[long beat]` | Same as `/` and `//` | Stretchable |
| `[cue Slide 3]` | Cue badge; the prompter announces it ahead of time | None |
| `[anything else]` | Treated as a cue | None |
| `((smile))` | Inline delivery note, shown small and not spoken | None |
| `**word**` | Stress / emphasis (can span several words) | None |
| `_word_` | Softer and slower (can span several words) | Words take 25% longer |
| `{Fernie\|FUR-nee}` | Pronunciation guide shown above the word | One word |

## How timing works

1. **Natural time.** Each word takes `60 / wpm` seconds, plus `comma` or `stop` for trailing punctuation, ×1.25 inside `_soft_`. Beats and pauses add their seconds.
2. **Fixed lengths.** For a block with `[~N]`, its stretchable time (words and beats) is scaled so the block totals N seconds. Pauses are never scaled. If its pauses alone exceed N, the length is ignored and a warning is shown.
3. **Anchors.** Between two anchors (0:00 is always an anchor, and `target` is one at the end), the stretchable time of every block *without* a fixed length is scaled by the same factor, so the next anchored block lands exactly on its time. If there isn't room, the block starts as soon as it can and a warning is shown. If the fixed-length blocks before an anchor finish early, the scroll holds until the anchor.
4. **After the last anchor** (with no `target`), blocks run at their natural time.

The timing table warns when a block of 6 or more words works out faster than 200 wpm or slower than 90 wpm.

**Scrolling.** The prompter records the time each visual line starts and scrolls smoothly between them, so the line being spoken sits on the reading line whatever the text size or screen width. A `[pause]` holds the scroll still.

The complete format specification, including rules for other tools that read or write PromptMark, is in **[PROTOCOL.md](PROTOCOL.md)**.

---

## Editing timings and rehearsing

**Timing table.** Every paragraph has a row showing its start time, length and words per minute.
- Type a time in **Start @** to anchor the block (writes `[@…]`), or a number of seconds in **Length ~** to fix its length (writes `[~…s]`).
- Clear a box to remove the mark.
- Click a row to jump the preview there.

**Rehearse ●.** Opens the prompter in manual mode. Read aloud and press **Space**, **Z** or keypad **3** as you begin each block; **Q** or keypad **9** redoes the previous block, and **Esc** finishes. You can then write the recorded lengths into the script as `[~…s]` marks. Any anchors on the recorded blocks are removed so they can't conflict.

## Settings

**Settings** in the toolbar:

- **Prompter text size**: also adjustable live with `[` and `]`.
- **Reading line position**: a lower percentage shows more of the script ahead (default 30%).
- **Announce cues ahead**: how many seconds before a cue, note or heading it appears in the prompter's bottom bar (default 10).
- **Underline the current word**: optional word-by-word guide.
- **Mirror**: flips the display for beam-splitter teleprompter glass.
- **Show timing marks in prompter**: displays `[@…]` / `[~…]` badges while reading.

The preview wraps lines the same way the prompter will at the current window size.

## Install it and use it offline

csPrompter is a Progressive Web App, so you can install it like a regular program:

- **Chrome or Edge (Windows, Linux, macOS, Chromebook, Android):** open the site and choose **Install** from the address bar or the browser menu.
- **iPhone or iPad (Safari):** tap **Share → Add to Home Screen**.

After your first visit, csPrompter works **with no internet connection**, which is handy in a hall, studio or on location with poor wifi. The app, its icons and the example scripts are saved on your device. Any script you open by link (`?file=…`) is saved too, the first time it loads. When you're online, csPrompter always fetches the newest version; if the connection fails or takes longer than 4 seconds, it uses the saved copy.

Your own scripts live in the browser either way. Use **Download** to keep a file.

---

## Running your own copy

csPrompter is one HTML file with no dependencies, no build step and no external requests.

### On GitHub Pages

1. Fork or copy this repository. On a free GitHub account it must be public.
2. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
3. Your copy appears at `https://<your-username>.github.io/<repository-name>/` within a minute or two.

Keep the empty `.nojekyll` file: it stops GitHub Pages running Jekyll, which would otherwise turn the `.prompt.md` scripts into web pages instead of serving them as text.

### On your own computer or server

```bash
cd csPrompter
python3 -m http.server 8080          # then open http://localhost:8080
# or: busybox httpd -f -p 8080
# or: php -S 0.0.0.0:8080
```

Or copy the folder into any nginx, Apache or Caddy web root. Opening `index.html` straight from disk (`file://`) also works, except for `?file=`.

### Loading a script by link

Put `.prompt.md` files next to `index.html` (or in a sub-folder) and open `index.html?file=examples/my-talk.prompt.md`. This is handy for sharing a ready-to-read script with someone else.

## Files in this repository

| File | Purpose |
|---|---|
| `index.html` | The whole app: HTML, CSS and JavaScript in one file |
| `PROTOCOL.md` | PromptMark format specification |
| `sample.prompt.md` | Example script showing every feature |
| `examples/tell-tale-heart.prompt.md` | Opening of Poe's *The Tell-Tale Heart* (1843, public domain), annotated for reading aloud |
| `media/` | Demo video and thumbnail |
| `assets/` | Logo and app icons (SVG and PNG) |
| `favicon.ico` | Browser-tab icon (16, 32, 48 and 64 px) |
| `site.webmanifest` | Makes csPrompter installable as an app |
| `sw.js` | Service worker: keeps a copy on your device so it runs offline |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |
| `LICENSE` | MIT License |

## Privacy

Nothing is uploaded and nothing is tracked. Your current script and settings are kept only in your own browser's local storage, which can be cleared at any time, so use **Download** to keep a real copy.

## Licence

MIT. See [LICENSE](LICENSE).
Copyright © 2026 Cameron Stevens / csTechnologies · [cstevens.ca](https://www.cstevens.ca)
