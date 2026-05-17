# Monique Shop · Scenting Jamaica

Authentic Bath & Body Works and More. Island-wide delivery in Jamaica.

## Stack

- **HTML5**: Semantic structure and ARIA accessibility.
- **CSS3**: Custom styles with CSS variables, mobile-first design.
- **JavaScript**: Vanilla JS for dynamic rendering, filtering, and animations.
- **Security**: Hardened with strict Content Security Policy and HTTP security headers.

## How to Run

Simply open `index.html` in any modern web browser. No npm, no build step, no server required for local viewing.

## Security Features

- Strict Content Security Policy (CSP).
- Rate-limited category filtering (debounce).
- Secure DOM manipulation (no innerHTML with dynamic data).
- Mandatory HTTP security headers included in `<meta>` tags and deployment configs (`_headers`, `vercel.json`).

## Structure

- `index.html`: The main entry point.
- `css/style.css`: All visual styles.
- `js/app.js`: Product data and application logic.
- `_headers`: Netlify-specific security header configuration.
- `vercel.json`: Vercel-specific security header configuration.
