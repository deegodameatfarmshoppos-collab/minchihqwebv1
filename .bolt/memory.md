# Project memory

## Product intent & audience

- Business services/consulting site (Vite + React) for an OaaS (Operations-as-a-Service) offering called "Minchi"-adjacent brand targeting Sri Lankan SME business owners.
- Audience: business owners, managers, staff, accountants, investors; pain points include documents, compliance, time scarcity, visibility.
- Site has a "Solutions" dropdown in the navbar; the old homepage now lives at `/overview` as "BusinessOverview.tsx" and is the first item ("Overview") in the Solutions dropdown.
- New homepage follows a PDF storytelling arc (pages 1–5, 12, 15–17; pages 6–11 and 13–14 deliberately skipped): hero → pain points → benefits → OaaS concept → product features (Capture, Insights, Ask Minchi) → stakeholder benefits → partnership/pricing (28-day readiness) → 15-question FAQ accordion → contact CTA (WhatsApp "Business Chat" + "Business Visit").

## Brand personality & voice

- Modern, minimal, premium, simple; fresh and reassuring ("Business. Refreshed."), balancing business professionalism with personal-life balance themes.

## Visual design & UX direction

- Color system: navy primary with brand orange/yellow gradient accents; dark navy sections for CTA blocks.
- Uses wave dividers between sections as an established pattern.
- Hero uses full-bleed photo (placeholder Pexels stock, user will replace later) with industry-type pills and two CTAs.
- Components: card grids (feature/benefit/stakeholder cards), accordion for FAQs, callout sections, pricing cards.
- Placeholder images are Pexels stock (Sri Lanka beach/family themes); user intends to swap in real images later.

## Decisions, constraints & rationale

- Renamed old Home to BusinessOverview with `/overview` route rather than deleting content, preserving SEO/title and nav discoverability.
- Skipped PDF pages 6–11 and 13–14 per user instruction.
- Followed existing site colors/patterns for the new landing page instead of introducing a new design system.
- Placeholder images chosen so user can replace them without layout changes.

## Open questions & assumptions

- Real brand images to be supplied later; current Pexels images are temporary.
- Pricing/28-day readiness details sourced from PDF; confirm final pricing copy.
- WhatsApp "Business Chat" link target not yet confirmed.