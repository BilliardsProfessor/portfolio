# Michael Glass | Portfolio

My portfolio brings together software projects, fiction and articles, billiards instruction, and professional experience. The gateway is working. The four rooms still use placeholder copy.

## Run locally

Run the site through a PHP-enabled web server (such as XAMPP). The site uses PHP, HTML, CSS, JavaScript, and inline SVG. No additional dependencies or build step are required.

With XAMPP, place the repository in `C:\xampp\htdocs\portfolio`, start Apache, and visit [localhost/portfolio](http://localhost/portfolio/).

## Explore the gateway

Hover over a door to preview the room without moving the other panels. Click, tap, or press Enter on a focused door to enter. Use the header icons to switch rooms. Select Michael Glass or Gateway, or press Escape, to return.

The panels share a static waveform that changes color at each door. Opposite corners are chamfered and square off as a room opens. On narrow portrait screens the panels stack vertically. The interface respects reduced motion preferences.

## Edit the site

- `index.php` contains the header, navigation, and gateway shell.
- `styles.css` controls the layout, typography, panel edges, and transitions.
- `script.js` defines room titles, colors, and icons in `rooms`. The `buildRoom` function renders the shared page layout and placeholder text.

If panel widths or gaps change, update the spacing in `waves` to keep the curves aligned across the desktop layout.
