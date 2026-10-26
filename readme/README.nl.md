<p align="center"><a href="https://mayor-cloud.com/"><img src="images/brand.png" alt="MAYOR CLOUD" width="96"></a></p>

<h1 align="center">MAYOR CLOUD · Discord Badges</h1>

<table align="center">
  <tr><th>Game Time</th><th>Game Variety</th><th>Streaming</th></tr>
  <tr>
    <td align="center" valign="top"><a href="images/badges/game-time.png"><img src="images/badges/game-time.png" alt="Discord Game Time badge card and all levels" width="280"></a></td>
    <td align="center" valign="top"><a href="images/badges/game-variety.png"><img src="images/badges/game-variety.png" alt="Discord Game Variety badge card and all levels" width="280"></a></td>
    <td align="center" valign="top"><a href="images/badges/streaming.png"><img src="images/badges/streaming.png" alt="Discord Streaming badge card and all levels" width="280"></a></td>
  </tr>
</table>

<p align="center" dir="auto"><sub>Opnamen uit het Discord-badgeoverzicht. <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">Een overzichtelijk Discord-dashboard. Vijf secties. Vijftien talen. Jouw lokale werkplek.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <strong dir="auto">Nederlands</strong></p>

![Engels · donker thema](images/panel-dark.png)

Mayor Badges is een lokale webapp van Mayor Cloud voor game- en streamtelemetrie, eerdere sessies en Go Live-verbindingen. Volg lokale totalen en live logboeken in een zwart-witte interface. Er is geen aparte databaseserver of frontend-build nodig.

## Inhoud

- [Functies](#features)
- [Schermafbeeldingen](#screenshots)
- [Vereisten](#requirements)
- [Snel starten](#quick-start)
- [Omgevingsvariabelen](#environment)
- [Het paneel gebruiken](#workflow)
- [Talen en thema’s](#languages)
- [Opslag, privacy en back-ups](#storage)
- [Ontwikkeling en structuur](#development)
- [Problemen oplossen](#troubleshooting)
- [Bijdragen en licentie](#license)

<a id="features"></a>
## Functies

| Onderdeel | Beschikbaar |
| --- | --- |
| Secties | Vijf directe routes met vernieuwen, terug/vooruit en nieuwe tabbladen. |
| Thema | Donker, licht en systeemthema met cirkelovergang en minder beweging. |
| Taal | 15 talen; RTL voor Arabisch, Koerdisch en Perzisch. |
| Methode | Eigen keuzemenu’s met selectie, scrollen en toetsenbordbediening. |
| Logboeken | Live SSE-logboeken met begrensde geschiedenis en wissen. |
| Overzicht | Gevalideerde voortgang, atomair opslaan en telling van geaccepteerde verzoeken. |

De workflows maken synthetische gebeurtenissen. Een succesvolle HTTP-reactie bevestigt geen Discord-badge of echte speeltijd. Go Live beheert signalering en een kijker, zonder volledige schermopname of video-encoder. Er is geen garantie op badges of synchronisatietermijnen.

<a id="screenshots"></a>
## Schermafbeeldingen

Echte afbeeldingen van een niet-verbonden lokale preview, zonder account of Discord-acties. Nullen en uitgeschakelde knoppen horen bij de ontbrekende configuratie. Ingevoerde standaardwaarden zijn geen behaalde resultaten. Klik om te vergroten.

**Arabisch · licht thema en RTL**

![Arabisch · licht thema en RTL](images/panel-arabic.png)

| Aangepast taalmenu | Aangepast strategiemenu |
| --- | --- |
| [![Aangepast taalmenu](images/language-menu.png)](images/language-menu.png) | [![Aangepast strategiemenu](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>Compacte weergave en themamenu</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="Compacte weergave en themamenu" width="360"></a></p>

</details>

<a id="requirements"></a>
## Vereisten

Gebruik Node.js 22+, npm, een beschrijfbare map en een JavaScript-browser. De backend heeft langdurige verbindingen met Discord nodig; de interface gebruikt Google Fonts. Localhost is standaard. Hosting moet een blijvend Node.js-proces en beschrijfbare opslag ondersteunen; statische hosting en kortdurende serverless-functies zijn niet geschikt.

<a id="quick-start"></a>
## Snel starten

Download de broncode en open een terminal in de hoofdmap. Installeer de vastgelegde afhankelijkheden, maak en bewerk .env en start de app. Bewaar bij updates je bestaande .env; de kopieeropdracht is voor een nieuwe installatie.

**1. Afhankelijkheden installeren**

```sh
npm ci
```

**2. Configuratie maken**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. Starten**

```sh
npm start
```

Het standaardadres is http://127.0.0.1:3847/. Het account wordt aangemeld voordat het paneel start. Bekijk bij fouten de terminal. Ctrl+C stopt het proces. Start opnieuw na wijzigingen in .env.

### Localhost en zelf hosten

Behoud lokaal HOST=127.0.0.1 en PORT=3847. Voor alle interfaces zet HOST=0.0.0.0. Installeer met npm ci en start met npm start. Variabelen kunnen uit de omgeving komen; .env is optioneel. Herstart na wijzigingen.

```dotenv
HOST=0.0.0.0
```

Gebruik de PORT van je host; standaard is dit 3847. Alle variabelen kunnen rechtstreeks uit de omgeving komen; .env is optioneel. Herstart na wijzigingen. Bij een proxy op dezelfde machine kan HOST=127.0.0.1 blijven staan; containers vereisen meestal HOST=0.0.0.0. Laat de proxy HTTPS afhandelen, behoud Host en Authorization en stuur alle routes door, inclusief /api/events; schakel SSE-buffering uit en sta langdurige antwoorden toe. Bewaar data/ op blijvende opslag en draai één instantie per datamap. De browser opent automatisch niet bij externe configuratie of NODE_ENV=production. Tests waren lokaal, zonder echte host of Discord-account.

<a id="environment"></a>
## Omgevingsvariabelen

| Variabele | Doel |
| --- | --- |
| `DISCORD_TOKEN` | Vereist accounttoken; geen Embed Builder OAuth-login. |
| `VIEWER_TOKEN` | Een apart kijkeraccount met een ander token. |
| `CF_CLEARANCE` | Cookie voor de huidige telemetrie; geen badgegarantie. |
| `GUILD_ID` | Echte server-ID voor streams, geschiedenis en standaardwaarden. |
| `VOICE_CHANNEL_ID` | Echte spraakkanaal-ID. |
| `PORT` | Poort 1–65535; standaard 3847. |
| `HOST` | Luisteradres; standaard 127.0.0.1, 0.0.0.0 voor alle IPv4-interfaces. |

Bewaar tokens en cookies in een privé-.env of de geheimen van je host. Publiceer ze nooit in Git, issues of screenshots. De API geeft geen accountgegevens terug.

<a id="workflow"></a>
## Het paneel gebruiken

Bekijk Overzicht, kies een sectie, controleer de velden en lees de logboeken. Een vergrendeling voorkomt gelijktijdige lange taken. Onbeschikbare acties zijn uitgeschakeld. Mislukte verzoeken verhogen de voortgang niet. / opent Overzicht; onbekende routes geven 404.

| Route | Functie |
| --- | --- |
| `/overview` | Lokale geaccepteerde verzoeken en catalogusgrootte, geen bevestigde badges. |
| `/games` | Aantal games en uren per game; leeg aantal gebruikt de hele catalogus. |
| `/stream` | Uren, strategie en aparte Go Live-bediening; echte ID’s vereist. |
| `/history` | Historische streamtelemetrie met ingestelde ID’s. |
| `/logs` | Live diagnostiek en wissen van de geschiedenis in het geheugen. |

<a id="languages"></a>
## Talen en thema’s

Kies Taal of Thema in het accountmenu. Pijltjes, Home, End en Enter werken in het aangepaste taalmenu. Voorkeuren blijven in deze browser bewaard. Minder beweging wordt gerespecteerd. Ruwe backendmeldingen blijven Engels; interface en logniveaus zijn vertaald.

| Code | Taal | LTR / RTL |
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
## Opslag, privacy en back-ups

npm ci maakt node_modules/ opnieuw aan. Starten maakt data/: progress.json bevat lokale totalen en detectables.json de catalogus. Beide mappen zijn weggelaten uit de release en worden door Git genegeerd. Lokale voortgang verwijderen verandert je Discord-account niet.

Stop vóór updates de app en bewaar .env en data/ privé buiten de repository. Herstel terwijl de app uitstaat, installeer de afhankelijkheden en start opnieuw. Beschadigde bestanden geven een expliciete fout. Clienteigenschappen worden zonder accounttoken opgevraagd bij cordapi.dolfi.es.

<a id="development"></a>
## Ontwikkeling en structuur

Controleer na wijzigingen directe routes, herladen, formuliervalidatie, thema’s, taalwisselingen en RTL. Houd alle 15 woordenboeken en schermafbeeldingen actueel. Deze versie bevat geen geautomatiseerde testsuite.

| Bestand | Verantwoordelijkheid |
| --- | --- |
| `index.js` | Starten en afsluiten. |
| `src/config.js · src/hosting.js` | Configuratie en constanten. |
| `src/server.js` | HTTP-routes, bestanden en SSE. |
| `src/http.js · src/validation.js` | Begrensde JSON en invoervalidatie. |
| `src/storage.js` | Atomaire voortgangsopslag. |
| `src/app.js` | Status, vergrendelingen en sessies. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | Inloggen, catalogus en bestaande telemetrie. |
| `src/live.js` | Go Live-signalering en kijker. |
| `public/app.js` | Navigatie, formulieren en status. |
| `public/i18n.js · public/theme.js` | Talen, voorkeuren en overgangen. |
| `public/locales/` | 15 woordenboeken. |
| `readme/` | Vertalingen en afbeeldingen. |

<a id="troubleshooting"></a>
## Problemen oplossen

| Probleem | Controle |
| --- | --- |
| Verkeerde Node-versie | Gebruik Node.js 22+ en voer npm ci uit. |
| Paneel opent niet | Controleer .env, poort en loginfouten. |
| Actie uitgeschakeld | Controleer verbinding, cookie of kijkertoken. |
| Ongeldige ID | Gebruik echte ID’s van 17–20 cijfers. |
| Ongeldige voortgang | Stop, maak een back-up en herstel progress.json. |
| HTTP-succes zonder badge | Discord bepaalt de toekenning; het paneel controleert die niet. |
| Go Live zonder video | Volledige schermopname en videoverzending ontbreken. |

<a id="license"></a>
## Bijdragen en licentie

Dit project is open source onder de MIT-licentie. Gebruik, wijzigingen, herdistributie en commercieel gebruik, inclusief verkoop van kopieën, zijn toegestaan. Behoud de auteursrecht- en toestemmingsvermelding in kopieën of substantiële delen van de software. De software wordt zonder garantie geleverd. Afhankelijkheden behouden hun eigen licenties.

[MIT License](../LICENSE)

discord.js-selfbot-v13@3.7.1 staat in npm als verouderd/niet ondersteund. Het project is niet van Discord; accountautomatisering kan de regels schenden. Werkelijke accountacties en badges zijn niet geverifieerd. Deel geen geheimen in bijdragen.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
