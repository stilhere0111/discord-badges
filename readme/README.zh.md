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

<p align="center" dir="auto"><sub>截图来自 Discord 徽章目录。 <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">专注于 Discord 的控制面板。五个分区，十五种语言，本地运行。</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <strong dir="auto">中文</strong> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![英语 · 深色主题](images/panel-dark.png)

Mayor Badges 是 Mayor Cloud 的本地 Web 应用，用于整理游戏、直播、历史会话遥测以及 Go Live 连接控制。黑白界面提供本地统计和实时日志，无需前端构建或独立数据库服务器。

## 目录

- [功能](#features)
- [界面截图](#screenshots)
- [运行要求](#requirements)
- [快速开始](#quick-start)
- [环境变量](#environment)
- [使用面板](#workflow)
- [语言与主题](#languages)
- [存储、隐私与备份](#storage)
- [开发与项目结构](#development)
- [故障排查](#troubleshooting)
- [贡献与许可](#license)

<a id="features"></a>
## 功能

| 领域 | 功能 |
| --- | --- |
| 分区 | 五个独立路由，支持刷新、前进后退和新标签页。 |
| 主题 | 深色、浅色和系统主题，带圆形切换与减少动态效果支持。 |
| 语言 | 15 种语言；阿拉伯语、库尔德语和波斯语采用 RTL。 |
| 方式 | 自定义选择菜单，支持选中标记、滚动和键盘。 |
| 日志 | SSE 实时日志、有限历史记录及清空操作。 |
| 概览 | 数据校验、原子写入以及已接受请求的准确计数。 |

遥测工作流生成合成事件。HTTP 成功不代表 Discord 已授予徽章或认可真实游戏时间。Go Live 目前管理信令和观众会话，不包含完整的屏幕捕获与视频编码。项目不保证徽章或同步期限。

<a id="screenshots"></a>
## 界面截图

截图来自实际界面的断开连接本地预览，没有真实账户或 Discord 操作。零计数和禁用按钮反映尚未配置；输入默认值不是已取得的进度。点击图片查看原尺寸。

**阿拉伯语 · 浅色主题与 RTL**

![阿拉伯语 · 浅色主题与 RTL](images/panel-arabic.png)

| 自定义语言菜单 | 自定义策略菜单 |
| --- | --- |
| [![自定义语言菜单](images/language-menu.png)](images/language-menu.png) | [![自定义策略菜单](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>紧凑布局与外观菜单</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="紧凑布局与外观菜单" width="360"></a></p>

</details>

<a id="requirements"></a>
## 运行要求

需要 Node.js 22+、npm、可写目录和 JavaScript 浏览器。后端需要与 Discord 建立持久网络连接；界面使用 Google Fonts。默认使用 localhost。托管环境必须支持持续运行的 Node.js 进程和可写存储；纯静态托管或短时 serverless 函数无法运行此应用。

<a id="quick-start"></a>
## 快速开始

下载源码后，在项目根目录打开终端。安装锁定的依赖，创建并填写 .env，然后启动。复制命令适用于全新安装；升级时保留现有 .env。

**1. 安装依赖**

```sh
npm ci
```

**2. 创建配置**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. 启动应用**

```sh
npm start
```

默认地址为 http://127.0.0.1:3847/。应用先认证账户，再启动面板并尝试打开浏览器。失败时查看终端消息。Ctrl+C 停止进程；修改 .env 后需重启。

### 本地运行与自行托管

本地使用请保持 HOST=127.0.0.1 和 PORT=3847。若需监听所有接口，设置 HOST=0.0.0.0。使用 npm ci 安装、npm start 启动。变量可直接来自环境，.env 可选。修改后重启。

```dotenv
HOST=0.0.0.0
```

<a id="environment"></a>
## 环境变量

| 变量 | 用途 |
| --- | --- |
| `DISCORD_TOKEN` | 现有后端所需账户令牌；不使用 Embed Builder OAuth 登录。 |
| `VIEWER_TOKEN` | 独立观众账户的令牌，必须不同于主账户。 |
| `CF_CLEARANCE` | 当前遥测工作流需要的 Cookie，不保证授予徽章。 |
| `GUILD_ID` | 直播和历史操作使用的真实服务器 ID。 |
| `VOICE_CHANNEL_ID` | 真实语音频道 ID。 |
| `PORT` | 端口范围 1–65535，默认 3847。 |
| `HOST` | 监听地址；默认 127.0.0.1，0.0.0.0 表示所有 IPv4 接口。 |

将账户令牌和 Cookie 保存在私有 .env 或托管平台的机密环境中，不要放入 Git 或截图。API 不返回账户凭据。

<a id="workflow"></a>
## 使用面板

先查看概览，再进入分区并检查输入，最后查看日志。任务锁防止长任务冲突；缺少配置时操作会禁用。失败请求不增加进度。/ 打开概览，未知路由返回 404。

| 路由 | 说明 |
| --- | --- |
| `/overview` | 本地已接受请求的统计及目录大小，并非已验证徽章。 |
| `/games` | 设置游戏数量与每个游戏的时数；数量留空表示整个目录。 |
| `/stream` | 设置时数、策略或单独管理 Go Live；需要真实 ID。 |
| `/history` | 使用已配置 ID 发送历史直播遥测。 |
| `/logs` | 实时诊断消息以及内存日志清空。 |

<a id="languages"></a>
## 语言与主题

在账户菜单中选择语言或主题。语言菜单支持方向键、Home、End 和 Enter。偏好保存在当前浏览器，尊重减少动态效果设置。后端原始诊断仍为英语；界面文本和日志等级已翻译。

| Code | 语言 | LTR / RTL |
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
## 存储、隐私与备份

npm ci 会重新创建 node_modules/。启动时自动创建 data/；progress.json 保存本地统计，detectables.json 缓存目录。发行包和 Git 均排除这些目录。删除本地进度不会更改 Discord 账户状态。

更新前停止应用，将 .env 和 data/ 私下备份到仓库之外。停止状态下恢复，再安装依赖并启动。损坏的进度文件会明确报错，不会悄悄重置。客户端属性请求发往 cordapi.dolfi.es，不携带账户令牌。

<a id="development"></a>
## 开发与项目结构

修改后请检查直接路由、页面刷新、表单验证、主题、语言切换及 RTL 布局。保持全部 15 个字典和界面截图同步更新。此版本不包含自动化测试套件。

| 文件 | 职责 |
| --- | --- |
| `index.js` | 启动、校验和关闭。 |
| `src/config.js · src/hosting.js` | 环境配置与常量。 |
| `src/server.js` | HTTP 路由、静态文件与 SSE。 |
| `src/http.js · src/validation.js` | 限量 JSON 读取和输入校验。 |
| `src/storage.js` | 原子保存本地进度。 |
| `src/app.js` | 状态、任务锁与会话管理。 |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | 现有登录、目录和遥测工作流。 |
| `src/live.js` | Go Live 信令与观众生命周期。 |
| `public/app.js` | 导航、表单及实时状态。 |
| `public/i18n.js · public/theme.js` | 语言、偏好和主题过渡。 |
| `public/locales/` | 15 个翻译字典。 |
| `readme/` | 翻译文档和真实截图。 |

<a id="troubleshooting"></a>
## 故障排查

| 问题 | 检查项目 |
| --- | --- |
| Node 版本不兼容 | 使用 Node.js 22+，重新运行 npm ci。 |
| 面板无法打开 | 检查 .env、端口和登录错误。 |
| 操作被禁用 | 检查连接、Cookie 或观众令牌。 |
| ID 无效 | 使用 17–20 位真实数字 ID。 |
| 进度文件损坏 | 停止应用，保留副本并修复 progress.json。 |
| HTTP 成功但没有徽章 | 授予由 Discord 决定，面板不能确认。 |
| Go Live 没有视频 | 尚未实现完整的视频捕获和传输。 |

<a id="license"></a>
## 贡献与许可

本项目采用 MIT 开源许可证。允许使用、修改、再分发及商业使用，包括出售副本。副本或软件的重要部分必须保留版权声明和许可声明。软件不提供任何担保。依赖项保留各自的许可证。

[MIT License](../LICENSE)

npm 将 discord.js-selfbot-v13@3.7.1 标记为弃用且不再支持。本项目与 Discord 无隶属关系，账户自动化可能违反其规则。真实账户操作和徽章授予尚未验证。贡献中不要包含秘密信息。

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
