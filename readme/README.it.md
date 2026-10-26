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

<p align="center" dir="auto"><sub>Schermate del catalogo dei badge di Discord. <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">Un pannello Discord essenziale. Cinque sezioni. Quindici lingue. Il tuo spazio locale.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <strong dir="auto">Italiano</strong> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![Inglese · tema scuro](images/panel-dark.png)

Mayor Badges è una web app locale di Mayor Cloud per telemetria di giochi, streaming, sessioni passate e connessioni Go Live. Segui i totali locali e i registri in diretta con un’interfaccia in bianco e nero. Non servono compilazione frontend o server database separati.

## Indice

- [Funzionalità](#features)
- [Schermate](#screenshots)
- [Requisiti](#requirements)
- [Avvio rapido](#quick-start)
- [Variabili d’ambiente](#environment)
- [Uso del pannello](#workflow)
- [Lingue e temi](#languages)
- [Archiviazione, privacy e backup](#storage)
- [Sviluppo e struttura](#development)
- [Risoluzione dei problemi](#troubleshooting)
- [Contributi e licenza](#license)

<a id="features"></a>
## Funzionalità

| Area | Incluso |
| --- | --- |
| Sezioni | Cinque percorsi diretti con ricarica e cronologia del browser. |
| Tema | Temi scuro, chiaro e di sistema con transizione circolare. |
| Lingua | 15 lingue e RTL per arabo, curdo e persiano. |
| Metodo | Menu personalizzati con selezione, scorrimento e tastiera. |
| Registri | Registri SSE in diretta con cronologia limitata e cancellazione. |
| Panoramica | Dati validati, scrittura atomica e conteggio delle richieste accettate. |

La telemetria genera eventi sintetici. Il successo HTTP non conferma badge o tempo di gioco reale. Go Live gestisce segnalazione e spettatore, senza cattura dello schermo o codifica video completa. Nessuna garanzia sui badge o sui tempi.

<a id="screenshots"></a>
## Schermate

Schermate reali di un’anteprima locale disconnessa, senza account o operazioni Discord. Zeri e pulsanti disattivati riflettono la configurazione assente; i valori inseriti non sono risultati ottenuti. Clicca per ingrandire.

**Arabo · tema chiaro e RTL**

![Arabo · tema chiaro e RTL](images/panel-arabic.png)

| Menu lingue personalizzato | Menu strategia personalizzato |
| --- | --- |
| [![Menu lingue personalizzato](images/language-menu.png)](images/language-menu.png) | [![Menu strategia personalizzato](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>Vista compatta e aspetto</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="Vista compatta e aspetto" width="360"></a></p>

</details>

<a id="requirements"></a>
## Requisiti

Servono Node.js 22+, npm, una cartella scrivibile e un browser JavaScript. Il backend richiede connessioni persistenti a Discord; l’interfaccia usa Google Fonts. Localhost è la modalità predefinita. L’hosting deve supportare un processo Node.js continuo e memoria scrivibile; hosting statico e funzioni serverless brevi non sono adatti.

<a id="quick-start"></a>
## Avvio rapido

Scarica il codice e apri un terminale nella cartella principale. Installa le dipendenze bloccate, crea e compila .env, quindi avvia. Durante gli aggiornamenti conserva il tuo .env: la copia è per nuove installazioni.

**1. Installare le dipendenze**

```sh
npm ci
```

**2. Creare la configurazione**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. Avviare**

```sh
npm start
```

Indirizzo predefinito: http://127.0.0.1:3847/. L’autenticazione precede l’avvio del pannello. Leggi gli errori nel terminale. Ctrl+C arresta il processo; riavvia dopo modifiche a .env.

### Localhost e hosting autonomo

In locale mantieni HOST=127.0.0.1 e PORT=3847. Per tutte le interfacce usa HOST=0.0.0.0. Installa con npm ci e avvia con npm start. Le variabili possono arrivare dall’ambiente; .env è opzionale. Riavvia dopo le modifiche.

```dotenv
HOST=0.0.0.0
```

Usa il PORT fornito dal provider; il valore predefinito è 3847. Tutte le variabili possono arrivare dall’ambiente senza file .env. Riavvia dopo le modifiche. Un proxy sulla stessa macchina consente HOST=127.0.0.1; i container richiedono solitamente HOST=0.0.0.0. Termina HTTPS sul proxy, inoltra Host, Authorization e tutte le rotte, inclusa /api/events; disabilita il buffering SSE e consenti risposte persistenti. Conserva data/ su un volume persistente ed esegui una sola istanza per cartella dati. Il browser non si apre automaticamente con configurazione esterna o NODE_ENV=production. Test locali senza provider o account Discord reale.

<a id="environment"></a>
## Variabili d’ambiente

| Variabile | Scopo |
| --- | --- |
| `DISCORD_TOKEN` | Token account richiesto; non usa OAuth di Embed Builder. |
| `VIEWER_TOKEN` | Token di uno spettatore diverso dall’account principale. |
| `CF_CLEARANCE` | Cookie richiesto dalla telemetria attuale; nessuna garanzia di badge. |
| `GUILD_ID` | ID reale del server per streaming e cronologia. |
| `VOICE_CHANNEL_ID` | ID reale del canale vocale. |
| `PORT` | Porta 1–65535; predefinita 3847. |
| `HOST` | Indirizzo di ascolto; predefinito 127.0.0.1, 0.0.0.0 per tutte le interfacce IPv4. |

Conserva token e cookie in un .env privato o nei segreti del provider. Non pubblicarli in Git, issue o screenshot. L’API non restituisce le credenziali dell’account.

<a id="workflow"></a>
## Uso del pannello

Controlla Panoramica, scegli la sezione, rivedi i campi e leggi i registri. Un blocco impedisce operazioni lunghe concorrenti. Azioni non disponibili sono disattivate; gli errori non aumentano i totali. / apre Panoramica; percorsi sconosciuti restituiscono 404.

| Percorso | Funzione |
| --- | --- |
| `/overview` | Richieste accettate e dimensione catalogo, non badge verificati. |
| `/games` | Numero e ore per gioco; numero vuoto usa tutto il catalogo. |
| `/stream` | Ore, strategia e controlli Go Live separati; ID reali richiesti. |
| `/history` | Telemetria storica con gli ID configurati. |
| `/logs` | Diagnostica in diretta e cancellazione della cronologia in memoria. |

<a id="languages"></a>
## Lingue e temi

Nel menu account scegli Lingua o Tema. Frecce, Home, End ed Enter controllano il menu personalizzato. Le preferenze restano nel browser e il movimento ridotto è rispettato. I messaggi diagnostici originali rimangono inglesi; interfaccia e livelli sono tradotti.

| Code | Lingua | LTR / RTL |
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
## Archiviazione, privacy e backup

npm ci ricrea node_modules/. All’avvio viene creata data/: progress.json contiene i totali, detectables.json il catalogo. Le cartelle sono escluse dalla distribuzione e da Git. Cancellare i dati locali non cambia l’account Discord.

Prima di aggiornare, arresta l’app e copia .env e data/ in un luogo privato esterno. Ripristina ad app ferma, installa e riavvia. I file corrotti producono errori espliciti. Le proprietà client sono richieste a cordapi.dolfi.es senza il token dell’account.

<a id="development"></a>
## Sviluppo e struttura

Dopo le modifiche, verifica rotte dirette, ricaricamento, validazione dei moduli, temi, lingue e RTL. Mantieni aggiornati i 15 dizionari e le schermate. Questa versione non include una suite di test automatici.

| File | Responsabilità |
| --- | --- |
| `index.js` | Avvio e arresto. |
| `src/config.js · src/hosting.js` | Configurazione e costanti. |
| `src/server.js` | Percorsi HTTP, file e SSE. |
| `src/http.js · src/validation.js` | JSON limitato e validazione. |
| `src/storage.js` | Persistenza atomica. |
| `src/app.js` | Stato, blocchi e sessioni. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | Accesso, catalogo e telemetria esistente. |
| `src/live.js` | Segnalazione Go Live e spettatore. |
| `public/app.js` | Navigazione, moduli e stato. |
| `public/i18n.js · public/theme.js` | Lingue, preferenze e transizioni. |
| `public/locales/` | 15 dizionari. |
| `readme/` | Traduzioni e schermate. |

<a id="troubleshooting"></a>
## Risoluzione dei problemi

| Problema | Controllo |
| --- | --- |
| Versione Node incompatibile | Usa Node.js 22+ e npm ci. |
| Il pannello non si apre | Controlla .env, porta e autenticazione. |
| Azione disattivata | Controlla connessione, cookie o token spettatore. |
| ID non valido | Usa ID reali di 17–20 cifre. |
| Dati corrotti | Ferma, salva una copia e ripara progress.json. |
| HTTP riuscito senza badge | Discord decide l’assegnazione; il pannello non la verifica. |
| Go Live senza video | Mancano cattura e trasmissione video complete. |

<a id="license"></a>
## Contributi e licenza

Il progetto è open source con licenza MIT. Sono consentiti uso, modifica, redistribuzione e uso commerciale, inclusa la vendita di copie. Conserva gli avvisi di copyright e di autorizzazione nelle copie o nelle parti sostanziali del software. Il software è fornito senza garanzia. Le dipendenze mantengono le proprie licenze.

[MIT License](../LICENSE)

discord.js-selfbot-v13@3.7.1 è indicata da npm come obsoleta e non supportata. Il progetto non è di Discord; automatizzare account può violarne le regole. Operazioni reali e badge non sono verificati. Non includere segreti nei contributi.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
