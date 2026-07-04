# Magic Remote Safari

An educational matching and discovery game for **LG webOS Smart TVs**, built for children under 10. Players explore jungle, ocean, and space habitats using the Magic Remote, answer age-appropriate questions, unlock safari characters, and compete on a local leaderboard.

## Features

- **10-foot TV UI** — Large buttons, high contrast, overscan-safe zones, Sandstone focus navigation
- **3 age groups** — Preschool (3–5), Early Elementary (6–8), Ages 9–10
- **3 habitats** — Jungle, Ocean, Space with themed backgrounds and animations
- **135 questions** — 15 questions per age group × habitat (27 unique rounds)
- **Audio prompts** — Web Speech API reads questions aloud; success/error/unlock sounds
- **Character unlocks** — Leo the Lion, Dash the Dolphin, Astro Fox (persisted locally)
- **Scoreboard & ranking** — Scores saved to `localStorage` with medals (🥇🥈🥉) and rank display
- **Ad-free & safe** — No outbound browser links or external navigation
- **Error boundary** — TV-friendly recovery screen on unexpected failures
- **Lazy-loaded views** — Smaller initial bundle for TV hardware

## Tech Stack

| Layer | Technology |
|-------|------------|
| Platform | LG webOS TV |
| Framework | [Enact](https://enactjs.com/) |
| UI Library | [Sandstone](https://enactjs.com/docs/modules/sandstone/) |
| Language | React 19 + JavaScript |
| Build | `@enact/cli` |
| TV packaging | `@webos-tools/cli` (`ares-package`) |

## Prerequisites

- **Node.js** 18 or newer
- **npm** 6.9+
- **Enact CLI** — `npm install -g @enact/cli`
- **webOS TV CLI** — `npm install -g @webos-tools/cli` (for `.ipk` packaging and TV install)
- **LG webOS TV** with Developer Mode enabled, or **webOS TV Simulator**

## Getting Started

### Install dependencies

```bash
npm install
```

### Environment variables (optional)

Copy the example file and adjust if needed:

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `REACT_APP_AUDIO_BASE_URL` | Optional CDN base URL for audio assets |

Never commit `.env` with secrets.

### Development server

```bash
npm run serve
```

Open [http://localhost:8080](http://localhost:8080). The dev server uses **port 8080** by default.

```bash
npm run serve -- -p 3000   # custom port
```

### Production build

```bash
npm run pack-p
```

Output is written to `./dist`.

## Build for LG TV

### One-command TV build

```bash
npm run build:tv
```

This runs: `clean` → production pack → `ares-package` (with `--no-minify` to avoid double-minification errors).

### Package only (if `dist/` already exists)

```bash
npm run package:tv
```

### Output

| Artifact | Location |
|----------|----------|
| Web bundle | `dist/` |
| TV package | `com.magicremotesafari.app_1.0.0_all.ipk` |

> **Note:** `ares-package` may log a `rimraf is not a function` warning during temp cleanup. The `.ipk` is still created successfully.

### Install on TV

```bash
# Register your TV (first time)
ares-setup-device

# Install and launch
ares-install com.magicremotesafari.app_1.0.0_all.ipk
ares-launch com.magicremotesafari.app
```

### webOS app metadata

| Field | Value |
|-------|-------|
| App ID | `com.magicremotesafari.app` |
| Title | Magic Remote Safari |
| Vendor | MagicRemoteSafari |
| Config | `webos-meta/appinfo.json` |

## Game Flow

```
Home
 ├── Play → Age Select → Habitat Select → Game (15 questions) → Score Summary → Home / Scoreboard
 └── Scoreboard → ranked local leaderboard
```

### Scoring & ranking

- Each round has **15 questions**; score = number of correct answers
- On round complete, score is saved to **localStorage**
- Ranking order: **percentage** → **raw score** → **earliest date**
- Default player name: **Safari Explorer**
- Top 100 scores are retained

### Unlockable characters

| Habitat | Character |
|---------|-----------|
| Jungle | 🦁 Leo the Lion |
| Ocean | 🐬 Dash the Dolphin |
| Space | 🦊 Astro Fox |

Unlocks persist across sessions via `localStorage`.

## Project Structure

```
MagicRemoteSafari/
├── BRD.MD                    # Business requirements document
├── package.json
├── .env.example
├── webos-meta/               # webOS TV deployment metadata & icons
│   ├── appinfo.json
│   └── icon*.png
├── resources/
└── src/
    ├── App/                  # Root shell, navigation, theming
    ├── components/           # Reusable UI (PlayButton, SafeZone, MascotGuide, etc.)
    ├── config/               # Environment config
    ├── constants/            # Age groups, habitats, characters, questions
    │   └── questions/
    │       ├── banks/        # 9 banks × 15 questions each
    │       ├── helpers.js
    │       └── index.js
    ├── hooks/                # useGameState
    ├── styles/               # Global theme tokens & animations
    ├── utils/                # audioPlayer, scoreStorage
    └── views/                # Home, AgeSelect, HabitatSelect, Game, Scoreboard, ScoreSummary
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run serve` | Dev server with hot reload (port 8080) |
| `npm run pack` | Development build → `dist/` |
| `npm run pack-p` | Production build → `dist/` |
| `npm run watch` | Dev build with file watcher |
| `npm run clean` | Remove `dist/` |
| `npm run lint` | ESLint (Enact config) |
| `npm run test` | Run `*-specs.js` tests |
| `npm run build:tv` | Full production build + `.ipk` package |
| `npm run package:tv` | Package existing `dist/` to `.ipk` |

## Question Banks

Questions live in `src/constants/questions/banks/`:

| File | Age group | Habitat |
|------|-----------|---------|
| `preschool_jungle.js` | Preschool | Jungle |
| `preschool_ocean.js` | Preschool | Ocean |
| `preschool_space.js` | Preschool | Space |
| `earlyelementary_jungle.js` | Early Elementary | Jungle |
| `earlyelementary_ocean.js` | Early Elementary | Ocean |
| `earlyelementary_space.js` | Early Elementary | Space |
| `upperelementary_jungle.js` | Ages 9–10 | Jungle |
| `upperelementary_ocean.js` | Ages 9–10 | Ocean |
| `upperelementary_space.js` | Ages 9–10 | Space |

Upper-elementary questions include optional countdown timers.

## Local Storage Keys

| Key | Purpose |
|-----|---------|
| `magic-remote-safari-leaderboard` | Ranked score entries |
| `magic-remote-safari-profile` | Player display name |
| `magic-remote-safari-unlocks` | Unlocked character IDs |

## Requirements

See [BRD.MD](./BRD.MD) for the full business requirements document.

## License

UNLICENSED — private project.

## References

- [Enact documentation](https://enactjs.com/docs/)
- [Enact CLI](https://github.com/enactjs/cli)
- [webOS TV developer guide](https://webostv.developer.lge.com/)
- [Sandstone UI sampler](https://enactjs.com/sampler/sandstone/)
