# Paws & Co Pet Spa QA / Review Checklist

## Scope
Review the Paws & Co Pet Spa marketing site for content accuracy, UX, accessibility, mobile responsiveness, forms/CTAs, brand consistency, and deployment readiness.

Pages/sections in scope:
- Hero
- Services / Pricing
- About
- Gallery
- Day Care
- Booking
- Testimonials

## Review Status
- Current status: Checklist prepared
- Site implementation available in workspace: No
- Final visual / functional QA completed: No
- Blocking dependency: Designer and developer deliverables are not yet present in the workspace for review

## 1) Content Accuracy
### Global
- [ ] Business name consistently shown as **Paws & Co Pet Spa**
- [ ] Headline and body copy clearly describe services offered
- [ ] All phone numbers, email addresses, physical address, and service area are present and consistent
- [ ] Opening hours, booking expectations, and response times are accurate
- [ ] No placeholder copy, lorem ipsum, stock labels, or template business references remain
- [ ] Spelling, grammar, punctuation, and capitalization are clean and professional
- [ ] Page titles and meta descriptions match page intent and business offering
- [ ] Calls to action use consistent wording across the site

### Hero
- [ ] Hero headline communicates grooming/pet spa value proposition clearly
- [ ] Supporting copy explains who the business serves and why choose them
- [ ] Primary CTA is clear (e.g. Book Now / Request Appointment)
- [ ] Secondary CTA is useful (e.g. View Services / Contact Us)
- [ ] Hero image matches brand and pet-care context

### Services / Pricing
- [ ] Each service is named clearly and grouped logically
- [ ] Pricing is present where required and formatted consistently
- [ ] Inclusions/exclusions are explained to reduce confusion
- [ ] Any package durations, breed/size notes, or starting-from pricing disclaimers are clear
- [ ] Service CTAs route users toward booking or enquiry correctly

### About
- [ ] About copy explains business story, experience, values, and trust signals
- [ ] Staff qualifications, care standards, or pet-handling expertise are accurate
- [ ] Copy supports trust, safety, cleanliness, and pet wellbeing

### Gallery
- [ ] Images are relevant to grooming/day care/pet spa context
- [ ] Captions or labels, if used, are accurate and helpful
- [ ] No broken or duplicated images
- [ ] Image order and cropping support visual quality

### Day Care
- [ ] Day care offering is clearly distinguished from grooming/spa services
- [ ] Eligibility, session details, supervision, and care notes are clear
- [ ] Pickup/drop-off expectations, hours, or assessment requirements are explained where needed

### Booking
- [ ] Booking page explains how to book and what happens next
- [ ] Required fields match actual booking needs
- [ ] Confirmation and follow-up expectations are stated
- [ ] Cancellation/rescheduling policy is included if needed

### Testimonials
- [ ] Testimonials read naturally and match brand tone
- [ ] Customer names, pet names, suburbs, or labels are formatted consistently
- [ ] Testimonials reinforce trust, care quality, and results
- [ ] No obviously fake, duplicated, or placeholder reviews

## 2) UX / Usability
### Navigation & Flow
- [ ] Main navigation includes all critical sections/pages
- [ ] Header and footer help users reach booking/contact actions easily
- [ ] Anchor links or section jumps scroll to correct locations
- [ ] Navigation labels are intuitive and consistent
- [ ] Current page/section state is visually clear where relevant

### Calls to Action
- [ ] Primary CTA appears above the fold on desktop and mobile
- [ ] Important CTAs repeat at logical intervals throughout longer pages
- [ ] CTA styling makes interactive elements obvious
- [ ] CTA destinations are correct and never dead-end

### Readability & Layout
- [ ] Text hierarchy is clear with appropriate headings/subheadings
- [ ] Paragraphs are concise and scannable
- [ ] Cards, lists, and pricing blocks are easy to compare
- [ ] Spacing is consistent and uncluttered
- [ ] Important information is not buried below decorative sections

### Trust & Conversion
- [ ] Contact details are easy to find
- [ ] Service/pricing concerns are answered before the booking step
- [ ] Trust signals are present (reviews, credentials, safety/cleanliness notes, caring tone)
- [ ] Booking path feels low-friction and confidence-building

## 3) Accessibility
### Structure & Semantics
- [ ] One clear H1 is present on the page
- [ ] Heading levels follow a logical order
- [ ] Landmark structure is sensible (header, main, footer, nav)
- [ ] Buttons are used for actions and links for navigation

### Keyboard & Focus
- [ ] All interactive elements are keyboard reachable
- [ ] Focus states are visible and not removed
- [ ] Mobile menu, gallery controls, and booking form work by keyboard
- [ ] No keyboard traps in dialogs, menus, or carousels

### Text & Contrast
- [ ] Body text meets minimum contrast against background
- [ ] CTA text/buttons meet contrast standards
- [ ] Placeholder text is not used as the only label
- [ ] Font sizes remain readable on small screens

### Media & Alt Text
- [ ] Informative images have meaningful alt text
- [ ] Decorative images use empty alt text appropriately
- [ ] Gallery images do not rely on images alone to communicate critical information

### Forms
- [ ] Every field has an associated visible label
- [ ] Required fields are indicated clearly
- [ ] Error states are specific and programmatically understandable
- [ ] Success feedback is clear after submission

## 4) Mobile Responsiveness
### Layout
- [ ] No horizontal scrolling at common widths (320px, 375px, 390px, 768px)
- [ ] Hero content remains readable and CTA accessible on small screens
- [ ] Service/pricing cards stack cleanly
- [ ] Gallery grid collapses gracefully without awkward crops
- [ ] Day care and testimonial sections maintain readable spacing

### Navigation & Interaction
- [ ] Mobile menu opens, closes, and traps focus correctly if modal
- [ ] Tap targets are adequately sized and spaced
- [ ] Sticky headers or floating CTAs do not block content
- [ ] Forms are easy to complete on mobile keyboards

### Performance Perception
- [ ] Above-the-fold content loads without obvious layout shift
- [ ] Images are appropriately sized for mobile
- [ ] Scrolling feels smooth and sections do not jitter

## 5) Forms / Booking / CTA Validation
- [ ] Booking form submits successfully in valid-path scenario
- [ ] Required field validation prevents incomplete submission
- [ ] Invalid email/phone formats show helpful errors if validated
- [ ] Submission does not clear user input unexpectedly on error
- [ ] Success state confirms next step clearly
- [ ] CTA buttons route to the correct section, page, phone link, or email link
- [ ] Telephone links use tel: format correctly on mobile
- [ ] Email links use mailto: correctly where included

## 6) Brand Consistency
- [ ] Tone is warm, caring, trustworthy, and pet-focused throughout
- [ ] Color palette is consistent across hero, cards, buttons, and footer
- [ ] Typography choices are consistent and appropriate to the brand
- [ ] Photography style feels cohesive and high quality
- [ ] Iconography and illustrations match overall style
- [ ] Button styles, corner radius, shadows, and spacing feel systemized
- [ ] Messaging balances professionalism with friendliness

## 7) Basic Technical / SEO / QA Checks
- [ ] No console errors in primary user flows
- [ ] No broken internal links or asset 404s
- [ ] Metadata is present and relevant
- [ ] Social share image / Open Graph basics are configured if required
- [ ] Images use Next.js/Image optimization or equivalent where appropriate
- [ ] Favicon and site identity assets are present
- [ ] Build completes successfully (`npm run build`)
- [ ] Lint/type checks pass if configured

## 8) Vercel Deployment Verification
- [ ] Production deployment URL is available
- [ ] Live site returns HTTP 200 for key pages
- [ ] Latest approved build is what appears in production
- [ ] Domain/preview deployment loads over HTTPS without certificate issues
- [ ] Static assets load correctly in production
- [ ] No environment-variable-related runtime failures
- [ ] Refreshing routes works correctly for deployed routing setup
- [ ] Form submission endpoints work in deployed environment

## 9) Suggested Review Evidence to Capture
When implementation exists, collect:
- Screenshots for desktop and mobile key sections
- Results of `npm run build`
- Results of lint/type checks if available
- Notes from keyboard-only pass
- Notes from form submission test
- Live deployment URL and curl/HTTP verification
- Final PASS / FAIL decision with blocking vs non-blocking issues

## 10) Current QA Conclusion
At this stage, only the checklist and review framework can be completed.

Current outcome: **Blocked / Not reviewable yet**

Reason:
- No Paws & Co Pet Spa site folder, design approval artifacts, development handoff, or built implementation are present in the workspace for validation.
- Prior task context indicates work is still with the designer-agent before development and deployment.

## 11) Next Steps Once Build Exists
1. Locate project folder and review brief/design/development handoff.
2. Run build and available checks.
3. Review page content against approved copy and brand direction.
4. Test responsive behavior across key breakpoints.
5. Validate booking form and CTA flows.
6. Verify deployed Vercel URL and production behavior.
7. Write final review report with PASS / FAIL and actionable defects.
