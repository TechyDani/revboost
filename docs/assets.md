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
