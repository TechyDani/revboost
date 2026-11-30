# Contact page

The Contact page extends the home, services and founder pages: a light editorial
canvas, oversized type, soft green accents and playful letter artwork. The envelope
is made with CSS and existing Lucide icons; no generated imagery or new libraries
were needed.

The existing ContactForm component and enquiry API remain unchanged. Page-specific
CSS restyles the form, including validation, optional details and email fallback.
The form stays in normal document flow and is never pinned, hidden or animated
while the visitor is typing. The contact aside is sticky only where the viewport
has enough room.

Existing GSAP, ScrollTrigger, SplitText and Lenis provide:

- An entrance for the hero text and illustration.
- A letter that lifts from its envelope as the page scrolls.
- Floating idea labels with a pause control and offscreen/document visibility checks.
- Scroll reveals, a next-step progress line and small globe/star movements.
- Same-page navigation with header offsets and keyboard focus transfer.

Input tab order is preserved when following validation links. Textareas, native
selects and dialogs retain native wheel behavior. Error-summary and email-fallback
focus is coordinated with smooth scrolling. Form/FAQ resizing and native details
changes refresh the scroll measurements. Reduced-motion changes remove all
animation, and cleanup restores split text and destroys controllers/listeners.

Validation: `npm run check:contact` exercises the actual page in Happy DOM with
controlled geometry and mocked delivery. It checks animation scrubbing, pause,
service preselection, validation focus, draft preservation, pending/failure/success
states, modal locking, responsive/reduced-motion changes and Strict Mode cleanup.
`scripts/check-enquiry.mjs` tests the API contract in isolation. Neither sends mail.
These checks do not replace a rendered browser comparison.
