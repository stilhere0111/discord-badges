<p align="center"><a href="https://mayor-cloud.com/"><img src="readme/images/brand.png" alt="MAYOR CLOUD" width="96"></a></p>

<h1 align="center">MAYOR CLOUD · Discord Badges</h1>

<table align="center">
  <tr><th>Game Time</th><th>Game Variety</th><th>Streaming</th></tr>
  <tr>
    <td align="center" valign="top"><a href="readme/images/badges/game-time.png"><img src="readme/images/badges/game-time.png" alt="Discord Game Time badge card and all levels" width="280"></a></td>
    <td align="center" valign="top"><a href="readme/images/badges/game-variety.png"><img src="readme/images/badges/game-variety.png" alt="Discord Game Variety badge card and all levels" width="280"></a></td>
    <td align="center" valign="top"><a href="readme/images/badges/streaming.png"><img src="readme/images/badges/streaming.png" alt="Discord Streaming badge card and all levels" width="280"></a></td>
  </tr>
</table>

<p align="center" dir="auto"><sub>Captured from Discord’s badge directory. <a href="readme/images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">A focused Discord badge dashboard. Five sections. Fifteen languages. Your local workspace.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><strong dir="auto">English</strong> · <a href="readme/README.ar.md" dir="auto">العربية</a> · <a href="readme/README.ku.md" dir="auto">کوردی</a> · <a href="readme/README.fa.md" dir="auto">فارسی</a> · <a href="readme/README.tr.md" dir="auto">Türkçe</a> · <a href="readme/README.fr.md" dir="auto">Français</a> · <a href="readme/README.de.md" dir="auto">Deutsch</a> · <a href="readme/README.es.md" dir="auto">Español</a> · <a href="readme/README.pt.md" dir="auto">Português</a> · <a href="readme/README.ru.md" dir="auto">Русский</a> · <a href="readme/README.zh.md" dir="auto">中文</a> · <a href="readme/README.ja.md" dir="auto">日本語</a> · <a href="readme/README.hi.md" dir="auto">हिन्दी</a> · <a href="readme/README.it.md" dir="auto">Italiano</a> · <a href="readme/README.nl.md" dir="auto">Nederlands</a></p>

![English · dark theme](readme/images/panel-dark.png)

Mayor Badges is a local Node.js web application by Mayor Cloud for organizing the project’s game telemetry, stream telemetry, historical sessions and Go Live connection controls. View local progress, follow live logs, and move between dedicated sections through a clean black-and-white interface. There is no frontend build step or separate database server.

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Requirements](#requirements)
- [Quick start](#quick-start)
- [Environment variables](#environment)
- [Using the panel](#workflow)
- [Languages and themes](#languages)
- [Storage, privacy and backups](#storage)
- [Development and project structure](#development)
- [Troubleshooting](#troubleshooting)
- [Contributing and license](#license)

<a id="features"></a>
## Features

| Area | Included |
| --- | --- |
| Sections | Five direct routes with reload, Back/Forward and new-tab support. |
| Theme | Dark, light and system themes with circular transitions and reduced-motion support. |
| Language | 15 interface languages; Arabic, Kurdish and Persian have right-to-left layouts. |
| Strategy | Custom language and strategy dropdowns with selected states, scrolling and keyboard controls. |
| Logs | Live server logs over SSE, bounded history and a clear action. |
| Overview | Validated local progress, atomic file writes and accounting for accepted requests. |

Current scope: telemetry workflows synthesize events. Their HTTP acceptance is not proof of a Discord badge, real play time or video transmission. Go Live currently manages connection signaling and a viewer session; it does not include a complete screen-capture/video encoder. No badge outcome or synchronization deadline is promised.

<a id="screenshots"></a>
## Screenshots

These are actual interface captures from a disconnected local preview. No real account or live Discord operation was used. Zero counters and disabled actions reflect the unconfigured preview; input defaults are not earned progress. Click an image to view it at full size.

**Arabic · light theme and RTL**

![Arabic · light theme and RTL](readme/images/panel-arabic.png)

| Custom language dropdown | Custom strategy dropdown |
| --- | --- |
| [![Custom language dropdown](readme/images/language-menu.png)](readme/images/language-menu.png) | [![Custom strategy dropdown](readme/images/strategy-menu.png)](readme/images/strategy-menu.png) |

<details>
<summary><strong>Compact layout and appearance menu</strong></summary>

<p align="center"><a href="readme/images/panel-compact.png"><img src="readme/images/panel-compact.png" alt="Compact layout and appearance menu" width="360"></a></p>

</details>

<a id="requirements"></a>
## Requirements

Use Node.js 22+, npm, a writable project directory and a JavaScript browser. The backend needs outbound internet access to Discord, including long-lived connections; the interface uses Google Fonts. Localhost is the default. You can also use a host that supports a persistent Node.js process and writable storage. Static-only hosting and short-lived serverless functions cannot run this application.

<a id="quick-start"></a>
## Quick start

Download the source and open a terminal in the project root. Install the locked dependencies, create your configuration, edit .env, then start the app. The copy command is for a fresh installation: keep your existing .env when upgrading.

**1. Install dependencies**

```sh
npm ci
```

**2. Create configuration**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. Start the application**

```sh
npm start
```

The default panel address is http://127.0.0.1:3847/. Startup first authenticates the configured account and initializes the backend, then starts the panel and opens a browser on localhost. If setup fails, read the terminal message. Ctrl+C stops the process. Changing .env requires a restart.

### Localhost and self-hosting

For local use, keep HOST=127.0.0.1 and PORT=3847. To bind on all interfaces (for example in a container), set HOST=0.0.0.0. Run npm ci to install and npm start to launch. Your host can supply variables directly: a .env file is optional. Restart after changes. When a reverse proxy runs on the same machine, HOST=127.0.0.1 can remain in use. Terminate HTTPS at the proxy, preserve Host, proxy every route including /api/events, disable SSE buffering and allow long-lived responses. Keep a persistent volume for data/ and run one instance per data directory.

<a id="environment"></a>
## Environment variables

| Variable | Purpose |
| --- | --- |
| `DISCORD_TOKEN` | Required Discord account token used by the existing backend; this project does not use the Embed Builder OAuth sign-in flow. |
| `VIEWER_TOKEN` | Separate account token for the viewer workflow; it must differ from the main account token. |
| `CF_CLEARANCE` | Cookie required by the existing telemetry workflow; its presence does not guarantee an awarded badge. |
| `GUILD_ID` | Real server ID, used as a default by stream, history and live operations. |
| `VOICE_CHANNEL_ID` | Real voice-channel ID, used with the server ID. |
| `PORT` | Listening port from 1 to 65535; default: 3847. |
| `HOST` | Bind address; default 127.0.0.1. Use 0.0.0.0 to listen on all IPv4 interfaces. |

Keep account tokens and cookies in a private .env or your host’s secret environment settings. Never publish them in Git, issues or screenshots. The panel API does not return account credentials.

<a id="workflow"></a>
## Using the panel

Use Overview to check status, open the relevant section, review its inputs, then inspect Logs for the result. A job lock prevents conflicting long-running actions. Missing configuration or an unavailable connection disables relevant controls. Failed requests do not add progress. The root route / opens Overview; unknown routes return 404.

| Route | What it does |
| --- | --- |
| `/overview` | View local accepted-request totals and the available game catalog size. These are not verified badge counts. |
| `/games` | Choose the game count and hours per game for the existing telemetry workflow. An empty count means the full catalog. |
| `/stream` | Choose hours and a batch strategy, or use the separate Go Live connection controls. Real server and voice-channel IDs are required. |
| `/history` | Submit historical stream-session telemetry using the configured real server and voice-channel IDs. |
| `/logs` | Follow diagnostic messages as they arrive and clear the in-memory log history. |

<a id="languages"></a>
## Languages and themes

Open the account menu and choose Language or Theme. Language choices appear in a custom scrollable menu; arrows, Home and End move focus and Enter selects. Preferences persist in this browser. Dark/Light/System themes animate unless reduced motion is enabled. Raw backend diagnostics remain English; interface text and severity labels are localized.

| Code | Language | LTR / RTL |
| --- | --- | --- |
| `en` | English | LTR |
| `ar` | العربية | RTL |
| `ku` | کوردی | RTL |
| `fa` | فارسی | RTL |
| `tr` | Türkçe | LTR |
| `fr` | Français | LTR |
| `de` | Deutsch | LTR |
| `es` | Español | LTR |
| `pt` | Português | LTR |
| `ru` | Русский | LTR |
| `zh` | 中文 | LTR |
| `ja` | 日本語 | LTR |
| `hi` | हिन्दी | LTR |
| `it` | Italiano | LTR |
| `nl` | Nederlands | LTR |

<a id="storage"></a>
## Storage, privacy and backups

node_modules/ is recreated by npm ci. data/ is created automatically when the application starts; progress.json holds local totals and detectables.json caches the catalog. These folders are deliberately absent from the release and ignored by Git. Deleting progress.json resets local counters, not Discord account state.

Before updating, stop the app and copy .env and data/ to a private location outside the repository. Restore them with the app stopped, install the locked dependencies and restart. A malformed progress file produces an explicit error instead of silently overwriting progress. The backend also requests client properties from cordapi.dolfi.es without sending the account token to that endpoint.

<a id="development"></a>
## Development and project structure

After changes, check direct routes and page reloads, form validation, dark/light themes, language switching and RTL. Keep all 15 dictionaries and interface screenshots current. No automated test suite is included in this release.

| File | Responsibility |
| --- | --- |
| `index.js` | Startup, configuration checks and shutdown. |
| `src/config.js · src/hosting.js` | Environment configuration and backend constants. |
| `src/server.js` | HTTP routes, static assets and SSE log delivery. |
| `src/http.js · src/validation.js` | Bounded JSON parsing and numeric/identifier validation. |
| `src/storage.js` | Local progress validation and atomic persistence. |
| `src/app.js` | Application status, job locking and session ownership. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | Existing account login, catalog and telemetry workflows. |
| `src/live.js` | Go Live signaling and viewer connection lifecycle. |
| `public/app.js` | UI navigation, forms and live status. |
| `public/i18n.js · public/theme.js` | Language loading, theme preferences and transitions. |
| `public/locales/` | 15 translation dictionaries. |
| `readme/` | README translations and actual UI screenshots. |

<a id="troubleshooting"></a>
## Troubleshooting

| Symptom | What to check |
| --- | --- |
| npm ci reports an unsupported engine | Use Node.js 22+; then run npm ci again. |
| The panel does not open | Check .env, authentication errors and the configured port in the terminal. |
| An action is disabled | Check connection status and the required cookie or separate viewer token. |
| Invalid server/channel ID | Use real numeric IDs of 17–20 digits. Generated placeholders are rejected. |
| Progress file is invalid | Stop the app, preserve the file and restore or repair data/progress.json. |
| HTTP success but no badge appears | The panel cannot confirm Discord’s eligibility or award decisions. |
| Go Live is shown but video is absent | The current module manages signaling; full video capture and transmission are not implemented. |

<a id="license"></a>
## Contributing and license

This project is open source under the MIT License. Use, modification, redistribution and commercial use, including selling copies, are permitted. Retain the copyright and permission notice in copies or substantial portions of the software. The software comes without warranty. Dependencies retain their own licenses.

[MIT License](LICENSE)

The installed discord.js-selfbot-v13@3.7.1 dependency is marked deprecated/unsupported by npm. This is an unofficial project, and Discord account automation may violate Discord’s rules. Live account operations and badge awards have not been verified. Contributions should describe actual behavior and checks, without tokens or private runtime data.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
