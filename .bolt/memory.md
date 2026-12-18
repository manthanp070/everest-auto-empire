# Project memory

## Product intent & audience

- **Everest Auto Empire** — secondhand car showroom in Rajkot, well-known across Gujarat (Instagram presence).
- Full website + admin panel: public showroom site and content management.
- Audience: car buyers in Rajkot/Gujarat, mobile-first users (likely arriving via Instagram/WhatsApp).
- Public site: Home (hero, trust badges, featured cars, services, testimonials, call-back form), Cars listing (search + brand/fuel/transmission filters), Car detail (gallery, specs, Call/WhatsApp CTA, enquiry form), Services (exchange, finance, insurance, RTO/RC transfer, inspection, car purchase), About, Contact.
- Admin panel at `/admin`: car CRUD with photo uploads, sold/featured flags, enquiry pipeline (new/contacted/closed), services & testimonials editing, site settings (phone, address, timings, home copy).

## Brand personality & voice

- Trustworthy, established local dealer: emphasize quality checks, documentation, fair pricing.
- Friendly, direct, sales-appropriate tone; WhatsApp/call-first conversion focus.
- Official branding sourced from owner-supplied real logo; gold-and-black identity aligns with premium/trustworthy positioning.

## Visual design & UX direction

- Responsive mobile + desktop; mobile-first given traffic source.
- Tailwind CSS styling; lucide-react icons (per `.bolt/prompt` conventions).
- Real owner-supplied logo used in header, footer, and browser favicon (replacing any generic icon).
- Real showroom interior/exterior photos used across the site instead of stock imagery.
- Palette: **gold-and-black**, matching the logo.
- Home hero: content sits in a dark, glass-effect panel over the showroom image with a layered gradient for readability — text must not overlay signage directly. Calmer type scale; oversized headings avoided.
- Hero content (heading, description, phone, buttons) preserved verbatim through layout changes; do not overwrite existing copy/CTAs when restyling.
- Responsive spacing across mobile/tablet/desktop; prevent horizontal overflow.
- Trust badges on home; photo galleries for cars; prominent Call/WhatsApp buttons on car details.
- Admin edits reflect on site immediately (data-driven content).

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind, `@/` path alias, Supabase (database, auth, storage).
- Supabase storage bucket for car photos: public read, admin-only write.
- Admin auth via Supabase Auth; admin account created via a one-time edge function (since removed). Credentials stored securely — never record them in memory.
- Router installed for public + admin routes with auth guard on admin.
- Real contact number `+91 84010 71371` confirmed by owner; applied to all phone/WhatsApp CTAs and live site settings (site settings is source of truth).
- Seeded 8 sample cars + testimonials as placeholders; owner to replace via admin panel. Real branding assets now in repo.
- Watch for lucide icon name collisions with types (e.g., `Car`), alias if needed; CSS `@import` for fonts must precede other rules.
- User requests stylistic fixes without content loss: always preserve existing wording, CTAs, and sections when adjusting layout/design.

## Open questions & assumptions

- Sample inventory/reviews remain placeholders; real data to come from owner.
- Business address/timings may still be seeded defaults — verify against official details.
- Admin password change workflow assumed available via account settings; confirm with owner.
- Domain/deployment details not yet specified.
- Exact pricing display strategy and financing partner details pending verification.