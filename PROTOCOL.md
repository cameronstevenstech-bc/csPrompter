# PromptMark — teleprompter script format

**Version 1.0 · file extension `.prompt.md` · UTF-8 plain text · MIT licensed**

PromptMark is a small superset of Markdown for teleprompter scripts. A PromptMark file reads cleanly in any text editor or Markdown viewer, and it carries everything a prompter needs: pace, pauses, fixed lengths, clock anchors, cues and delivery notes. Annotations live *in the text*, so a script round-trips through csPrompter (edit → retime → download) with nothing lost.

## 1. File layout

```
---                      ← optional front matter
title: Council update
wpm: 145
---

# Section heading

> A note to the reader.

A paragraph of spoken text. Blank lines separate blocks.
```

### Front matter (optional)

A block of `key: value` lines between two `---` lines at the very top.

| Key | Default | Meaning |
|---|---|---|
| `title` | Untitled | Shown in the prompter; used for the download file name |
| `wpm` | 150 | Starting pace in words per minute (40–400) |
| `lead` | 3 | Countdown seconds before playback starts from 0:00 |
| `target` | — | Total running time to fit, e.g. `3:00`. Acts as an anchor at the very end |
| `comma` | 0.1 | Extra seconds after a word ending in `, ; : — –` |
| `stop` | 0.25 | Extra seconds after a word ending in `. ! ? …` |
| `beat` | 0.5 | Seconds for a `/` beat |
| `longbeat` | 1.0 | Seconds for a `//` beat |

Unknown keys are kept in the file and ignored by the player.

## 2. Blocks

A *block* is a run of lines with no blank line between them.

| Source | Block type | Spoken? | Timed? |
|---|---|---|---|
| `# Heading` … `###### Heading` | Section heading | No | No |
| `> text` | Reader note (consecutive `>` lines join) | No | No |
| `---`, `***` or `___` alone on a line | Scene break | No | No |
| `%% text` | Comment — never displayed | No | No |
| anything else | **Paragraph** — the spoken text | Yes | Yes |

Lines inside a paragraph are joined with spaces; the prompter re-wraps text to fit the screen.

## 3. Block directives — timing

Put these anywhere in a paragraph (by convention, at the start). They apply to the whole block.

| Directive | Meaning |
|---|---|
| `[@1:30]` | **Anchor.** This block starts at 1:30 on the clock. |
| `[~12s]` | **Fixed length.** This block lasts exactly 12 seconds. |

A directive placed on a heading (`## Intro [@0:45]`), or on a line of its own followed by a blank line, carries forward to the next paragraph.

Times may be written `90`, `90s`, `1:30`, `1:30.5`, `1m30s` or `1:02:03`.

## 4. Inline marks

| Mark | Meaning | Effect on timing |
|---|---|---|
| `[wpm 130]` | Change pace from this point on (carries into later blocks) | Following words |
| `[pause 2]` (also `hold`, `wait`) | The scroll stops for 2 s. `[pause]` alone = 1 s | Fixed, never stretched |
| `/` and `//` | Short and long breath beats. Must have spaces on both sides | Stretchable |
| `[beat]`, `[long beat]` | Same as `/` and `//` | Stretchable |
| `[cue Slide 3]` | Cue badge; the prompter announces it ahead of time | None |
| `[anything else]` | Treated as a cue | None |
| `((smile))` | Inline delivery note, shown small and not spoken | None |
| `**word**` | Stress / emphasis (may span several words) | None |
| `_word_` | Softer and slower (may span several words) | Words take 25% longer |
| `{Fernie\|FUR-nee}` | Pronunciation guide shown above the word | One word |

## 5. How time is calculated

1. **Natural time.** Each word takes `60 / wpm` seconds, plus `comma` or `stop` for trailing punctuation, ×1.25 inside `_soft_`. Beats add their seconds. Pauses add theirs.
2. **Fixed lengths.** For a block with `[~N]`, its stretchable time (words and beats) is scaled so the block totals N seconds. Pauses are never scaled. If its pauses alone exceed N, the length is ignored and a warning is shown.
3. **Anchors.** Between two anchors (0:00 is always an implicit anchor, and `target` is one at the end), the stretchable time of all blocks *without* a fixed length is scaled by the same factor so the next anchored block lands exactly on its time. If there isn't room, the block starts as soon as it can and a warning is shown.
4. **After the last anchor** (with no `target`), blocks run at their natural time.

The player warns when a block works out faster than 200 wpm or slower than 90 wpm (blocks of 6+ words).

## 6. Scrolling model (for implementers)

Every timed token (word, beat, pause) has a start time `t0` and end time `t1`. After layout, the player takes the vertical position of each new visual line and records a keyframe `(time of first token on that line, line top)`. A pause adds a second keyframe at its end with the same position, so the scroll holds. Scroll position is linear interpolation between keyframes, and the line being spoken is aligned to the reading line. This keeps the scroll smooth while staying locked to the script's clock, whatever the font size or screen width.

## 7. Conformance

- A reader MUST ignore unknown front-matter keys and treat unknown `[...]` directives as cues, never as errors.
- A writer MUST preserve text it does not understand when saving.
- Tools that rewrite timing SHOULD touch only `[@…]` and `[~…]` directives.
