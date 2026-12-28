# Live-build my existing page with a swarm of agent cursors

You are working in my existing web project. Add a second route (default `/swarm`; pick another if it is taken) that renders my **existing home page** (same components, same content, same styles) but hides its blocks and lets a swarm of 12 named "agent cursors" build it live in front of the viewer, top to bottom, while the page scrolls itself. My original home route must render exactly what it renders today.

Work in my stack and follow the project's own conventions (file layout, naming, component rules, styling system, lint rules). Add no new dependencies. If the project has agent instructions (CLAUDE.md, AGENTS.md, .cursor/rules, …), read and follow them first.

## 0. Survey first

- Find the home page and list its sections in order (header, hero, each section, footer).
- Find how styles are written (Tailwind v3 or v4, CSS modules, plain CSS, CSS-in-JS) and whether pages are server-rendered.
- Note what will fight the effect: entrance animations on headings (per-word blur, fade-ins), a sticky header, scroll-driven animations, client-only components.

## 1. Build mode and the Block wrapper

- Add a build-mode flag that is ON only while rendering `/swarm` and scoped to that request. React Server Components: a `cache()`-backed object the page sets before returning its tree. Vue/Nuxt: provide/inject. Svelte/SvelteKit: context. Astro: a prop or `Astro.locals`. Static HTML: a copied page. Never a module-level global that could leak into the home route.
- Add one `Block` wrapper. With the flag off it returns its children untouched, with no extra element. With the flag on it renders real server-side HTML:
  ```html
  <div
    data-block
    data-name="hero.title"
    data-jsx="<h1 className=…>…</h1>"
    data-shape="heading"
    data-agent="grid"
  >
    <div class="fill">…original children…</div>
  </div>
  ```
  The outer element draws nothing; `.fill` holds every visual. `data-jsx` is the one line of markup the block stands for, shown in a tooltip. `data-shape` picks the skeleton: text, heading, line, media, card or pill. `data-agent` is optional and asks for a cursor by name.
- Put `data-section="<name>"` on each section element (header and footer included), only in build mode.
- Wrap **inside** the existing markup. Don't move the original element's classes onto the wrapper: with the flag off the wrapper disappears. Add wrapper-only classes only where build mode needs them:
  - `width: fit-content` around pills and badges.
  - The cell background on cells of a `gap: 1px` grid whose container shows its border colour through the gaps (otherwise an empty cell renders as a grey slab).
  - Column spans and `:last-child` rules that the wrapper now breaks.
  - `break-inside: avoid` in CSS columns.
  - Make `.fill` a grid when the child used to be a grid or flex item (links and cells otherwise collapse to inline).
- Never put classes that draw with `::before`/`::after` (full-bleed rules, dividers) on the wrapper: the wrapper's pseudo-elements belong to the states below.
- Replace `:last-child` / `:not(:last-child)` styling on wrapped items with an explicit `isLast` prop, so both routes look the same.
- Granularity: one block per heading, paragraph, button row, card, image, code window and grid cell. Split two-column rows into two blocks. A long home page ends up with roughly 80 to 120 blocks.
- Headlines (the h1 and section h2s) get `data-typed`. In build mode render them as plain text and drop any per-word entrance animation there, because the typing effect replaces it.
- Client-only components: wrap them from their server parent instead of putting Block inside them.

## 2. The four states (CSS)

Each block goes `empty → mark → rough → done` through `data-state`, set only by the engine. **No `data-state` means done**, so the server HTML is complete on its own.

- **empty**: `.fill { visibility: hidden }`. The block keeps its space, so nothing reflows later.
- **mark**: `::before` is a dashed blue (#2563eb) marquee with a faint blue fill, sized by `--mark-w` / `--mark-h` from the top-left corner. `::after` is a small blue label, `content: attr(data-size)` ("640 × 72"), at the marquee's bottom-right.
- **rough**: `::before` is a solid 1px blue outline with four square corner handles (white 5px core on a blue 7px square), drawn with background gradients on a pseudo-element inset by −3px. `.fill::before` is a grey skeleton made of CSS gradients, set to `visibility: visible` so it shows while `.fill` is hidden. `::after` is a dark tooltip, `content: attr(data-jsx)`, above the top-left corner: monospace, nowrap, ellipsis.
- **done**: `.fill` animates in with a slight scale (0.965 → 1) and blur (6px → 0) over about 420ms, and `::after` flashes a blue border glow for about 900ms. Give the glow `border-radius: var(--block-radius)` so rounded cards glow round.
- Put **every** hiding and state rule inside `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`. Without JavaScript, with reduced motion, or in a browser that doesn't know `scripting`, the page is complete.
- **Tailwind v4 trap:** its utilities live in `@layer utilities`, and any unlayered CSS (CSS modules included) beats every layered rule regardless of specificity. Put the wrapper's base rule (`position: relative; display: grid; min-width: 0`) inside `@layer base`, or utilities such as `absolute` or `hidden` on the wrapper silently lose. A hero image block measured 0px tall because of this.

## 3. The engine: one client component and one controller

- A single client component renders the 12 cursors and the log, then hands the server-rendered DOM to a controller class that changes attributes and CSS variables directly. Nothing re-renders per frame.
- Before starting, check `matchMedia('(scripting: enabled) and (prefers-reduced-motion: no-preference)')`. If it is false, do nothing. If reduced motion turns on mid-run, finish everything.
- **Cursors**: 12 short names (for example grid, flex, hook, prop, slot, node, byte, loop, fork, ping, lint, type) in three brand colours, four cursors each. Each is an SVG arrow (an icon library's mouse-pointer icon is fine; offset it so the tip is the point) plus a small name tag. They live in a layer (`position: absolute; inset: 0; overflow: hidden; pointer-events: none`) over the page root and are positioned with `translate3d` in page coordinates measured from the root's top-left (element rect minus root rect), so scrolling doesn't move them.
- **One requestAnimationFrame loop** moves every cursor:
  - On a job: tween with ease-in-out cubic and a slight bow, offset perpendicular to the path by `sin(π·t) · min(0.12 · distance, 70px)` on a random side. Start each tween's clock on its first frame, not when it is scheduled.
  - Dragging a marquee: no bow, so the cursor stays on the marquee's corner.
  - Typing: lerp toward the caret, time-based (`1 − 0.0001^dt`).
  - Idle: a loose flock around the active section. Each cursor orbits a slowly rotating anchor around the section's centre (clamped toward the middle of the viewport), with spring pull, separation within about 64px, a little sine wander, damping and a speed cap.
- **Crews**: when a section starts, take up to 4 free cursors nearest to it and share its blocks between them round-robin in DOM order. Each cursor works its queue in order, in parallel with the others. A block with `data-agent` goes to that cursor, which joins the crew on top of the four.
- **One block job**: fly to the block's top-left corner → state `mark`, drag to the bottom-right while updating `--mark-w`, `--mark-h` and `data-size` every frame → state `rough`, hold about 700ms while the cursor eases a little inward → state `done` → if the block holds `[data-typed]`, type it → write a log line. A block whose rect is zero-size (hidden at this breakpoint) is marked done at once.
- **Typing without reflow**:
  - Inside the heading, append an `aria-hidden`, absolutely positioned overlay (`inset: 0`, with the heading's computed padding copied onto it) holding a deep clone of the heading's children.
  - Split every text node of the clone into a typed part and a `visibility: hidden` rest, so the line breaks match the real text exactly. Advance one character every 40ms or so, plus jitter.
  - Hide the real text with `-webkit-text-fill-color: transparent` on the heading and `currentColor` on the overlay. Not `visibility`: that would also hide the heading's own `::before` / `::after` decorations. Nested elements keep their styles (an accent-coloured span stays accent-coloured).
  - The caret is an empty inline span with `border-left: 2px solid <agent colour>; margin-right: -2px` (zero net width, no new line-break opportunity), blinking. The cursor follows the caret's rect.
  - Remove the overlay when typing finishes or is cancelled.

## 4. Playback and scrolling

- On load, build the sections top to bottom and **scroll the page automatically**. The viewer just watches.
- After a section finishes, pause about 1.4s so the viewer sees the finished content. Then smooth-scroll so the next section's top sits just below any sticky header (read `scroll-padding-top` from `<html>`, or measure the header), and start building it immediately, while the scroll is still running.
- While it plays, keep every block being worked on in view. Every 250ms or so, scroll just far enough for the lowest active block, but never so far that the highest one leaves the top. Compute against the pending smooth-scroll target, not the current `scrollY`, so two smooth scrolls don't fight; clear the target on `scrollend` or after about 1.5s.
- By default, do **not** stop autoplay when the user touches the wheel or trackpad: trackpads fire bursts of wheel events from a light touch. Behind an opt-in URL flag (`?handover`), a deliberate scroll (two wheel events within 500ms, a 60px touch drag, or a scroll key) switches to building only the sections an IntersectionObserver reports on screen, with no automatic scrolling.
- **Skip** finishes every block now. **Rebuild** drops the blocks to skeleton (`rough`) and then to `empty` in a bottom-up wave, with outlines and tooltips hidden during the wave, smooth-scrolls to the top, and plays again.
- Each run (start, Skip, Rebuild) gets its own AbortController. Every wait, tween and typing loop rejects on abort, and cleanup from an old run must not release cursors that a newer run has taken. On unmount: abort, cancel the frame, disconnect observers, remove listeners and overlays, and remove `data-state` from every block so the page is whole.

## 5. The log

- Fixed in the **bottom-right** corner (dev-tool badges usually sit bottom-left), hidden under the same media query.
- Collapsed by default to a small pill that shows the mode ("building", "done"). Clicking it opens a dark panel with Skip, Rebuild, a close button and the last 60 or so lines, newest at the bottom (`flex-direction: column-reverse` keeps it pinned there).
- Each line reads `HH:MM:SS.mmm  @agent  built hero.title · 640×72`, the tag in the agent's colour. A section start logs its crew: `hero → @grid @flex @hook @prop`.
- Use `aria-live="off"`: one line per block is too noisy to announce.

## 6. Defaults to start from

Keep these in one constants file:

- travel: 320ms + 0.6ms per px of distance, clamped to 420–1200ms
- drag: 420ms + 1ms per px of the block's average side, clamped to 520–1100ms
- rough hold: 700ms
- typing: 42ms + 0–36ms per character
- pause between sections: 1400ms
- rewind: 16ms per block, with a lag of 6 blocks between skeleton and empty

## 7. SEO

`/swarm` duplicates the home page: give it `noindex` and a canonical URL pointing at `/`.

## 8. Before you say it's done, check in a real browser and report what you saw

- The home route renders no `data-block` and no `data-section`, and looks unchanged.
- `/swarm` builds every section end to end with no console errors, scrolls itself, pauses between sections, and ends identical to the home page.
- Headlines type in place without shifting anything, accent colours survive, and the cursor follows the caret.
- With reduced motion, and with JavaScript disabled, `/swarm` shows the complete page with no cursors and no log.
- Skip, Rebuild, and Rebuild twice quickly followed by Skip leave no typing overlays behind.
- Typecheck, lint and the production build pass.

Don't commit unless I ask.
