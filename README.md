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

Deploy the homepage once and push the workflow to main. Run **Actions → Refresh GitHub calendar → Run workflow** on main to seed the graph. The scheduled job runs daily at 19:23 UTC (00:53 Sri Lanka time). It publishes calendar.json to the public portfolio-calendar branch with a [CF-Pages-Skip] commit prefix. Keep this branch excluded from other automated deployments.

By default the job reads [TSSwork's public calendar](https://github.com/users/TSSwork/contributions). To include anonymised private counts, enable **Private contributions** under [Contribution settings](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/manage-visibility-settings-for-private-contributions-and-achievements) on the GitHub profile.

Alternatively, save a TSSwork classic personal access token with only read:user as [Actions secret ACTIVITY_TOKEN](https://github.com/TSSwork/TSSwork-portfolio/settings/secrets/actions). The job then uses the authenticated GitHub GraphQL calendar. Only the start date and daily totals are published. These counts and their history will be public even if your GitHub profile hides private activity. Remove or renew expired tokens and rerun the workflow.

The browser retrieves the JSON from raw.githubusercontent.com when the page opens, returns to the foreground or stays open for an hour. Failed jobs leave the previous file intact. If the file is unavailable or stale, visitors retain the dated graph already on screen. Refresh the static fallback manually with

```sh
bun -e 'import { getCalendar } from "./src/lib/contributions"; const calendar = await getCalendar(); await Bun.write("src/lib/calendar.json", JSON.stringify(calendar)+"\n")'
```
