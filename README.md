# ghxsty // portfolio v2

A complete rebuild of the portfolio: ASCII only, black and white, no images.
Built with Next.js, React and plain CSS.

```
  _____ _    ___   __ _____ _________     __
 / ____| |  | \ \ / // ____|__   __\ \   / /
| |  __| |__| |\ V /| (___    | |   \ \_/ /
| | |_ |  __  | > <  \___ \   | |    \   /
| |__| | |  | |/ . \ ____) |  | |     | |
 \_____|_|  |_/_/ \_\_____/   |_|     |_|
```

## features

- full-screen boot screen with an optional soundtrack
- fixed ASCII music player with play / pause / mute and a progress bar
- live GitHub repositories (cached hourly, with a static fallback)
- bio, skills, selected work, socials and a contact block
- interactive shell: help, whoami, about, skills, work, repos, social, music,
  now, banner, ls, credits, sudo, clear and a few jokes
- responsive layout, keyboard shortcuts (m = mute, p = play/pause)
- no images, no icon fonts, no colors. grayscale only.

## run

```sh
npm install
npm run dev
```

Open http://localhost:3000.

Build for production:

```sh
npm run build
npm start
```

## edit content

- `data/profile.json` - name, bio, skills, stack, now, socials
- `data/projects.json` - selected work cards
- `data/repos.json` - fallback repositories when the GitHub API is unavailable
- `components/` - sections and the shell
- `styles/globals.css` - the whole visual system

The repos section fetches `https://api.github.com/users/ghxsty-dev/repos` at
build time and revalidates every hour. If the request fails, it falls back to
`data/repos.json`.

## soundtrack

The background track is **Crystal Castles - Untrust Us**, streamed from a
public upload on archive.org:

- https://archive.org/details/untrust-us

The audio is not bundled in this repository. All rights belong to the artists.
The boot screen starts playback after a user gesture because browsers block
autoplay. Press `m` to mute and `p` to pause or resume.

## ascii rule

The design is intentionally limited to printable ASCII. All content is
normalized with `lib/ascii.js` before it is rendered, so Turkish characters and
smart punctuation from the GitHub API are converted to plain ASCII.

## deploy

The repository is ready for Vercel. Import the repo and keep the default
Next.js build settings. The project uses ISR for the GitHub section, so a
server build is preferred over a static export.

## credits

- design and code: ghxsty
- audio: Crystal Castles - Untrust Us
- stack: Next.js, React, plain CSS
