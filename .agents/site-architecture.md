# Path General Contractors - Site Architecture Plan

**Type:** Single-page site with anchor sections
**Domain:** pathgc.com
**Market:** Commercial renovation, Vancouver & Lower Mainland

---

## 1. Section Structure (top to bottom)

| # | Section ID | Purpose | Current State |
|---|-----------|---------|---------------|
| 1 | `#home` | Hero with value prop + dual CTA (Call / Get a Quote) | Exists - needs tighter copy |
| 2 | `#trust` | Trust bar: certifications, years in business, project count, associations | **NEW** |
| 3 | `#services` | 3 cards: Design-Build, Construction Management, General Contracting | Exists - keep structure |
| 4 | `#project-types` | Renovation categories: mall, retail, office, multi-family, strata, restaurant, exterior | Exists as `.reno-types` banner - expand to proper section |
| 5 | `#projects` | Portfolio gallery (before/after or project cards) | **NEW** - placeholder |
| 6 | `#process` | How we work: 4-5 step timeline | **NEW** |
| 7 | `#about` | Team photo + company story | Exists - keep |
| 8 | `#testimonials` | Client testimonials / reviews | **NEW** - placeholder |
| 9 | `#careers` | Hiring section with perks | Exists - keep |
| 10 | `#faq` | Common questions (scope, timeline, service area, etc.) | **NEW** |
| 11 | `#contact` | Form + map + contact details | Exists - add map embed |
| 12 | footer | Logo, social links, copyright, quick nav links | Exists - add nav links |

### Section Details

**Trust Bar (`#trust`)**
- Horizontal bar below hero, dark background
- 4 stats: Years in Business | Projects Completed | Service Area (km) | Key certification/association
- No heading needed, just the numbers with labels

**Project Types (`#project-types`)**
- Replace the current inline text banner with a grid of 6-7 icon cards
- Each card: icon + label + 1-line description
- Categories: Mall Exterior & Common Areas, Large Retail Fit-Out, Office Interiors, Multi-Family Upgrades, Strata Common Areas, Building Exteriors, Restaurants

**Portfolio (`#projects`)**
- Grid of 4-6 project cards (expandable later)
- Each card: project image, project name, category tag, brief scope description
- Placeholder content until real project photos are ready
- Optional: before/after slider component

**Process (`#process`)**
- Horizontal timeline on desktop, vertical on mobile
- Steps: Consultation > Design & Planning > Pre-Construction > Build > Closeout
- Each step: number, title, 1-2 sentence description

**Testimonials (`#testimonials`)**
- Simple carousel or 2-3 static cards
- Quote, client name, company/project type
- Placeholder until real testimonials collected

**FAQ (`#faq`)**
- Accordion/expandable format
- 5-7 questions covering: service area, project types, timelines, budgets, licensing, process
- Doubles as SEO content for long-tail queries

---

## 2. Navigation

### Primary Nav (desktop)
```
[LOGO]   Services | Projects | About | Careers | Contact   [604-595-1300]
```
- Phone CTA styled as button (amber)
- Smooth scroll to anchor sections

### Mobile Nav
- Hamburger menu opens full-width dropdown
- Same links as desktop
- Sticky bottom bar with phone CTA (always visible)

### Footer Nav
```
Services | Projects | About | Careers | Contact | Privacy Policy
```

---

## 3. Future Multi-Page URL Structure

If the site expands beyond single-page, use this structure:

```
/                              Home
/services/design-build         Design-Build detail page
/services/construction-management
/services/general-contracting
/projects                      Portfolio gallery
/projects/[project-slug]       Individual project case study
/careers                       Job listings
/contact                       Contact page with map
```

Keep the single-page version as the primary experience. Only break out sub-pages when there is enough content to justify them (e.g., 10+ portfolio projects, detailed service descriptions, multiple job postings).

---

## 4. Internal Linking Strategy

| From | To | CTA Text |
|------|----|----------|
| Hero | `#contact` | "Get a Quote" |
| Hero | phone | "Call 604-595-1300" |
| Service cards | `#contact` | "Discuss Your Project" |
| Project Types | `#projects` | "See Our Work" |
| Portfolio cards | `#contact` | "Start a Similar Project" |
| Process (final step) | `#contact` | "Get Started" |
| Testimonials | `#contact` | "Join Our Happy Clients" |
| FAQ | `#contact` | "Still Have Questions?" |
| Careers | mailto:dennis@pathgc.com | "Send Your Resume" |

Every section except About and Careers should have a CTA pointing to Contact. The phone number should appear in nav, hero, contact, and footer.

---

## 5. Mobile Considerations

- Sticky bottom bar: phone icon + "Call Now" button (visible on all sections)
- Hamburger menu with smooth scroll links
- Service cards stack to single column
- Process timeline goes vertical
- Trust bar wraps to 2x2 grid
- FAQ accordion is touch-friendly (large tap targets)
- Contact form is full-width, form fields stack

---

## 6. Changes from Current Site

### Remove
- Values section as standalone (`#values`) - fold key values into About section as bullet points or integrate into Process section

### Restructure
- `.reno-types` banner becomes a proper `#project-types` grid section
- Footer gets navigation links added

### Add (5 new sections)
1. Trust bar
2. Project Types (expanded from banner)
3. Portfolio/Projects
4. Process timeline
5. Testimonials
6. FAQ

### Keep As-Is
- Hero (minor copy refinement)
- Services grid (3 cards)
- About
- Careers
- Contact (add map)
- Footer (add nav links)
