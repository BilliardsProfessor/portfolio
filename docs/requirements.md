# Michael's Portfolio: product requirements

Status: agreed planning baseline, 2026-12-26. No application implementation is implied by this document.

## Purpose and launch goal

Create a polished, personal portfolio that Michael can share with hiring managers and recruiters soon, ideally early January 2027. Visitors should understand his work without needing to inspect source repositories or run applications. This is a window into the projects, not a host for the projects themselves. Links may lead to separately hosted demos, websites, articles, or repositories.

Preserve the existing animated four-room gateway and its visual identity. Keep the site fast, approachable, mobile-friendly, and accessible. Favor a useful first release over reproducing the scope of Glass Tracker.

## Audiences and rooms

- Rooms: Development, Writing, Billiards, Professional.
- Public visitors receive a configurable default experience.
- Invitations may customize a visitor's greeting, initial room, room emphasis, room availability, and visible entries.
- Rooms have three presentation states: highlighted, available, or closed. Closed means absent from the visitor's experience, not displayed as a locked door, blank panel, or inaccessible menu item. The gateway layout adapts to the rooms actually shown.
- Content may belong to more than one room; for example, Aim Visualizer can appear in Development and Billiards.
- Visitors may browse permitted rooms and entries freely. No visitor registration wall for public content.
- Restricted material must be omitted server-side, including direct detail routes and protected attachments. Client-side hiding is not access control.

## Content model and authoring

Use PHP with MySQL, not a catalog of JSON files as the source of truth. An authenticated private admin area is used by Michael alone in v1.0.

- A common content-entry model supports projects, articles, writing, instructional material, and professional content, with optional specialized fields and sections.
- Fields include title, stable slug, authored excerpt, overview/body, screenshots/images with display order, external links, categories/rooms, published/draft state, and access settings. Technology and architecture notes, development challenges, and AI experiment findings can be additional content sections.
- A shared card derives from its entry's title, authored excerpt, and primary image; the detail view renders the full permitted entry. No separately maintained card copies.
- Development room presents a responsive grid of horizontal project cards. Hover/focus emphasizes the card; mobile/touch retains an obvious navigation affordance. Opening a card leads to a directly addressable detail page.
- Support an editor for rich text and ordered sections, images, and links. Evaluate an established lightweight editor rather than building one from scratch; selection and license/deployment details are not yet decided.
- Provide create/edit, preview, publish/unpublish, and screenshot upload. Protect uploads, validate file types/sizes, and avoid publishing private attachments at guessable static paths.
- Public vs invitation-only visibility is the initial simple rule for entry/section visibility. Invitation-specific entry selection may further narrow access. More elaborate per-audience/per-section policies are deferred.
- Content must remain comprehensible when related demos or applications are offline.

## Admissions and personalization

Provide both:
1. Shareable admission links (anyone with a valid link may use the curated experience).
2. Personal invitations (recipient name/email, greeting, and tailored experience).

Owner creates and manages tokens from Admin. Each token can define:
- highlighted/available/closed rooms;
- allowed entries (all published entries otherwise eligible, or selected entries);
- optional starting room and greeting;
- recipient name/email when personal;
- enabled/revoked state, optional expiry, and basic visit status.

Admission URLs use cryptographically unpredictable tokens; store only token hashes in the database. The hash is not a visible visitor category or a security guarantee by itself. Enforce all permissions in PHP on every request, including routes, images and downloads. A personal invitation's matching-email entry is a low-friction check, **not proof of control of that mailbox**.

Do not require passwords for the visitor experience in v1.0. Email-based verification/sign-in is preferred for stronger personal-invitation assurance, with short-lived single-use verification tokens and sessions as appropriate. Be wary of corporate mail security scanners fetching links automatically; don't activate or consume one-time tokens on a simple GET request. Secure session cookies, revocation, expiration and throttling are required for any authenticated admission flow.

An owner-only Preview as Visitor capability must render the effective experience without consuming or activating an invitation.

## Email

The admin can **Create & Send** an invitation directly, or **Create & Copy Link** for manual sharing. Sent emails should include an optional personal message and a clear link, with visual styling consistent with the portfolio. Use one centralized mail service to support invitations and verification.

Hosting is GoDaddy. SMTP/service availability, credentials, sending limits, sender identity and deliverability remain **unverified**; check before selecting or implementing the mail integration. Never commit credentials, database passwords or real admission URLs to this public repository. Environment configuration stays outside version control.

## v1.0 acceptance criteria

1. A casual visitor sees only public rooms, entries and permitted details, without clues that restricted content exists.
2. Michael can sign in to Admin, create/edit/publish an entry, upload ordered images and see its card generated automatically.
3. A visitor can open a project card, read its permitted detail, and follow external demo or article links.
4. Michael can create, preview, revoke, copy and email a curated invitation.
5. A recipient can open an invitation with minimal friction; personal admission and optional verified-email flow are tested.
6. Direct URLs, browser Back/Forward, mobile navigation, accessibility and server-side restrictions are tested.
7. A hiring manager can see polished material about Glass Tracker, Aim Visualizer and Michael's professional experience. Additional rooms/content may follow without delaying launch.
8. No visible errors or leaked content when a token is missing, invalid, expired or revoked.

## Constraints / scope guard

- One admin user; no general account registration or member-role system in 1.0.
- No full-blown CMS, bespoke page builder, social network or analytics suite.
- Keep existing gateway and shared template approach unless a specific requirement forces change.
- Prioritize demonstrable projects and professional credibility over breadth.
- Each feature should trace to a launch acceptance criterion, otherwise capture it in the backlog.
- Treat early January 2027 as an aspiration, not a committed release date or effort estimate.
