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

<p align="center" dir="auto"><sub>Captures du répertoire des badges Discord. <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">Un tableau de bord Discord ciblé. Cinq sections. Quinze langues. Votre espace local.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <strong dir="auto">Français</strong> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![Anglais · thème sombre](images/panel-dark.png)

Mayor Badges est une application web locale de Mayor Cloud pour organiser la télémétrie des jeux, des diffusions et des sessions passées, ainsi que les connexions Go Live. Suivez les totaux locaux et les journaux en direct dans une interface noire et blanche. Aucun serveur de base de données ni compilation frontend n’est nécessaire.

## Sommaire

- [Fonctionnalités](#features)
- [Captures d’écran](#screenshots)
- [Prérequis](#requirements)
- [Démarrage rapide](#quick-start)
- [Variables d’environnement](#environment)
- [Utiliser le panneau](#workflow)
- [Langues et thèmes](#languages)
- [Stockage, confidentialité et sauvegardes](#storage)
- [Développement et structure](#development)
- [Dépannage](#troubleshooting)
- [Contribution et licence](#license)

<a id="features"></a>
## Fonctionnalités

| Domaine | Inclus |
| --- | --- |
| Sections | Cinq routes avec accès direct, rechargement et navigation historique. |
| Thème | Thèmes sombre, clair et système, transition circulaire et réduction des animations. |
| Langue | 15 langues ; disposition RTL pour l’arabe, le kurde et le persan. |
| Méthode | Menus personnalisés, sélection visible, défilement et clavier. |
| Journaux | Journaux SSE en direct, historique limité et effacement. |
| Vue d’ensemble | Progression validée, écriture atomique et comptage des requêtes acceptées. |

Les workflows produisent des événements synthétiques. Une réponse HTTP positive ne confirme ni un badge Discord ni du temps de jeu réel. Go Live gère la signalisation et un spectateur, sans capture ni encodage vidéo complet. Aucun badge ou délai de synchronisation n’est garanti.

<a id="screenshots"></a>
## Captures d’écran

Captures réelles d’un aperçu local déconnecté, sans compte ni action Discord. Les zéros et boutons désactivés représentent cette configuration incomplète. Les valeurs saisies ne sont pas des résultats obtenus. Cliquez pour agrandir.

**Arabe · thème clair et RTL**

![Arabe · thème clair et RTL](images/panel-arabic.png)

| Menu de langues personnalisé | Menu de stratégie personnalisé |
| --- | --- |
| [![Menu de langues personnalisé](images/language-menu.png)](images/language-menu.png) | [![Menu de stratégie personnalisé](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>Disposition compacte et apparence</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="Disposition compacte et apparence" width="360"></a></p>

</details>

<a id="requirements"></a>
## Prérequis

Utilisez Node.js 22+, npm, un dossier accessible en écriture et un navigateur JavaScript. Le backend nécessite des connexions persistantes à Discord ; l’interface utilise Google Fonts. Localhost est le réglage par défaut. L’hébergement doit fournir un processus Node.js permanent et un stockage accessible en écriture ; un hébergement statique ou des fonctions serverless brèves ne conviennent pas.

<a id="quick-start"></a>
## Démarrage rapide

Téléchargez le code et ouvrez un terminal à la racine du projet. Installez les dépendances verrouillées, créez et remplissez .env, puis démarrez. La copie ci-dessous concerne une nouvelle installation : conservez votre .env lors des mises à jour.

**1. Installer les dépendances**

```sh
npm ci
```

**2. Créer la configuration**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. Démarrer**

```sh
npm start
```

L’adresse par défaut est http://127.0.0.1:3847/. Le compte est authentifié avant le lancement du panneau. En cas d’échec, consultez le terminal. Ctrl+C arrête le processus. Redémarrez après chaque modification de .env.

### Localhost et auto-hébergement

En local, conservez HOST=127.0.0.1 et PORT=3847. Pour toutes les interfaces, utilisez HOST=0.0.0.0. Installez avec npm ci et démarrez avec npm start. Les variables peuvent venir de l’environnement ; .env est optionnel. Redémarrez après modification.

```dotenv
HOST=0.0.0.0
```

Utilisez le PORT fourni par l’hébergeur ; sinon 3847. Toutes les variables peuvent venir de l’environnement sans fichier .env. Redémarrez après modification. Un proxy sur la même machine permet HOST=127.0.0.1 ; les conteneurs demandent généralement HOST=0.0.0.0. Terminez HTTPS au proxy, transmettez Host, Authorization et toutes les routes, dont /api/events ; désactivez la mise en tampon SSE et autorisez les réponses persistantes. Conservez data/ sur un volume persistant et une seule instance par dossier de données. L’ouverture du navigateur est désactivée automatiquement à distance ou avec NODE_ENV=production. Tests locaux uniquement, sans hébergeur ni compte Discord réel.

<a id="environment"></a>
## Variables d’environnement

| Variable | Rôle |
| --- | --- |
| `DISCORD_TOKEN` | Jeton du compte requis par le backend ; pas de connexion OAuth Embed Builder. |
| `VIEWER_TOKEN` | Jeton d’un compte spectateur distinct du compte principal. |
| `CF_CLEARANCE` | Cookie exigé par le workflow actuel ; aucun badge garanti. |
| `GUILD_ID` | Véritable identifiant du serveur, utilisé par les diffusions et l’historique. |
| `VOICE_CHANNEL_ID` | Véritable identifiant du salon vocal. |
| `PORT` | Port de 1 à 65535 ; défaut 3847. |
| `HOST` | Adresse d’écoute ; 127.0.0.1 par défaut, 0.0.0.0 pour toutes les interfaces IPv4. |

Conservez les jetons et cookies dans un .env privé ou les secrets de l’hébergeur. Ne les publiez jamais dans Git, les tickets ou les captures. L’API ne renvoie pas les identifiants du compte.

<a id="workflow"></a>
## Utiliser le panneau

Consultez la vue d’ensemble, choisissez une section, vérifiez les paramètres puis lisez les journaux. Un verrou évite les opérations longues concurrentes. Les actions indisponibles sont désactivées. Les échecs n’ajoutent aucune progression. / ouvre la vue d’ensemble ; les routes inconnues renvoient 404.

| Route | Fonction |
| --- | --- |
| `/overview` | Totaux des requêtes acceptées et taille du catalogue ; pas des badges vérifiés. |
| `/games` | Nombre de jeux et heures par jeu. Un nombre vide utilise tout le catalogue. |
| `/stream` | Heures, stratégie et contrôles Go Live séparés ; identifiants réels requis. |
| `/history` | Télémétrie de sessions passées avec les identifiants configurés. |
| `/logs` | Messages de diagnostic en direct et effacement de l’historique en mémoire. |

<a id="languages"></a>
## Langues et thèmes

Dans le menu du compte, choisissez Langue ou Thème. Le menu personnalisé accepte les flèches, Home, End et Entrée. Les préférences restent dans ce navigateur. La réduction des animations est respectée. Les diagnostics bruts restent en anglais ; les textes et niveaux des journaux sont traduits.

| Code | Langue | LTR / RTL |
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
## Stockage, confidentialité et sauvegardes

npm ci recrée node_modules/. Le démarrage crée data/ : progress.json contient les totaux locaux et detectables.json le catalogue. Ces dossiers sont absents de la distribution et ignorés par Git. Supprimer la progression ne change pas le compte Discord.

Avant une mise à jour, arrêtez l’application et sauvegardez .env et data/ en privé, hors dépôt. Restaurez à l’arrêt, puis installez et redémarrez. Un fichier corrompu génère une erreur explicite. Les propriétés du client sont demandées à cordapi.dolfi.es sans jeton de compte.

<a id="development"></a>
## Développement et structure

Après modification, vérifiez les routes directes, le rechargement, la validation des formulaires, les thèmes, les langues et le RTL. Maintenez les 15 dictionnaires et les captures à jour. Cette version ne contient pas de suite de tests automatisés.

| Fichier | Responsabilité |
| --- | --- |
| `index.js` | Démarrage et arrêt. |
| `src/config.js · src/hosting.js` | Configuration et constantes. |
| `src/server.js` | Routes HTTP, fichiers et SSE. |
| `src/http.js · src/validation.js` | Lecture JSON limitée et validation. |
| `src/storage.js` | Persistance atomique de la progression. |
| `src/app.js` | État, verrou et sessions. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | Connexion, catalogue et télémétrie existante. |
| `src/live.js` | Signalisation Go Live et spectateur. |
| `public/app.js` | Navigation, formulaires et état. |
| `public/i18n.js · public/theme.js` | Langues, préférences et transitions. |
| `public/locales/` | 15 dictionnaires. |
| `readme/` | Traductions et captures. |

<a id="troubleshooting"></a>
## Dépannage

| Problème | Vérification |
| --- | --- |
| Erreur de version Node | Utilisez Node.js 22+ puis npm ci. |
| Le panneau ne démarre pas | Vérifiez .env, le port et les erreurs de connexion. |
| Action désactivée | Vérifiez la connexion, le cookie ou le jeton spectateur. |
| Identifiant invalide | Utilisez 17 à 20 chiffres réels. |
| Progression corrompue | Arrêtez, sauvegardez et réparez progress.json. |
| Succès HTTP sans badge | Discord décide de l’attribution ; le panneau ne la vérifie pas. |
| Go Live sans vidéo | La capture et l’émission vidéo complètes ne sont pas implémentées. |

<a id="license"></a>
## Contribution et licence

Ce projet est open source sous licence MIT. L’utilisation, la modification, la redistribution et l’usage commercial, y compris la vente de copies, sont autorisés. Conservez les mentions de droit d’auteur et d’autorisation dans les copies ou parties substantielles du logiciel. Le logiciel est fourni sans garantie. Les dépendances conservent leurs propres licences.

[MIT License](../LICENSE)

discord.js-selfbot-v13@3.7.1 est signalée comme obsolète/non maintenue dans npm. Ce projet est indépendant de Discord ; l’automatisation des comptes peut enfreindre ses règles. Les opérations réelles et les badges ne sont pas vérifiés. Ne fournissez aucun secret dans une contribution.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
