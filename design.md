# Designing a web presentation with Claude

Use this guide with [agent.md](agent.md). In the reference presentation, open the [conversation](https://claude-xuc-tien-hon-hop-minh-1213.purpleglint6.chatgpt.site/#3), [chart](https://claude-xuc-tien-hon-hop-minh-1213.purpleglint6.chatgpt.site/#5), or [measurement table](https://claude-xuc-tien-hon-hop-minh-1213.purpleglint6.chatgpt.site/#12). Press → to advance one point at a time.

## Presentation principles

The presenter controls the pace. Each click advances one point, called a beat. Claude moves to the part of the slide the audience should look at, and the accent color highlights the current point. When the presenter pauses, Claude stays in place with subtle idle movements. Only the typing effect loops freely. Keep figures, conclusions, and key content still so the audience has time to read them.

## Laptop layout

Design for landscape screens with 16:9 and 16:10 aspect ratios. Fit the content between the header and footer. Reserve enough space for the longest beat from the start.

```text
✳ Brand   |  SECTION NAME
claude ❯ Short prompt▍
A title that asks a question or makes a claim
One sentence giving context, identifying the audience, or defining the unit.

    Main content                        Image / video / conversation
    or a table or chart spanning the full width

Team insight      What the evidence supports
────────────────────────────────────────────────────────────────────
Source links                            Beat 2/3  ‹ 05/15 ›  ⛶  ☰
```

- Leave horizontal margins of about 3–5vw. Use a column flex layout and let the main area fill the remaining height. Center the evidence vertically and keep a thin progress bar along the bottom edge.
- Place the prompt near the top. If space is tight, shorten the title, move explanations to the speaker notes, and reduce padding before shrinking the type.
- Add a comment only when it clarifies the figures, explains a limitation of the evidence, or introduces the next question. Avoid repeating the title.
- Omit site menus, sign-up buttons, circles behind Claude, and decorations that obscure content.

## Color and typography

| Role | Values |
|---|---|
| Paper background, primary text, secondary text | `#f7f3e9`, `#25251f`, `#58564c` |
| Accent, divider, secondary background | `#a54832`, `#c8c0af`, `#eee6d9` |
| Peach, pale green, pale purple backgrounds | `#f4e6da`, `#eaf0e8`, `#eeebf5` |
| Dark slide, light text, light accent | `#252923`, `#faf4e7`, `#f4ae87` |
| Command bar, command text, prompt | `#202824`, `#f3f0e6`, `#efb58e` |
| Claude, eyes | `#d87050`, `#24231e` |

Use `system-ui, "Segoe UI", Roboto, sans-serif` for Vietnamese diacritics. Reserve `ui-monospace` for commands and conversations. Set titles at weight 650 with a line height of 1.1 and a suggested size of `clamp(38px,min(5.75vw,8.8vh),95px)`. Use 18–30 px for introductory text, 16–26 px for tables, and 70–150 px for key figures. Align digits with `font-variant-numeric: tabular-nums`.

## Choosing a layout

| Content | Layout and visual cues |
|---|---|
| Opening | Put a large topic title on the left and a large Claude on the right. Include an opening question in the speaker notes. |
| Walkthrough | Show the need on the left and a dark terminal on the right. Pair each command with its response. Claude types beside the new line. Label simulations clearly. |
| Real-world activity | Give a captioned image or video about half the slide. Move Claude from the activity name to the video caption. On landing, play the video from the start with sound muted. |
| Comparison | Use horizontal bars with a common baseline and scale. Claude stops at each bar tip, then moves to the large result. Keep labels and units visible. |
| Journey | Use three images with the same aspect ratio. Give each a verb and one line of explanation. Highlight the current panel and update the comment below. |
| Table | Put a landing spot in the first column of each row. Mark the active row with a pale background, a left border, and bold text so the emphasis works without color. |
| References | Use a 3 × 2 grid on laptops. Each group identifies a key source, the fact it supports, the relevant slide, and a button to open the source list. |
| Closing | Show a large Claude waving beside a thank-you message. Clicking Claude returns to the start. |

## Motion and timing

**Example sequence.** Show 112,000 and the first measurement period on entry. Press → to reveal 148,000. Press → again to highlight the difference, show +32%, and explain the calculation. Pressing ← should hide the conclusion and return Claude to the second bar. When changing datasets, update every figure, relative bar length, and source.

| State | Behavior |
|---|---|
| Idle | Bob about 1.5 px in drawing coordinates, blink every 4.7 seconds, and wave near the end of each 6-second cycle. |
| Interaction | Hover to trigger a 900 ms wave. Click to advance one beat. Dragging more than 7 px triggers a wave and suppresses the click. |
| Laptop typing | Alternate hands six times per second. Show a laptop in front of Claude and change the marks on its screen in sync with the hands. |
| Pointing | Face the direction of travel and point toward the data. In the sample chart, face left for the final result. |
| Flight | Spend the first 12% preparing to jump. Follow a parabolic arc until 82%, tilting up to 12° and tucking the legs. Squash and bounce slightly on landing. |
| Landing | Squash at 87%, rebound at 94%, and return to the normal pose at 100%. Fade the pixel dust over 340 ms. |
| Text typing | Type at 42 ms per character, hold for 3,800 ms, erase at 24 ms per character, and pause for 300 ms. Loop only the current line. |

Let `d` be the distance in pixels between the centers of two landing spots. Set the arc height to `min(100, 17 + 0.17d)` px and the duration to `min(830, 475 + 0.24d)` ms. For flight progress `u` from 0 to 1, scale the height by `4u(1−u)`. If the presenter advances quickly, start the next jump from the current on-screen position. Discard superseded jumps.

Draw a single Claude on a transparent 2D canvas. Use scaling, rotation, a small shadow under the feet, and independent limb movements to suggest depth. Reserve 48–90 px for Claude in the main content, 34–72 px in tables, and 125–250 px on the closing slide. With reduced motion enabled, move directly to the landing spot, display the full line immediately, and keep keyboard controls available.

## Reusable source image

The user supplied this transparent 200 × 200 PNG for the presentation. Preserve the transparent margins because the renderer uses the original dimensions to crop the body, arms, and legs. See [agent.md](agent.md) for extraction instructions.

<details>
<summary>Pixel Claude · Base64-encoded PNG</summary>

```base64
iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAyKADAAQAAAABAAAAyAAAAACbWz2VAAAExklEQVR4Ae3cIW5bURAFULcKCCwMNDQM7BIKC7OEwiwlyygM7BIKCwMNAw3D2nQFGUsz+vZ9x1LY0/x/z+jKiRz/3c6LAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAIEVBT5tGfrl8fvfLa+feO3D0/OmO00z/ZwWSB4CnQIK0qlpVpyAgsStVKBOAQXp1DQrTkBB4lYqUKeAgnRqmhUnoCBxKxWoU0BBOjXNihNQkLiVCtQpcNM5bHLW8e2tNH5/e1s6dwmHEjNdgmvnPVxNQR6ff5dyPxz2u4f7fens1oeqmX58Pey+7e+2vt0lr381Bfm/nZfX08dLOnx85FJOlPK83+zpVHv3vJRcSffhb5CkbcrSLqAg7aQGJgkoSNI2ZWkXUJB2UgOTBBQkaZuytAsoSDupgUkCCpK0TVnaBRSkndTAJIHyF/y3fsDCr+Nr6QOzw92X3f37zzW8fv45lm5z60wrPwjiaj5JT/xXi2v5l5hSi0MP+RUrdLFi9QgoSI+jKaECChK6WLF6BBSkx9GUUAEFCV2sWD0CCtLjaEqogIKELlasHgEF6XE0JVRAQUIXK1aPgIL0OJoSKqAgoYsVq0dAQXocTQkVUJDQxYrVI6AgPY6mhAooSOhixeoRUJAeR1NCBRQkdLFi9QgoSI+jKaECChK6WLF6BBSkx9GUUIHyU00m8m/9pJSJTFvPXPkJJBP23kEmVM2MEVCQmFUKMiGgIBOqZsYIKEjMKgWZEFCQCVUzYwQUJGaVgkwIKMiEqpkxAgoSs0pBJgQUZELVzBgBBYlZpSATAgoyoWpmjICCxKxSkAkBBZlQNTNGQEFiVinIhICCTKiaGSOgIDGrFGRCQEEmVM2MEVCQmFUKMiGgIBOqZsYIKEjMKgWZELiZGDoxs/owgnMfBFGdW810zvWr1z5nZvU+nasJeAepOTm1qICCLLp4sWsCClJzcmpRAQVZdPFi1wQUpObk1KICCrLo4sWuCShIzcmpRQUUZNHFi10TUJCak1OLCijIoosXuyagIDUnpxYVUJBFFy92TUBBak5OLSqgIIsuXuyagILUnJxaVEBBFl282DUBBak5ObWogIIsunixawIKUnNyalGBuIJUv+e96L7FJkCAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQINAh8A/GXDkDKFidBQAAAABJRU5ErkJggg==
```

</details>
