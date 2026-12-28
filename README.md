# Gherbal landing page

The landing page of [elgherbal.org](https://elgherbal.org/en), built with React and Vite.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

1. Open this folder in VS Code.
2. Open the terminal (Terminal > New Terminal) and run:

```
npm install
npm run dev
```

3. Open the address it shows, usually http://localhost:5173. The page updates as you save files.

## Put it on Vercel

**With GitHub:** push this folder to a repository, then in Vercel choose Add New > Project and import it.

**Without GitHub:** run `npx vercel` in this folder and follow the questions.

Vercel recognises Vite by itself, so keep the settings it suggests:
build command `npm run build`, output folder `dist`.

## Where things are

```
public/images/     Pictures
src/
  App.jsx          The page: lists the components in the order they appear
  components/      One folder per part of the page, each with its own .jsx and .css
    shared/        Pieces used in several places: PictureCard, SectionTitle, Icon
  data/            All content: names, descriptions, links, colours
  utils/search.js  Search suggestions and the "Every section" filter
  styles/global.css  Colours and base styles
```

## Common changes

| To change                           | Edit                                                  |
| ----------------------------------- | ----------------------------------------------------- |
| A link, name or description         | The matching file in `src/data`                       |
| Pages and subpages in the dropdowns | The matching file in `src/data/sections`              |
| A picture                           | Replace the file in `public/images`, keeping its name |
| A colour                            | The variables at the top of `src/styles/global.css`   |
| The address of the main site        | `SITE_URL` in `src/data/site.js`                      |
| The headline                        | `src/components/Hero/Hero.jsx`                        |

## Still to connect

These work on screen but do not send anything yet. Search the code for `TODO` to find them:

- **Search and "Grain or Hay?":** `handleSubmit` in `src/components/SearchBox/SearchBox.jsx`
- **Newsletter:** `handleSubmit` in `src/components/AboutAndNewsletter/AboutAndNewsletter.jsx`
