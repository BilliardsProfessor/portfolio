# Michael Glass | Portfolio

A personal portfolio of software development, writing, billiards instruction, and professional experience. The four-room animated gateway works; room content is still mostly placeholder material.

## Project planning

The upcoming version 1.0 is a **MySQL-backed, owner-managed portfolio** with content cards/detail pages, a configurable public experience, curated admission invitations, and email delivery. These capabilities are **planned, not yet implemented**.

- [Agreed requirements and v1.0 acceptance criteria](docs/requirements.md)
- [Architecture notes and open decisions](docs/architecture.md)
- [Incremental roadmap and deferred ideas](docs/roadmap.md)
- [Initial project/content plan](docs/content-plan.md)

Primary goal: share a polished portfolio with hiring managers soon, without expanding the project into another months-long application build.

## Run the existing gateway locally

Run the site through a PHP-enabled web server such as XAMPP. The current gateway uses PHP, HTML, CSS, JavaScript and inline SVG; it does **not** yet need MySQL, dependencies, or a build step.

With XAMPP, place this repository in `C:\xampp\htdocs\portfolio`, start Apache, and visit [localhost/portfolio](http://localhost/portfolio/).

Hover over a door to preview a room without moving the other panels. Click, tap or press Enter on a focused door to enter. Use header icons to switch rooms. Select Michael Glass/Gateway or press Escape to return.

The panels share a static waveform that changes color at each door. Opposite corners are chamfered and square off as a room opens. On narrow portrait screens panels stack vertically; reduced-motion preferences are supported.

## Existing code map

- `index.php`: loads shared PHP templates.
- `shared/rooms.php`: room titles, colors and icons.
- `shared/templates/`: header, gateway, rooms, icons, waves and footer.
- `styles.css`: layout, typography, panel edges and transitions.
- `script.js`: interactions, history and transitions.
- `development/`: direct Development route and local content/style placeholders.

Development has a direct URL at `/portfolio/development/`. Other rooms currently use gateway hash URLs; browser Back/Forward restores the selected room. If panel widths or gaps change, update `shared/templates/wave.php` to keep the curves aligned.

## Security and deployment note

This is a **public GitHub repository**. Never commit SMTP credentials, database passwords, real admission tokens or private content. The `.gitignore` excludes typical local configuration, dependency and runtime directories. Hosting settings and email capabilities need verification before backend implementation.
