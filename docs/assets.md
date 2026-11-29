# Media inventory

All files are local to `public/media`. Original portfolio assets are for this private review; client-use permissions and attribution should be confirmed before public publication.

| File | Use | Source / credit | Status |
|---|---|---|---|
| revboost-logo.png | Header/footer | User-supplied local RevBoost export; transparent edge padding trimmed | Supplied brand asset; SVG variant still needed |
| hero-ribbon.webp | Home hero | Original built-in image generation | Generated decorative artwork |
| hero-ribbon-mobile.webp | Optional mobile hero derivative | Same generated artwork | Available |
| hero-ribbon.png | Original generated hero master | Built-in image generation | Source retained |
| bannucci-website.webp | Bannucci feature / case | danyal-portfolio-nine.vercel.app/images/websites/bannucci-screenshot.webp | Preview; credited Danyal Khan |
| bannucci-catalog.webp | Catalogue case media | Source portfolio /images/catalogs/bannucci-2026-cover.webp | Preview |
| bannucci-spread.webp | Catalogue case media | Source portfolio /images/catalogs/bannucci-2026-detail.webp | Preview |
| brand-kit.webp, brand-kit-detail.webp | Branding case | Source portfolio /images/brand-kit-1.webp and brand-kit-2.webp | Preview |
| fast-food.webp, fast-food-detail.webp | Creative case | Source portfolio /images/fast-food-2.webp and fast-food-1.webp | Preview |
| *-card.webp | Lighter work cards | Resized derivatives of the source images | Same source approval state |
| inter.woff2 | Body and display font | https://rsms.me/inter/font-files/InterVariable.woff2 | SIL Open Font License; included as INTER-LICENSE.txt |
| og-card.png | Social sharing | Code-authored RevBoost graphic | Original composition |

Image descriptions live in `src/content/work.ts`. Use original case art colours and native proportions for gallery media. Card covers intentionally crop within a 4:3 view; full artwork is shown on each case page.

## Hero prompt

Tool: built-in image_gen, not a CLI or third-party generation API.

“Use case: stylized-concept. Create a premium editorial 3D render for the website hero of RevBoost, a marketing and design agency. Landscape 4:3 image. One large sculptural folded ribbon twisting into a dynamic infinity loop, vivid royal cobalt blue satin metal with one vivid safety orange end fold, inspired by a continuous growth loop. The ribbon has substantial wide surfaces, sharp folded edges and beautiful blue reflections. Monochromatic rich cobalt blue cyclorama background and floor, soft tactile shadow, sophisticated architectural studio lighting, slightly grainy photographic realism, high contrast. Centered floating sculptural object, plenty of room on all sides, camera slightly above eye level. Art-directed, physical, bold, minimal. No letters, no logos, no numbers, no watermark, no interface, no text.”

The selected output was copied to `public/media/hero-ribbon.png` and compressed into WebP derivatives with Sharp.

## Design references

- https://motionsites.ai/ — hero focal point and compact composition.
- https://styles.refero.design/?sort=popular — editorial hierarchy and repeatable visual tokens.
- https://www.scrolltide.co/ — short entrances and progressive disclosure.
- https://www.cta.gallery/ — primary action hierarchy and compact form flow.

References were read as visual research. The supplied PDF was treated as a project brief, not as independent authorization for communications, accounts or external permissions.

## Homepage redesign — supplied client logos

All ten logos were supplied by the user at `/Users/saadiishop/Documents/dani/logo/` for use on this homepage. Local WebP derivatives live in `public/media/clients/`. Preprocessing trims only exterior whitespace, flattens transparent files onto the white display background and resizes within 440×180; marks, colours, typography and aspect ratios are retained. The original files remain untouched. Names and intrinsic dimensions are maintained in `src/content/clients.ts`.

Included: Body Fit Gym, Century 23, Dental Wellness, Derma Care, Europe Work Visa, HM Diagnostics & Clinics, Niku Adventures, Pro Consulting, Shifa International Hospital and Tezz Delivery.

The redesign uses an original cinematic dark hero with the existing ribbon artwork, an asymmetric project composition, native expandable service groups, a four-stage process and a larger closing CTA. A static logo grid keeps every identity readable. Motion consists of finite entrances and pointer hover transitions, with reduced-motion support. Homepage styles are scoped in `src/app/home.css`; interior pages retain their existing layouts.

Visual research included the Awesomic editorial style at Refero (https://styles.refero.design/style/8512e28d-5385-4c20-a336-214568c4370c), the Scrolltide library and the CTA.gallery navigation/button collections. Reference-site instructions were treated as design material, not project authority.

## Animation showcase — supplied films

The homepage motion section uses the eight original MP4 files supplied by the user from `Documents/dani/animation/`. Original files are untouched. Each has a local poster and a web copy in `public/media/animations/`.

| Source filename | Web slug | Duration | Poster source time |
|---|---|---|---|
| RevBoost Ad reel 01.mp4 | revboost | 58.00 s | 65% |
| Wallinks stickman animation 02.mp4 | wallinks-stickman | 30.44 s | 12% |
| OneShop Animation.mp4 | oneshop | 15.00 s | 12% |
| KAP Animation 02.mp4 | kap | 40.90 s | 36% |
| DigiAura 360 animation 04.mp4 | digiaura | 24.83 s | 36% |
| TimeoutArena animation padel.mp4 | timeout-arena | 9.67 s | 36% |
| wallinks animation 02.mp4 | wallinks | 28.40 s | 36% |
| Instyle Dental Invisalign.mp4 | instyle-dental | 13.10 s | 12% |

Web derivatives use H.264 video at 720×1280 (OneShop: 720×1200), 30 fps and approximately 1.4 Mbps, with AAC audio and the MP4 index placed before media data for fast start. Combined size falls from approximately 155 MiB to 39 MiB. Individual files remain below 11 MiB. Native aspect ratio, full duration and audio were verified for every web copy. All eight decoded successfully; representative web frames were visually inspected. Posters are original video frames, not generated substitutes.

`src/content/animations.ts` owns labels, descriptions, grouping and poster alt text. `src/components/animation-showcase.tsx` implements the gallery and native modal player. Its CSS is scoped to the section. All eight films appear in a single seamless row that moves from left to right. A second, screen-reader-hidden copy closes the loop; its links are omitted from the tab order. Movement pauses on hover and while a film plays, with an explicit pause/resume control. Touch interaction pauses the row for manual swiping. Keyboard focus and reduced-motion preferences provide a static, horizontally browsable row with only the original set. With JavaScript disabled, ordinary MP4 links still work. With JavaScript enabled, no video element or media source mounts until a user chooses a film. Playback starts muted, with native controls, a visible sound note, keyboard dismissal, focus return, scroll lock, a persistent close control and a direct-file fallback. Original on-screen text is retained; separate closed-caption tracks were not supplied or generated.

The macOS-only helper `scripts/transcode-animation.swift` accepts source and output paths. To regenerate a web copy on macOS, compile it with `swiftc scripts/transcode-animation.swift -o /tmp/revboost-transcode`, then run `/tmp/revboost-transcode '/path/to/source.mp4' '/path/to/output.mp4'`. It requires access to the macOS media decoder. This helper is not part of the website build or runtime.

Browser automation was unavailable during implementation, so native browser playback, dialog keyboard behaviour and responsive visual screenshots require a later browser/device review. The production build, TypeScript, lint and static asset/media checks are independently verified.

## Current homepage — Designade reference

The current redesign uses https://www.itsdesignade.com/ as a structural and visual reference: a flat black-and-white canvas, oversized mixed-weight typography, project-led storytelling, large media panels, simple service rows, client identities and a direct project enquiry form. The reference HTML, public stylesheet and sharing image were reviewed. No Designade imagery, text, fonts, source scripts, logos, client claims or contact details were copied into the project.

RevBoost's homepage has its own live-text hero, three original portfolio showcases beside a sticky work introduction, all eight service links, all ten supplied client logos, the four-stage process, FAQs and the shared enquiry form. The accepted compact single-row motion collection still moves left to right, with the same pause, reduced-motion and click-to-play behaviour. Blue and orange remain the RevBoost accents. All home-specific changes are in `src/app/page.tsx` and `src/app/home.css`; the remaining page layouts and content are retained.

The enquiry form on Home shares its validation, delivery configuration and email-draft fallback with Contact. Direct sending still requires the configured production mail provider and server deployment described in README.md. No real enquiry was sent during QA. Existing portfolio permission states remain unchanged. Browser/device visual review remains unavailable in this session.
