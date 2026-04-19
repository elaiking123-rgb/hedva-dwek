# Hedva Dwek — Style Guide

Source of truth: Claude Design export (`Hedva Dwek.html`).

---

## Colors

| Token           | Value                       | Usage                                           |
|-----------------|-----------------------------|-------------------------------------------------|
| `--bg`          | `#1A3D2B`                   | Main background, hero, collection, contact      |
| `--bg-raised`   | `#1E4530`                   | About section, product cards                    |
| `--bg-subtle`   | `#162f21`                   | Footer                                          |
| `--gold`        | `#C9A84C`                   | Primary accent — headings, CTAs, borders        |
| `--gold-light`  | `#E2C97E`                   | Hover states, price text                        |
| `--gold-dark`   | `#8B6914`                   | Gold gradient endpoint                          |
| `--cream`       | `#F5EDD8`                   | Body text on dark bg                            |
| `--border`      | `rgba(201,168,76,0.25)`     | Card borders, dividers                          |
| `--border-strong` | `rgba(201,168,76,0.55)`   | Hover card borders                              |
| `--border-hair` | `rgba(201,168,76,0.12)`     | Section dividers, subtle rules                  |
| `--text-muted`  | `rgba(245,237,216,0.55)`    | Secondary text, descriptions, captions          |

### Gold Gradient

```
linear-gradient(135deg, #C9A84C 0%, #E2C97E 40%, #C9A84C 70%, #8B6914 100%)
```

Used on: logo, monogram letters, hero title, footer brand name.

---

## Typography

| Variable         | Font                   | Role                                  |
|------------------|------------------------|---------------------------------------|
| `--font-serif`   | Cormorant Garamond     | Display headings, about heading, modal detail |
| `--font-sans`    | Raleway                | Nav, buttons, labels, prices, process numbers |
| `--font-hebrew`  | Frank Ruhl Libre       | All Hebrew text, product names, contact form, footer |

### Weights used
- `200` — process numbers
- `300` — body, labels, nav links, all Hebrew text
- `400` — Hebrew headings (titles), serif subheadings
- `600` — HD monogram SVG letters only

### Letter spacing
- Nav links: `0.3em`
- Section labels: `0.35em`
- Buttons: `0.35em`
- Hero title: `0.42em`
- Gold gradient titles: `0.42em`

---

## Sections

| Section    | Background   | Key elements                                    |
|------------|--------------|-------------------------------------------------|
| Nav        | `rgba(26,61,43,0.6)` → `rgba(26,61,43,0.96)` on scroll | Brand, links, Hebrew tagline |
| Hero       | `--bg`       | HD monogram SVG, gold-gradient title, tagline, 2 CTAs |
| Collection | `--bg`       | 3-col product grid, modal on click              |
| About      | `--bg-raised`| Hebrew intro text, 4-step process grid          |
| Contact    | `--bg`       | Hebrew form (RTL, borderless inputs), success state |
| Footer     | `--bg-subtle`| Brand name, Hebrew tagline, copyright           |

---

## Components

### Buttons

```css
.btn             /* base */
.btn--primary    /* gold fill, dark text */
.btn--ghost      /* transparent, gold border + text */
```

Padding: `14px 44px` · Font: Raleway 300 · Size: `10px` · Letter-spacing: `0.35em`

### Product Card

- Background: `--bg-raised`
- Border: `--border` → `--border-strong` on hover
- Image overlay: `rgba(14,30,20,0.28)` → lightens on hover
- Image scale: `1.0` → `1.06` on hover (700ms ease)
- Text direction: RTL

### HD Monogram SVG

Two overlapping letters — H (148px, gradient `hg`) and D (196px, gradient `hg2`).
D is taller than H; both use Cormorant Garamond 600.
viewBox: `0 0 310 230`, rendered at `220×220`.

---

## Spacing

Section padding: `120px 80px 100px` (desktop) → `80px 32px 60px` (≤900px) → `60px 20px 40px` (≤480px)

Nav height: `--nav-h: 76px`

---

## Animations

| Name      | Usage                                          |
|-----------|------------------------------------------------|
| `fadeUp`  | Hero elements on load (staggered 0.2s–0.8s)    |
| `float`   | Hero scroll hint (2.5s infinite)               |
| `reveal`  | IntersectionObserver scroll-triggered fade-up  |

Reveal: `opacity 0 → 1`, `translateY(28px → 0)`, 800ms ease.
Delay classes: `.reveal-d1` through `.reveal-d6` at 80ms increments.

---

## Responsive Breakpoints

| Breakpoint | Changes                                           |
|------------|---------------------------------------------------|
| `≤1100px`  | Collection grid 3→2 cols; process grid 4→2 cols   |
| `≤900px`   | Nav links hidden, hamburger shown; contact stacks |
| `≤768px`   | Collection grid →1 col; process →1 col; modal stacks |
| `≤480px`   | Tighter padding; reduced button padding           |

---

## Form (Contact)

- Direction: RTL, text-align: right
- Inputs: borderless except bottom border (`--border` → `--gold` on focus)
- Validation: blur + submit, with Hebrew error messages
- Success state: monogram icon + Hebrew thank-you text
- Fields: שמך (required), דוא"ל (required), טלפון (optional), החזון שלך (required, min 10 chars)
