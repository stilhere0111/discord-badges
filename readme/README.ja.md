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

<p align="center" dir="auto"><sub>Discord のバッジ一覧から撮影した画像です。 <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">使いやすい Discord ダッシュボード。5 つのセクション、15 言語、ローカル環境。</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <strong dir="auto">日本語</strong> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![英語 · ダークテーマ](images/panel-dark.png)

Mayor Badges は Mayor Cloud のローカル Web アプリです。ゲーム、配信、過去のセッションのテレメトリーと Go Live 接続を整理し、白黒の画面でローカル集計とライブログを確認できます。フロントエンドのビルドや別のデータベースサーバーは不要です。

## 目次

- [機能](#features)
- [スクリーンショット](#screenshots)
- [必要条件](#requirements)
- [クイックスタート](#quick-start)
- [環境変数](#environment)
- [パネルの使い方](#workflow)
- [言語とテーマ](#languages)
- [保存、プライバシー、バックアップ](#storage)
- [開発と構成](#development)
- [トラブルシューティング](#troubleshooting)
- [貢献とライセンス](#license)

<a id="features"></a>
## 機能

| 分野 | 内容 |
| --- | --- |
| セクション | 再読み込み、戻る・進む、新規タブに対応する5つのルート。 |
| テーマ | ダーク、ライト、システムテーマと円形の切り替え。 |
| 言語 | 15言語。アラビア語、クルド語、ペルシア語はRTL。 |
| 方式 | 選択表示、スクロール、キーボードに対応する独自メニュー。 |
| ログ | SSEライブログ、件数制限付き履歴、消去機能。 |
| 概要 | データ検証、アトミック保存、受理されたリクエストの集計。 |

テレメトリーは合成イベントを生成します。HTTP 成功は Discord バッジや実際のプレイ時間の確認ではありません。Go Live は接続信号と視聴者を管理しますが、完全な画面キャプチャや動画エンコーダーは含みません。バッジや同期期限は保証しません。

<a id="screenshots"></a>
## スクリーンショット

接続していないローカルプレビューの実画面です。アカウントやDiscord操作は使っていません。ゼロ値と無効ボタンは未設定状態を示し、入力初期値は獲得結果ではありません。クリックすると拡大できます。

**アラビア語 · ライトテーマとRTL**

![アラビア語 · ライトテーマとRTL](images/panel-arabic.png)

| 独自の言語メニュー | 独自の方式メニュー |
| --- | --- |
| [![独自の言語メニュー](images/language-menu.png)](images/language-menu.png) | [![独自の方式メニュー](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>コンパクト表示と外観メニュー</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="コンパクト表示と外観メニュー" width="360"></a></p>

</details>

<a id="requirements"></a>
## 必要条件

Node.js 22+、npm、書き込み可能なフォルダー、JavaScript ブラウザーが必要です。バックエンドは Discord との持続的な通信を必要とし、画面は Google Fonts を使います。既定は localhost です。ホストには常駐 Node.js プロセスと書き込み可能なストレージが必要です。静的ホスティングや短時間の serverless 関数には対応しません。

<a id="quick-start"></a>
## クイックスタート

ソースをダウンロードし、ルートでターミナルを開きます。固定された依存関係をインストールし、.env を作成・設定して起動します。コピーは新規導入用です。更新時は既存の .env を保持してください。

**1. 依存関係のインストール**

```sh
npm ci
```

**2. 設定の作成**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. 起動**

```sh
npm start
```

既定のURLは http://127.0.0.1:3847/ です。アカウント認証後にパネルが起動します。失敗時はターミナルを確認します。Ctrl+C で停止し、.env の変更後は再起動してください。

### ローカル実行とセルフホスト

```dotenv
HOST=0.0.0.0
```

<a id="environment"></a>
## 環境変数

| 変数 | 用途 |
| --- | --- |
| `DISCORD_TOKEN` | 既存バックエンドの必須アカウントトークン。Embed Builder OAuthは使用しません。 |
| `VIEWER_TOKEN` | メインとは異なる視聴者アカウントのトークン。 |
| `CF_CLEARANCE` | 現在のテレメトリーに必要なCookie。バッジ保証はありません。 |
| `GUILD_ID` | 配信と履歴に使用する実際のサーバーID。 |
| `VOICE_CHANNEL_ID` | 実際のボイスチャンネルID。 |
| `PORT` | 1～65535のポート。既定は3847。 |
| `HOST` | 待受アドレス。既定127.0.0.1、全IPv4インターフェースは0.0.0.0。 |

トークンと Cookie は非公開の .env またはホストの秘密環境変数に保存し、Git や画像で公開しないでください。API はアカウント認証情報を返しません。

<a id="workflow"></a>
## パネルの使い方

概要を確認し、セクションを開いて入力を見直し、ログを確認します。ジョブロックが長い処理の競合を防ぎます。条件不足では操作が無効になり、失敗した要求は進捗に加算されません。/ は概要、不明なルートは404です。

| ルート | 機能 |
| --- | --- |
| `/overview` | 受理された要求とカタログ数。確認済みバッジではありません。 |
| `/games` | ゲーム数と各時間。件数を空にすると全カタログ。 |
| `/stream` | 時間、方式、独立したGo Live操作。実際のIDが必要。 |
| `/history` | 設定済みIDによる過去の配信テレメトリー。 |
| `/logs` | ライブ診断とメモリー内履歴の消去。 |

<a id="languages"></a>
## 言語とテーマ

アカウントメニューから言語やテーマを選択します。矢印、Home、End、Enterで独自メニューを操作できます。設定はブラウザーに保存され、動きを減らす設定を尊重します。元の診断は英語のまま、画面とログレベルは翻訳済みです。

| Code | 言語 | LTR / RTL |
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
## 保存、プライバシー、バックアップ

npm ci は node_modules/ を再作成します。起動時に data/ が作られ、progress.json に集計、detectables.json にカタログを保存します。両フォルダーは配布とGitから除外されます。ローカルの削除はDiscordの状態を変えません。

更新前に停止し、.env と data/ をリポジトリ外へ非公開でバックアップします。停止中に復元し、依存関係を入れて再起動します。破損は明示的なエラーになります。cordapi.dolfi.es へのプロパティ要求にはアカウントトークンを送りません。

<a id="development"></a>
## 開発と構成

変更後は直接ルート、再読み込み、フォーム検証、テーマ、言語切り替え、RTL を確認してください。15辞書と画面画像を更新してください。このリリースに自動テストは含まれません。

| ファイル | 役割 |
| --- | --- |
| `index.js` | 起動、検証、終了。 |
| `src/config.js · src/hosting.js` | 環境設定と定数。 |
| `src/server.js` | HTTPルート、ファイル、SSE。 |
| `src/http.js · src/validation.js` | 上限付きJSONと入力検証。 |
| `src/storage.js` | 進捗のアトミック保存。 |
| `src/app.js` | 状態、ロック、セッション。 |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | 既存のログイン、カタログ、テレメトリー。 |
| `src/live.js` | Go Live信号と視聴者接続。 |
| `public/app.js` | ナビゲーション、フォーム、状態。 |
| `public/i18n.js · public/theme.js` | 言語、設定、テーマ遷移。 |
| `public/locales/` | 15の翻訳辞書。 |
| `readme/` | 翻訳と実画面の画像。 |

<a id="troubleshooting"></a>
## トラブルシューティング

| 問題 | 確認事項 |
| --- | --- |
| Nodeのバージョンが不適合 | Node.js 22+でnpm ciを実行。 |
| 画面が開かない | .env、ポート、認証エラーを確認。 |
| 操作が無効 | 接続、Cookie、視聴者トークンを確認。 |
| IDが不正 | 17～20桁の実際のIDを使用。 |
| 進捗ファイルが破損 | 停止してコピーを保存しprogress.jsonを修復。 |
| HTTP成功でもバッジなし | Discordが決定し、パネルは確認できません。 |
| Go Liveで動画がない | 完全なキャプチャと動画送信は未実装です。 |

<a id="license"></a>
## 貢献とライセンス

このプロジェクトは MIT ライセンスのオープンソースです。使用、変更、再配布、コピーの販売を含む商用利用が認められます。ソフトウェアのコピーまたは重要な部分には、著作権表示と許諾表示を残してください。ソフトウェアは無保証で提供されます。依存関係にはそれぞれのライセンスが適用されます。

[MIT License](../LICENSE)

discord.js-selfbot-v13@3.7.1 はnpmで非推奨・サポート終了とされています。Discordの公式プロジェクトではなく、アカウント自動化は規則に反する可能性があります。実アカウント操作やバッジは未検証です。秘密情報を貢献に含めないでください。

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
