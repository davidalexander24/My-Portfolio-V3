# Speed and accessibility, measured

December 2026. Old is commit `a9ef941`, new is the branch `perf/measured-front-end`.

All numbers are medians of five runs on a local production build (`next build`, `next start`) on a laptop, old and new in turns. A laptop with a slowed processor and a slowed connection is not a phone on a real network. The numbers say which build is better and why, not what a visitor sees. Phone means 390 x 844 px, processor slowed four times, 1.6 Mbit/s with 150 ms delay.

## Before and after

| What | Old | New | Cause |
|---|---|---|---|
| Phone: data before scrolling | 2,364 KB | 267 KB | nine full-size posters and a video loaded at once |
| Phone: video after scrolling to the end | 40.1 MB | 10.1 MB | two very large files, and phones got the laptop size |
| Phone: script | 235 KB | 149 KB | an animation library for one pill, and the chat's markdown renderer |
| Phone: heading and text in the real font | 2.7 s | 1.7 s | posters and script shared the connection with the font |
| Phone: main thread busy while nobody does anything | 54% | 7% | the background was drawn on every frame of the screen |
| Phone: layout shift (CLS) | 0.036 | 0.003 | each scrambled letter in the heading had its own element |
| Laptop, processor / 4: work per mouse move over a card | 24 ms | 13 ms | the mouse position was React state of all nine cards |
| Laptop, processor / 4: slowest answer to a tab click | 80 ms | 56 ms | less work on the page in general, not split up further |
| Laptop, processor / 4: slowest answer to typing | 56 ms | 48 ms | the same |
| Phone: largest paint (LCP) | 896 ms | 848 ms | no real change, see below |
| Phone: main thread blocked while loading | 214 ms | 213 ms | no change |
| Lighthouse performance (all runs) | 97 (96 to 99) | 100 (96 to 100) | |
| Lighthouse accessibility | 92 | 100 | |
| Lighthouse speed index | 2.6 s | 1.6 s | |
| Lighthouse time to interactive | 6.3 s | 3.3 s | |
| axe: elements with a problem | 135 | 0 | |

What did not get better: the largest paint is the line "Software Engineer.", which is in the HTML and was fast before. The 200 ms goal for interactions (INP) was also met before. The blocked time while loading is mostly React starting up and the first layout.

## The changes

**1. Posters and videos wait until they are needed.** The `poster` of a `<video>` has no lazy loading, so all nine came with the first screen, 1920 px wide. They are now lazy `next/image` pictures behind the video, in the size of the screen. A video loads and plays from 200 px outside the screen, and stops beyond that.

**2. Smaller videos.** Two recordings had 10.6 and 5.6 Mbit/s; the others have 0.3 to 2.1. Encoded again (x264, crf 22) they went from 22.5 to 7.0 MB. VMAF, a score for how alike two videos look, is 94.6 and 95.6 of 100. Phones get copies of 960 x 540 through `<source media>`.

**3. The mouse stays out of React.** `useMouseMove` kept the position in state, in the component that held all nine cards. Every move rendered all of them, and the browser had to compute the styles of all nine again. Now the handler writes two CSS variables on the card under the mouse (`MouseGlow.js`), and CSS draws the glow. The rule: a value that only CSS needs, and that changes many times a second, doesn't belong in state.

**4. Less script.** framer-motion was there for the sliding pill and for a `motion.span` that never moved. The pill is a CSS transition now; its `linear()` curve is the same spring written out as points. The markdown renderer (42 KB) loads with the first question, and WebGL after React has started. If the renderer can't load, the answer shows as plain text.

**5. The background is drawn about 30 times a second.** It redrew on every frame, 60 or 144 a second. `requestAnimationFrame` alone, with skipped frames, only brought 48% down to 39%, because asking for a frame already costs one. A timer in between does it. It also stops when the switch is off.

**6. The heading doesn't shift.** The scramble effect gave every letter a `<span>`. Random letters have other widths, so each step moved dozens of elements, and the browser counts each as a layout shift. It is one text per colour now. The fallback font was `serif`; it is the one from `next/font`, which has the measures of Inter, so the lines keep their height when Inter arrives.

**7. Usable without a mouse, without sight, without motion.**
- One `h1` instead of 30, real section headings, a `main` and a `footer`. GitHub, LinkedIn and Instagram have names.
- A project was one link, with all the text of the card as its name. Now the title is the link, and its `::after` covers the card. A screen reader hears "MicroDo Visit Website", and the whole card is still clickable.
- White on grey had a contrast of 3.7 and grey on the cards 4.4. The minimum is 4.5. Text grey went from 133 to 138, grey behind white text from 133 to 118.
- After a question, the keyboard focus was lost, because the button or field was switched off. It stays in the conversation now, and answers are read out.
- A pause button (next to the social links and next to "Projects") stops videos and background. With the system setting for reduced motion, nothing starts by itself.

**8. The page opens without WebGL.** On a remote desktop or with a blocked graphics card, the background threw an error in an effect, and React removed the whole page: "Application error". It is caught now.

**9. The favicon** was 199 KB, because it held sizes up to 256 px. The five small sizes are left: 12 KB.

## What was tried and left out

- **Server components for the cards.** Less script (128 KB), but a server component's result goes out twice, as HTML and as data for React. With 52 icons the HTML grew from 34 to 64 KB, and Lighthouse's largest paint went from 912 to 1,067 ms. So `Projects.js` is a client component on purpose.
- **`content-visibility: auto`** on the cards: no difference in the first paint.
- **`@property` with `inherits: false`** for the mouse position: less style work, but 6.0 instead of 6.5 ms in total.
- **Encoding more videos again**: of four others, three got 14 to 21% smaller and one got larger. Not worth it.

One lesson about measuring: the first comparison ran all old runs and then all new ones, and the largest paint looked 300 ms slower (868 and 1,164 ms). The laptop had been busy with something else. In turns, the same two builds were 44 ms apart.

## Measure it again

```bash
npm run build
npm start
npm run measure -- http://localhost:3000
npx lighthouse http://localhost:3000 --view
```

`npm run measure` takes several addresses, so an old build on another port runs in turns with the new one. It uses the installed Chrome.

## What keeps it this way

`npm run test:browser` checks the production build in Chrome: axe at two sizes with and without a conversation, the headings, the tab order, the focus in the chat, the pause button, reduced motion, a browser without WebGL, the weight of the first screen, and that clicking and typing stay under 200 ms. The checks workflow on GitHub runs it with the type check, the unit tests and the build.
