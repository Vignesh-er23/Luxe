# LUXE — Creative Dark E-Commerce Product Gallery

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES5-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Domain](https://img.shields.io/badge/Domain-Frontend%20Web%20Development-7C3AED?style=for-the-badge)
![Company](https://img.shields.io/badge/Company-CodTech%20IT%20Solutions-D4A853?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Completed-10B981?style=for-the-badge)

*A bold, zero-dependency dark-themed e-commerce product gallery — built with pure HTML, CSS, and JavaScript.*

---

## Intern Details

| Field               | Details                                                                 |
|---------------------|-------------------------------------------------------------------------|
| **Intern ID**       | `CITS3314`                                                              |
| **Full Name**       | `VIGNESH E R`                                                           |
| **Company**         | `CodTech IT Solutions`                                                  |
| **Domain**          | `Frontend Web Development`                                              |
| **No. of Weeks**    | `4 Weeks`                                                               |
| **Submission Date** | `30 / 06 / 2026`                                                        |
| **Project Name**    | `LUXE — Creative Dark E-Commerce Product Gallery`                       |
| **Project Scope**   | Design and develop a fully responsive, cross-browser compatible, dark-themed e-commerce product gallery using HTML5, CSS3, and vanilla JavaScript (ES5) — featuring 3D card flip interactions, live REST API integration, real-time search and filtering, shopping cart management, localStorage-backed favourites, skeleton loading, toast notifications, and full ARIA accessibility support. No frameworks, no build tools, no dependencies. |

---

## Table of Contents

1. [Intern Details](#intern-details)
2. [Project Overview](#project-overview)
3. [Project Scope](#project-scope)
4. [Project Structure](#project-structure)
5. [Getting Started](#getting-started)
6. [Design System](#design-system--luxe-noir)
7. [Features](#features)
8. [System Workflow](#system-workflow)
   - 8.1 [High-Level Architecture](#81-high-level-architecture)
   - 8.2 [Application Workflow Step by Step](#82-application-workflow--step-by-step)
   - 8.3 [Product Card Flip State Machine](#83-product-card-flip-state-machine)
   - 8.4 [Cart Management Workflow](#84-cart-management-workflow)
9. [Data Flow Diagram](#data-flow-diagram)
   - 9.1 [Level 0 Context Diagram](#91-level-0--context-diagram)
   - 9.2 [Level 1 Main Process Decomposition](#92-level-1--main-process-decomposition)
   - 9.3 [Level 2 Filter Process Decomposition](#93-level-2--filter-process-decomposition)
10. [Responsive Layout](#responsive-layout)
11. [Screenshots](#screenshots)
12. [Browser and Device Compatibility](#browser-and-device-compatibility)
13. [Compatibility Fixes Applied](#compatibility-fixes-applied)
14. [Favicon Setup](#favicon-setup)
15. [Module Overview](#module-overview)
16. [Customisation](#customisation)
17. [Known Limitations](#known-limitations)
18. [License](#license)

---

## Project Overview

**LUXE** is a creative dark-themed e-commerce product gallery developed as a **4-week frontend internship project** at **CodTech IT Solutions**. It demonstrates a modern, visually sophisticated shopping interface using only native web technologies — **HTML5, CSS3, and ES5-compliant JavaScript** — with no frameworks, libraries, or build tools required.

Products are fetched live from the [Fake Store API](https://fakestoreapi.com/) and presented using the **LUXE NOIR** design system — deep obsidian background (`#0A0A0F`), violet primary accent (`#7C3AED`), and gold highlights (`#D4A853`).

| Property          | Value                                        |
|-------------------|----------------------------------------------|
| **Project Type**  | Frontend Web Application                     |
| **Domain**        | Frontend Web Development / E-Commerce UI     |
| **Technologies**  | HTML5, CSS3, JavaScript (ES5)                |
| **API Used**      | Fake Store API (`fakestoreapi.com`)          |
| **Fonts**         | Syne 800 (display) + DM Sans 300-600 (body)  |
| **Total Files**   | 7 files (~65 KB combined)                    |
| **Submitted To**  | CodTech IT Solutions                         |
| **Submitted On**  | 30 / 06 / 2026                               |

---

## Project Scope

### In Scope

| Area                      | Details                                                                               |
|---------------------------|---------------------------------------------------------------------------------------|
| **UI / UX Design**        | Custom LUXE NOIR dark design system — colour tokens, typography, spacing, shadows     |
| **Page Layout**           | Full-viewport hero, sticky glassmorphism navbar, responsive product grid, cart sidebar|
| **API Integration**       | Live product fetch from Fake Store API via `fetch()` and `.then()` Promise chains     |
| **3D Card Interaction**   | CSS `transform-style: preserve-3d` flip — front (info) to back (Add to Cart)         |
| **Product Discovery**     | Real-time search by name, dynamic category filter, sort by price and name             |
| **Shopping Cart**         | Add product, increase/decrease quantity, remove item, live running total              |
| **Favourites System**     | Heart toggle — persisted in `localStorage` with Safari private-mode fallback          |
| **Loading Experience**    | 12 shimmer skeleton cards while API fetch is in progress                              |
| **Toast Notifications**   | Pill-shaped confirmation toast on every Add to Cart action                            |
| **Responsive Design**     | CSS Grid: 4 columns (desktop) to 3 (tablet) to 2 (small) to 1 (mobile)               |
| **Cross-Browser Compat.** | 40+ vendor prefix fixes — IE11, Safari 12+, Firefox 75+, Chrome 60+                  |
| **Accessibility (ARIA)**  | `role`, `aria-label`, `aria-pressed`, `aria-live`, `aria-modal`, keyboard nav        |
| **Favicon**               | SVG (universal) + ICO (legacy) + Apple Touch Icon (iOS 180x180)                       |
| **Performance**           | `loading="lazy"` images, passive scroll listeners, `will-change` GPU hint            |

### Out of Scope

- Backend server or database
- User authentication / login
- Real payment gateway integration
- Server-side rendering
- Admin product management panel

---

## Project Structure

```
ecommerce-gallery/
|
+-- index.html            ->  Semantic page structure, ARIA markup, all meta tags
+-- style.css             ->  LUXE NOIR dark theme, 3D flip, all vendor prefixes
+-- script.js             ->  ES5 app logic: fetch, filter, cart, favourites, toast
|
+-- favicon.svg           ->  Universal SVG favicon (Chrome, Firefox, Edge, Safari 12+)
+-- favicon.ico           ->  Legacy ICO fallback (IE 11, old Safari) — 16/32/48 px
+-- apple-touch-icon.png  ->  iOS Safari home screen icon — 180 x 180 px
|
+-- README.md             ->  This file
```

| File                   | Size    | Purpose                                                  |
|------------------------|---------|----------------------------------------------------------|
| `index.html`           | 5.4 KB  | Semantic HTML5 structure with ARIA, meta tags, favicons  |
| `style.css`            | 32 KB   | 1225 lines: LUXE NOIR design, 3D flip, all prefixes      |
| `script.js`            | 15 KB   | 389 lines: ES5 fetch, filter, cart, favourites, toast    |
| `favicon.svg`          | 755 B   | Vector favicon: violet rounded square, white L, gold dot |
| `favicon.ico`          | 193 B   | ICO fallback: 16px/32px/48px for IE and legacy browsers  |
| `apple-touch-icon.png` | 1.1 KB  | 180x180 PNG for iOS Safari home screen                   |
| `README.md`            | 35 KB   | Full project and internship documentation                |

---

## Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Edge, or Safari)
- Active internet connection (to load products from API and Google Fonts)
- No Node.js, npm, or build tools required

### Running the Project

```bash
# Step 1 — Download all 7 files into a single folder
# Step 2 — Open index.html in your browser
# Step 3 — Products load automatically from fakestoreapi.com
```

No `npm install`, no server, no configuration needed.

> **IE 11 users only:** Add this polyfill before `<script src="script.js">` in `index.html`:
> ```html
> <script src="https://cdn.jsdelivr.net/npm/whatwg-fetch/fetch.min.js"></script>
> ```

---

## Design System — LUXE NOIR

### Colour Palette

| Token      | Hex       | Role                                      |
|------------|-----------|-------------------------------------------|
| Obsidian   | `#0A0A0F` | Page background                           |
| Surface    | `#13131A` | Card and sidebar background               |
| Surface 2  | `#1A1A26` | Input and button backgrounds              |
| Violet     | `#7C3AED` | Primary — CTAs, active states, glow       |
| Violet Lg  | `#9D5CF5` | Hover / lighter primary                   |
| Gold       | `#D4A853` | Accent — badge, stars, eyebrow line       |
| Off-white  | `#F0EDE6` | Primary text                              |
| Muted      | `#6B6B80` | Secondary text, placeholders              |
| Green      | `#10B981` | Success — Added button confirmed state    |
| Red        | `#F43F5E` | Danger — remove item, close button hover  |

### Typography

| Font      | Weights  | Usage                                                 |
|-----------|----------|-------------------------------------------------------|
| `Syne`    | 700, 800 | Brand name, section headings, price displays          |
| `DM Sans` | 300-600  | Body text, UI labels, buttons, product names, inputs  |

### Signature Feature

Product cards **flip 180 degrees in 3D on hover** — revealing the price, full title, star rating, and Add to Cart button on a violet gradient back face. Built with CSS `transform-style: preserve-3d` — zero JavaScript for the animation.

---

## Features

| Feature                | Description                                                    | Implementation                                          |
|------------------------|----------------------------------------------------------------|---------------------------------------------------------|
| **3D Flip Cards**      | Cards rotate 180 degrees on hover revealing CTA back face      | CSS `transform-style: preserve-3d` + `@media (hover)`  |
| **Real-Time Search**   | Filters products by name on every keystroke                    | `input` + `keyup` event listeners                       |
| **Category Filter**    | Dynamic filter buttons built from live API data                | `buildCategoryButtons()` from API response              |
| **Sort Options**       | Price low/high and Name A-Z sorting                            | `Array.sort()` with comparator functions                |
| **Shopping Cart**      | Add, remove, quantity controls, live total                     | `cart[]` state array + `renderCartItems()`              |
| **Favourites**         | Heart toggle persisted in `localStorage`                       | `toggleFav()` + `try/catch` localStorage wrapper        |
| **Skeleton Loader**    | 12 shimmer placeholders while API loads                        | `@keyframes shimmer` animation                          |
| **Toast Notification** | Pill notification on every Add to Cart                         | `showToast()` + `clearTimeout` anti-stack               |
| **Glassmorphism Nav**  | Sticky bar with `backdrop-filter` blur                         | `backdrop-filter: blur(20px)` + scroll listener         |
| **Animated Hero**      | Full viewport with orbs, grid texture, scroll line             | CSS `radial-gradient` + `repeating-linear-gradient`     |

---

## System Workflow

> Full styled PNG diagrams for all workflows are available as individual files in the `diagrams/flowcharts/` folder and embedded in the Word documentation (Section 6).
>
> | File | Diagram |
> |------|---------|
> | `fig1_system_architecture.png` | Figure 6.1 — System Architecture Diagram |
> | `fig2_application_workflow.png` | Figure 6.2 — Application Workflow Step by Step |
> | `fig3_card_flip_state_machine.png` | Figure 6.3 — Product Card Flip State Machine |
> | `fig4_cart_management_workflow.png` | Figure 6.4 — Cart Management Workflow |

### 8.1 High-Level Architecture

```
+------------------------------------------------------------------+
|                        USER BROWSER                              |
|                                                                  |
|   +------------+   +-------------+   +----------------------+   |
|   | index.html |   |  style.css  |   |     script.js        |   |
|   | (Structure)|   |(Presentation|   | (Application Logic)  |   |
|   +------------+   +-------------+   +-----------+----------+   |
|                                                   |              |
|                        +-------------------------------+         |
|             +----------v-------------------------------v-----+   |
|             |              STATE MANAGER                    |   |
|             |  allProducts[] | cart[] | favorites[]        |   |
|             |  activeCategory | searchQuery | sortOption   |   |
|             +--------+----------------------------+--------+   |
|                      |                            |             |
|             +--------v----------+   +-------------v----------+  |
|             |   DOM RENDERER    |   |   localStorage API     |  |
|             |  (Grid + Cart)    |   |  (Favourites only)     |  |
|             +-------------------+   +------------------------+  |
+-------------------------------+----------------------------------+
                                |  fetch()
                   +------------v---------------+
                   |     FAKE STORE API          |
                   |  fakestoreapi.com/products  |
                   |  20 Products, 4 Categories  |
                   +-----------------------------+
```

---

### 8.2 Application Workflow — Step by Step

```
+------------------------------------+
|  STEP 1: Page Load                 |
|  Browser loads index.html          |
|  Parses HTML, runs script.js       |
+------------------+-----------------+
                   |
                   v
+------------------------------------+
|  STEP 2: API Fetch                 |
|  showSkeletons(12) shown           |
|  fetch(API URL) GET products       |
+------------------+-----------------+
                   |
                   v
+------------------------------------+
|  STEP 3: Render Products           |
|  buildCategoryButtons()            |
|  renderProducts() — 3D flip cards  |
+------------------+-----------------+
                   |
                   v
+--------------------------------------------+
|  STEP 4: User Interactions (Event-Driven)  |
|  Search Input  ->  applyFilters()          |
|  Category Btn  ->  applyFilters()          |
|  Sort Select   ->  applyFilters()          |
|  Hover Card    ->  CSS 3D flip (no JS)     |
|  [+] Quick Add ->  addToCart() + toast     |
|  Add to Cart   ->  addToCart() + toast     |
|  Heart Toggle  ->  toggleFav() + storage   |
|  Cart Button   ->  openCart()              |
|  Escape Key    ->  closeCart()             |
+--------------------------------------------+
```

---

### 8.3 Product Card Flip State Machine

```
DESKTOP (Hover Device)               MOBILE (Touch Device)
+---------------------------+         +---------------------------+
|  Card FRONT Visible       |         |  Card FRONT Visible       |
|  - Product image          |         |  - Product image          |
|  - Name & category        |         |  - Name & Price           |
|  - Price + [+] button     |         |  - [+] Quick Add          |
+----------+----------------+         +----------+----------------+
           |                                     |
      mouse hover                           tap card
           |                                     |
           v                                     v
  CSS rotateY(180deg)           JS style.transform = rotateY(180deg)
           |                                     |
           v                                     v
+---------------------------+         +---------------------------+
|  Card BACK Visible        |         |  Card BACK Visible        |
|  - Large price (Syne 800) |         |  - Large price            |
|  - Full product title     |         |  - Full title             |
|  - Star rating            |         |  - [Add to Cart]          |
|  - [Add to Cart] button   |         +----------+----------------+
+----------+----------------+                    |
           |                               tap card again
      mouse leave                               |
           |                                     v
  CSS rotateY(0deg)            JS style.transform = '' (flip back)
           |
           v
  Card FRONT visible again
```

---

### 8.4 Cart Management Workflow

```
User clicks [Add to Cart] or [+]
              |
              v
   +----------------------+
   |  findItem(id)        |
   |  Is item in cart[]?  |
   +----+----------+------+
        |          |
       YES         NO
        |          |
        v          v
   item.qty++   cart.push({ id, title,
                price, image, quantity:1 })
        |          |
        +----+-----+
             |
             v
   updateCartCount()  ->  navbar badge updated
   showToast()        ->  confirmation pill shown
             |
             v
   User opens cart sidebar
             |
             v
   renderCartItems()  ->  sidebar rebuilt from cart[]
             |
        +----+-----+
        |          |
      [+/-]     [Trash]
        |          |
   changeQty()  removeFromCart()
   qty <= 0        filter cart[]
      -> remove    update total
   else update
   total
```

---

## Data Flow Diagram

> Full styled PNG diagrams for all DFDs are in `diagrams/flowcharts/` and embedded in the Word documentation (Section 7).
>
> | File | Diagram |
> |------|---------|
> | `fig5_dfd_level0_context.png` | Figure 7.1 — Level 0 DFD Context Diagram |
> | `fig6_dfd_level1_processes.png` | Figure 7.2 — Level 1 DFD Main Process Decomposition |
> | `fig7_dfd_level2_filter.png` | Figure 7.3 — Level 2 DFD Filter and Sort Process |

### 9.1 Level 0 — Context Diagram

```
                                          +-------------+
+--------+  Browse/Search/Filter/Cart     |             |
|        |-------------------------------->             |
|  USER  |                                | LUXE SYSTEM |
|        |<-- Products / Cart / Toasts ---             |
+--------+                                +------+------+
                                                 |
                                    GET /products|
                                          +------v------+
                                          | FAKE STORE  |
                                          |     API     |
                                          | JSON Array  |
                                          +-------------+
```

---

### 9.2 Level 1 — Main Process Decomposition

```
USER            LUXE PROCESSES                      STORAGE
 |                                                      |
 |-- page load -->[ P1: FETCH & INIT ]<-- GET ---------|-- API
 |                       |                             |
 |                 allProducts[]                        |
 |                       v                             |
 |-- search ------->[ P2: FILTER & SORT ]               |
 |-- category ---->        |                            |
 |-- sort -------->   filtered[]                        |
 |                       v                             |
 |<-- card grid ----[ P3: RENDER UI ]                   |
 |                       |                             |
 |-- add to cart -->[ P4: CART MANAGER ]                |
 |-- qty change -->      cart[]                         |
 |<-- cart UI -------     |                             |
 |<-- toast ----------    |                             |
 |                        |                             |
 |-- heart click -->[ P5: FAVOURITES ] --> localStorage |
 |<-- heart state <-    favorites[]  <-- localStorage   |
```

---

### 9.3 Level 2 — Filter Process Decomposition

```
  Input: allProducts[]
         |
         v
  +------------------------------------------+
  |  P2.1: CATEGORY FILTER                   |
  |  if activeCategory !== 'all':            |
  |    filter where category === active      |
  +------------------------------------------+
         |
         v
  +------------------------------------------+
  |  P2.2: SEARCH FILTER                     |
  |  if searchQuery.trim() !== '':           |
  |    filter where title.indexOf(q) !== -1  |
  +------------------------------------------+
         |
         v
  +------------------------------------------+
  |  P2.3: SORT                              |
  |  price-asc:  sort by a.price - b.price   |
  |  price-desc: sort by b.price - a.price   |
  |  name-asc:   sort by localeCompare       |
  +------------------------------------------+
         |
         v
  Output: filtered[]  ->  renderProducts(filtered)
```

---

## Responsive Layout

| Screen Width       | Columns | CSS Declaration                         |
|--------------------|---------|------------------------------------------|
| 1200px and above   | 4       | `grid-template-columns: repeat(4, 1fr)` |
| 820px - 1200px     | 3       | `grid-template-columns: repeat(3, 1fr)` |
| 520px - 820px      | 2       | `grid-template-columns: repeat(2, 1fr)` |
| Below 520px        | 1       | `grid-template-columns: 1fr`            |

Additional behaviours:
- Navbar category buttons hidden below 820px
- Controls bar stacks vertically below 520px
- Search input and sort dropdown expand to full width on mobile
- Cart sidebar `max-width: 96vw`

---

## Screenshots

> Styled PNG placeholder files for all 11 screens are in `diagrams/screenshots/` and embedded in the Word documentation (Section 12). Replace each file with a real browser screenshot after opening `index.html`.

| No. | File                         | Screen                             | Key Elements                                                      |
|-----|------------------------------|------------------------------------|-------------------------------------------------------------------|
| 1   | `ss01_hero_landing.png`      | Hero Landing Section               | LUXE NOIR heading, diagonal grid, glowing orbs, CTA button        |
| 2   | `ss02_product_grid_desktop.png` | Product Grid Desktop 4 Columns  | Navbar, category filters, search, sort, 4-column grid             |
| 3   | `ss03_skeleton_loader.png`   | Skeleton Shimmer Loader            | 12 shimmer cards animating while API fetch is in progress          |
| 4   | `ss04_card_front_face.png`   | Product Card Front Face            | Image, category label, name, gold stars, Syne price, [+] button   |
| 5   | `ss05_card_back_flip.png`    | Product Card Back Face (3D Flip)   | Large price, full title, rating, Add to Cart on violet gradient    |
| 6   | `ss06_search_filter_active.png` | Search and Category Filter      | Search input + active violet category button + filtered grid       |
| 7   | `ss07_cart_with_items.png`   | Cart Sidebar With Items            | Thumbnails, qty controls, trash, running total, Checkout CTA       |
| 8   | `ss08_cart_empty_state.png`  | Cart Sidebar Empty State           | SVG bag icon, "Your cart is empty", "Add something you love"       |
| 9   | `ss09_toast_notification.png`| Toast Notification                 | Bottom-centre pill: checkmark + truncated product name             |
| 10  | `ss10_mobile_view.png`       | Mobile View Single Column          | Stacked controls, full-width inputs, single-column grid            |
| 11  | `ss11_favourites_active.png` | Favourites Active on Cards         | Red filled hearts on favourited items, persisted in localStorage   |

---

## Browser and Device Compatibility

### Desktop Browsers

| Browser          | Version | 3D Flip     | Cart | Favourites | Status                                              |
|------------------|---------|-------------|------|------------|-----------------------------------------------------|
| Chrome           | 60+     | Full        | Pass | Pass       | Full                                                |
| Firefox          | 75+     | Full        | Pass | Pass       | Full                                                |
| Edge (Chromium)  | 80+     | Full        | Pass | Pass       | Full                                                |
| Edge (Legacy)    | 18      | Full        | Pass | Pass       | Full                                                |
| Safari (macOS)   | 12+     | Full        | Pass | Pass       | Full                                                |
| Opera            | 50+     | Full        | Pass | Pass       | Full                                                |
| IE 11            | 11      | Flat card   | Pass | Pass       | Partial — fetch polyfill required                   |

> IE 11: `fetch()` not natively supported — add `whatwg-fetch` polyfill. 3D flip degrades to flat static card with no broken layout.

### Mobile Browsers

| Browser               | Version | Flip (Tap) | Cart | Favourites | Status |
|-----------------------|---------|------------|------|------------|--------|
| Chrome (Android)      | 80+     | Tap flip   | Pass | Pass       | Full   |
| Safari (iOS)          | 12+     | Tap flip   | Pass | Pass       | Full   |
| Firefox (Android)     | 75+     | Tap flip   | Pass | Pass       | Full   |
| Samsung Internet      | 8+      | Tap flip   | Pass | Pass       | Full   |
| UC Browser            | Latest  | Tap flip   | Pass | Pass       | Full   |

---

## Compatibility Fixes Applied

### HTML — 7 Fixes
- `X-UA-Compatible IE=edge` — forces IE to use its latest rendering engine
- `theme-color` meta — Android Chrome toolbar matches brand violet
- Open Graph `og:title` + `og:description` — social sharing previews
- `apple-touch-icon` — iOS Safari home screen icon
- `rel="preconnect"` on Google Fonts — reduces font load time
- `loading="lazy"` on all images — defers off-screen loading
- Full ARIA: `role`, `aria-label`, `aria-pressed`, `aria-live`, `aria-modal`, `aria-hidden`

### CSS — 22 Fixes
- All flexbox properties prefixed: `-webkit-box`, `-ms-flexbox`, alignment and direction prefixes
- `position: sticky` prefixed with `-webkit-sticky`
- `inset: 0` replaced with `top/right/bottom/left: 0`
- `clamp()` has static `px` fallback for IE11
- `gap` has `> * + *` margin fallbacks for Safari < 14
- All `transition`, `transform`, `animation` prefixed with `-webkit-`
- All `@keyframes` duplicated as `@-webkit-keyframes`
- Gradients prefixed with `-webkit-`
- 3D flip prefixed: `-webkit-transform-style`, `-webkit-backface-visibility`, `-webkit-perspective`
- `object-fit` prefixed: `-o-object-fit`
- `-webkit-appearance: none` on all inputs and selects
- `-webkit-overflow-scrolling: touch` on cart — iOS momentum scrolling
- `will-change: transform` on cart sidebar
- `height: 100dvh` with `100vh` fallback
- `@media (hover: hover)` — hover effects skip touch devices
- `@media (prefers-reduced-motion: reduce)` — all animations disabled
- `@media print` — white background, simplified layout

### JavaScript — 14 Fixes
- Full **ES5**: `var`, named `function()`, string concatenation only
- `Array.find()` replaced with manual loop
- `new Set()` replaced with seen-object deduplication
- `String.includes()` replaced with `indexOf() !== -1`
- `async/await` replaced with `.then()/.catch()`
- IIFE closures in loops — correct variable capture
- `localStorage` in `try/catch` — Safari private mode safe
- `e.key || e.keyCode` — IE-compatible Escape key
- `e.stopPropagation()` on buttons inside flip cards
- `touchstart` detection — enables tap-to-flip on mobile
- `window.pageYOffset` instead of `window.scrollY`
- `esc()` sanitiser on all API data — XSS protection
- `focus()` management on cart open/close
- Passive `{ passive: true }` scroll listener

---

## Favicon Setup

```html
<link rel="icon"             href="favicon.svg" type="image/svg+xml" />
<link rel="shortcut icon"    href="favicon.ico" />
<link rel="apple-touch-icon" href="apple-touch-icon.png" />
```

| File                   | Format | Size               | Used By                                       |
|------------------------|--------|--------------------|-----------------------------------------------|
| `favicon.svg`          | SVG    | 755 B              | Chrome 80+, Firefox 41+, Edge 80+, Safari 12+ |
| `favicon.ico`          | ICO    | 193 B (16/32/48px) | IE 11, Legacy Edge, Older Safari              |
| `apple-touch-icon.png` | PNG    | 1.1 KB (180x180)   | iOS Safari Add to Home Screen icon            |

---

## Module Overview

| Module             | Functions                                                                                              | Responsibility                              |
|--------------------|--------------------------------------------------------------------------------------------------------|---------------------------------------------|
| Storage Module     | `storage` (IIFE)                                                                                       | Safe `localStorage` with in-memory fallback |
| Data Module        | `fetchProducts()`, `showSkeletons()`                                                                   | API fetch, error handling, skeleton UI      |
| Filter Module      | `applyFilters()`, `buildCategoryButtons()`                                                             | Search + category + sort pipeline           |
| Render Module      | `renderProducts()`                                                                                     | Card DOM creation — front and back face     |
| Favourites Module  | `toggleFav()`                                                                                          | Heart toggle + localStorage persistence     |
| Cart Module        | `addToCart()`, `removeFromCart()`, `changeQty()`, `findItem()`, `updateCartCount()`, `renderCartItems()` | Full cart CRUD + live UI updates          |
| UI Module          | `openCart()`, `closeCart()`, `showToast()`                                                             | Sidebar, overlay, toast lifecycle           |
| Safety Module      | `esc()`                                                                                                | XSS sanitisation for all API-sourced data   |

---

## Customisation

### Change the Colour Scheme

```css
:root {
  --primary:    #7C3AED;   /* Main violet  */
  --primary-lg: #9D5CF5;   /* Violet hover */
  --gold:       #D4A853;   /* Gold accent  */
  --bg:         #0A0A0F;   /* Background   */
  --surface:    #13131A;   /* Card bg      */
  --surface2:   #1A1A26;   /* Input bg     */
}
```

### Change the Fonts

Replace in `index.html` and update `font-family` in `style.css`:

```html
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800
  &family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet"/>
```

### Swap the Product API

Replace in `script.js`:
```js
fetch('https://fakestoreapi.com/products')
```

Expected object shape:
```js
{
  id: Number, title: String, price: Number,
  image: String, category: String,
  rating: { rate: Number, count: Number }
}
```

---

## Known Limitations

| Limitation            | Details                                                                                 |
|-----------------------|-----------------------------------------------------------------------------------------|
| Cart not persisted    | Cart resets on page reload — only favourites saved to `localStorage`                    |
| IE 11 fetch           | Requires `whatwg-fetch` polyfill via CDN                                                |
| 3D flip in IE 11      | Degrades to flat static card — no broken layout                                         |
| No checkout           | Checkout button is a visual placeholder                                                 |
| Requires internet     | API data and Google Fonts need active connection                                         |

---

## License

Free to use for **educational and portfolio purposes**.
Developed as part of the **CodTech IT Solutions Frontend Web Development Internship Program**.

---

Developed by **VIGNESH E R** | Intern ID `CITS3314` | CodTech IT Solutions | 4-Week Frontend Internship | Submitted 30/06/2026
