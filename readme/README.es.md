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

<p align="center" dir="auto"><sub>Capturas del directorio de insignias de Discord. <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">Un panel de Discord centrado en lo esencial. Cinco secciones. Quince idiomas. Tu espacio local.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <strong dir="auto">Español</strong> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![Inglés · tema oscuro](images/panel-dark.png)

Mayor Badges es una aplicación local de Mayor Cloud para organizar la telemetría de juegos, transmisiones, sesiones anteriores y conexiones Go Live. Consulta los totales locales y registros en directo en una interfaz en blanco y negro, sin compilar el frontend ni instalar un servidor de base de datos.

## Contenido

- [Funciones](#features)
- [Capturas de pantalla](#screenshots)
- [Requisitos](#requirements)
- [Inicio rápido](#quick-start)
- [Variables de entorno](#environment)
- [Uso del panel](#workflow)
- [Idiomas y temas](#languages)
- [Almacenamiento, privacidad y copias](#storage)
- [Desarrollo y estructura](#development)
- [Solución de problemas](#troubleshooting)
- [Contribuciones y licencia](#license)

<a id="features"></a>
## Funciones

| Área | Incluye |
| --- | --- |
| Secciones | Cinco rutas directas con recarga e historial de navegación. |
| Tema | Temas oscuro, claro y del sistema con transición circular. |
| Idioma | 15 idiomas y RTL para árabe, kurdo y persa. |
| Método | Menús propios con selección, desplazamiento y teclado. |
| Registros | Registros SSE en directo con historial limitado y borrado. |
| Resumen | Datos validados, escritura atómica y recuento de solicitudes aceptadas. |

La telemetría genera eventos sintéticos. Un éxito HTTP no confirma insignias ni tiempo de juego real. Go Live administra señalización y un espectador, sin captura o codificación de vídeo completa. No se garantizan insignias ni plazos de sincronización.

<a id="screenshots"></a>
## Capturas de pantalla

Capturas reales de una vista local desconectada, sin cuenta ni operaciones Discord. Los ceros y botones inactivos reflejan la falta de configuración; los valores de entrada no son logros. Haz clic para ampliar.

**Árabe · tema claro y RTL**

![Árabe · tema claro y RTL](images/panel-arabic.png)

| Menú de idiomas personalizado | Menú de estrategia personalizado |
| --- | --- |
| [![Menú de idiomas personalizado](images/language-menu.png)](images/language-menu.png) | [![Menú de estrategia personalizado](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>Vista compacta y apariencia</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="Vista compacta y apariencia" width="360"></a></p>

</details>

<a id="requirements"></a>
## Requisitos

Necesitas Node.js 22+, npm, una carpeta escribible y un navegador JavaScript. El backend necesita conexiones persistentes con Discord; la interfaz usa Google Fonts. Localhost es el valor predeterminado. El alojamiento debe mantener un proceso Node.js y almacenamiento escribible; los sitios estáticos y las funciones serverless de corta duración no sirven.

<a id="quick-start"></a>
## Inicio rápido

Descarga el código y abre una terminal en la raíz. Instala las dependencias fijadas, crea y completa .env y ejecuta la aplicación. Conserva tu .env al actualizar; el comando de copia es para instalaciones nuevas.

**1. Instalar dependencias**

```sh
npm ci
```

**2. Crear configuración**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. Iniciar**

```sh
npm start
```

La dirección predeterminada es http://127.0.0.1:3847/. La autenticación precede al inicio del panel. Consulta los errores en la terminal. Ctrl+C detiene el proceso; reinicia tras editar .env.

### Localhost y alojamiento propio

En local conserva HOST=127.0.0.1 y PORT=3847. Para todas las interfaces usa HOST=0.0.0.0. Instala con npm ci e inicia con npm start. Las variables pueden venir del entorno; .env es opcional. Reinicia tras cambios.

```dotenv
HOST=0.0.0.0
```

Usa el PORT proporcionado por el alojamiento; por defecto 3847. Puedes definir todas las variables en el entorno sin archivo .env. Reinicia tras los cambios. Un proxy en la misma máquina permite HOST=127.0.0.1; los contenedores suelen necesitar HOST=0.0.0.0. Termina HTTPS en el proxy, conserva Host y Authorization y reenvía todas las rutas, incluida /api/events; desactiva el búfer SSE y permite respuestas persistentes. Conserva data/ en un volumen persistente y ejecuta una instancia por carpeta de datos. El navegador no se abre automáticamente en configuración externa o NODE_ENV=production. Pruebas locales, sin proveedor ni cuenta Discord real.

<a id="environment"></a>
## Variables de entorno

| Variable | Finalidad |
| --- | --- |
| `DISCORD_TOKEN` | Token de cuenta requerido; no usa OAuth de Embed Builder. |
| `VIEWER_TOKEN` | Token de un espectador distinto de la cuenta principal. |
| `CF_CLEARANCE` | Cookie exigida por la telemetría actual; no garantiza insignias. |
| `GUILD_ID` | ID real del servidor para transmisiones e historial. |
| `VOICE_CHANNEL_ID` | ID real del canal de voz. |
| `PORT` | Puerto 1–65535; predeterminado 3847. |
| `HOST` | Dirección de escucha; 127.0.0.1 por defecto, 0.0.0.0 para todas las interfaces IPv4. |

Guarda tokens y cookies en un .env privado o en los secretos del host. Nunca los publiques en Git, issues ni capturas. La API no devuelve credenciales de la cuenta.

<a id="workflow"></a>
## Uso del panel

Revisa Resumen, abre una sección, comprueba los campos y consulta Registros. Un bloqueo evita tareas largas simultáneas. Las acciones sin requisitos están deshabilitadas y los fallos no suman progreso. / abre Resumen; las rutas desconocidas devuelven 404.

| Ruta | Función |
| --- | --- |
| `/overview` | Solicitudes aceptadas y tamaño del catálogo; no insignias verificadas. |
| `/games` | Cantidad y horas por juego; cantidad vacía usa todo el catálogo. |
| `/stream` | Horas, estrategia y controles Go Live separados; requiere IDs reales. |
| `/history` | Telemetría de transmisiones anteriores con IDs configurados. |
| `/logs` | Diagnóstico en directo y borrado del historial en memoria. |

<a id="languages"></a>
## Idiomas y temas

En el menú de cuenta elige Idioma o Tema. Flechas, Home, End y Enter controlan el menú personalizado. Las preferencias persisten en el navegador y se respeta la reducción de movimiento. Los diagnósticos originales siguen en inglés; la interfaz y los niveles están traducidos.

| Code | Idioma | LTR / RTL |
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
## Almacenamiento, privacidad y copias

npm ci recrea node_modules/. Al iniciar se crea data/: progress.json guarda totales y detectables.json el catálogo. Ambos directorios se excluyen de la versión y Git. Borrar el progreso local no modifica el estado de Discord.

Detén la aplicación y copia .env y data/ a una ubicación privada antes de actualizar. Restaura con la aplicación detenida y reinstala las dependencias. Los archivos dañados producen un error explícito. Se consultan propiedades en cordapi.dolfi.es sin enviar el token de cuenta.

<a id="development"></a>
## Desarrollo y estructura

Tras los cambios, revisa rutas directas, recargas, validación de formularios, temas, idiomas y RTL. Mantén actualizados los 15 diccionarios y las capturas. Esta versión no incluye pruebas automatizadas.

| Archivo | Responsabilidad |
| --- | --- |
| `index.js` | Inicio y cierre. |
| `src/config.js · src/hosting.js` | Configuración y constantes. |
| `src/server.js` | Rutas HTTP, archivos y SSE. |
| `src/http.js · src/validation.js` | Lectura JSON limitada y validación. |
| `src/storage.js` | Persistencia atómica del progreso. |
| `src/app.js` | Estado, bloqueo y sesiones. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | Inicio de sesión, catálogo y telemetría existente. |
| `src/live.js` | Señalización Go Live y espectador. |
| `public/app.js` | Navegación, formularios y estado. |
| `public/i18n.js · public/theme.js` | Idiomas, preferencias y transiciones. |
| `public/locales/` | 15 diccionarios. |
| `readme/` | Traducciones y capturas. |

<a id="troubleshooting"></a>
## Solución de problemas

| Problema | Comprobación |
| --- | --- |
| Versión Node incompatible | Usa Node.js 22+ y npm ci. |
| No abre el panel | Comprueba .env, puerto y errores de acceso. |
| Acción deshabilitada | Comprueba conexión, cookie o token del espectador. |
| ID inválido | Usa IDs reales de 17–20 dígitos. |
| Progreso dañado | Detén, guarda una copia y repara progress.json. |
| Éxito HTTP sin insignia | Discord decide la concesión; el panel no la verifica. |
| Go Live sin vídeo | Falta la captura y transmisión completa de vídeo. |

<a id="license"></a>
## Contribuciones y licencia

Este proyecto es de código abierto bajo la licencia MIT. Se permiten el uso, la modificación, la redistribución y el uso comercial, incluida la venta de copias. Conserva los avisos de copyright y permiso en las copias o partes sustanciales del software. El software se proporciona sin garantía. Las dependencias conservan sus propias licencias.

[MIT License](../LICENSE)

npm marca discord.js-selfbot-v13@3.7.1 como obsoleta y sin soporte. El proyecto no pertenece a Discord y automatizar cuentas puede incumplir sus reglas. No se han verificado operaciones reales ni insignias. No incluyas secretos en contribuciones.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
