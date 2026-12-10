# Kobo Wrapped

A personal year in review for Kobo readers.

Drop your `KoboReader.sqlite` file and get an animated, story-style summary of your reading year: books finished, hours read, favourite authors, highlights and the words you looked up.

## Privacy

The database is parsed entirely in the browser with SQLite compiled to WebAssembly. Nothing is uploaded to a server, and no data leaves the device.

## Stack

- Vite, React and TypeScript
- Tailwind CSS
- `sql.js` for reading the Kobo database client-side

## Getting started

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # type-check and production build
npm run preview  # serve the production build
npm run test     # run unit tests
```

## Deploy

The app is fully static: the production build in `dist` can be hosted anywhere.

```bash
npm run build
npx vercel --prod
```

Vercel detects Vite automatically. Security and caching headers are defined in `vercel.json`.

## Getting your Kobo database

1. Connect the Kobo by USB and tap **Connect** on the device.
2. Open the `KOBOeReader` drive. On macOS press `Cmd + Shift + .` to show hidden folders.
3. Copy `.kobo/KoboReader.sqlite` and drop it into the app.

## Project structure

```
src/
  components/     shared UI and the wrapped deck
  domain/         domain types and demo data
  lib/kobo/       SQLite connection, schema introspection and mappers
  lib/wrapped/    statistics and formatting
  screens/        upload and wrapped screens
```

## Roadmap

- Reading streaks and a calendar heatmap from page-turn events
- Cover art extracted from the device
- Shareable image export
- Mobile app packaging
