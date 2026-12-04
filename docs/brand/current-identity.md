# HEMBOX Tech — Current Brand Identity

> **Document type:** As-is brand record  
> **Status:** Initial audit — verified from repository source  
> **Last reviewed:** 2026-12-04  
> **Scope:** Records existing identity assets and implementation. It does not propose or authorise a redesign.

This document describes the brand as it is currently represented in the inspected source repositories. It is a record of existing practice, not a new set of brand standards. Where evidence is incomplete or inconsistent, that is stated explicitly.

## 1. Brand identity

| Item | Current record | Evidence / status |
|---|---|---|
| Public-facing brand name | Hembox Tech | Verified in `src/lib/brand.ts` |
| Legal identity | Hembox Technologies | Verified in `src/lib/brand.ts`; legal identity is distinct from the public-facing brand name |
| Tagline in current main-site source | Build Beyond Boundaries. | Verified in `src/lib/brand.ts` |
| More recently agreed wording | Ideas, Built Better. | Reported in the recent brand discussion; not present in the inspected main-site `brand.ts` |
| Tagline currently deployed consistently across all products | Not yet established | Requires live-site and repository reconciliation |

**Tagline discrepancy:** Do not assume the two taglines are interchangeable or update either automatically. The latest discussion favoured “Ideas, Built Better.”, but the inspected main-site source still defines “Build Beyond Boundaries.” This needs reconciliation against the current production interface and latest merged code.

## 2. Logo assets currently in use

### 2.1 Main corporate website

| Asset | Repository path | Recorded characteristics |
|---|---|---|
| Corporate wordmark | `public/hembox-technologies-logo.svg` | SVG, 4884 × 616 viewBox; HEMBOX symbol plus “Technologies” wordmark; path fill #10233F |
| Compact mark | `public/hembox-logo.svg` | SVG, 2248 × 500 viewBox; HEMBOX geometric mark/letter construction |
| Favicon | `public/favicon.svg` | SVG, 600 × 600; white rounded-square background and navy HEMBOX mark |

The corporate `BrandLogo` component references `/hembox-technologies-logo.svg` and uses it as a mask. Its current variants are `wordmark` and `mark`. The default wordmark container is 230 × 30 CSS pixels; the mark container is 40 × 40 CSS pixels. The component applies a white foreground and a teal-to-coral hover gradient.

Source: `src/components/brand/brand-logo.tsx`.

### 2.2 Hosting storefront

| Asset | Repository path | Recorded characteristics |
|---|---|---|
| Storefront logo | `assets/brand/hembox-logo.svg` | SVG, 2248 × 500 viewBox; HEMBOX symbol plus “TECH” wordmark; uses `currentColor` |

The storefront currently displays this asset through a CSS mask. Its desktop logo treatment uses a navy foreground at 203 × 36 CSS pixels; the mobile treatment uses 158 × 28 CSS pixels. Hover changes the foreground to a teal-to-coral gradient.

Source: `assets/css/storefront.css`.

**Observed distinction:** The corporate site and hosting storefront do not currently use the same wordmark file. The corporate site uses “Technologies”; the storefront uses “TECH”. Both use the same core HEMBOX mark construction. This section records that difference; it does not recommend replacing either asset.

## 3. Colour palette

### 3.1 Explicit brand colours

These values are explicitly defined in the main website Tailwind theme and repeated in the hosting storefront stylesheet.

| Colour name | HEX | Current use evidenced in source |
|---|---|---|
| Navy | `#0F172A` | Primary dark brand colour; text, backgrounds and controls |
| Teal | `#2DD4BF` | Accent colour; highlights, focus states and interactive treatments |
| Coral | `#FF5A5F` | Accent colour; highlights and selected calls to action |

The logo SVG paths use `#10233F`, which is close to, but not identical to, the interface navy `#0F172A`. This difference is recorded as implemented.

### 3.2 Additional interface colours

The hosting storefront defines these additional values:

| Name / token | HEX | Evidence |
|---|---|---|
| Ink | `#172338` | Storefront text token |
| Muted | `#64748B` | Secondary text |
| Line | `#E2E8F0` | Borders and dividers |
| Surface | `#F8FAFC` | Light surface |
| Surface 2 | `#F1F5F9` | Secondary surface |
| White | `#FFFFFF` | Main page background and cards |
| Navy 2 | `#0F172A` | Duplicate of the navy token |

The main website also defines semantic UI tokens in HSL, including background, foreground, primary, secondary, muted, accent, destructive, border, input and ring. These are implemented in `src/app/globals.css`; they are interface tokens rather than additional named corporate brand colours.

## 4. Typography

### Main corporate website

- **Primary typeface:** Inter.
- Loaded through Next.js `next/font/google` in `src/app/layout.tsx`.
- Latin subset, display strategy `swap`.
- Exposed as the CSS variable `--font-inter`.
- Tailwind sans stack: Inter, system-ui, sans-serif.
- Observed heading weights include bold, extra-bold and black; body and interface text use regular and medium weights as well.

### Hosting storefront

The root stylesheet declares this stack:

`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

The inspected storefront stylesheet does not itself load a font file. Whether Inter is served by another resource in the live storefront has not yet been independently verified.

## 5. Existing graphic and interface language

The following characteristics are directly present in the inspected source.

### Corporate website

- Geometric grid background utility, with a 48 × 48 pixel grid.
- Navy, teal and coral are used as the main visual accents.
- Rounded UI surfaces and controls.
- Subtle transitions and hover treatments.
- Teal focus and interaction accents.
- Light page surfaces with navy text.
- Custom animation definitions including launch, flame, float and twinkle.

Sources: `src/app/globals.css` and `tailwind.config.ts`.

### Hosting storefront

- White page surfaces and a sticky, translucent header with backdrop blur.
- Navy primary navigation and primary buttons.
- Teal and coral accents, including gradient treatments.
- Fine grid background treatment in the hero.
- Radial teal and coral hero background glows.
- Rounded pill buttons and rounded cards.
- Navy full-width sections for selected content areas.
- Responsive navigation and layout adjustments.
- Reduced-motion handling through a `prefers-reduced-motion` media query.

Source: `assets/css/storefront.css`.

These are implementation observations, not instructions to standardise every product around identical components.

## 6. Product and interface scope covered

| Product / surface | Repository | Current evidence |
|---|---|---|
| Main corporate website | `Mapalochisha/Hembox.io` | Logo assets, brand constants, colour theme, typography and shared styles inspected |
| Main-site admin and client portal | `Mapalochisha/Hembox.io` | Shared application and UI component system exists; individual portal screens still require a dedicated visual inventory |
| Hosting storefront | `Mapalochisha/hembox-hosting-storefront` | Storefront logo, stylesheet, colour values, typography stack and responsive treatments inspected |
| Other product interfaces | Not yet inventoried | No assumptions made |

## 7. Current asset and source register

### Main website — `Mapalochisha/Hembox.io`

- `public/hembox-technologies-logo.svg`
- `public/hembox-logo.svg`
- `public/favicon.svg`
- `src/components/brand/brand-logo.tsx`
- `src/lib/brand.ts`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `tailwind.config.ts`

### Hosting storefront — `Mapalochisha/hembox-hosting-storefront`

- `assets/brand/hembox-logo.svg`
- `assets/css/storefront.css`
- `css/resellercluster/` — provider-specific form and plan styling assets

## 8. Items not yet verified

The initial repository audit does not establish the following:

- Exact production screenshots and whether all source changes are deployed.
- Every logo variation used in social profiles, documents, email signatures or external listings.
- Complete typography scale, line-height and letter-spacing rules across every page.
- Full interface colour inventory across all admin and portal screens.
- Icon library and illustration conventions across the entire application.
- Image and photography selection conventions.
- Document, presentation and stationery styling.
- Whether the most recently agreed tagline has been merged and deployed everywhere.

These items should be added only after inspecting the relevant assets or live interfaces.

## 9. Change-control note

This is an as-is record. It does not authorise changes to logos, colours, fonts, layouts, product identities or live interfaces. Corrections to this document should reflect verified changes in the actual products. Any future proposed identity changes should be documented separately from this baseline.
