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

<p align="center" dir="auto"><sub>Aufnahmen aus dem Discord-Abzeichenverzeichnis. <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">Ein übersichtliches Discord-Dashboard. Fünf Bereiche. Fünfzehn Sprachen. Lokal bei dir.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <strong dir="auto">Deutsch</strong> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![Englisch · dunkles Design](images/panel-dark.png)

Mayor Badges ist eine lokale Webanwendung von Mayor Cloud für Spiel- und Streamtelemetrie, frühere Sitzungen und Go-Live-Verbindungen. Verfolge lokale Werte und laufende Protokolle in einer schwarz-weißen Oberfläche. Ein separater Datenbankserver oder Frontend-Build ist nicht nötig.

## Inhalt

- [Funktionen](#features)
- [Screenshots](#screenshots)
- [Voraussetzungen](#requirements)
- [Schnellstart](#quick-start)
- [Umgebungsvariablen](#environment)
- [Bedienung](#workflow)
- [Sprachen und Design](#languages)
- [Speicherung, Datenschutz und Sicherungen](#storage)
- [Entwicklung und Struktur](#development)
- [Fehlerbehebung](#troubleshooting)
- [Mitwirkung und Lizenz](#license)

<a id="features"></a>
## Funktionen

| Bereich | Enthalten |
| --- | --- |
| Bereiche | Fünf direkte Routen mit Neuladen, Zurück/Vorwärts und neuen Tabs. |
| Design | Dunkles, helles und Systemdesign mit kreisförmigem Übergang. |
| Sprache | 15 Sprachen; RTL für Arabisch, Kurdisch und Persisch. |
| Methode | Eigene Auswahlmenüs mit Markierung, Scrollen und Tastatursteuerung. |
| Protokolle | SSE-Protokolle mit begrenztem Verlauf und Löschfunktion. |
| Übersicht | Geprüfte Daten, atomare Speicherung und korrekte Zählung angenommener Anfragen. |

Die Abläufe erzeugen synthetische Ereignisse. HTTP-Erfolg bestätigt weder Discord-Abzeichen noch echte Spielzeit. Go Live verwaltet Signalisierung und Zuschauer, aber keine vollständige Bildschirmaufnahme und Videokodierung. Es gibt keine Zusage für Abzeichen oder Synchronisierungszeiten.

<a id="screenshots"></a>
## Screenshots

Echte Aufnahmen einer getrennten lokalen Vorschau ohne Konto oder Discord-Aktion. Nullwerte und deaktivierte Schaltflächen zeigen die fehlende Konfiguration. Eingabewerte sind keine erworbenen Ergebnisse. Zum Vergrößern anklicken.

**Arabisch · helles Design und RTL**

![Arabisch · helles Design und RTL](images/panel-arabic.png)

| Eigenes Sprachmenü | Eigenes Strategiemenü |
| --- | --- |
| [![Eigenes Sprachmenü](images/language-menu.png)](images/language-menu.png) | [![Eigenes Strategiemenü](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>Kompakte Ansicht und Designmenü</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="Kompakte Ansicht und Designmenü" width="360"></a></p>

</details>

<a id="requirements"></a>
## Voraussetzungen

Node.js 22+, npm, ein beschreibbares Verzeichnis und ein JavaScript-Browser sind erforderlich. Das Backend benötigt dauerhafte Internetverbindungen zu Discord; die Oberfläche nutzt Google Fonts. Standard ist localhost. Der Hoster muss einen dauerhaften Node.js-Prozess und beschreibbaren Speicher unterstützen. Statisches Hosting und kurzlebige Serverless-Funktionen reichen nicht aus.

<a id="quick-start"></a>
## Schnellstart

Lade den Quellcode herunter und öffne ein Terminal im Projektverzeichnis. Installiere die festgelegten Abhängigkeiten, erstelle und bearbeite .env und starte die Anwendung. Bei Updates die bestehende .env behalten; die Kopierbefehle gelten für neue Installationen.

**1. Abhängigkeiten installieren**

```sh
npm ci
```

**2. Konfiguration anlegen**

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

Standardadresse: http://127.0.0.1:3847/. Die Anmeldung erfolgt vor dem Start des Panels. Fehler erscheinen im Terminal. Ctrl+C beendet die Anwendung. Nach Änderungen an .env neu starten.

### Localhost und eigener Server

Lokal HOST=127.0.0.1 und PORT=3847 belassen. Für alle Schnittstellen HOST=0.0.0.0 setzen. Installation mit npm ci, Start mit npm start. Variablen können aus der Umgebung kommen; .env ist optional. Nach Änderungen neu starten.

```dotenv
HOST=0.0.0.0
```

Den vom Hoster bereitgestellten PORT verwenden, sonst gilt 3847. Alle Variablen können direkt aus der Umgebung kommen; .env ist optional. Nach Änderungen neu starten. Beim Proxy auf demselben Rechner ist HOST=127.0.0.1 möglich; Container benötigen meist HOST=0.0.0.0. HTTPS am Proxy terminieren, Host und Authorization sowie alle Routen einschließlich /api/events weiterleiten, SSE-Pufferung deaktivieren und dauerhafte Antworten zulassen. data/ dauerhaft speichern und nur eine Instanz pro Datenverzeichnis starten. Bei externer Konfiguration oder NODE_ENV=production öffnet sich kein Browser automatisch. Tests erfolgten lokal ohne echten Hoster oder Discord-Konto.

<a id="environment"></a>
## Umgebungsvariablen

| Variable | Zweck |
| --- | --- |
| `DISCORD_TOKEN` | Erforderliches Kontotoken; kein Embed-Builder-OAuth. |
| `VIEWER_TOKEN` | Eigenes Zuschauerkonto mit anderem Token als das Hauptkonto. |
| `CF_CLEARANCE` | Vom bestehenden Ablauf benötigtes Cookie; keine Abzeichengarantie. |
| `GUILD_ID` | Echte Server-ID für Streams, Verlauf und Standardwerte. |
| `VOICE_CHANNEL_ID` | Echte Sprachkanal-ID. |
| `PORT` | Port 1–65535, standardmäßig 3847. |
| `HOST` | Bind-Adresse; Standard 127.0.0.1, alle IPv4-Schnittstellen mit 0.0.0.0. |

Token und Cookies in einer privaten .env oder in den Geheimnissen des Hosts speichern — niemals in Git, Issues oder Screenshots. Die API gibt keine Kontozugangsdaten zurück.

<a id="workflow"></a>
## Bedienung

Prüfe die Übersicht, öffne einen Bereich, kontrolliere Eingaben und lies die Protokolle. Eine Sperre verhindert konkurrierende lange Aufgaben. Fehlende Voraussetzungen deaktivieren Aktionen. Fehlgeschlagene Anfragen erhöhen keine Werte. / öffnet die Übersicht; unbekannte Routen liefern 404.

| Route | Funktion |
| --- | --- |
| `/overview` | Lokale angenommene Anfragen und Kataloggröße, keine bestätigten Abzeichen. |
| `/games` | Anzahl und Stunden pro Spiel; leere Anzahl nutzt den gesamten Katalog. |
| `/stream` | Stunden, Strategie und separate Go-Live-Steuerung; echte IDs nötig. |
| `/history` | Historische Streamtelemetrie mit konfigurierten IDs. |
| `/logs` | Laufende Diagnosemeldungen und Löschen des Speicherverlaufs. |

<a id="languages"></a>
## Sprachen und Design

Sprache und Design sind im Kontomenü. Das eigene Sprachmenü unterstützt Pfeile, Home, End und Enter. Einstellungen bleiben im Browser gespeichert. Reduzierte Bewegung wird berücksichtigt. Rohe Backendmeldungen bleiben englisch; Oberfläche und Protokollstufen sind übersetzt.

| Code | Sprache | LTR / RTL |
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
## Speicherung, Datenschutz und Sicherungen

npm ci erzeugt node_modules/ erneut. Beim Start entsteht data/: progress.json speichert lokale Summen, detectables.json den Katalog. Beide Ordner fehlen im Release und werden von Git ignoriert. Das Löschen lokaler Werte ändert keinen Discord-Kontostand.

Vor Updates die Anwendung stoppen und .env sowie data/ privat außerhalb des Repositorys sichern. Im gestoppten Zustand wiederherstellen, Abhängigkeiten installieren und starten. Beschädigte Dateien lösen einen Fehler aus. Client-Eigenschaften werden ohne Kontotoken von cordapi.dolfi.es angefragt.

<a id="development"></a>
## Entwicklung und Struktur

Nach Änderungen direkte Routen, Neuladen, Formularvalidierung, Designs, Sprachwechsel und RTL prüfen. Alle 15 Wörterbücher und Screenshots aktuell halten. Diese Version enthält keine automatisierte Testsuite.

| Datei | Aufgabe |
| --- | --- |
| `index.js` | Start und Herunterfahren. |
| `src/config.js · src/hosting.js` | Konfiguration und Konstanten. |
| `src/server.js` | HTTP-Routen, Dateien und SSE. |
| `src/http.js · src/validation.js` | Begrenztes JSON und Eingabeprüfung. |
| `src/storage.js` | Atomare Fortschrittsspeicherung. |
| `src/app.js` | Status, Sperren und Sitzungen. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | Anmeldung, Katalog und vorhandene Telemetrie. |
| `src/live.js` | Go-Live-Signalisierung und Zuschauer. |
| `public/app.js` | Navigation, Formulare und Status. |
| `public/i18n.js · public/theme.js` | Sprachen, Einstellungen und Übergänge. |
| `public/locales/` | 15 Wörterbücher. |
| `readme/` | Übersetzungen und Screenshots. |

<a id="troubleshooting"></a>
## Fehlerbehebung

| Problem | Prüfung |
| --- | --- |
| Node-Version wird abgelehnt | Node.js 22+ verwenden und npm ci ausführen. |
| Panel startet nicht | .env, Port und Anmeldefehler prüfen. |
| Aktion deaktiviert | Verbindung, Cookie oder Zuschauertoken prüfen. |
| Ungültige ID | Echte IDs mit 17–20 Ziffern nutzen. |
| Beschädigter Fortschritt | Stoppen, sichern und progress.json reparieren. |
| HTTP-Erfolg ohne Abzeichen | Discord entscheidet; das Panel bestätigt die Vergabe nicht. |
| Go Live ohne Video | Vollständige Aufnahme und Videoübertragung fehlen. |

<a id="license"></a>
## Mitwirkung und Lizenz

Dieses Projekt ist Open Source unter der MIT-Lizenz. Nutzung, Änderung, Weitergabe und kommerzielle Nutzung einschließlich des Verkaufs von Kopien sind erlaubt. Urheberrechts- und Erlaubnisvermerk müssen in Kopien oder wesentlichen Teilen der Software erhalten bleiben. Die Software wird ohne Gewährleistung bereitgestellt. Abhängigkeiten behalten ihre eigenen Lizenzen.

[MIT License](../LICENSE)

discord.js-selfbot-v13@3.7.1 ist in npm als veraltet/nicht mehr unterstützt markiert. Das Projekt gehört nicht zu Discord; Kontoautomatisierung kann dessen Regeln verletzen. Reale Kontovorgänge und Abzeichen wurden nicht bestätigt. Beiträge dürfen keine Geheimnisse enthalten.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
