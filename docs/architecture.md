# Architecture notes and decisions (planning only)

## Existing application

- PHP server-rendered entry point and shared templates.
- CSS/JavaScript gateway transitions; direct route already exists for Development.
- Existing project is a working visual prototype, not yet a database-backed CMS.
- Do not refactor the gateway solely for architectural neatness.

## Proposed v1.0 boundaries

- **Content:** MySQL stores entries, sections, rooms, media metadata, entry-room associations, links and publication state.
- **Presentation:** PHP templates render cards, room listings and entry detail pages. JavaScript retains transitions and local UI interactions. Card and detail views read the same content record.
- **Admissions:** An isolated service resolves a public-default or invitation-specific experience, calculates effective room/entry/section access, and supplies only permitted content to renderers. Deny unauthorized direct routes, API endpoints and media as well as navigation.
- **Admin:** One authenticated owner session, CSRF protection, safe upload handling, preview and publishing workflows. Use ordinary PHP modules/functions where appropriate, not class-heavy ceremony.
- **Email:** A replaceable mail-sending boundary for GoDaddy-supported SMTP or an approved transactional provider. Sender credentials come from deployment-only configuration.
- **Media:** Store file references and ordering in MySQL. Keep private assets outside publicly served paths or deliver through an authorization-checked PHP endpoint; do not rely on obscured filenames.
- **Configuration:** Environment-specific database, email and secret values are never committed.

## Proposed data concepts, not a finalized schema

- `entries`: content kind, slug, title, excerpt, body, status, public visibility and timestamps.
- `entry_sections`: ordered supplementary content with visibility tags (e.g. public vs invitation-only).
- `rooms` and `entry_rooms`: reusable content across rooms.
- `media`: images/files, ordering, alt text, storage location and access policy.
- `entry_links`: outbound links, type and label.
- `invitations`: name, recipient email, token hash, expiration/revocation, start room, greeting, and parent invitation ID for future delegation.
- `invitation_rooms`: states (highlighted, available, closed).
- `invitation_entries`: optional whitelist (or equivalent policy) of visible content.
- `admission_sessions`: server-managed validated admission sessions if needed.
- `admin_users`: one secured administrator initially.
- `site_settings`: default public experience and other site configuration.

Avoid implementing every suggested table by default; validate the simplest schema against concrete admin screens and public/invitation use cases before migration 001.

## Security design constraints

A hidden or closed room must not appear in navigation, HTML payloads, structured metadata, search indices, or embedded JS data. Protected routes return a neutral unavailable response without revealing what was withheld. Public website source, JavaScript and GitHub repository are visible to the world, so they must contain no private content or secrets. Restrict indexing of invitation-only pages and avoid putting admission tokens into third-party requests or analytics/referrer URLs. Use HTTPS in deployment.

Email entry matching is not authentication. For sensitive details use recipient verification via an email one-time code or magic link. A forwarded invitation URL remains transferable until recipient verification, browser binding, or a similar control establishes who may redeem it. The first security decision should reflect the actual sensitivity of content, not speculative hardening.

## Decisions still open before implementation

1. Choose rich-text editor package after checking license, size, accessibility and upload integration.
2. Verify GoDaddy outbound mail mechanism and credentials setup.
3. Pick minimum v1.0 private-section policy and exact invitation email-verification UX.
4. Confirm hosting PHP/MySQL versions and deployment path.
5. Review concrete content fields against Glass Tracker, Aim Visualizer and professional profile mock records.

These are design checkpoints, not reasons to delay writing independent foundation code.
