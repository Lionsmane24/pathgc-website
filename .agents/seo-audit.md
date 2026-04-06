# SEO Audit: Path General Contractors Website

**Date:** 2026-04-06
**URL:** pathgc.com (Netlify-hosted)
**Scope:** Single-page site (`index.html` + 7 images)

---

## 1. Technical SEO

### 1.1 Meta Tags

| Tag | Present | Value | Assessment |
|-----|---------|-------|------------|
| `<title>` | Yes | "Path General Contractors \| Commercial Renovation Specialists \| Vancouver & Lower Mainland" | **Good.** 78 characters -- slightly long (aim for 50-60) but includes primary keywords. Consider shortening to: "Commercial Renovation Vancouver \| Path General Contractors" |
| `meta description` | Yes | "Path General Contractors -- commercial renovation specialists serving Vancouver and the Lower Mainland. Design-build, construction management, and general contracting for malls, retail, offices, and multi-family." | **Good.** 210 characters -- trim to 155 characters for full SERP display. Includes key services and location. |
| `meta keywords` | Yes | "commercial renovation Vancouver, general contractor Langley, design build BC, construction management Lower Mainland, retail renovation, office renovation, mall renovation" | **Low value.** Google ignores meta keywords. Not harmful, but don't invest time here. |
| `lang` attribute | Yes | `en` | **Good.** Could be more specific: `en-CA` for Canadian audience. |
| `viewport` | Yes | Standard responsive viewport | **Good.** |

### 1.2 Missing Critical Files and Tags

| Item | Status | Impact | Action |
|------|--------|--------|--------|
| `robots.txt` | **Missing** | High | Create at root: `User-agent: *\nAllow: /\nSitemap: https://pathgc.com/sitemap.xml` |
| `sitemap.xml` | **Missing** | High | Generate XML sitemap. Currently a single page, but essential for crawl signaling and future multi-page expansion. |
| Canonical tag | **Missing** | High | Add `<link rel="canonical" href="https://pathgc.com/">` to prevent duplicate content from www/non-www, trailing slashes, and query params. |
| Open Graph tags | **Missing** | Medium | No `og:title`, `og:description`, `og:image`, `og:url`, `og:type`. Social shares will look broken/generic. |
| Twitter Card tags | **Missing** | Medium | No `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`. |
| Favicon | **Missing** | Medium | No `<link rel="icon">`. Browser tabs show generic icon. Add favicon.ico + apple-touch-icon. |
| `hreflang` | **Missing** | Low | Not critical for a single-language site, but `en-CA` would help local signals. |

### 1.3 Page Speed / Image Optimization

**This is the single biggest technical problem on the site.**

| Image | File Size | Displayed At | Issue |
|-------|-----------|-------------|-------|
| `construction-mgmt.jpeg` | **5.5 MB** | 100% width, 220px height card | Catastrophically oversized. Should be ~80-150 KB. |
| `design-build.jpg` | **2.8 MB** | 100% width, 220px height card | Catastrophically oversized. Should be ~80-150 KB. |
| `hero.jpg` | 170 KB | Full viewport background | Acceptable but could be WebP (~100 KB). |
| `about.jpg` | 165 KB | ~600px wide | Acceptable. |
| `careers-bg.jpg` | 91 KB | Background at 15% opacity | Fine. |
| `general-contracting.jpg` | 32 KB | 100% width, 220px height card | Good. |
| `logo.gif` | 23 KB | 44px height nav logo | GIF is suboptimal. Convert to SVG or optimized PNG. |

**Estimated page weight: ~9 MB.** Target: under 2 MB total.

**Actions:**
1. Resize `construction-mgmt.jpeg` to 800x500px, compress to JPEG quality 80 or convert to WebP. Target: 100-150 KB.
2. Resize `design-build.jpg` to 800x500px, compress similarly. Target: 100-150 KB.
3. Convert all images to WebP with JPEG fallback via `<picture>` element.
4. Add `width` and `height` attributes to all `<img>` tags to prevent CLS (Cumulative Layout Shift).
5. Hero image: provide multiple sizes via `srcset` for responsive loading.
6. Convert logo from GIF to SVG for crisp rendering at any size.

**Other speed concerns:**
- All CSS is inline (good for single page -- no extra request).
- Google Fonts loaded via `preconnect` (good), but two font families = two render-blocking requests. Consider `font-display: swap` (already set via `display=swap` in the URL -- good).
- No JavaScript minification, but script is small (~60 lines) -- negligible.
- No CSS/JS compression configured in Netlify (Netlify auto-compresses, so this is fine).
- Cache headers for images set to 1 year immutable (good).

### 1.4 Mobile Responsiveness

**Assessment: Adequate but basic.**

Two breakpoints exist:
- `@media (max-width: 968px)`: Collapses grids to single column, shows hamburger menu.
- `@media (max-width: 600px)`: Further simplification of values grid, form rows, and padding.

**Issues:**
- Hamburger menu has no ARIA expanded state (`aria-expanded` not toggled in JS).
- Mobile nav overlay lacks focus trapping -- accessibility concern.
- No `prefers-reduced-motion` media query for the fade-up animations.
- No `prefers-color-scheme` handling (low priority).
- Services grid at 968px goes directly from 3 columns to 1 column. A 2-column intermediate at ~768px would be better.
- Touch targets on nav links may be too small (no explicit min 44px tap target).

### 1.5 Structured Data / Schema Markup

**Completely absent.** No JSON-LD, Microdata, or RDFa anywhere on the page.

**Required schema types (prioritized):**

1. **LocalBusiness** (or more specific `GeneralContractor`) -- Critical for local SEO
   - Business name, address, phone, URL, opening hours, geo coordinates
   - Service area (Vancouver, Lower Mainland, Langley, etc.)
2. **Organization** -- Logo, social profiles, contact info
3. **BreadcrumbList** -- Low priority for single page, essential for multi-page
4. **Service** -- One for each service (Design-Build, Construction Management, General Contracting)
5. **FAQPage** -- When FAQ section is added
6. **Review/AggregateRating** -- When testimonials are added

---

## 2. On-Page SEO

### 2.1 Heading Structure

```
H1: COMMERCIAL RENOVATION SPECIALISTS (hero)
  H2: CONSTRUCTION SERVICES (services section)
    H3: DESIGN-BUILD
    H3: CONSTRUCTION MANAGEMENT
    H3: GENERAL CONTRACTING
  H2: OUR VALUES
    H3: TOGETHER IS BETTER
    H3: HEALTH IS HAPPINESS
    H3: STRUGGLE AND EMERGE
    H3: SEAMLESS EXPERIENCE
  H2: ABOUT PATH
  H2: WE ARE HIRING
  H2: CONTACT US
    H3: HEAD OFFICE
```

**Assessment: Decent hierarchy, but keyword-weak.**

- H1 is good -- contains "commercial renovation" but missing "Vancouver" or location.
- **Recommendation:** Change H1 to "Commercial Renovation Specialists in Vancouver & the Lower Mainland" or keep visual H1 short and add an off-screen H1 with the full keyword phrase.
- H2s are generic ("Construction Services", "Our Values"). Consider: "Commercial Construction Services in Vancouver" for the services section.
- H3 service names are good but lack geographic modifiers. Consider adding brief location context to service card descriptions.

### 2.2 Image Alt Tags

| Image | Current Alt | Assessment |
|-------|-------------|------------|
| Logo (nav) | "Path General Contractors" | **Good.** |
| Design-Build card | "Design-Build commercial renovation" | **Good.** Could add "in Vancouver". |
| Construction Mgmt card | "Construction management services" | **Good.** Could add location. |
| General Contracting card | "General contracting services" | **Good.** Could add location. |
| About section | "Path General Contractors team" | **Good.** |
| Logo (footer) | "Path General Contractors" | **Good.** |
| Hero background | N/A (CSS background-image) | **Problem.** Background images get no alt text. Important content image should be an `<img>` tag or supplemented with ARIA. |
| Careers background | N/A (CSS background-image) | Fine -- decorative image. |

**Overall: Alt tags are present and reasonable.** Add geographic modifiers for SEO value.

### 2.3 Internal Linking

**Assessment: Minimal.**

- Navigation has 5 anchor links (all same-page sections): Services, Values, About, Careers, Contact.
- No links to external pages (no portfolio, no blog, no individual service pages).
- Footer has social media links only.
- **No outgoing links** to authoritative sources (industry associations, licensing bodies).
- **No cross-linking** between service descriptions and a contact CTA (each service card is a dead end -- no "Learn More" or "Get a Quote for Design-Build").

**Actions:**
1. Add a CTA link in each service card ("Learn More" or "Get a Quote").
2. When multi-page site is built: create dedicated service pages and link from cards.
3. Add links to licensing/certification bodies.
4. Add Google Maps embed or link in contact section.

### 2.4 Content Length and Keyword Density

**Total visible text content: ~450 words.** This is thin by SEO standards. Google typically favors 800-1500+ words for service pages.

**Keyword analysis:**

| Target Keyword | Occurrences | Location |
|----------------|-------------|----------|
| "commercial renovation" | 3 | Title, H1, Design-Build description |
| "Vancouver" | 2 | Title, meta description |
| "Lower Mainland" | 2 | Title area, meta description |
| "general contractor" | 1 (meta keywords only) | Not in visible body text |
| "Langley" | 1 (meta keywords only) | Not in visible body text -- but address says Langley |
| "design-build" / "design build" | 2 | Service card heading + description |
| "construction management" | 2 | Service card heading + description |

**Issues:**
- "General contractor Langley" -- a high-value local keyword -- appears nowhere in visible content.
- "Langley" only appears in the street address. It should be in heading or body copy.
- Service descriptions are very short (1-2 sentences each). Not enough content for Google to understand topical relevance.
- No mention of specific project types in body text (only in the renovation types banner, which is styled as decorative).
- Missing keywords: "tenant improvement," "commercial contractor BC," "retail renovation Vancouver," "office renovation Lower Mainland."

**Actions:**
1. Expand service descriptions to 100-150 words each.
2. Add "Langley" and "general contractor" to visible body copy, especially the About section.
3. Add a "Service Areas" line mentioning: Langley, Surrey, Burnaby, Vancouver, Richmond, Coquitlam, New Westminster, etc.
4. Include project type keywords in body text, not just a decorative banner.

---

## 3. Content Gaps

### 3.1 Missing Pages / Sections (by impact)

| Missing Content | SEO Impact | Business Impact | Notes |
|-----------------|-----------|-----------------|-------|
| **Individual project pages / portfolio** | High | High | Construction buyers research past work. Each project page = a keyword-rich landing page. Target: 6-10 project case studies. |
| **Testimonials / reviews** | High | High | No social proof anywhere. Google values E-E-A-T (Experience, Expertise, Authority, Trust). Add Google Reviews widget or testimonial section. |
| **FAQ section** | High | Medium | Easy SEO win. Target questions like "How long does a commercial renovation take?", "What is design-build?", "Do you need permits for commercial renovation in Vancouver?" Enables FAQ schema markup. |
| **Individual service pages** | High | Medium | Each service (Design-Build, Construction Management, General Contracting) needs its own page with 800+ words, project examples, and process description. |
| **Blog / resources** | Medium | Medium | No content marketing footprint. Blog posts targeting long-tail keywords ("commercial renovation costs Vancouver 2026", "how to plan a retail fit-out") would drive organic traffic. |
| **Service area page** | Medium | High | Dedicated page listing all municipalities served, with a map. Each city could eventually be a landing page ("commercial renovation Surrey BC"). |
| **Certifications / licenses page** | Medium | Medium | No mention of any licenses, insurance, WorkSafeBC, bonding, or industry memberships. This is a trust signal for Google and buyers. |
| **About team / bios** | Low | Medium | No individual team member pages. Buyers want to know who they're working with. |
| **Privacy policy / terms** | Low | Low | Missing legal pages. Required for Google Ads if you ever run them. |

### 3.2 Content Quality Issues

- Service descriptions use vague language ("make sure everything goes as smooth as freshly poured concrete") instead of specific, keyword-rich benefits.
- Values section is inspirational but adds no SEO value. Consider rewriting to tie values to concrete outcomes.
- Careers section is thin. If hiring is a priority, add a dedicated /careers page with individual job postings (each is an indexable page).
- No mention of years in business, number of completed projects, or other credibility metrics.

---

## 4. Local SEO

### 4.1 NAP Consistency

**NAP (Name, Address, Phone) on site:**
- **Name:** Path General Contractors (used consistently in nav, footer, about section)
- **Address:** 8840-210th Street, Langley, BC V1M 2Y2, Canada
- **Phone:** 604-595-1300

**Issues:**
- NAP appears only once (contact section). Should also be in footer for crawl reinforcement.
- Address format should match Google Business Profile exactly (verify hyphenation, suite/unit formatting).
- Fax number (604-594-1302) is present -- not harmful but takes up space.
- Email is `dennis@pathgc.com` -- a personal name email. Consider `info@pathgc.com` for professionalism.

### 4.2 Google Business Profile Integration

**Completely absent from the website.**

**Actions:**
1. Verify/claim Google Business Profile at business.google.com.
2. Ensure GBP NAP matches website NAP exactly.
3. Add GBP categories: "General Contractor," "Commercial Construction," "Renovation Contractor."
4. Embed Google Maps in the contact section.
5. Add a "Google Reviews" link or widget.
6. Add Google Business Profile link to footer.

### 4.3 Local Schema Markup

**Missing entirely.** Add `LocalBusiness` JSON-LD with:

```json
{
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "name": "Path General Contractors",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "8840 210th Street",
    "addressLocality": "Langley",
    "addressRegion": "BC",
    "postalCode": "V1M 2Y2",
    "addressCountry": "CA"
  },
  "telephone": "+1-604-595-1300",
  "url": "https://pathgc.com",
  "areaServed": [
    "Vancouver", "Langley", "Surrey", "Burnaby",
    "Richmond", "Coquitlam", "New Westminster",
    "Lower Mainland"
  ],
  "serviceType": [
    "Design-Build", "Construction Management",
    "General Contracting", "Commercial Renovation"
  ]
}
```

### 4.4 Service Area Definition

**Current state:** Only "Vancouver & Lower Mainland" mentioned in hero eyebrow and meta tags.

**Problem:** "Lower Mainland" is too vague. Google needs specific city/municipality signals.

**Actions:**
1. List specific service area municipalities on the site (Langley, Surrey, Burnaby, Vancouver, Richmond, Coquitlam, New Westminster, Delta, Abbotsford, Maple Ridge, etc.).
2. Create a dedicated service area page with a map.
3. Include service area in LocalBusiness schema (see above).
4. Long-term: Create city-specific landing pages for top target areas.

### 4.5 Social Profiles

- Facebook, YouTube, Instagram, LinkedIn links present in footer. **Good.**
- LinkedIn link goes to a personal profile (`dennis-donovan-8412b210`), not a company page. **Fix this** -- create a company LinkedIn page.
- Social links use `rel="noopener"` but not `rel="nofollow"`. Fine for own profiles.
- No social schema markup (sameAs property in Organization schema).

---

## 5. Prioritized Recommendations

### CRITICAL (Do immediately -- massive impact)

| # | Action | Effort | Impact |
|---|--------|--------|--------|
| 1 | **Compress images**: Resize `construction-mgmt.jpeg` (5.5 MB) and `design-build.jpg` (2.8 MB) to under 200 KB each. Convert to WebP. | 30 min | Page load drops from ~9 MB to ~1 MB. Directly affects Core Web Vitals, bounce rate, and rankings. |
| 2 | **Add `robots.txt`** at site root with sitemap reference. | 5 min | Enables proper crawling. |
| 3 | **Add `sitemap.xml`** at site root. | 10 min | Helps Google discover and index pages. |
| 4 | **Add canonical tag** `<link rel="canonical">` to `<head>`. | 2 min | Prevents duplicate content issues. |
| 5 | **Add LocalBusiness/GeneralContractor JSON-LD schema** to `<head>`. | 30 min | Enables rich results, improves local pack ranking. |
| 6 | **Add Open Graph and Twitter Card meta tags.** | 15 min | Social shares will display properly. |

### HIGH (Do within 2 weeks -- strong impact)

| # | Action | Effort | Impact |
|---|--------|--------|--------|
| 7 | **Add portfolio/project pages** (6-10 case studies with photos, scope, location). | 2-3 days | Each page targets keywords, demonstrates expertise, builds E-E-A-T. |
| 8 | **Add testimonials section** with real client quotes and Google Reviews integration. | 1 day | Social proof for conversions; Review schema markup for rich snippets. |
| 9 | **Add FAQ section** targeting common search queries about commercial renovation. | 1 day | FAQ schema enables rich results; captures long-tail search traffic. |
| 10 | **Expand service descriptions** to 100-150 words each with location keywords. | 2 hours | Thin content is the second-biggest issue after image size. |
| 11 | **Add "Langley" and "general contractor"** to visible body content, especially About section. | 30 min | These high-value keywords are completely missing from body text. |
| 12 | **Add favicon** (ICO + PNG + apple-touch-icon). | 15 min | Professional appearance in tabs and bookmarks. |

### MEDIUM (Do within 1 month)

| # | Action | Effort | Impact |
|---|--------|--------|--------|
| 13 | **Create dedicated service pages** for Design-Build, Construction Management, General Contracting. | 2-3 days | Each page can rank independently for service-specific keywords. |
| 14 | **Add a blog** with 2-4 seed articles targeting long-tail keywords. | 3-5 days | Content marketing foundation for organic traffic growth. |
| 15 | **Create service area page** listing all municipalities served with a map. | 1 day | Strengthens local SEO signals for multi-city targeting. |
| 16 | **Add certifications/licenses section** (WorkSafeBC, insurance, industry memberships). | 2 hours | Trust signal for Google E-E-A-T and buyer confidence. |
| 17 | **Add Google Maps embed** in contact section. | 15 min | Local SEO signal + user convenience. |
| 18 | **Fix LinkedIn link** to point to company page, not personal profile. | 10 min | Professional credibility. |
| 19 | **Add CTA links in service cards** ("Get a Quote" or "Learn More"). | 30 min | Currently dead-end content. Improves internal linking and conversions. |

### LOW (Do within 3 months)

| # | Action | Effort | Impact |
|---|--------|--------|--------|
| 20 | **Add BreadcrumbList schema** when multi-page site is built. | 30 min | Rich snippet display in SERPs. |
| 21 | **Add VideoObject schema** if company video is added. | 30 min | Video rich results in search. |
| 22 | **Create city-specific landing pages** (e.g., "Commercial Renovation Surrey BC"). | 2-3 days | Programmatic SEO for local search. |
| 23 | **Add privacy policy and terms of service pages.** | 1-2 hours | Required for Google Ads, good practice. |
| 24 | **Implement `prefers-reduced-motion`** media query for animations. | 15 min | Accessibility improvement. |
| 25 | **Add ARIA attributes** to mobile nav (expanded state, focus trapping). | 1 hour | Accessibility improvement. |
| 26 | **Convert logo from GIF to SVG.** | 30 min | Sharper rendering, smaller file. |

---

## 6. Quick Wins Summary

If you do nothing else, these 5 changes will make the biggest difference:

1. **Compress the two oversized images** -- your page is 9 MB because of two photos.
2. **Add LocalBusiness schema** -- tells Google exactly what and where you are.
3. **Add `robots.txt` + `sitemap.xml` + canonical tag** -- 15 minutes of work for proper indexing.
4. **Write "general contractor in Langley" into the About section** -- your top local keyword is invisible.
5. **Add Open Graph tags** -- so social shares don't look broken.

---

*This audit was performed against the static site source on 2026-04-06. Recommendations are prioritized for a local service business competing in the Vancouver/Lower Mainland commercial construction market.*
