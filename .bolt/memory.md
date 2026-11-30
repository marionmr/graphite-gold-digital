# Project memory

## Product intent & audience

- DIGITAL FLOW 2.0 is a Romanian web design/development agency portfolio site.
- Main site markets services and packages to potential small-business clients.
- Three portfolio demos (NOIR, AURELIA, VERO) showcase industry-specific website concepts (automotive detailing, beauty salon, restaurant) as sales tools.
- All content is in Romanian; prices in RON (lei).

## Brand personality & voice

- Main DIGITAL FLOW brand: premium, professional, black and gold identity.
- Each demo has its own distinct brand voice matching its industry — no shared visual identity between demos.
- Demo pages include a "concept demonstrativ realizat de DIGITAL FLOW" disclaimer; demo prices labeled as orientative.

## Visual design & UX direction

- **Main site**: black/gold palette, five-item fixed bottom navigation, floating WhatsApp button, photo fallback system.
- **NOIR Detail Studio**: graphite/dark + electric blue accents, Michroma/Sora typography, premium automotive aesthetic.
- **AURELIA Beauty Studio**: ivory/blush/champagne, Cormorant/Jost typography, soft rounded luxury feel.
- **VERO Restaurant**: cream/olive/terracotta, Fraunces/Karla typography, warm earthy aesthetic.
- Root layout strips DIGITAL FLOW header/footer on `/demo/*` routes; each demo renders its own nav and footer.
- ~60 pre-wired photos available for demos; image fallbacks used across site.
- shadcn UI components present; Tailwind CSS for styling.

## Decisions, constraints & rationale

- Do **not** modify, deploy, or publish the original production website without explicit user approval.
- Do **not** invent clients, testimonials, or business results.
- Preserve existing DIGITAL FLOW branding, pricing (START 699 / BUSINESS 999 / CARE 199 lei), marketing packages, and site architecture.
- Demo booking/reservation forms compose WhatsApp messages to the existing business number — no backend exists.
- Shared booking form component reused across all three demos.
- Package manager: bun (bun.lock present); npm may have issues.
- Build passes, tests pass, type check clean, lint clean after auto-fixing pre-existing formatting issues.

## Open questions & assumptions

- Whether demo form submissions should eventually be stored in a database instead of sent via WhatsApp.
- Deployment remains pending explicit user approval — no publish step should be taken automatically.