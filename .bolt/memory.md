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
- Gold-and-black identity aligns with premium/trustworthy positioning.

## Visual design & UX direction

- Responsive mobile + desktop; mobile-first given traffic source.
- Tailwind CSS styling; lucide-react icons (per `.bolt/prompt` conventions).
- Real owner-supplied logo used in header, footer, and favicon; real showroom photos used instead of stock imagery.
- Palette: **gold-and-black**.
- Home hero (v2, current): full previous hero removed and replaced with a cinematic showroom background, refined gold branding, bottom-aligned content composition, compact trust rail (quality checks, documentation, fair pricing), clear car-browsing and call CTAs, clean responsive behavior. Reads like a premium automotive brand rather than text over signage.
- Responsive spacing; prevent horizontal overflow; trust badges on home; car photo galleries; prominent Call/WhatsApp buttons on car details.
- Admin edits reflect on site immediately (data-driven content).

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind, `@/` path alias, Supabase (database, auth, storage).
- Supabase storage bucket for car photos: public read, admin-only write.
- Admin auth via Supabase Auth; admin account created via a one-time edge function (since removed). Credentials never stored in memory.
- Router installed for public + admin routes with auth guard on admin.
- Real contact number `+91 84010 71371` confirmed by owner; applied to all phone/WhatsApp CTAs and live site settings (site settings is source of truth).
- Seeded 8 sample cars + testimonials as placeholders; owner to replace via admin panel. Real branding assets in repo.
- Watch for lucide icon name collisions with types (e.g., `Car`), alias if needed; CSS `@import` for fonts must precede other rules.
- User prefers full removal + rebuild when unhappy with a section, rather than incremental tweaks; preserve the rest of the page/functionality when doing so.

## Open questions & assumptions

- Sample inventory/reviews remain placeholders; real data to come from owner.
- Business address/timings may still be seeded defaults — verify against official details.
- Admin password change workflow assumed available via account settings; confirm with owner.
- Domain/deployment details not yet specified.
- Exact pricing display strategy and financing partner details pending verification.
- Hero v2 awaits owner feedback; may need further iteration.