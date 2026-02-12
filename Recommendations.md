# Website Improvement Plan: knappweathersat.com

## Context
This document contains prioritized recommendations for improving the Knapp WeatherSat Services LLC website (Jekyll site on GitHub Pages). The site currently serves as a professional portfolio but needs to be repositioned as a consulting business site that speaks to potential clients — Cooperative Institute directors, EUMETSAT program managers, university researchers, and private sector companies working with satellite data.

The site has these pages: Home (`index`), Services (`/services`), Credentials (`/credentials`), Publications (`/publications`), Projects dropdown (GridSat-B1 at `/gridsat-b1/`, VGAC at `/vgac/`), About Me (`/about`).

**Important context on Project pages:** The GridSat-B1 and VGAC project pages exist because these are *active, paid consulting projects* that Ken is currently delivering for NCICS (NC State's Cooperative Institute). These pages serve dual duty: they're product documentation and data access hubs for the user community, AND they signal that Ken is operationally engaged right now — not just referencing past work. The project pages should NOT mention the client relationship or contractual details, but they SHOULD convey that these are living, actively-developed products. This "active development" signal is one of the site's biggest differentiators.

The Projects section should be organized into two categories: **Active Projects** (GridSat, VGAC) and **Legacy Projects** (IBTrACS, ISCCP-H). This distinction itself tells a story — Ken isn't just a retired scientist with a portfolio, he's actively delivering on foundational climate data products while his earlier work continues to have massive impact.

---

## Priority 1: Homepage Positioning Statement

**Problem:** The homepage has a generic mission statement and four capability cards, but never states _who_ Ken Knapp is or why someone should hire him over anyone else.

**Action:** Add a concise, powerful positioning statement between the mission and the four cards. Something like:

> I designed GridSat, ISCCP-H, VGAC, and IBTrACS — foundational satellite climate datasets cited over 5,000 times. With 25+ years at NOAA NCEI, including leadership of the Climate Data Record Program, I bring the original architect's perspective to your satellite data challenges.

This should be styled prominently — not buried in small text. It's the single most important thing a first-time visitor needs to see.

---

## Priority 2: Expand the About Page with Career Profile

**Problem:** The About page says "over 25 years in satellite climate science" then jumps to childhood science fairs and scouting. It never mentions the PhD, the NOAA leadership roles, or the scope of what Ken managed. A potential client cannot assess his seniority or authority from this page.

**Action:** Add a "Career Highlights" section (place it _before_ "Personal History") that includes:

- **Education:** Ph.D. in Atmospheric Science, Colorado State University (2000); M.S. in Atmospheric Science, Colorado State University (1996); B.S. in Meteorology and Mathematics, Lyndon State College (1994)
- **NOAA Career Arc (1999–2025):**
  - Chief, Climate Science Branch at NCEI — led 40 scientists developing operational satellite products
  - Directed the CDR Program ($1M annual budget), coordinating across NOAA, NASA, and international partners
  - Led strategic planning for next-generation satellite transitions across 30+ Climate Data Records
  - Coordinated NESDIS High Level Working Group GeoRing Task with EUMETSAT
- **Key Datasets Designed:** GridSat-B1 CDR, ISCCP-H, VGAC, IBTrACS
- **International Experience:** EUMETSAT collaboration, SCOPE-CM, GSICS, GEWEX working groups

Keep the personal history and science fair photos — they're a strength — but put the professional credentials first so clients see authority before charm.

---

## Priority 3: Reframe Services Page Around Client Problems

**Problem:** The Services page lists capabilities generically ("Expert consulting regarding geostationary satellite data"). Clients think in terms of their problems, not your skills.

**Action:** Replace or supplement the current "Service Offerings" bullet list with problem-oriented service categories. Suggested structure:

### Satellite Platform Transitions
When your data products depend on aging satellite platforms, I help you navigate transitions to next-generation systems (GOES-R, JPSS/VIIRS, Meteosat Third Generation) while maintaining data record continuity.

### Climate Data Record Development & Modernization
From algorithm design through operational deployment, I develop and upgrade CDRs with proven methodologies — including inter-satellite calibration, quality assurance frameworks, and documentation meeting NOAA CDR Program standards.

### Legacy Data Rescue & Continuity
When critical datasets face discontinuation or require integration of historical observations, I bring the original architect's knowledge to preserve and extend foundational climate records.

### International Calibration Coordination
Expert guidance on cross-platform calibration approaches, drawing on direct experience with GSICS, SCOPE-CM, and bilateral coordination with EUMETSAT, JMA, and other international partners.

### Tropical Cyclone Data & Analysis
Specialized expertise in tropical cyclone best track datasets (IBTrACS), intensity estimation techniques, and historical storm reanalysis — relevant for climate research, reinsurance, and catastrophe modeling.

### Strategic Advisory
Technical direction for satellite program planning, requirements development, and stakeholder coordination — leveraging deep NOAA/NESDIS institutional knowledge.

Keep the "Service Philosophy" and "Core Operating Principles" sections — they're good. Just replace the generic offerings list with the problem-oriented categories above.

---

## Priority 4: Enhance Active Project Pages (GridSat-B1 & VGAC)

**Problem:** The existing GridSat and VGAC project pages are solid data documentation hubs, but they don't clearly signal that these are products under *active development right now*. A visitor might assume this is archival information about past work.

**Action:** Add light "active development" framing to each page without naming the client or contract details. This communicates currency and momentum while keeping client relationships appropriately private.

**GridSat-B1 page — add near the top of the overview or as a brief "Current Status" section:**
> GridSat is currently being modernized to incorporate next-generation satellite platforms (including GOES-16 through GOES-19) and updated calibration methodologies using VIIRS-based approaches. The goal is seamless extension of this foundational climate record with improved accuracy and operational sustainability.

**VGAC page — add similar framing:**
> VGAC is under active development, with ongoing work to expand multi-satellite support across all JPSS platforms, implement cloud-based parallel processing architecture, and establish routine operational production capabilities.

These statements are factually accurate descriptions of the work without revealing client details. Anyone in the satellite data community will understand the context; anyone outside it just sees an active, evolving product.

Also consider adding a "Last updated" or "Status as of [month/year]" note to each project page. This is a simple way to signal ongoing activity — a page that says "Updated February 2026" reads very differently than one with no date at all.

---

## Priority 5: Add IBTrACS Project Page (Legacy Project)

**Why:** IBTrACS has 3,250+ citations and is Ken's most widely recognized dataset, but it has no project page. This is especially important for private sector visibility (reinsurance, catastrophe modeling companies). As a legacy project, this page showcases foundational impact rather than current development activity.

**Action:** Create a new project page at `/ibtracs/` and add it to the Projects dropdown menu. Content should include:

- **Overview:** What IBTrACS is, why it matters, Ken's role as original developer/designer
- **Impact:** 3,250+ citations, used by WMO, NHC, reinsurance industry, IPCC assessments
- **Data Access:** Links to current IBTrACS data at NCEI, formats available
- **Key Publications:** The foundational Knapp et al. (2010) BAMS paper and related publications
- **Applications:** Climate research, catastrophe modeling, insurance risk assessment, operational meteorology
- **Tone:** Frame as "I designed this foundational dataset that the global community continues to rely on" — emphasizing lasting impact and the depth of expertise it represents

---

## Priority 6: Add ISCCP-H Project Page (Legacy Project)

**Action:** Create a project page at `/isccp-h/` and add to Projects dropdown. Like IBTrACS, this is a legacy portfolio piece showcasing foundational work.

- **Overview:** International Satellite Cloud Climatology Project H-Series, Ken's role in development
- **Significance:** Premier global cloud dataset, multi-decade record from geostationary satellites
- **Data Access:** Links to current data holdings
- **Key Publications:** Young et al. (2018) ESSD paper, Rossow et al. (2022), Knapp et al. (2021)
- **Current Status:** Note on dataset continuity considerations — this can be framed carefully to signal that Ken has ideas about the dataset's future without making commitments

---

## Priority 6a: Organize Projects Dropdown into Active vs. Legacy

**Action:** Restructure the Projects dropdown menu to distinguish between active and legacy work:

```
Projects ▾
  Active Projects
    GridSat-B1
    VGAC
  Legacy Projects
    IBTrACS
    ISCCP-H
```

If the Jekyll theme doesn't support nested dropdowns cleanly, an alternative is to use labels like:
- GridSat-B1 (Active)
- VGAC (Active)
- IBTrACS
- ISCCP-H

The key is that a visitor immediately sees that some of this work is happening *right now*.

---

## Priority 7: Add Contact Page or Section

**Problem:** The only contact information is a small email link in the footer. There's no invitation to engage or sense of what working together looks like.

**Action:** Either create a dedicated `/contact` page or add a contact section to the homepage. Include:

- Email: ken@knappweathersat.com
- Phone: (optional, or "available upon request")
- LinkedIn profile link
- A brief statement like: "I work with government agencies, cooperative institutes, and private companies on satellite data challenges. If you're facing a platform transition, dataset continuity issue, or need specialized satellite meteorology expertise, let's talk."

---

## Priority 8: Add LinkedIn Link

**Action:** Add a LinkedIn icon/link to the site header or footer navigation. Ken is actively building his LinkedIn presence with thought leadership content, so cross-traffic between the site and LinkedIn is valuable.

---

## Priority 9: Credentials Page — Add Education

**Problem:** The Credentials page has awards and training but no education section. A PhD from Colorado State in Atmospheric Science is a key credential that's completely absent from this page.

**Action:** Add an "Education" section at the top of the Credentials page (before Awards):

- Ph.D., Atmospheric Science, Colorado State University, 2000
- M.S., Atmospheric Science, Colorado State University, 1996
- B.S., Meteorology and Mathematics, Lyndon State College, 1994

---

## Minor Items

- **VGAC page typo:** "therby" should be "thereby" in the overview paragraph
- **Footer email inconsistency:** Footer shows `info@knappweathersat.com` but other materials use `ken@knappweathersat.com`. Consider which you want as the primary public contact.
- **Consider adding a "News" or "Recent Work" section** to the homepage that could highlight recent LinkedIn posts, conference presentations, or project milestones — keeps the site feeling current and active.

---

## What NOT to Do

- **Do not post the full federal resume/CV.** It's formatted for USAJobs with supervisor contact info, GS classifications, and hours/week details that don't translate to commercial credibility.
- **Do not name clients or contract details on project pages.** The GridSat and VGAC pages should convey active development without mentioning NCICS, NC State, contract rates, or funding sources. Let the work speak for itself — people in the community will know the context.
- **Do not remove the science fair photos** from the About page — they're memorable and humanizing.
- **Do not remove the Project pages' technical data access details** — they serve data users and demonstrate that Ken's products are real, operational systems.