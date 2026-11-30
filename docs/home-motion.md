# Homepage scroll choreography

The homepage follows the motion sequences in the supplied 43-second reference film, using RevBoost's own content and artwork.

The runtime is in `src/components/home-motion.tsx`. GSAP ScrollTrigger coordinates pinned sections and reversible timelines; SplitText handles word reveals; Lenis synchronizes wheel scrolling with GSAP's ticker. Libraries are bundled locally.

## Scenes

1. Opening artwork fans out, gathers into a central stack, travels into a diagonal cascade beside the introduction, and clears into the expanding featured project.
2. The manifesto's central stack rotates, opens diagonally, and disperses while its words become readable.
3. Artwork assembles inside the service folder; tab changes retain their own entry transition.
4. Two opposing, curved artwork belts frame a pinned statement.
5. Story cards enter at different speeds, with a rotating mini-stack and orbital artwork.
6. A staggered mosaic assembles around an enlarged central card.
7. The closing headline loops horizontally while icons drop into a pile.

Timeline labels `fan`, `stack`, `cascade`, and `feature` also make the opening sequence inspectable. The selected-work anchor navigates to the `feature` label instead of the hidden panel's initial document position.

The eight opening cards are curated in `src/content/creative-artwork.ts`: three original social designs, two client websites, the Bannucci catalogue and the OneShop and Wallinks animations. Both films play muted only while visible, respect reduced motion and the synchronized pause control, and retain posters when autoplay is unavailable. Card centering and mobile spacing use the actual collection size. The featured carousel also puts social and catalogue work immediately after the first website.

The catalogue has separate cover and spread layers. The hero timeline scrubs inherited `--catalog-card-open` and `--catalog-feature-open` properties, so both the fan card and the featured catalogue open and close with scroll direction. The inherited progress also reaches a featured catalogue selected after initial mount; reduced motion restores its static cover.

All 18 supplied social designs have full-size and lightweight WebP variants in `public/media/posts`. Their original proportions are retained. Cards link to individual anchors in the social-design collection; its artwork can be opened at full size. The Bannucci catalogue retains its original Danyal Khan credit.

## Interaction and accessibility

Scroll motion reverses with scroll direction. Mobile uses narrower card travel distances. A reduced-motion preference removes the pinned scenes and restores normal document flow, including when the preference changes while the page is open. Decorative loops have synchronized pause controls and only run while their sections are visible. Film dialogs stop background smooth scrolling. React Strict Mode, breakpoint changes and unmounts revert GSAP contexts, pin spacers, text splitting, observers and ticker callbacks.

## Validation

- `npm run check:motion` mounts the actual homepage in Happy DOM and checks timeline states, reverse scrubbing, anchor destinations, keyboard focus, modal scroll locking, service tabs, pause controls, reduced-motion changes, mobile distances and cleanup.
- `npm run typecheck` checks TypeScript.
- `npm run build` creates the production application and static review output.

Happy DOM supplies deterministic geometry for integration checks; it does not perform pixel rendering or verify visual similarity. Use a real browser to compare the choreography with the reference film.

## Hero spacing

The opening uses separate grid rows for the heading, artwork, description/actions,
motion control and footnote. Card sizes follow the artwork row's available height;
the GSAP fan spread scales with the cards so rotated edges stay within that row.
The static fallback also reserves enough vertical space for the eight-card fan.

Below 600px viewport height the homepage uses normal document flow instead of
pinned scenes. Compact mobile cascade scenes clear the cards while the narrative
copy is shown. The original opening inline styles are restored when motion is
removed so shared intro/scrub targets cannot remain hidden after a resize.
