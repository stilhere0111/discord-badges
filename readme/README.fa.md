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

<p align="center" dir="auto"><sub>تصاویر از فهرست نشان‌های Discord گرفته شده‌اند. <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">داشبوردی متمرکز برای Discord. پنج بخش، پانزده زبان، فضای کاری محلی شما.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <strong dir="auto">فارسی</strong> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![انگلیسی · پوسته تیره](images/panel-dark.png)

Mayor Badges برنامه وب محلی Mayor Cloud برای مدیریت داده‌های بازی، پخش، نشست‌های گذشته و اتصال‌های Go Live است. مجموع درخواست‌های محلی و گزارش‌های زنده را در رابط سیاه‌وسفید دنبال کنید. به ساخت جداگانه رابط یا سرور پایگاه داده نیاز ندارد.

## فهرست

- [قابلیت‌ها](#features)
- [تصاویر رابط](#screenshots)
- [پیش‌نیازها](#requirements)
- [شروع سریع](#quick-start)
- [متغیرهای محیطی](#environment)
- [استفاده از پنل](#workflow)
- [زبان‌ها و پوسته‌ها](#languages)
- [ذخیره‌سازی، حریم خصوصی و پشتیبان](#storage)
- [توسعه و ساختار پروژه](#development)
- [رفع اشکال](#troubleshooting)
- [مشارکت و مجوز](#license)

<a id="features"></a>
## قابلیت‌ها

| بخش | امکانات |
| --- | --- |
| بخش‌ها | پنج مسیر مستقیم با پشتیبانی بازخوانی، عقب و جلو و زبانه جدید. |
| پوسته | پوسته تیره، روشن و سیستم با گذار دایره‌ای و کاهش حرکت. |
| زبان | 15 زبان؛ چیدمان RTL برای عربی، کردی و فارسی. |
| روش | منوهای سفارشی با علامت انتخاب، پیمایش و صفحه‌کلید. |
| گزارش‌ها | گزارش زنده SSE با تاریخچه محدود و امکان پاک‌کردن. |
| نمای کلی | اعتبارسنجی داده، ذخیره اتمی و شمارش درخواست‌های پذیرفته‌شده. |

گردش‌کار سنجش رویدادهای مصنوعی تولید می‌کند. موفقیت HTTP تأیید نشان Discord یا زمان بازی واقعی نیست. Go Live سیگنال اتصال و بیننده را مدیریت می‌کند، اما ضبط صفحه و رمزگذاری کامل ویدیو ندارد. نشان یا زمان همگام‌سازی تضمین نمی‌شود.

<a id="screenshots"></a>
## تصاویر رابط

تصاویر واقعی از پیش‌نمایش محلی قطع‌شده‌اند؛ حساب یا عملیات Discord استفاده نشده است. صفرها و دکمه‌های غیرفعال وضعیت بدون پیکربندی را نشان می‌دهند. مقادیر ورودی نتیجه کسب‌شده نیستند. برای بزرگ‌نمایی کلیک کنید.

**عربی · پوسته روشن و RTL**

![عربی · پوسته روشن و RTL](images/panel-arabic.png)

| منوی زبان سفارشی | منوی روش سفارشی |
| --- | --- |
| [![منوی زبان سفارشی](images/language-menu.png)](images/language-menu.png) | [![منوی روش سفارشی](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>نمای فشرده و منوی ظاهر</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="نمای فشرده و منوی ظاهر" width="360"></a></p>

</details>

<a id="requirements"></a>
## پیش‌نیازها

به Node.js 22+، npm، پوشه قابل‌نوشتن و مرورگر JavaScript نیاز دارید. سرور به اتصال اینترنت پایدار با Discord نیاز دارد؛ رابط از Google Fonts استفاده می‌کند. localhost پیش‌فرض است. میزبانی باید فرایند مداوم Node.js و ذخیره‌سازی قابل‌نوشتن داشته باشد؛ میزبانی ایستا یا serverless کوتاه‌مدت کافی نیست.

<a id="quick-start"></a>
## شروع سریع

کد را دریافت و ترمینال را در ریشه پروژه باز کنید. وابستگی‌های قفل‌شده را نصب، .env را ایجاد و تکمیل، سپس برنامه را اجرا کنید. دستور کپی برای نصب تازه است؛ هنگام به‌روزرسانی .env موجود را نگه دارید.

**1. نصب وابستگی‌ها**

```sh
npm ci
```

**2. ایجاد پیکربندی**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. اجرا**

```sh
npm start
```

نشانی پیش‌فرض http://127.0.0.1:3847/ است. ابتدا حساب احراز هویت و سپس پنل اجرا می‌شود. خطاها را در ترمینال بخوانید. Ctrl+C فرایند را متوقف می‌کند؛ پس از تغییر .env دوباره اجرا کنید.

### اجرای محلی و میزبانی

برای محلی HOST=127.0.0.1 و PORT=3847 را نگه دارید. برای همه رابط‌ها HOST=0.0.0.0 بگذارید. با npm ci نصب و با npm start اجرا کنید. متغیرها می‌توانند از محیط بیایند؛ .env اختیاری است. پس از تغییر راه‌اندازی مجدد کنید.

```dotenv
HOST=0.0.0.0
```

PORT میزبان را استفاده کنید؛ پیش‌فرض 3847 است. همه متغیرها می‌توانند مستقیماً از محیط میزبان بیایند؛ .env الزامی نیست. پس از تغییر راه‌اندازی مجدد کنید. پشت پراکسی همان دستگاه می‌توان HOST=127.0.0.1 را نگه داشت؛ کانتینر معمولاً HOST=0.0.0.0 می‌خواهد. HTTPS را در پراکسی فعال کنید، Host و Authorization و همه مسیرها از جمله /api/events را عبور دهید و بافر SSE را خاموش کنید. data/ را پایدار نگه دارید و برای هر پوشه داده فقط یک نمونه اجرا کنید. بازشدن مرورگر در حالت بیرونی یا NODE_ENV=production خودکار خاموش است. آزمایش‌ها محلی بوده‌اند، بدون میزبان یا حساب واقعی Discord.

<a id="environment"></a>
## متغیرهای محیطی

| متغیر | کاربرد |
| --- | --- |
| `DISCORD_TOKEN` | توکن حساب لازم برای سرور فعلی؛ OAuth ایمبد بیلدر استفاده نمی‌شود. |
| `VIEWER_TOKEN` | توکن حساب بیننده جداگانه و متفاوت با حساب اصلی. |
| `CF_CLEARANCE` | کوکی موردنیاز سنجش فعلی؛ بدون تضمین نشان. |
| `GUILD_ID` | شناسه واقعی سرور برای پخش و تاریخچه. |
| `VOICE_CHANNEL_ID` | شناسه واقعی کانال صوتی. |
| `PORT` | درگاه 1 تا 65535؛ پیش‌فرض 3847. |
| `HOST` | نشانی اتصال؛ پیش‌فرض 127.0.0.1، برای همه رابط‌های IPv4 مقدار 0.0.0.0. |

توکن‌ها و کوکی‌ها را در .env خصوصی یا اسرار میزبان نگه دارید؛ هرگز در Git یا تصاویر منتشر نکنید. API اطلاعات ورود حساب را برنمی‌گرداند.

<a id="workflow"></a>
## استفاده از پنل

نمای کلی را بررسی کنید، بخش مناسب را باز کنید، ورودی‌ها را مرور و گزارش‌ها را دنبال کنید. قفل کار از تداخل عملیات طولانی جلوگیری می‌کند. نبود تنظیمات لازم دکمه‌ها را غیرفعال می‌کند. درخواست ناموفق پیشرفت نمی‌افزاید. / نمای کلی و مسیر ناشناخته 404 است.

| مسیر | عملکرد |
| --- | --- |
| `/overview` | درخواست‌های پذیرفته‌شده محلی و اندازه فهرست؛ نه نشان‌های تأییدشده. |
| `/games` | تعداد بازی و ساعت برای هر بازی؛ تعداد خالی یعنی کل فهرست. |
| `/stream` | ساعت، روش و کنترل جداگانه Go Live؛ نیازمند شناسه واقعی. |
| `/history` | داده‌های پخش تاریخی با شناسه‌های تنظیم‌شده. |
| `/logs` | گزارش زنده و پاک‌کردن تاریخچه حافظه. |

<a id="languages"></a>
## زبان‌ها و پوسته‌ها

از منوی حساب زبان یا پوسته را انتخاب کنید. کلیدهای جهت، Home، End و Enter منوی سفارشی را کنترل می‌کنند. ترجیحات در مرورگر می‌مانند و کاهش حرکت رعایت می‌شود. پیام خام سرور انگلیسی است؛ رابط و سطح گزارش‌ها ترجمه شده‌اند.

| Code | زبان | LTR / RTL |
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
## ذخیره‌سازی، حریم خصوصی و پشتیبان

npm ci پوشه node_modules/ را دوباره می‌سازد. هنگام اجرا data/ ایجاد می‌شود: progress.json مجموع محلی و detectables.json فهرست بازی‌ها را نگه می‌دارند. این پوشه‌ها در انتشار و Git نیستند. حذف پیشرفت محلی حساب Discord را تغییر نمی‌دهد.

پیش از به‌روزرسانی برنامه را متوقف و .env و data/ را بیرون مخزن به‌صورت خصوصی پشتیبان بگیرید. در حالت توقف بازیابی و سپس وابستگی‌ها را نصب کنید. فایل خراب خطای روشن می‌دهد. ویژگی‌های کلاینت بدون ارسال توکن حساب از cordapi.dolfi.es درخواست می‌شوند.

<a id="development"></a>
## توسعه و ساختار پروژه

پس از تغییر، مسیرهای مستقیم، بازخوانی صفحه، اعتبارسنجی فرم، پوسته‌ها، زبان‌ها و RTL را بررسی کنید. همه 15 واژه‌نامه و تصاویر رابط را به‌روز نگه دارید. این نسخه مجموعه آزمون خودکار ندارد.

| فایل | مسئولیت |
| --- | --- |
| `index.js` | راه‌اندازی و توقف. |
| `src/config.js · src/hosting.js` | تنظیمات و ثابت‌ها. |
| `src/server.js` | مسیر HTTP، فایل و SSE. |
| `src/http.js · src/validation.js` | خواندن محدود JSON و اعتبارسنجی. |
| `src/storage.js` | ذخیره اتمی پیشرفت. |
| `src/app.js` | وضعیت، قفل و نشست‌ها. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | ورود، فهرست و سنجش موجود. |
| `src/live.js` | سیگنال Go Live و اتصال بیننده. |
| `public/app.js` | ناوبری، فرم و وضعیت. |
| `public/i18n.js · public/theme.js` | زبان، ترجیحات و گذارها. |
| `public/locales/` | 15 واژه‌نامه ترجمه. |
| `readme/` | ترجمه‌ها و تصاویر واقعی. |

<a id="troubleshooting"></a>
## رفع اشکال

| مشکل | بررسی |
| --- | --- |
| نسخه Node ناسازگار | Node.js 22+ نصب و npm ci اجرا کنید. |
| پنل باز نمی‌شود | .env، درگاه و خطای ورود را ببینید. |
| عملیات غیرفعال | اتصال، کوکی یا توکن بیننده را بررسی کنید. |
| شناسه نامعتبر | شناسه واقعی 17 تا 20 رقمی وارد کنید. |
| فایل پیشرفت خراب | متوقف و پشتیبان بگیرید؛ progress.json را تعمیر کنید. |
| HTTP موفق بدون نشان | تصمیم با Discord است؛ پنل تأیید نمی‌کند. |
| Go Live بدون ویدیو | ضبط و ارسال کامل ویدیو پیاده نشده است. |

<a id="license"></a>
## مشارکت و مجوز

پروژه با مجوز MIT متن‌باز است. استفاده، تغییر، بازتوزیع و استفاده تجاری، از جمله فروش نسخه‌ها، مجاز است. اعلان حق نشر و اجازه‌نامه را در نسخه‌ها یا بخش‌های قابل‌توجه نرم‌افزار حفظ کنید. نرم‌افزار بدون ضمانت ارائه می‌شود. وابستگی‌ها مجوزهای خود را دارند.

[MIT License](../LICENSE)

بسته discord.js-selfbot-v13@3.7.1 در npm منسوخ و بدون پشتیبانی است. پروژه وابسته به Discord نیست و خودکارسازی حساب ممکن است خلاف مقررات آن باشد. عملیات واقعی حساب و نشان‌ها بررسی نشده‌اند. در مشارکت‌ها داده محرمانه نگذارید.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
