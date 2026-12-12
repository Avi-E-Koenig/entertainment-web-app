# Frontend Mentor - Entertainment web app solution

This is a solution to the [Entertainment web app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/entertainment-web-app-J-UhgAW1X). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Component breakdown](#component-breakdown)
  - [Where the state lives](#where-the-state-lives)
  - [Routing and hosting](#routing-and-hosting)
  - [How the CSS is organised](#how-the-css-is-organised)
  - [Keyboard and screen reader behaviour](#keyboard-and-screen-reader-behaviour)
  - [Where I differ from the design](#where-i-differ-from-the-design)
  - [What tripped me up](#what-tripped-me-up)
  - [What I learned](#what-i-learned)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A browser for 29 movies and TV series: four pages, a search on each of them, and bookmarks that are still there on the next visit. Built in React as the last project of Frontend Mentor's JavaScript frameworks and libraries path. It is a front-end app: the optional back end and the login and sign-up screens are not part of it.

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Navigate between Home, Movies, TV Series, and Bookmarked Shows pages
- Add/Remove bookmarks from all movies and TV series
- Search for relevant shows on all pages

### Screenshot

![The home page at 1440px: a navigation column on the left, a search field, a row of large trending photos that runs off the right edge, and a four-column grid of recommended shows. The first one is hovered and shows a Play button](./screenshots/desktop.jpg)

<img src="./screenshots/mobile.jpg" alt="The bookmarks page on a 375px phone: a navigation bar, a search field and the bookmarked movies in two columns" width="375">

### Links

- Solution URL: [My solution on Frontend Mentor](https://www.frontendmentor.io/solutions/entertainment-app-in-react-ts-search-in-the-url-saved-bookmarks-sWmmiPGRVl)
- Repository URL: [github.com/Avi-E-Koenig/entertainment-web-app](https://github.com/Avi-E-Koenig/entertainment-web-app)
- Live Site URL: [entertainment-web-app-lilac.vercel.app](https://entertainment-web-app-lilac.vercel.app/)

## My process

Colours, type, spacing and states come from the Figma file. The build was pixel-compared with its frames for the home, search, movies, TV series and bookmarks pages at 375px, 768px and 1440px.

### Built with

- React 19 and TypeScript (strict), built with Vite
- React Router 8, the only runtime dependency besides React
- Plain CSS: one stylesheet imported per component, BEM class names, design tokens as custom properties
- Vitest and Testing Library (45 tests, most of them through the real routes)
- oxlint, Stylelint (standard config) and Prettier
- Outfit, self-hosted as one variable font file
- Vercel

### Running it locally

```bash
npm ci
npm run dev      # Vite dev server
npm test         # Vitest
npm run build    # tsc -b, then vite build into dist/
```

### Component breakdown

```text
Layout                      holds the bookmarks; focus and scroll on navigation
├─ Header                   logo, navigation, avatar: a bar or a fixed column
└─ <Outlet>                 the pages
   ├─ HomePage              TrendingList + ShowGrid
   ├─ CategoryPage          Movies and TV Series, one component
   ├─ BookmarksPage         one ShowGrid per category
   └─ NotFoundPage

SearchPage                  what the first three share: title, SearchField, results
ShowGrid → ShowCard         Photo + BookmarkButton + ShowMeta + title
TrendingList                Photo + BookmarkButton + ShowMeta + title, in a row
```

- **`SearchPage` is the piece that keeps the pages small.** A page passes its shows and its normal content. `SearchPage` owns the field and swaps the content for results, so "search only this page's shows" is one prop, not four implementations.
- **`Photo` is shared by both kinds of card** and contains the Play effect. The cards decide what sits on top of it.
- The search itself is a pure function in [`src/shows.ts`](./src/shows.ts).

### Where the state lives

| State            | Lives in                               | Why                                                                             |
| ---------------- | -------------------------------------- | ------------------------------------------------------------------------------- |
| Shows            | a module constant, from `data.json`    | imported at build time, so there is no request to wait for or to fail           |
| Bookmarks        | a context in `Layout` + `localStorage` | cards on every page read and change them                                        |
| Search           | the URL (`/movies?search=earth`)       | survives a reload, can be shared, and Back restores it                          |
| Text being typed | `SearchField`                          | the URL follows after a 200ms pause, because Safari limits how often it changes |

**Only the changes to the bookmarks are stored**, as `{ "dogs": false, "beyond-earth": true }`, and merged over the data on every read. Storing the full list would freeze today's defaults: a show added to the data later, already bookmarked, would never show up as such.

### Routing and hosting

- **Real URLs** for every page. With client-side routing the server has no file for `/movies`, so [`vercel.json`](./vercel.json) answers every path with `index.html`.
- **The app has to own "not found"**, since the server no longer can.
- **Searching replaces the history entry** instead of adding one, so Back leaves the page rather than undoing letters. Changing the page drops the search, because each page searches something else.

### How the CSS is organised

- [`src/styles/global.css`](./src/styles/global.css) holds the tokens, a small reset and the focus ring. The type sizes and page margins change there per breakpoint (48em and 64em), so most components need no media query for them.
- **The grid counts its own columns:** `repeat(auto-fill, minmax(min(15rem, 100%), 1fr))` gives the design's four on its desktop, and fewer, wider cards when the text is larger.
- **Hover effects sit inside `@media (hover: hover)`**, so a tap on a phone doesn't leave one behind.
- Page changes cross-fade with the View Transitions API, through React Router's `viewTransition` prop. That is an addition to the design, and it is off for visitors who prefer reduced motion.

### Keyboard and screen reader behaviour

- **A bookmark is a toggle button** with a fixed name ("Bookmark Beyond Earth") and `aria-pressed`. The name doesn't change to "Remove bookmark", because "Remove bookmark, pressed" would state the opposite of what is true.
- **Removing a bookmark on the bookmarks page removes the button you just pressed.** Focus moves to the next show, or to the page heading after the last one, and a live region says which show was removed.
- **The number of results is announced** as the search changes.
- **A new page gets focus on its heading**, every page has its own title, and a skip link jumps over the navigation.
- **Tabbing through the trending bookmarks scrolls the row.** It needs no tab stop of its own.

### Where I differ from the design

- **Play is a hover effect, not a button.** There is no video behind it, and a focusable button that does nothing would mislead keyboard and screen reader users. It is hidden from both.
- **The shows are in the data's order.** The Movies, TV Series and Bookmarks frames use an order of their own, and a few years and ratings in them differ from `data.json`.
- **Empty states** aren't designed. They use the existing heading style: "No bookmarked shows yet." and "Found 0 results for ‘…’".
- **A thin scrollbar appears under the trending row** while the pointer or focus is in it. A mouse without a sideways wheel has no other way to reach the last shows.
- **Contrast passes WCAG AA** on every plain background. Over the trending photos I kept the design's gradient. The weakest text is the line "2019 • Movie • PG" over Beyond Earth on phones, with 4.36:1 measured at the 5th percentile of its pixels (4.5:1 is the target).

### What tripped me up

**Text that changes in place can be silent.** The results heading sits in an `aria-live` region. In a run with the Orca screen reader, "Found 2 results for ‘earth’" was read, but one more letter, which turned it into 0 results, was not. React had only changed the text inside the same heading. A `key` with the text makes React replace the heading, and Orca then reads every change:

```tsx
<div aria-live="polite" aria-atomic="true">
  {searchedFor && (
    <h2 className="heading" key={found}>
      {found}
    </h2>
  )}
</div>
```

**Moving focus wasn't enough either.** After removing a bookmark, focus landed on the next show, but Orca stayed silent in some runs. My first guess, that the focus moved too early, was wrong: a delay made it worse. Saying what happened ("Dogs removed from bookmarks") fixed it, and it is the more useful message anyway.

**A quarter of a pixel adds up.** 13px text at 125% line height is 16.25px high. Figma draws 16px. Over the rows of the phone layout, such fractions moved the last card by 9px. `line-height: round(1.25em, 1px)` matches Figma.

### What I learned

**Composition replaces configuration.** `SearchPage` doesn't need to know what a page looks like without a search. It takes that content as `children`, so it has no options for trending rows or bookmark groups:

```tsx
<SearchPage title="Movies" searchLabel="Search for movies" shows={movies}>
  <ShowGrid shows={movies} cardHeadingLevel={2} />
</SearchPage>
```

**`:has()` settles which hover wins.** The design shows either the Play effect or the bookmark's hover, never both: `.photo:hover:not(:has(button:hover))`.

### Checks

- Pixel comparison with the Figma frames: 0.3% to 1.7% of pixels differ on the home and search pages at all three widths, mostly text anti-aliasing. The other pages line up the same way, with the shows in a different order.
- axe-core: no violations on the live site at 375px and 1440px for the home, movies, bookmarks, search and not-found pages.
- Chromium, Firefox and WebKit on the live site: deep links and reloads, tab order, searching and Back, bookmarks after a reload, and removing every bookmark by keyboard.
- A scripted run with the Orca screen reader (Linux, Chromium) through the navigation, a search and the bookmarks page, checking what it says at each step.
- No sideways scrolling from 320px to 2560px, nor at 200% text size.
- Lighthouse on the live site: performance 99 on mobile and 100 on desktop, accessibility and SEO 100.

### Continued development

- Add the bonus: accounts, with the login and sign-up screens, and bookmarks stored on a server.
- Ship the photos as AVIF or WebP. Lighthouse estimates 278 KB less on desktop.
- Give every show a page of its own, so that Play has somewhere to go.

### Useful resources

- [ARIA button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/): why the label of a toggle button stays the same.
- [ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions) on MDN: what `aria-live` and `aria-atomic` promise. What a screen reader does with them is worth testing.
- [Storing information from previous renders](https://react.dev/reference/react/useState#storing-information-from-previous-renders) in the React docs: the pattern behind the "removed from bookmarks" message and the search field.
- [View transitions in React Router](https://reactrouter.com/how-to/view-transitions): the `viewTransition` prop.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the scope (no accounts), React Router with Vercel, Play as a hover effect only, and the empty states. Claude imported the Figma file, read the values from it, and drafted the components, styles, tests and this README.
- Scripted checks compared the build with the Figma frames, ran axe-core and Orca, swept the screen sizes, and ran the flows above in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
