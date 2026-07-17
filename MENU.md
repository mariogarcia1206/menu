# MENU.md — how this site is built

This file explains every file in this folder and, line by line, what each
part of the HTML does. Read this before trusting anything on the pages.

The site is "Plov house," a small restaurant site with three pages
(`index.html`, `drinks.html`, `reserve.html`), one shared stylesheet
(`style.css`), one shared script (`script.js`), and two photos (`plov.png`,
`icedtea.jpg`).

## Files in this folder

| File | What it is |
|---|---|
| `index.html` | Home page — the food menu. This is your original hand-typed page, kept intact, now wrapped with a shared header/nav/footer and linked to `style.css`/`script.js`. |
| `drinks.html` | Drinks menu page. Same treatment as `index.html`. |
| `reserve.html` | New page — a reservation form visitors fill out to request a table. |
| `style.css` | The one stylesheet all three pages share. No other CSS exists anywhere else. |
| `script.js` | The one script all three pages share — a few small visual effects, explained below. No other JavaScript exists anywhere else. |
| `plov.png` | Photo of the plov dish, shown on `index.html`. |
| `icedtea.jpg` | Photo of tea, shown on `drinks.html`. It replaces the old `unsplash.com` hotlinked image so the page no longer depends on an outside website to display a photo. |
| `MENU.md` | This file. |

Every page links `style.css` and `script.js` in the same way (a `<link>` in
`<head>`, a `<script defer>` right before `</body>`), and every page loads
`plov.png`/`icedtea.jpg` from this same folder — nothing is fetched from
the internet.

---

## index.html — Home page

```html
<!DOCTYPE html>
<html lang="en">
```
Declares this as an HTML5 document. Your original file had `<html>` typed
twice in a row (a typo) with no `<!DOCTYPE html>` — that's fixed here.
`lang="en"` tells screen readers/browsers the page is in English.

```html
<head>
  <meta charset="UTF-8">
  <title>Plov house</title>
  <link rel="stylesheet" href="style.css">
</head>
```
- `<meta charset="UTF-8">` — added so special characters (accents, etc.)
  always render correctly. It was missing before.
- `<title>Plov house</title>` — your original title, unchanged. This is
  the text shown in the browser tab.
- `<link rel="stylesheet" href="style.css">` — new. Pulls in the shared
  design.

```html
<header>
  <h1>Plov house</h1>
  <nav>
    <a href="index.html">Menu</a>
    <a href="drinks.html">Drinks</a>
    <a href="reserve.html">Reserve a Table</a>
  </nav>
</header>
```
New. Your `<h1>Plov house</h1>` moved here so it appears at the top of
every page. `<nav>` is a set of three plain links to the three pages —
this is the site's only navigation, and it's the same block on all three
pages so it always looks/works the same.

```html
<main>
  <h2>Food</h2>
```
New wrapper (`<main>`) marking "this is the real page content," plus a
`<h2>Food</h2>` heading introducing the menu section.

```html
  <div class="dish reveal">
    <p>Plov - rice, carrots, lamb. $12</p>
    <img class="dish-photo" src="plov.png" alt="Plov, rice with carrots and lamb">
  </div>
```
Your original sentence, byte-for-byte: `Plov - rice, carrots, lamb. $12`.
What changed around it:
- It's wrapped in `<div class="dish">` so `style.css` can put a divider
  line under each dish.
- The image tag lost its old inline `style="max-width: 300px; width: 100%;"`
  in favor of `class="dish-photo"` — same visual sizing, defined once in
  `style.css` instead of repeated on every image. An `alt` description was
  also added (screen readers and broken-image fallback text).
- The extra class `reveal` is what `script.js` fades/slides into view on
  page load — see the **script.js** section below.

```html
  <div class="dish reveal">
    <p>Lagman - hand-pulled noodles. $15</p>
  </div>
</main>
```
Same treatment for your second dish — text unchanged, just wrapped in a
`div.dish.reveal`. `</main>` closes the content area.

```html
<footer>
  <p>Plov house</p>
</footer>

<script src="script.js" defer></script>
```
The footer is a small block repeated on all three pages. The `<script>`
tag loads the shared effects file; `defer` tells the browser to run it
only after the page's HTML has finished parsing, and it's placed right
before `</body>` so it never blocks the page from displaying.

The old `<a href="drinks.html">Drinks</a>` link at the bottom of your
original page was folded into the new top `<nav>` (it's the "Drinks" link
there) instead of appearing twice.

---

## drinks.html — Drinks page

Structurally identical to `index.html` (same `<head>`, same `<header>`/`<nav>`,
same `<footer>`) so I won't repeat that explanation. What's specific to this
page:

```html
<title>Plov house - Drinks</title>
```
Unchanged from your original.

```html
<h2>Drinks</h2>

<div class="dish reveal">
  <p>Green tea - $2</p>
  <img class="dish-photo" src="icedtea.jpg" alt="Tea served in a glass">
</div>

<div class="dish reveal">
  <p>Compote - $3</p>
</div>
```
Your two drink lines — `Green tea - $2` and `Compote - $3` — unchanged,
each now carrying the same `reveal` class described in the `index.html`
section above.

The one real change: the photo under "Green tea" used to be
`<img src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600">`,
an image pulled from an external website every time the page loads. It now
points at `icedtea.jpg`, the photo already sitting in this folder, so the
page works fully offline and doesn't depend on Unsplash staying up.

The old `<a href="index.html">Back to menu</a>` link is likewise now just
the "Menu" link in the shared `<nav>`.

---

## reserve.html — Reserve a Table (new page)

```html
<h2>Reserve a Table</h2>

<form class="reserve-form reveal" action="mailto:reservations@plovhouse.example"
      method="post" enctype="text/plain">
```
The reservation form. `action="mailto:reservations@plovhouse.example"` is
a **placeholder address** — replace it with the restaurant's real inbox.
Because this is a plain-HTML site with no server, a `mailto:` form is the
simplest way to "submit" it: submitting the form opens the visitor's own
email app with the fields already filled in as the message body, and they
hit send from there. `enctype="text/plain"` keeps that body readable
instead of URL-encoded. Trade-off worth knowing: this only works if the
visitor has an email app configured on their device; a real deployment
would swap this `action` for a form backend (e.g. Netlify Forms,
Formspree) — that's the only part of this page meant to be temporary.

The `reveal` class on the `<form>` fades/slides it into view on page
load, same as the dishes — see the **script.js** section below.

```html
<label for="name">Name
  <input type="text" id="name" name="Name" required>
</label>
```
Every field follows this same pattern: a `<label>` (so clicking the text
focuses the input, and screen readers announce it correctly) wrapping an
`<input>`. `required` makes the browser block submission if it's empty —
this is native HTML5 validation, not JavaScript.

The fields, in order:
- **Name** — `type="text"`, required.
- **Email** — `type="email"`, required. The browser checks it looks like
  an email address (has an `@`, etc.) with no JS needed.
- **Phone** — `type="tel"`, optional (no `required`), since not everyone
  wants to leave a phone number.
- **Date** — `type="date"`, required. Renders a native date picker.
- **Time** — `type="time"`, required. Renders a native time picker.
- **Guests** — `type="number"`, `min="1"` `max="12"`, defaults to `value="2"`,
  required. The browser enforces the 1–12 range without JS.
- **Special requests** — `<textarea>`, optional, for allergies/occasions/etc.

```html
<button type="submit">Send Reservation Request</button>
```
Submits the form. `type="submit"` is what makes clicking it trigger the
`mailto:` action above.

---

## style.css — the one stylesheet

Loaded by all three pages via `<link rel="stylesheet" href="style.css">`.
Sections, top to bottom:

- **Base / reset-ish** — sets the page font (a serif, `Georgia`), text
  color, and background color on `<body>`, and centers page content in a
  `<main>` column capped at `700px` wide so lines of text don't stretch
  edge-to-edge on a wide screen.
- **Site header / nav** — styles the dark-red `<header>` bar, the
  restaurant name inside it, and the `<nav>` links (white text, spaced
  out, bold). `nav a.active` (underlined, slightly faded) is the style
  `script.js` applies to whichever link matches the page currently open.
- **Menu items** — styles `.dish` (a divider line under each food/drink
  entry), `.price` (bold red-brown text — currently unused since prices
  stayed inline in your original sentences, but available if you later
  split price into its own `<span class="price">`), and `.dish-photo`
  (caps photo width at `300px`, full width on narrow screens, rounded
  corners, a small hover zoom via `transform: scale(1.03)`) — this
  replaces the inline `style="..."` that used to be on each `<img>`.
  `.dish-photo.enlarged` is a second state for the same image: fixed to
  the center of the screen, scaled up to fill most of the viewport, with
  a full-screen dark backdrop (`box-shadow: 0 0 0 100vmax rgba(...)`)
  behind it. `script.js` toggles this class on click.
- **Reservation form** — lays the form out as a vertical stack
  (`.reserve-form`), styles each label/input/textarea, and styles the
  submit `<button>` (dark-red background, lightens on hover).
- **Footer** — small, muted, centered text at the bottom of every page.
- **`.reveal` / `.reveal.in`** — the fade-in effect. `.reveal` starts an
  element invisible and shifted down 12px; `.reveal.in` (added by
  `script.js`) transitions it to fully visible in its normal position over
  half a second. Plain CSS does the animating — JS only adds/removes the
  class.

Nothing in this file is page-specific — the same rules apply everywhere,
which is why all three pages look consistent.

---

## script.js — the shared effects file

Loaded by all three pages via `<script src="script.js" defer></script>`,
placed just before `</body>`. Everything runs inside one
`DOMContentLoaded` listener, so it waits for the page to finish loading
before touching anything. Three effects, in the order they appear in the
file (this is the complete script — nothing else is in it):

```js
const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(link => {
  if (link.getAttribute('href') === here) {
    link.classList.add('active');
  }
});
```
**Active nav link.** `location.pathname` is the current page's file path
(e.g. `/menu/drinks.html`); `.split('/').pop()` takes just the filename
(`drinks.html`). The code then checks each link in the shared `<nav>` and
adds the `active` class (styled in `style.css`) to whichever one points at
the page you're actually on, so the nav shows you where you are.

```js
const items = document.querySelectorAll('.reveal');
items.forEach((item, i) => {
  setTimeout(() => item.classList.add('in'), i * 120);
});
```
**Staggered fade-in.** Finds every element marked `.reveal` (each dish,
and the reservation form) and adds the `.in` class to them one at a time,
120 milliseconds apart, using `setTimeout`. Combined with the `.reveal`/
`.reveal.in` CSS transition, this is what makes menu items appear to
settle into place instead of just popping in all at once.

```js
document.querySelectorAll('.dish-photo').forEach(photo => {
  photo.addEventListener('click', () => {
    photo.classList.toggle('enlarged');
  });
});
```
**Click-to-enlarge photos.** Adds a click listener to every `.dish-photo`
image. Clicking one toggles the `.enlarged` class (styled in `style.css`)
on and off — click once to see the photo full-size with a dark backdrop,
click again (or click the enlarged photo itself) to shrink it back down.

No other JavaScript exists anywhere on the site — no analytics, no
trackers, no audio, nothing that runs before the page has loaded.
