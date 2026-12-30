# Astro Starter Kit: Minimal

```sh
bun create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## GitHub activity

The static homepage reads the public [TSSwork contribution calendar](https://github.com/users/TSSwork/contributions) during each build. It needs no token. The dates beside the graph show the exact range returned. The counts describe contributions as GitHub displays them publicly, including any anonymised counts GitHub shows. The site never requests private repositories.

If GitHub is unreachable or the calendar format changes, the build logs a warning and uses the dated public snapshot in `src/lib/calendar.json`. Run the following command to refresh the checked-in fallback before committing it.

```sh
bun -e 'import { getCalendar } from "./src/lib/contributions"; const calendar = await getCalendar(); await Bun.write("src/lib/calendar.json", JSON.stringify(calendar)+"\n")'
```

Rebuild and deploy to refresh the published calendar. Visitors do not contact GitHub to load the graph.
