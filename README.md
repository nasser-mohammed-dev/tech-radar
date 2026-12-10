# Tech Radar

A focused reader for Hacker News: the stories developers are talking about right now, in three tabs, with no clutter and no API keys.

**Live app:** https://tech-radar-puce.vercel.app

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-deployed-000000?logo=vercel&logoColor=white)](https://tech-radar-puce.vercel.app)

## Why

Hacker News is where a lot of developer news breaks first, but the site itself is dense and the mobile experience is rough. Tech Radar pulls the same data into a single column of readable cards, so you can scan what is new in a few seconds.

## Features

- **Three feeds:** Most Read (the front page ranking), AI (stories mentioning AI), and Show HN (projects people are launching).
- **Readable story cards:** each card shows the source domain, points, comment count and how old the story is.
- **Straight to the source:** the title links to the original article. Text posts and self posts, which have no external URL, link to the Hacker News discussion instead.
- **Real loading, empty and error states:** a failed request shows the reason and a `Try again` button that refetches.
- **No stale overwrites:** switching tabs aborts the in-flight request with an `AbortController`, so a slow response from the previous tab can never replace the list you are looking at.
- **No backend, no keys, no tracking:** the browser calls the public Hacker News APIs directly.
- **Small surface area:** React, TypeScript and plain CSS. No UI kit, no state library, no router.

## How the data works

The app uses two public Hacker News APIs. Both allow cross-origin requests, so they are called straight from the browser.

| Tab | API | Request |
| --- | --- | --- |
| Most Read | [Hacker News Firebase API](https://github.com/HackerNews/API) | `GET /v0/topstories.json`, then `GET /v0/item/{id}.json` for the first 20 ids |
| AI | [HN Search API (Algolia)](https://hn.algolia.com/api) | `GET /api/v1/search_by_date?tags=story&query=AI&hitsPerPage=20` |
| Show HN | [HN Search API (Algolia)](https://hn.algolia.com/api) | `GET /api/v1/search_by_date?tags=show_hn&hitsPerPage=20` |

Two things worth knowing about the feeds:

- **Most Read** keeps Hacker News' own ranking. **AI** and **Show HN** use the date-sorted endpoint, so they show the newest matching stories rather than the highest scoring ones.
- Each tab loads **20 stories**. There is no pagination yet.

Raw API results are normalized into one `Story` shape in `src/hook/api.ts`:

```ts
interface Story {
  id: number;
  title: string;
  url: string | null;
  domain: string;
  points: number;
  author: string;
  comments: number;
  time: number;
  hnUrl: string;
}
```

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Language | TypeScript (strict, project references) |
| Build tool | Vite 8 |
| Linting | ESLint + typescript-eslint, react-hooks and react-refresh plugins |
| Styling | Plain CSS with custom properties in `src/App.css` |

## Getting started

**Requirements:** Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8) and npm.

```bash
git clone https://github.com/nasser-mohammed-dev/tech-radar.git
cd tech-radar
npm install
npm run dev
```

Then open http://localhost:5173.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with hot module replacement |
| `npm run build` | Type-checks with `tsc -b` and builds the production bundle into `dist/` |
| `npm run preview` | Serves the built bundle locally |
| `npm run lint` | Runs ESLint over the project |

## Project structure

```text
tech-radar/
├── public/                  # static assets served as-is (favicon, icon sprite)
├── src/
│   ├── components/

A focused reader for Hacker News: the stories developers are talking about right now, in three tabs, with no clutter and no API keys.

**Live app:** https://tech-radar-puce.vercel.app

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-deployed-000000?logo=vercel&logoColor=white)](https://tech-radar-puce.vercel.app)

## Why

Hacker News is where a lot of developer news breaks first, but the site itself is dense and the mobile experience is rough. Tech Radar pulls the same data into a single column of readable cards, so you can scan what is new in a few seconds.

## Features

- **Three feeds:** Most Read (the front page ranking), AI (stories mentioning AI), and Show HN (projects people are launching).
- **Readable story cards:** each card shows the source domain, points, comment count and how old the story is.
- **Straight to the source:** the title links to the original article. Text posts and self posts, which have no external URL, link to the Hacker News discussion instead.
- **Real loading, empty and error states:** a failed request shows the reason and a `Try again` button that refetches.
- **No stale overwrites:** switching tabs aborts the in-flight request with an `AbortController`, so a slow response from the previous tab can never replace the list you are looking at.
- **No backend, no keys, no tracking:** the browser calls the public Hacker News APIs directly.
- **Small surface area:** React, TypeScript and plain CSS. No UI kit, no state library, no router.

## How the data works

The app uses two public Hacker News APIs. Both allow cross-origin requests, so they are called straight from the browser.

| Tab | API | Request |
| --- | --- | --- |
| Most Read | [Hacker News Firebase API](https://github.com/HackerNews/API) | `GET /v0/topstories.json`, then `GET /v0/item/{id}.json` for the first 20 ids |
| AI | [HN Search API (Algolia)](https://hn.algolia.com/api) | `GET /api/v1/search_by_date?tags=story&query=AI&hitsPerPage=20` |
| Show HN | [HN Search API (Algolia)](https://hn.algolia.com/api) | `GET /api/v1/search_by_date?tags=show_hn&hitsPerPage=20` |

Two things worth knowing about the feeds:

- **Most Read** keeps Hacker News' own ranking. **AI** and **Show HN** use the date-sorted endpoint, so they show the newest matching stories rather than the highest scoring ones.
- Each tab loads **20 stories**. There is no pagination yet.

Raw API results are normalized into one `Story` shape in `src/hook/api.ts`:

```ts
interface Story {
  id: number;
  title: string;
  url: string | null;
  domain: string;
  points: number;
  author: string;
  comments: number;
  time: number;
  hnUrl: string;
}
```

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Language | TypeScript (strict, project references) |
| Build tool | Vite 8 |
| Linting | ESLint + typescript-eslint, react-hooks and react-refresh plugins |
| Styling | Plain CSS with custom properties in `src/App.css` |

## Getting started

**Requirements:** Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8) and npm.

```bash
git clone https://github.com/nasser-mohammed-dev/tech-radar.git
cd tech-radar
npm install
npm run dev
```

Then open http://localhost:5173.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with hot module replacement |
| `npm run build` | Type-checks with `tsc -b` and builds the production bundle into `dist/` |
| `npm run preview` | Serves the built bundle locally |
| `npm run lint` | Runs ESLint over the project |

## Project structure

```text
tech-radar/
├── public/                  # static assets served as-is (favicon, icon sprite)
├── src/
│   ├── components/
│   │   ├── StoryCard.tsx    # one story: title link, domain, points, comments, age
│   │   ├── TabBar.tsx       # Most Read / AI / Show HN switcher
│   │   └── States.tsx       # Loading, Empty and ErrorBox
│   ├── hook/
│   │   ├── api.ts           # HN fetchers, Algolia fetchers, Story mapping
│   │   ├── types.ts         # Tab and Story types
│   │   └── useStories.ts    # loading and error state, retry, request aborting
│   ├── App.tsx              # page layout and active tab
│   ├── App.css              # theme, layout and card styles
│   └── main.tsx             # React entry point
├── index.html
└── vite.config.ts
```

The fetching logic lives in one hook. `useStories(tab)` returns `{ stories, loading, error, retry }`, and the component tree stays free of `fetch` calls.

## Deployment

The app is deployed on Vercel and connected to this repository.

- **Live:** https://tech-radar-puce.vercel.app
- **Vercel project:** https://vercel.com/nasser-mohammed/tech-radar

Every push to `main` triggers a production deploy, and pull requests get their own preview URLs. Vercel detects Vite automatically, so there is no `vercel.json`: build command `npm run build`, output directory `dist`.

To deploy your own copy, fork the repo, import it in Vercel, and accept the detected Vite settings.

## Known limitations

- 20 stories per tab, no pagination or "load more".
- No caching: switching back to a tab refetches it.
- Relative ages are calculated when a card renders and do not tick on their own.
- Dark theme only. There is no light mode yet.

## Roadmap

- Pagination or infinite scroll for longer reading.
- Keyword search across stories.
- Saved stories, kept locally.
- Light and dark themes.

## Credits

Story data comes from the [Hacker News API](https://github.com/HackerNews/API) and the [HN Search API](https://hn.algolia.com/api). This project is not affiliated with Y Combinator.

## License

No license file is included yet. Until one is added, all rights are reserved by the author.
