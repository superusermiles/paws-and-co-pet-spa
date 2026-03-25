# Paws & Co Pet Spa — Design Specification

## Project Summary
Paws & Co Pet Spa is a fictional local pet grooming and day care business website designed as a warm, trustworthy, conversion-focused brochure site. The experience should feel clean, playful, premium, and reassuring to pet owners.

## Goals
- Build trust quickly with pet owners
- Clearly present grooming, spa, and day care services
- Make booking or enquiry the obvious next step
- Support mobile-first browsing and click-to-call behaviour
- Provide a polished static-friendly build suitable for deployment

## Required Sections / Pages
- Home
- Services & Pricing
- Day Care
- About
- Gallery
- Booking / Contact

## Home Page Structure
1. Header with business name, navigation, and primary CTA
2. Hero with grooming/pet spa headline, supporting copy, primary booking CTA, secondary services CTA
3. Trust highlights / reassurance badges
4. Services overview cards
5. Day care feature section
6. About / values section
7. Gallery preview
8. Testimonials
9. Booking CTA band
10. Footer with contact details, hours, and quick links

## Visual Direction
- Tone: warm, caring, trustworthy, polished, pet-focused
- Style: rounded cards, soft shadows, friendly typography, airy spacing
- Palette:
  - Cream / off-white background
  - Soft peach / blush accent
  - Sage / teal secondary accent
  - Dark charcoal text
- UI motifs: pill buttons, rounded image panels, soft section alternation, subtle gradients

## Typography
- Display font: elegant but friendly serif for major headings
- Body font: clean sans-serif for readability
- Strong hierarchy with clear H1/H2/H3 distinction

## Content Requirements
### Hero
- Clear grooming/pet spa value proposition
- Mention safe, caring, low-stress handling
- CTA: Book Now / Request Appointment

### Services / Pricing
Include:
- Bath & Tidy
- Full Groom
- Puppy Introduction Groom
- Deshedding Treatment
- Nail Trim & Tidy
- Pricing shown as "from" ranges with size/breed disclaimer

### Day Care
Include:
- Supervised social play
- Rest breaks and enrichment
- Trial / assessment note
- Pickup/drop-off expectations

### About
Include:
- Small local team feel
- Emphasis on cleanliness, calm handling, and pet wellbeing
- Trust-building copy about experienced carers

### Gallery
- Use polished placeholder visual panels if real imagery is unavailable
- Layout should suggest before/after or happy client moments

### Booking
Include:
- Contact details
- Hours
- What happens after enquiry
- Cancellation / rescheduling note
- Form with name, pet name, service interest, phone, email, and notes

### Testimonials
- 3 believable fictional testimonials
- Mention pet names and outcomes where possible

## UX Requirements
- Navigation anchors or page links must work clearly
- Primary booking CTA above the fold
- Repeated CTAs throughout long pages
- Mobile-first layout with clean stacking
- Strong readability and spacing

## Accessibility Requirements
- One clear H1 per page
- Visible focus states
- Semantic landmarks
- Sufficient color contrast
- Proper form labels and field grouping

## Technical Requirements
- Next.js app router
- Static export friendly
- SEO metadata in layout
- No reliance on server-side APIs
- Build must pass successfully with npm run build

## Definition of Done
- Required docs exist: brief, design spec, development handoff
- Home and core supporting pages implemented
- Navigation, CTA flows, and booking form UI present
- Site builds successfully
- Ready for deployment / QA review
