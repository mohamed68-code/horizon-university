# Horizon University — Web Technology project

A six-page university website built with **HTML, CSS and JavaScript**, in English, written to match the Web Technology Project Evaluation sheet.

**Open it:** double-click `index.html`. There is no build step and no server. Everything except the map on the campus page works offline.

---

## 1. Folder structure

```
university-website/
├── index.html            Home
├── about.html            About the university
├── programs.html         Programs (comparison table)
├── admissions.html       Admissions (steps, dates, entry requirements, FAQ)
├── campus-life.html      Campus life (gallery, video, audio, map, lists)
├── contact.html          Contact and application form
├── css/
│   ├── base.css          Shared: colours, typography, header, nav, footer, buttons, tables
│   ├── home.css          One stylesheet per page
│   ├── about.css
│   ├── programs.css
│   ├── admissions.css
│   ├── campus-life.css
│   └── contact.css
├── js/
│   ├── site.js           Theme switch, mobile menu, footer year (every page)
│   └── contact.js        Form validation and confirmation (contact page only)
├── images/               Original SVG illustrations and the crest
├── media/                Campus tour clip (mp4 + webm), poster, ambient audio
└── README.md
```

---

## 2. How each point on the evaluation sheet is met

| # | Requirement | Where to look |
|---|---|---|
| 1 | At least 5 HTML pages, correct structure, organised folders | Six pages; every page has `<!DOCTYPE html>`, `<head>` with `charset`, `viewport`, `description`, `title`; files organised in `css/`, `js/`, `images/`, `media/` |
| 2 | Consistent navbar, working internal and external links | The same `<header>` and `<nav>` on all six pages, with `aria-current="page"` on the active link; internal links go to all six pages plus section anchors; external links open in a new tab (`w3.org`, `developer.mozilla.org`, Wikipedia, OpenStreetMap) |
| 3 | Headings h1–h6, paragraphs, text formatting, semantic tags | `about.html` uses h1 through h6 in order, plus `<strong>`, `<em>`, `<mark>`, `<small>`, `<sub>`, `<sup>`, `<del>`, `<ins>`, `<abbr>`, `<code>`, `<blockquote>`, `<cite>`; every page uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`/`<figcaption>` |
| 4 | Images with alt text, multimedia, lists | Images in the hero and the gallery, all with descriptive `alt`; `<video>` with poster and two sources, `<audio>`, and an `<iframe>` map on `campus-life.html`; custom-bullet `<ul>`, an `<ol>`, and nested lists on `campus-life.html` and `admissions.html` |
| 5 | Table with header row, colspan, rowspan, borders, hover, zebra rows | `programs.html`: `<thead>` with `<th>`, faculty cells with `rowspan`, a note row with `colspan`, borders and zebra shading in `css/programs.css`, hover highlight |
| 6 | Form with every input type, labels, required fields | `contact.html`: text, email, password, radio (3), checkbox (3), select, textarea, submit — each with a `<label for="…">`, and `required` on the mandatory ones |
| 7 | Element, class and id selectors, link states | `css/base.css` uses element selectors (`body`, `h1`, `a`, `table`), class selectors (`.card`, `.btn`, `.site-nav`) and an id selector (`#main [id]`); each page stylesheet adds id selectors of its own (`#hero`, `#programs-table`, `#apply-form` …); `:link`, `:visited`, `:hover`, `:active` are all defined |
| 8 | External CSS, colours and fonts, box model, Flexbox | All styling is in external files; a colour and font system built on CSS variables; visible margin, padding and border on cards, tables and the form; Flexbox drives the header, the hero, every card row, the footer and the form rows |
| 9 | JavaScript: validation, events, DOM changes | `js/contact.js` validates the form on submit, clears errors as the visitor types, updates a live character counter, and replaces the form with a confirmation panel built in the DOM. `js/site.js` adds a light/dark theme switch (remembered in `localStorage`) and a mobile menu |

---

## 3. JavaScript

Two small files, no libraries:

- **`js/site.js`** — runs in the `<head>` of every page. Applies the saved theme before the page paints (no flash), handles the sun/moon button, opens and closes the mobile menu, and writes the current year into the footer.
- **`js/contact.js`** — runs on `contact.html` only. Validates the form, shows one message per field, and swaps the form for a thank-you panel.

To hand in an HTML/CSS-only version, delete these two lines:

```html
<script src="js/site.js"></script>        <!-- in the <head> of each page -->
<script src="js/contact.js"></script>     <!-- at the end of contact.html -->
```

Everything else still works; the theme stays light and the form falls back to the browser's own validation.

---

## 4. Notes

- The university, its staff, programs, dates and figures are fictional. They are written to look like a real site for the project.
- The illustrations in `images/` are original SVG files drawn for this project, so there are no stock photos and nothing to license.
- The campus tour clip and the ambient audio in `media/` were generated for this demo.
- The map on `campus-life.html` is an embedded Google Maps iframe, so that one section needs an internet connection. Everything else works offline.
- Tested in Chrome at 1440 px and 390 px wide, in both themes.

---

**Team:** Nouredin Negm, Mohamed Reda, Mohamed Esam.
