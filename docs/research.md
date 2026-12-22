# Portfolio research: motion and interaction

Researched 22 December 2026, before any code changes.

## Method and limits

- **Measured:** 12 live sites loaded in headless Chrome at 1440×900, then at 375px with `prefers-reduced-motion: reduce`. I recorded screenshots, running CSS/Web Animations, transition values, stylesheet rules and scroll position after a wheel event.
- **Read:** three Codrops case studies.
- **Not measured:** GSAP and other JavaScript tweens do not appear in the animation list, and headless load times are not what a visitor would see. My automated hover checks changed nothing on the elements sampled, so hover notes come from the page markup or CSS and say so.
- **Gaps:** I could not get portfolio listings from Godly, and Siteinspire rate-limited the request. Picks come from Codrops, an Awwwards portfolio winner and well-regarded developer sites.
- "No CSS rule" for reduced motion means none was found in readable stylesheets. The site may still handle it in JavaScript.

## Sites

### 1. [Paco Coursey](https://paco.me/)
- **Opening:** no loader. Blocks fade in with 600ms `ease`, delayed in 120ms steps (0 to 720ms), so about 1.3s in total.
- **Scroll:** native. No smooth-scroll library detected.
- **Hover:** links transition only the underline colour, 0.24s. 22 `(hover: hover)` queries keep hover styles off touch screens.
- **Reduced motion / mobile:** CSS rule present; no animations ran under reduced motion; no overflow at 375px.
- **Take:** closest match for an intro that is staged but never in the way.

### 2. [Emil Kowalski](https://emilkowal.ski/)
- **Opening:** content was complete at 300ms. No entrance animation observed.
- **Scroll:** native.
- **Hover:** gated behind `(hover: hover)`.
- **Reduced motion / mobile:** CSS rule present; clean at 375px.
- **Take:** restraint reads as confidence.

### 3. [Brittany Chiang](https://brittanychiang.com/)
- **Opening:** small stagger, 350ms per item, 50ms apart, starting at 140ms.
- **Scroll:** native, with a sticky left column that highlights the current section.
- **Hover (from markup):** hovering one list entry dims the others (`group-hover/list:opacity-50`); arrows nudge sideways.
- **Reduced motion / mobile:** `motion-reduce:transition-none` used throughout; clean at 375px.
- **Take:** sibling dimming focuses attention without moving anything.

### 4. [Anthony Fu](https://antfu.me/)
- **Opening:** paragraphs slide in over 1000ms, 90ms apart. With many blocks the tail runs well past 1.5s.
- **Scroll:** native.
- **Hover:** 0.2–0.3s colour, border and opacity fades.
- **Reduced motion / mobile:** no animations under reduced motion; clean at 375px.
- **Take:** long stagger chains feel slow. Cap the count.

### 5. [Lee Robinson](https://leerob.com/)
- **Opening:** text first; an illustration drifts on long CSS loops (3–9s).
- **Scroll:** native.
- **Hover:** 0.3s underline and colour.
- **Reduced motion / mobile:** all 107 animations stop under reduced motion; clean at 375px.
- **Take:** the best reduced-motion behaviour in the set.

### 6. [Brian Lovin](https://brianlovin.com/)
- **Opening:** a mostly empty page with two lines of text. No animation observed.
- **Scroll / hover:** native; hover gated behind `(hover: hover)`.
- **Reduced motion / mobile:** CSS rule present; clean at 375px.
- **Take:** whitespace and type can carry a first screen.

### 7. [Rauno Freiberg](https://rauno.me/)
- **Opening:** one 350ms fade after an 800ms delay.
- **Scroll:** a horizontal canvas of panels, native scrolling.
- **Hover:** replaces the system cursor (`cursor: none`).
- **Reduced motion / mobile:** 7 animations still listed under reduced motion; horizontal overflow is part of the design.
- **Take:** beautiful, but custom cursor and sideways layout are both outside your rules.

### 8. [Dennis Snellenberg](https://dennissnellenberg.com/)
- **Opening:** a dark screen cycling greetings in several languages, about 2–4s, then a large name marquee.
- **Scroll:** `data-scroll-speed` attributes give layered parallax at different speeds.
- **Hover (from markup):** 23 elements marked `magnetic`; button transitions use `cubic-bezier(0.7, 0, 0.3, 1)`.
- **Reduced motion / mobile:** no CSS rule; 5 animations still running under reduced motion. The menu collapses to a button.
- **Take:** borrow magnetic buttons and gentle parallax, not the loader.

### 9. [Joffrey Spitzer](https://joffreyspitzer.com/) ([case study](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/))
- **Opening:** 0–100 counter over 3s, then a FLIP of the frame into the video. Titles by character (stagger 0.01, 1s `expo.out`), paragraphs by line (stagger 0.04). Still on the loader after 11s in my headless run.
- **Scroll:** Lenis (confirmed: position still easing 1s after the wheel event) and scrubbed image scaling.
- **Transitions:** reveals reverse on page leave.
- **Reduced motion / mobile:** not mentioned; no CSS rule.
- **Take:** line-mask reveals are elegant; the 3s counter is the thing to avoid.

### 10. [Brandon Yasin](https://brandonyasin.com/) ([case study](https://tympanus.net/codrops/2026/11/04/brandon-yasin-portfolio/))
- **Opening:** two-phase preloader and curtain; blank for a long time in my headless run.
- **Scroll:** Lenis. The author had to sync it with ScrollTrigger to stop scrubbed elements trailing by a frame.
- **Transitions:** pages behave as clipped cards, 1.3s per phase.
- **Reduced motion / mobile:** not mentioned; per-breakpoint motion via `gsap.matchMedia`.
- **Take:** smooth scrolling adds a synchronisation cost.

### 11. [Corentin Bernadou](https://corentinbernadou.com/) ([case study](https://tympanus.net/codrops/2026/03/05/inside-corentin-bernadous-portfolio-swiss-inspired-layouts-webgl-geometry-and-thoughtful-motion/))
- **Opening:** percentage loader; did not finish in my headless run.
- **Scroll:** Lenis.
- **Hover:** a nav mask that glides to the hovered link; optional grid guides.
- **Reduced motion / mobile:** not mentioned; no CSS rule.
- **Take:** your sliding sage pill already does the nav idea well.

### 12. [Pacôme Pertant](https://pacomepertant.com/) (Awwwards portfolio Site of the Day)
- **Opening:** dark loader, not finished at 11s in my headless run; 12s looping path animations.
- **Hover:** springy `linear()` easing on moving elements.
- **Reduced motion / mobile:** no CSS rule; the reduced-motion pass timed out.
- **Take:** award-style showpieces pay for spectacle with waiting.

## Patterns

- The text-led sites (1–7) use native scrolling and no loader. Lenis, preloaders and page wipes appeared on the showpieces.
- Entrances that feel good use 350–600ms per item, 50–120ms apart, and finish near 1.3s.
- Better sites gate hover behind `(hover: hover)` and switch motion off completely for reduced motion.
- I saw no count-up numbers, scroll-progress line or skills marquee on any of the 12. Those come from your brief, not from this research.

## Your site today

- The ink curtain plus hero fade finishes at about **2.3s**, over your 1.5s limit.
- Hero text starts at `opacity: 0` until JavaScript runs, which likely delays Largest Contentful Paint.
- A few effects animate something other than transform and opacity: link underline (`background-size`), skills heading (`margin`), mobile menu (`clip-path`).

## Recommended ideas

| # | Idea | Where it comes from | Notes |
|---|------|---------------------|-------|
| 1 | Replace the curtain with a CSS-only line-mask reveal of the name, then a short stagger of the hero details, all done in about 1.2s | Paco, Brittany, Spitzer | Text is in the HTML immediately; no loader |
| 2 | Hairline section rules draw across as each heading rises | Swiss grid language; extends your existing reveal | `scaleX` only |
| 3 | Subtle parallax on project screenshots inside their frames | Snellenberg | A few percent, desktop only; layout stays still |
| 4 | Project image hover: gentle scale with a sage wash; keep the "Visit site" label | Your brief; sibling-focus idea from Brittany | Mouse only |
| 5 | Magnetic hero and contact buttons and project links | Snellenberg | A few pixels, fine pointers only, focus unaffected |
| 6 | One link system: underline that draws with `scaleX`, arrows that nudge | Paco, Brittany, Lee Robinson | Fixes the `background-size` animation |
| 7 | Skills rows: hovering one group softly dims the others | Brittany | Instead of a marquee |
| 8 | Count-up for 40%, 35%, <100ms, 15+, once | Your brief | Real values stay in the HTML and for screen readers |
| 9 | 2px sage scroll-progress line, and the dark Contact panel sliding up into place | Your brief | Background moves; the text does not move while being read |

Built into all of them: everything off under `prefers-reduced-motion`, hover effects only on `(hover: hover)`, transform and opacity only, and no new dependencies (Motion covers it).

### Recommended against
- **Lenis smooth scrolling.** None of the text-led sites use it, it changes how scrolling feels, and it costs JavaScript. It is easy to add if you want it.
- **Skills marquee.** Moving text is harder to scan and needs a pause control.
- **Loader, page wipes, custom cursor.** All conflict with your "fast, never blocks" goal.
