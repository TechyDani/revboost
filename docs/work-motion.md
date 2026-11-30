# Work page reference and motion

The supplied 46-second reference was inspected at 12 points. Its defining sequence is a minimal white opening with changing title glyphs, a rising fan of cards that disperses into an orbit and returns around an introduction, an expanding blue project scene, then a dark horizontal statement with colorful tokens.

`src/components/work-motion.tsx` adapts that sequence with existing GSAP ScrollTrigger, SplitText and Lenis dependencies. Opening timeline labels are `fan`, `orbit`, `concept` and `product`. Both pinned scenes scrub in either direction; narrower screens use smaller card positions. Synchronized pause controls stop the title glyph loop, floating labels and hero film previews. Reduced motion restores normal document flow and static artwork.

The gallery uses `src/content/work-collection.ts` to interleave websites, all supplied social designs, catalogue work and films. Its category controls preserve URL queries and respond to history navigation. Filtering disposes and recreates its reveal triggers. Film links retain native file navigation for modified clicks and JavaScript-free use; normal clicks open a keyboard-accessible modal with native playback controls, media-error fallback, focus restoration and background scroll locking.

The Bannucci catalogue and legacy preview projects retain their original project credits. Prices and offers in the supplied artwork are part of the portfolio originals.

Run `npm run check:work` for actual-page DOM integration checks of choreography, reversibility, filtering, playback, anchors, pause controls, reduced motion, mobile distances and cleanup. Happy DOM supplies deterministic geometry and media stubs; these checks do not verify pixels or visual fidelity. Run `npm run build` for the production application and static review output.
