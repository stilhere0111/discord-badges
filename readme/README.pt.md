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

<p align="center" dir="auto"><sub>Capturas do diretório de distintivos do Discord. <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">Um painel Discord focado. Cinco secções. Quinze idiomas. O teu espaço local.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <strong dir="auto">Português</strong> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![Inglês · tema escuro](images/panel-dark.png)

Mayor Badges é uma aplicação local da Mayor Cloud para telemetria de jogos, transmissões, sessões anteriores e ligações Go Live. Acompanha totais locais e registos em direto numa interface a preto e branco, sem compilação do frontend nem servidor de base de dados separado.

## Conteúdo

- [Funcionalidades](#features)
- [Capturas de ecrã](#screenshots)
- [Requisitos](#requirements)
- [Início rápido](#quick-start)
- [Variáveis de ambiente](#environment)
- [Utilizar o painel](#workflow)
- [Idiomas e temas](#languages)
- [Armazenamento, privacidade e cópias](#storage)
- [Desenvolvimento e estrutura](#development)
- [Resolução de problemas](#troubleshooting)
- [Contribuições e licença](#license)

<a id="features"></a>
## Funcionalidades

| Área | Incluído |
| --- | --- |
| Secções | Cinco rotas diretas com atualização e navegação no histórico. |
| Tema | Temas escuro, claro e do sistema com transição circular. |
| Idioma | 15 idiomas e RTL para árabe, curdo e persa. |
| Método | Menus próprios com seleção, deslocamento e teclado. |
| Registos | Registos SSE em direto, histórico limitado e limpeza. |
| Visão geral | Dados validados, gravação atómica e contagem de pedidos aceites. |

A telemetria gera eventos sintéticos. Sucesso HTTP não confirma emblemas nem tempo de jogo real. Go Live gere sinalização e um espectador, sem captura ou codificação de vídeo completa. Não existem garantias de emblemas ou prazos.

<a id="screenshots"></a>
## Capturas de ecrã

Capturas reais de uma pré-visualização local desligada, sem conta nem operações Discord. Zeros e botões desativados mostram a falta de configuração; valores de entrada não são resultados. Clica para ampliar.

**Árabe · tema claro e RTL**

![Árabe · tema claro e RTL](images/panel-arabic.png)

| Menu de idiomas personalizado | Menu de estratégia personalizado |
| --- | --- |
| [![Menu de idiomas personalizado](images/language-menu.png)](images/language-menu.png) | [![Menu de estratégia personalizado](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>Vista compacta e aparência</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="Vista compacta e aparência" width="360"></a></p>

</details>

<a id="requirements"></a>
## Requisitos

Precisas de Node.js 22+, npm, pasta gravável e navegador JavaScript. O backend precisa de ligações persistentes ao Discord; a interface usa Google Fonts. Localhost é o padrão. O alojamento deve suportar um processo Node.js contínuo e armazenamento gravável; alojamento estático e funções serverless curtas não servem.

<a id="quick-start"></a>
## Início rápido

Descarrega o código e abre um terminal na raiz. Instala as dependências bloqueadas, cria e preenche .env, depois inicia. Guarda o .env existente nas atualizações; os comandos de cópia são para instalações novas.

**1. Instalar dependências**

```sh
npm ci
```

**2. Criar configuração**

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

Endereço padrão: http://127.0.0.1:3847/. A autenticação acontece antes de abrir o painel. Consulta os erros no terminal. Ctrl+C para o processo. Reinicia depois de alterar .env.

### Localhost e alojamento próprio

Localmente mantém HOST=127.0.0.1 e PORT=3847. Para todas as interfaces usa HOST=0.0.0.0. Instala com npm ci e inicia com npm start. As variáveis podem vir do ambiente; .env é opcional. Reinicia após alterações.

```dotenv
HOST=0.0.0.0
```

Usa o PORT fornecido pelo alojamento; o padrão é 3847. Todas as variáveis podem vir do ambiente, sem ficheiro .env. Reinicia após alterações. Um proxy na mesma máquina permite HOST=127.0.0.1; contentores normalmente precisam de HOST=0.0.0.0. Termina HTTPS no proxy, preserva Host e Authorization e encaminha todas as rotas, incluindo /api/events; desativa o buffer SSE e permite respostas persistentes. Mantém data/ num volume persistente e uma instância por pasta de dados. A abertura do navegador fica automaticamente desativada em configuração externa ou NODE_ENV=production. Testes locais sem fornecedor ou conta Discord real.

<a id="environment"></a>
## Variáveis de ambiente

| Variável | Finalidade |
| --- | --- |
| `DISCORD_TOKEN` | Token da conta obrigatório; não usa OAuth do Embed Builder. |
| `VIEWER_TOKEN` | Token de um espectador diferente da conta principal. |
| `CF_CLEARANCE` | Cookie exigido pela telemetria; sem garantia de emblemas. |
| `GUILD_ID` | ID real do servidor para transmissões e histórico. |
| `VOICE_CHANNEL_ID` | ID real do canal de voz. |
| `PORT` | Porta 1–65535; padrão 3847. |
| `HOST` | Endereço de escuta; padrão 127.0.0.1, 0.0.0.0 para todas as interfaces IPv4. |

Guarda tokens e cookies num .env privado ou nos segredos do alojamento. Nunca os publiques no Git, issues ou capturas. A API não devolve credenciais da conta.

<a id="workflow"></a>
## Utilizar o painel

Consulta a visão geral, escolhe a secção, verifica os campos e acompanha os registos. Um bloqueio evita tarefas longas concorrentes. Ações indisponíveis ficam desativadas e falhas não somam progresso. / abre a visão geral; rotas desconhecidas devolvem 404.

| Rota | Função |
| --- | --- |
| `/overview` | Pedidos aceites e dimensão do catálogo; não emblemas verificados. |
| `/games` | Quantidade e horas por jogo; vazio utiliza o catálogo completo. |
| `/stream` | Horas, estratégia e controlos Go Live separados; IDs reais obrigatórios. |
| `/history` | Telemetria histórica com IDs configurados. |
| `/logs` | Diagnóstico em direto e limpeza do histórico em memória. |

<a id="languages"></a>
## Idiomas e temas

Escolhe Idioma ou Tema no menu da conta. O menu próprio aceita setas, Home, End e Enter. As preferências ficam no navegador e respeitam movimento reduzido. Diagnósticos originais permanecem em inglês; interface e níveis são traduzidos.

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
## Armazenamento, privacidade e cópias

npm ci recria node_modules/. O arranque cria data/: progress.json guarda totais e detectables.json o catálogo. As pastas não fazem parte da versão e são ignoradas pelo Git. Apagar progresso local não altera o Discord.

Antes de atualizar, para a aplicação e copia .env e data/ para um local privado externo. Restaura com a aplicação parada, instala dependências e reinicia. Ficheiros danificados geram erros explícitos. As propriedades são pedidas a cordapi.dolfi.es sem token da conta.

<a id="development"></a>
## Desenvolvimento e estrutura

Após alterações, verifica rotas diretas, recarregamento, validação de formulários, temas, idiomas e RTL. Mantém os 15 dicionários e as imagens atualizados. Esta versão não inclui testes automatizados.

| Ficheiro | Responsabilidade |
| --- | --- |
| `index.js` | Arranque e paragem. |
| `src/config.js · src/hosting.js` | Configuração e constantes. |
| `src/server.js` | Rotas HTTP, ficheiros e SSE. |
| `src/http.js · src/validation.js` | JSON limitado e validação. |
| `src/storage.js` | Persistência atómica. |
| `src/app.js` | Estado, bloqueio e sessões. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | Autenticação, catálogo e telemetria existente. |
| `src/live.js` | Sinalização Go Live e espectador. |
| `public/app.js` | Navegação, formulários e estado. |
| `public/i18n.js · public/theme.js` | Idiomas, preferências e transições. |
| `public/locales/` | 15 dicionários. |
| `readme/` | Traduções e capturas. |

<a id="troubleshooting"></a>
## Resolução de problemas

| Problema | Verificação |
| --- | --- |
| Node incompatível | Usa Node.js 22+ e npm ci. |
| Painel não abre | Verifica .env, porta e autenticação. |
| Ação desativada | Verifica ligação, cookie ou token do espectador. |
| ID inválido | Usa IDs reais com 17–20 dígitos. |
| Progresso danificado | Para, faz cópia e repara progress.json. |
| HTTP aceite sem emblema | O Discord decide a atribuição; o painel não a confirma. |
| Go Live sem vídeo | Falta a captura e transmissão completa de vídeo. |

<a id="license"></a>
## Contribuições e licença

Este projeto é open source sob a licença MIT. São permitidos o uso, a alteração, a redistribuição e o uso comercial, incluindo a venda de cópias. Mantém os avisos de direitos de autor e de permissão nas cópias ou partes substanciais do software. O software é fornecido sem garantia. As dependências mantêm as suas próprias licenças.

[MIT License](../LICENSE)

discord.js-selfbot-v13@3.7.1 está marcada no npm como obsoleta e sem suporte. O projeto é independente do Discord; automatizar contas pode violar as regras. Operações reais e emblemas não foram verificados. Não partilhes segredos nas contribuições.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
