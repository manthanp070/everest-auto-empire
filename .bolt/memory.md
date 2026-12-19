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
- Real owner-supplied assets throughout: logo in header/footer/favicon; owner-supplied high-res iPhone photos preferred over stock/generated imagery.
- Palette: **gold-and-black**.
- Hero direction (current, owner-supplied real photos): Home hero uses real exterior showroom photo with dark information panel, gold accents, browsing + call CTAs, trust details; Home supporting story section uses real service/workshop photo; About hero uses real showroom interior photo with stronger brand message and refined split layout. All generated/placeholder hero imagery removed.
- Calmer typography, realistic image treatment, consistent non-generated feel; hero images preloaded for performance.
- Responsive spacing; prevent horizontal overflow; car photo galleries; prominent Call/WhatsApp buttons on car details.
- Admin edits reflect on site immediately (data-driven content).

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind, `@/` path alias, Supabase (database, auth, storage) — already integrated; do not re-provision or reconnect.
- Supabase storage bucket for car photos: public read, admin-only write.
- Admin auth via Supabase Auth; admin account created via a one-time edge function (since removed). Credentials never stored in memory.
- Router installed for public + admin routes with auth guard on admin.
- Real contact number confirmed by owner and applied to all phone/WhatsApp CTAs; site settings is the source of truth.
- Owner has supplied real showroom photos (exterior, interior, workshop) — now in use on Home/About; older placeholder photo references removed from those sections.
- Seeded 8 sample cars + testimonials as placeholders; owner to replace via admin panel. Real branding assets in repo.
- Watch for lucide icon name collisions with types (e.g., `Car`), alias if needed; CSS `@import` for fonts must precede other rules.
- User prefers full removal + rebuild when unhappy with a section, rather than incremental tweaks; preserve the rest of the page/functionality when doing so.

## Open questions & assumptions

- Sample inventory/reviews remain placeholders; real data to come from owner.
- Business address/timings may still be seeded defaults — verify against official details.
- Admin password change workflow assumed available via account settings; confirm with owner.
- Domain/deployment details not yet specified.
- Exact pricing display strategy and financing partner details pending verification.
- Owner feedback pending on current real-photo hero/story placement; may need further iteration.