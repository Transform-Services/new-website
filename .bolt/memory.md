# Project memory

## Product intent & audience

- Rebuild of "Transform Services" site (originally Adobe Muse) as a modern Vite React app; same domain, same page URLs, simplified CSS/JS.
- Consultancy of Robert Usner. Services pivoted away from Agile/Design Thinking offerings to: C-Store POS / Fuel Migrations, C-Store Integrations Advising, and Agentic AI Business Transformation.
- GT4 and UZZ Fund content removed entirely (pages, menu entries, links) — no longer needed.
- Blog replaced by "News" page, a listing of recent posts to be populated as written; currently shows a placeholder note.

## Brand personality & voice

- Professional consulting tone; TSL logo (lucide-react for icons per `.bolt/prompt` conventions).
- Contact email: robert@transform-services.com (updated from prior address).

## Visual design & UX direction

- Shared shell on all pages: TSL logo, tagline, email link, dropdown navigation, copyright footer — mirroring the old Muse structure.
- Nav now: Home / Services (dropdown: C-Store POS / Fuel Migrations, C-Store Integrations Advising, Agentic AI Business Transformation) / Projects (dropdown: 3 example pages) / About (dropdown) / News.
- Old image-baked headings converted to real text; dated Muse graphics replaced with modern stock photography.

## Decisions, constraints & rationale

- Current page set: Home; Services + 3 new service sub-pages (with starting copy based on service names, user to refine); Projects + 3 example pages; About; Contact; News; not-found page.
- Old service pages (Agile Business, Design Thinking, Agile Product Management service page) were removed with the menu change; the three Agile Product Management project examples under Projects remain untouched per user request.
- Dropdown menu structure intentionally parallels the old Muse menu for continuity.
- Projects content kept for now; user plans to adjust later.
- Build passes typecheck and build cleanly.

## Open questions & assumptions

- New service pages carry placeholder-style copy derived from service names — wording needs owner review.
- Upcoming Projects menu/content adjustments expected ("we'll adjust later").
- Tagline still references old services ("Agile Coaching, Design Thinking, Product Management and Market Analysis…") — likely needs updating to match new offerings; not yet confirmed.
- Owner will update content/images themselves afterward; repo access is via GitHub connection.