# Delivery roadmap and scope fence

Goal: get a credible portfolio in front of hiring managers promptly. Keep the work in small vertical slices, verifying each slice locally in XAMPP before advancing. This is a **plan**, not a claim that these features are built.

## v1.0 sequence

1. **Foundation**: agree MySQL schema and deployment config; add migration(s), DB connection, basic entries read path. Verify existing gateway behavior remains intact.
2. **First Development slice**: create Glass Tracker and Aim Visualizer entries, derived cards, detail routes, ordered screenshots and external demos. Ensure clean mobile, direct-link and browser-history behavior.
3. **Owner admin**: secure sign-in; use a lightweight existing rich-text editor; edit, upload, preview and publish entries. Add professional profile.
4. **Public curation**: default public rooms/entries, visibility distinctions, server-side enforcement for direct routes and assets; ensure closed content leaves no trace.
5. **Admissions**: owner-generated personal/shareable invitations, greeting and start room, room highlight/availability, entry selection, revocation, visitor preview and low-friction admission.
6. **Mail and verification**: confirm GoDaddy SMTP/provider, implement Create & Send and Create & Copy Link, optional message, email verification and return sessions, failure handling.
7. **Launch checks**: access-control tests (including unauthenticated deep links and revoked tokens), accessibility and responsive smoke tests, hosting deployment, useful recruiting content and working outbound links.

## v1.1 / backlog

- Delegated invitations: permitted visitors can invite a colleague using the same or narrower access, with parentage/audit trail, rate limits and explicit opt-in. **Document now, implement after launch.**
- More elaborate entry-specific section permissions and visitor-group rules.
- Reusable admission presets; custom personalized layouts; visitor analytics.
- Browser/device-bound admission or stronger account-like controls.
- Advanced media management, revision history, publication workflow and page-layout tools.
- Portable multi-site portfolio platform or plugins.

## Prioritization rule

When an idea arises, ask: does it directly help a hiring manager quickly understand Michael's projects, credibility and professional story, or make sharing that story safely possible? If not, record it here and keep working on the current slice.

## First coding session

Start with a small DB-backed content read path. Before writing migrations, inspect current repo and hosting/runtime constraints. Preserve working gateway behavior. Make one focused commit, test locally, and iterate.
