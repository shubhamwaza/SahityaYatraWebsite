# SahityaYatra — Memory

**Document:** Memory.md  
**Purpose:** Durable project decisions, current state, and handover notes.  
**Rule:** This document preserves context. It must not silently override `PRD.md`, `Architecture.md`, `Rules.md`, or `Design.md`.

---

## Current Phase: Phase 5 Complete ✓ (Shopify Storefront API Integration & Apple/Emil Design Elevation)

**Date:** 14 October 2026  
**Status:** Phases 1–5 Complete with 0 lint warnings and 0 build errors. Apple Books & Emil Kowalski design engineering overhaul complete. Live Shopify Storefront API connected with seamless fallback to sample books.

---

## Confirmed Technical Decisions

| Decision | Value | Date confirmed |
|---|---|---|
| Framework | Next.js 16 + TypeScript | 14 Oct 2026 |
| Styling | Tailwind CSS v4 (PostCSS + CSS-based tokens) | 14 Oct 2026 |
| Hosting | Vercel | 14 Oct 2026 |
| Commerce | Shopify Storefront GraphQL API (`sahityayatra-zbq5ehhe.myshopify.com`) | 14 Oct 2026 |
| i18n library | next-intl | 14 Oct 2026 |
| Language routes | `/en/` and `/mr/` | 14 Oct 2026 |
| Fonts | Mukta (Devanagari) + IBM Plex Sans (Latin) via next/font/google | 14 Oct 2026 |
| Logo | Supplied PNG — saffron-orange→red gradient, green sprout motif | 14 Oct 2026 |
| Icons | lucide-react | 14 Oct 2026 |

---

## Open Decisions

| ID | Decision | Status |
|---|---|---|
| UD-01 | Domain name | Open |
| UD-02 | Shopify plan + cost approval | Resolved: Free Development Store (`sahityayatra-zbq5ehhe.myshopify.com`) connected via Storefront API (₹0 cost) |
| UD-03 | Payment provider (Razorpay?) | Open — to configure in Shopify Admin when ready to accept live orders |
| UD-04 | Shipping aggregator (Shiprocket?) | Open — to configure in Shopify Admin |
| UD-05 | GitHub repository URL | Resolved: https://github.com/shubhamwaza/SahityaYatraWebsite.git |
| UD-06 | Vercel account setup | Open — ready for deployment |
| UD-07 | Hero images / photography | Pending — user will provide later |
| UD-08 | Sample book data for prototype | Completed — authentic sample dataset with fallback to live Shopify |
| UD-09 | Analytics provider | Open |
| UD-10 | Contact form destination | Open |

---

## Phase Log

### Phase 0 — Project Control (Complete ✓)
- All 5 documents reviewed: PRD.md, Architecture.md, Rules.md, Phases.md, Design.md
- Logo received and saved to `public/images/logo.png`
- Build plan written and reviewed with project owner

### Phase 1 — App Scaffold (Complete ✓)
- Next.js 16 app initialised with TypeScript, Tailwind v4, ESLint
- next-intl installed and configured for bilingual routing (`/en` and `/mr`)
- Mukta (Devanagari) + IBM Plex Sans (Latin) Google Fonts loaded with display: swap
- Global design tokens configured in CSS (`src/app/globals.css`)
- Full English (`src/messages/en.json`) and Marathi (`src/messages/mr.json`) translations
- Core TypeScript types defined (`src/types/index.ts`)
- `.env.example` in place, `.gitignore` protects secrets
- `npm run build` and `npm run lint` pass with 0 errors

### Phase 2 — Design System & Shared Shell (Complete ✓)
- Search-led responsive Header (`src/components/layout/Header.tsx`):
  - Preserved authentic SahityaYatra logo
  - Prominent search bar on desktop & mobile
  - Category navigation bar for desktop
  - Language switcher toggles between `/en` and `/mr` preserving current path
  - Cart button with badge counter
  - Slide-out mobile drawer menu with all categories, policies, and Facebook link
- Responsive, rich Footer (`src/components/layout/Footer.tsx`):
  - Brand identity block with authentic logo
  - Community link to Facebook (`facebook.com/SahityaYatraShop`)
  - Curated categories column
  - About Us & Contact links
  - Legal & Policies links (Shipping, Returns, Privacy, Terms)
  - Dynamic copyright year
- UI Primitives (`src/components/ui/`):
  - `Button.tsx` (primary saffron, secondary ink, outline, ghost; loading spinner, disabled state)
  - `Badge.tsx` (saffron, sprout green, default, outline)
- Shell integrated into `src/app/[locale]/layout.tsx` so all current & future pages receive the shared experience
- Both `npm run build` and `npm run lint` pass with 0 errors

### Phase 3 — Homepage & Prototype Catalog (Complete ✓)
- Generated 12 real, iconic SVG book covers via `scripts/generate-book-covers.mjs` in `public/images/books/`
- Created authentic prototype dataset (`src/lib/sampleBooks.ts`) with 12 real Marathi & English classics (Pu La Deshpande, V. S. Khandekar, Vishwas Patil, Shivaji Sawant, R. K. Narayan, Arundhati Roy, etc.)
- Built Book Card (`src/components/product/BookCard.tsx`) with authentic ~2:3 aspect ratio, Marathi/English badges, quick-add action, pricing, and discount display
- Built Hero Carousel (`src/components/home/HeroCarousel.tsx`) with bold Devanagari typography, 3 curated slides, pause/play accessibility controls, and responsive banners
- Built Category Strip (`src/components/home/CategoryStrip.tsx`) for fast horizontal category browsing
- Built rich Homepage (`src/app/[locale]/page.tsx`):
  - Hero Carousel & Category Strip
  - New Arrivals / नवीन पुस्तके grid
  - Curated Recommendations / शिफारस केलेली पुस्तके
  - Marathi Spotlight / मराठी साहित्य दालन
  - Exhibition Heritage Story section celebrating physical exhibition legacy
- Zero fake claims or artificial scarcity countdowns

### Phase 4 — Catalog & Discovery Routes (Complete ✓)
- All Books Catalog (`src/app/[locale]/shop/page.tsx` & `src/components/shop/ShopClient.tsx`):
  - Bilingual quick-filters (All, Marathi, English)
  - Category filter pills with active state
  - Sorting (Newest, Price: Low to High, Price: High to Low, Title)
  - Empty state with reset trigger
- Product Detail Page (`src/app/[locale]/products/[handle]/page.tsx` & `src/components/product/ProductDetailClient.tsx`):
  - 2-column balanced layout (sticky book cover + details)
  - Smart mobile sticky purchase bar (IntersectionObserver)
  - Bibliographic specifications table (Publisher, ISBN, Pages, Format, Language)
  - Stock availability and delivery guarantees
  - Related books recommendations
- Instant Search Route (`src/app/[locale]/search/page.tsx` & `src/components/search/SearchClient.tsx`):
  - Client-side instant query filtering across titles, authors, categories, ISBNs
  - Language quick toggles
  - Clear query button and empty states
  - Wrapped in Suspense boundary for Next.js static generation
- Collections Overview & Dynamic Detail (`src/app/[locale]/collections/page.tsx`, `src/app/[locale]/collections/[slug]/page.tsx`)
- About Us Page (`src/app/[locale]/about/page.tsx`) with mission, exhibition roots, and values
- Contact Page & Interactive Form (`src/app/[locale]/contact/page.tsx` & `src/components/contact/ContactForm.tsx`)
- Bilingual Policy Pages (`src/app/[locale]/policies/[slug]/page.tsx`): Shipping, Returns, Privacy, Terms
- Quality: `npm run lint` = 0 errors, 0 warnings; `npm run build` = 64/64 routes compiled cleanly

### Apple Books & Emil Kowalski Design Elevation (Complete ✓)
- Applied Apple Human Interface Guidelines and Emil Kowalski design engineering principles:
  - Custom fluid cubic-bezier easing tokens (`--ease-apple`, `--ease-out`, `--ease-spring`)
  - Tactile micro-interactions: `:active { transform: scale(0.97); }`
  - **Physical 3D Book Experience (`.book-stage`, `.book-spine-3d`, `.book-sheen`, `.book-ambient-glow`):**
    - Multi-stop physical book spine crease and indentation on left edge
    - Multi-striped creamy simulated paper pages edge on right (`#FFFDF8` to `#DFD3BE`)
    - Specular light sheen reflection sweeping across covers on hover
    - Ambient diffuse colored aura matching book covers
    - Top-left classic masterpiece foil badge (★ अभिजात / ★ Classic)
    - Tactile Quick-Add micro-interaction with sprout green confirmation morph ("जोडले / Added")
  - **Apple-Grade Slide-Over Cart Drawer (`CartDrawer.tsx` & `CartContext.tsx`):**
    - Fluid spring-animated slide-over drawer with backdrop blur scrim
    - Live All-India Free Delivery Progress Bar (₹500 threshold with dynamic remaining meter)
    - Item list with miniature 3D book covers, title, author, price, and tactile quantity steppers (`-` `1` `+`)
    - Client-side persistence via `localStorage`
    - Apple high-contrast checkout CTA with security badges (256-bit secure checkout, 100% genuine books)
  - Frosted glass translucent navigation (`glass-nav`, `backdrop-blur-md`)
  - Redesigned 2-column Apple Books Editorial Hero Showcase with dynamic spotlight
  - Redesigned CategoryStrip with Apple segmented pill controls
  - Fixed Tailwind CSS v4 compilation with `@tailwindcss/postcss` and `postcss.config.mjs`

### Phase 5 — Shopify Storefront Integration (Complete ✓)
- Shopify Development Store connected: `sahityayatra-zbq5ehhe.myshopify.com`
- Public Storefront API token configured in `.env.local` (strictly gitignored)
- Live GraphQL connectivity verified: status 200, successfully authenticated
- Shopify Storefront GraphQL Client implemented:
  - `src/lib/shopify/types.ts`: TypeScript schema mappings & `normalizeShopifyProduct()`
  - `src/lib/shopify/client.ts`: Resilient `shopifyFetch()` client with environment detection
  - `src/lib/shopify/queries.ts`: `getBooks()`, `getBookByHandle()`, `getShopifyCollections()`, `createShopifyCart()`, `addToShopifyCart()`
  - **Graceful Fallback:** When Shopify store has 0 products uploaded, seamlessly falls back to authentic `sampleBooks` catalog so the frontend remains fully populated and functional
- Connected dynamic routes (`/shop`, `/products/[handle]`) to Shopify queries
- Zero lint errors, all 64 static/dynamic routes build cleanly in ~470ms

---

## Colour Token Notes

Logo colours (provisional — validate contrast before locking):
- Primary gradient: saffron-orange `#F5A020` → warm red `#D93020`
- Green sprout: `#2E7D32`
- Selected working token: `--color-saffron: #E8850A`
- Secondary sprout token: `--color-sprout: #2E7D32`

---

## File Structure

```
SahityaYatraWebsite/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx              ← Fonts, html lang, Header, Footer
│   │   │   ├── page.tsx                ← Full homepage with hero & curated rails
│   │   │   ├── not-found.tsx           ← Bilingual 404
│   │   │   ├── shop/page.tsx           ← All books catalog (Shopify + fallback)
│   │   │   ├── products/[handle]/page.tsx ← Book detail page (Shopify + fallback)
│   │   │   ├── search/page.tsx         ← Search page
│   │   │   ├── collections/
│   │   │   │   ├── page.tsx            ← Collections index
│   │   │   │   └── [slug]/page.tsx     ← Dynamic collection page
│   │   │   ├── about/page.tsx          ← About SahityaYatra & heritage
│   │   │   ├── contact/page.tsx        ← Contact & inquiry page
│   │   │   └── policies/[slug]/page.tsx ← Shipping, returns, privacy, terms
│   │   ├── globals.css                 ← Tailwind v4 tokens + Apple & Emil physics
│   │   ├── layout.tsx                  ← Root layout (minimal)
│   │   └── page.tsx                    ← Root redirect → /en
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx              ← Tactile active-scale spring buttons
│   │   │   └── Badge.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx              ← Frosted glass nav + search pill
│   │   │   ├── Footer.tsx              ← Editorial dark footer
│   │   │   └── LanguageSwitcher.tsx    ← Apple segmented pill
│   │   ├── cart/
│   │   │   └── CartDrawer.tsx          ← Apple-grade slide-over cart with free shipping meter
│   │   ├── product/
│   │   │   ├── BookCard.tsx            ← 3D book spine + specular sheen + quick-add morph
│   │   │   └── ProductDetailClient.tsx ← Sticky purchase bar + gallery + 3D book stage
│   │   ├── home/
│   │   │   ├── HeroCarousel.tsx        ← Editorial Marquee orchestrating the 4 category templates
│   │   │   ├── hero/
│   │   │   │   ├── heroTypes.ts        ← Types for Exhibition, Book, Festival, Dispatch
│   │   │   │   ├── heroData.ts         ← Rich bilingual content for the 4 categories
│   │   │   │   ├── ExhibitionSlide.tsx ← Template A: Physical Exhibition Tour Ticket
│   │   │   │   ├── BookSpotlightSlide.tsx ← Template B: Masterpiece Book Spotlight
│   │   │   │   ├── FestivalSlide.tsx   ← Template C: Cultural Festival / Diwali Ank Season
│   │   │   │   └── DispatchSlide.tsx   ← Template D: Founder's Archival Dispatch & Rare Books
│   │   │   ├── CategoryStrip.tsx       ← Segmented category pills
│   │   │   └── HeritagePavilion.tsx    ← 25-yr brass medallion seal, founder letter, tour footprint
│   │   ├── shop/
│   │   │   └── ShopClient.tsx
│   │   ├── search/
│   │   │   └── SearchClient.tsx
│   │   └── contact/
│   │       └── ContactForm.tsx
│   ├── context/
│   │   └── CartContext.tsx             ← Global cart state with ₹500 shipping progress & persistence
│   ├── lib/
│   │   ├── shopify/
│   │   │   ├── client.ts               ← shopifyFetch GraphQL client
│   │   │   ├── queries.ts              ← Products, collections & cart queries
│   │   │   └── types.ts                ← Shopify GraphQL types & normalization
│   │   ├── i18n/
│   │   │   ├── routing.ts              ← Locale definitions
│   │   │   ├── request.ts              ← next-intl server request config
│   │   │   └── navigation.ts          ← Locale-aware Link, useRouter
│   │   └── sampleBooks.ts              ← Authentic bibliographic catalog & fallback
│   ├── messages/
│   │   ├── en.json                     ← Full English translations
│   │   └── mr.json                     ← Full Marathi translations
│   └── types/
│       └── index.ts                    ← Locale, Book, Collection, Cart types
├── public/
│   └── images/
│       ├── logo.png                    ← Preserved authentic logo
│       └── books/                      ← 12 generated SVG covers
├── scripts/
│   └── generate-book-covers.mjs        ← SVG cover generator script
├── postcss.config.mjs                  ← Tailwind v4 PostCSS config
├── .env.example
├── .gitignore
└── [project docs: PRD, Architecture, Rules, Phases, Design, Memory]
```

---

## 4-Pillar Frontend Beautification & Modular Hero Marquee (Completed)

1. **#1 Physical 3D Book Experience & Specular Sheen (`commit 645c86b`):**
   - 900px CSS perspective stage, 3D paper fold indentation (`.book-spine-3d`), stacked cream paper edge lines (`repeating-linear-gradient`), diagonal glossy sheen sweep (`.book-sheen`), and dynamic cover aura glow (`.book-ambient-glow`).
   - Tactile quick-add button with morphing green confirmation (`जोडले / Added`).
2. **#2 Apple-Grade Slide-Over Cart Drawer (`commit 14c682d`):**
   - Backdrop-blur spring slide-out drawer (`--ease-drawer`), animated ₹500 free shipping meter with celebrations, miniature 3D covers in cart rows, tactile quantity steppers (`-` `1` `+`), and Apple checkout CTA.
3. **#3 Modular Multi-Category Editorial Hero Marquee (`commit 6ccefa5` & update 27 Oct 2026):**
   - Curated **3-Category Editorial Marquee** adhering strictly to **Mukta** (Devanagari) and **IBM Plex Sans** (Latin/numerals):
     - **Template A (Exhibition Tour Ticket):** Perforated archival ticket stub, dates (`२२ - २४ ऑक्टोबर`), venue, timing, live status, and Google Maps pin.
     - **Template B (Masterpiece Book Spotlight):** 3D book stage, ambient cover halo, literary pull-quote, and quick-purchase CTA.
     - **Template C (Cultural Festival / Diwali Ank Season):** Festive envelope with overlapping 3-cover fan stack, all-India pre-Lakshmi Pujan delivery guarantee, and free commemorative bookmark perks.
   - Zero height shift: all 3 templates fit the identical ergonomic height window (`min-h-[460px] lg:min-h-[500px]`).
   - Interactive category pill capsules (`[🏛️ पुणे भव्य ग्रंथप्रदर्शन]` `[📖 मृत्युंजय]` `[🪔 दिवाळी अंक संच]`).
4. **#4 The Father's Heritage Exhibition Pavilion (`commit 236c0a2`):**
   - 25-Year Commemorative Brass Medallion Seal (1999–2026 • २५+ वर्षे ग्रंथ निष्ठा).
   - 4 Grand Heritage Stat Pillars (25+ Years, 5,000+ Curated Titles, 100+ Exhibitions, 100% Authentic Editions).
   - Founder's Archival Letter Card with deckle-edge styling, founder quote, and Certified Exhibition Organizer badge.
   - Exhibition Tour Footprint Ribbon celebrating Maharashtra book festivals (Pune, Mumbai, Nashik, Kolhapur, Sambhajinagar, Satara, Nagpur, Solapur, Thane).

---

## Catalog Expansion: Famous & Trending Marathi Masterpieces (27 Oct 2026)

Expanded catalog from 12 to 28 titles with 16 iconic, critically acclaimed, and trending Marathi masterpieces across history, classics, fiction, biography, children's literature, and science:
- **श्रीमान योगी** (रणजित देसाई) — छत्रपती शिवाजी महाराजांची कालजयी महाकादंबरी
- **स्वामी** (रणजित देसाई) — साहित्य अकादमी पुरस्कार विजेती अमर कादंबरी
- **पार्टनर** (व. पु. काळे) — वपुंची सर्वाधिक गाजलेली, तरुणाईत प्रचंड लोकप्रिय कादंबरी
- **कोसला** (भालचंद्र नेमाडे) — ज्ञानपीठ सन्मानित आधुनिक मराठी साहित्यातील मैलाचा दगड
- **बलुतं** (दया पवार) — मराठीतील पहिली व जागतिक कीर्तीची दलित आत्मकथा
- **नटसम्राट** (कुसुमाग्रज / वि. वा. शिरवाडकर) — मराठी रंगभूमीवरील शिरोमणी नाटक
- **किमयागार** (अच्युत गोडबोले) — विज्ञानाचा थक्क करणारा इतिहास
- **राधेय** (रणजित देसाई) — महाभारतातील कर्णाच्या अंतर्मनाची भावस्पर्शी कादंबरी
- **झाडाझडती** (विश्वास पाटील) — साहित्य अकादमी सन्मानित विस्थापितांची महागाथा
- **वपुर्झा** (व. पु. काळे) — नाती व मानवी स्वभावाचे ओघवत्या शैलीतील चिंतन
- **राजा शिवछत्रपती** (बाबासाहेब पुरंदरे) — शिवशाहीर बाबासाहेब पुरंदरे यांची ओजस्वी चरित्रगाथा
- **उचल्या** (लक्ष्मण गायकवाड) — साहित्य अकादमी पुरस्कार प्राप्त आत्मकथन
- **आजीच्या पोतडीतील गोष्टी** (सुधा मूर्ती / लीना सोहोनी) — मुलांचे आणि कुटुंबीयांचे लाडके बालसाहित्य
- **महानायक** (विश्वास पाटील) — नेताजी सुभाषचंद्र बोस यांच्या जीवनावरील महाकादंबरी
- **युगंधर** (शिवाजी सावंत) — भगवान श्रीकृष्णाच्या व्यक्तिमत्त्वाचा वेध घेणारी महाकादंबरी
- **अमृतवेल** (वि. स. खांडेकर) — मानवी मूल्यांचा आणि प्रेमाचा हळुवार शोध

Generated tailored SVG covers with authentic Devanagari typography, spine detail, and palettes in `public/images/books/`. Updated `shopify_products_import.csv` with full 28-product metadata for Shopify import.

---

## Single Unified Clean-URL Refactor & Launch Readiness Updates

- **Unified Clean URLs (`/` instead of `/en/` & `/mr/`):**
  - Removed the `next-intl` toggle switcher (`LanguageSwitcher`) and dual-locale URL routing (`src/app/[locale]/`, `src/lib/i18n/`, `src/messages/`).
  - Moved all pages cleanly to root App Router paths (`/`, `/shop`, `/collections`, `/collections/[slug]`, `/products/[handle]`, `/search`, `/about`, `/contact`, `/policies/[slug]`), with automatic `308` redirects from any old `/en/*` or `/mr/*` links inside `src/proxy.ts`.
  - Applied the owner's natural language split: English across buttons, cart/checkout, amounts, utility top bar, shop/search filter pills, Contact page, cookie banner, and all 5 legal policies; Marathi across homepage literary copy, banners, Heritage Pavilion story/cities, About Us (`/about`), top category menu, homepage category pills, and Marathi collection metadata (`src/lib/collections.ts`), with native titles/authors per book.
- **Launch & Security Fixes (completed earlier):**
  - Shopify Checkout via `cartCreate` (`src/app/api/checkout/route.ts`), bounded rate limiter (`src/lib/rateLimit.ts`), Contact email API (`src/app/api/contact/route.ts`), DPDP cookie consent (`src/lib/consent.ts`), paginated live Shopify catalog fetcher (`src/lib/shopify/queries.ts`), clean icon assets (`src/app/icon.png`, `src/app/favicon.ico`), and `src/app/robots.ts`.

---

## Next Steps (Review & Deployment)

1. **User & Father's Review:**
   - Restart `npm run dev` in `/Users/shubhamwaza/Documents/SahityaYatraWebsite` (with `rm -rf .next` first if needed) and verify cleanly at `http://localhost:3001` (or `:3000`).
   - Confirm old links like `/en/shop` or `/mr/about` redirect cleanly to `/shop` and `/about`.
   - When adding books in Shopify Admin (`Products > Add product`), they stream automatically to the live site.
2. **Deploy to Vercel:**
   - Connect GitHub repository `shubhamwaza/SahityaYatraWebsite` to Vercel.
   - Add environment variables in Vercel project settings (copied from `.env.local` / Shopify Admin, never committed to docs or Git):
     - `NEXT_PUBLIC_SITE_URL=<your-production-url>`
     - `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=<your-store.myshopify.com>`
     - `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=<your-storefront-public-token>`
     - `NEXT_PUBLIC_SHOPIFY_API_VERSION=2025-01`
     - `CONTACT_TO_EMAIL` and `RESEND_API_KEY` (when enabling live Contact form email delivery)

