# Project memory

## Product intent & audience

- Rebuild of "Transform Services" site (originally Adobe Muse) as a modern Vite React app; same domain, same page URLs, simplified CSS/JS.
- Consultancy of Robert Usner. Services: C-Store POS / Fuel Migrations, C-Store Integrations Advising, and Agentic AI Business Transformation.
- GT4 and UZZ Fund content removed entirely (pages, menu entries, links).
- Blog replaced by "News" page: listing of recent posts plus an owner-facing drafting form (title, date, body) with Publish and Save Draft actions; drafts held in a Drafts section with publish-later/delete options.

## Brand personality & voice

- Professional consulting tone; TSL logo (lucide-react for icons per `.bolt/prompt` conventions).
- Contact email: robert@transform-services.com.

## Visual design & UX direction

- Shared shell on all pages: TSL logo, tagline, email link, dropdown navigation, copyright footer — mirroring the old Muse structure.
- Nav: Home / Services (dropdown: 3 services) / Projects (dropdown: 3 example pages) / About (dropdown) / News.
- Old image-baked headings converted to real text; dated Muse graphics replaced with modern stock photography.
- News page pattern: public post list on top, authoring form and Drafts management section below.

## Decisions, constraints & rationale

- Current page set: Home; Services + 3 sub-pages (starting copy based on service names, user to refine); Projects + 3 example pages; About; Contact; News; not-found page.
- Old service pages removed with menu change; the three Agile Product Management project examples remain untouched per user request.
- Dropdown menu structure intentionally parallels the old Muse menu for continuity.
- News posts/drafts are stored client-side (browser storage) — drafts persist for the owner locally but are not visible to other visitors; a backend/content service would be needed for real publishing.
- Build passes typecheck and build cleanly.

## Open questions & assumptions

- Service page copy needs owner review.
- Projects menu/content adjustments expected later.
- Tagline still references old services ("Agile Coaching, Design Thinking, Product Management and Market Analysis…") — likely needs updating; not yet confirmed.
- News publishing currently local-only; backend/content service for public posts is a possible next step if requested.
- Owner will update content/images themselves afterward; repo access is via GitHub connection.