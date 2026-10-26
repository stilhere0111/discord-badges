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

<p align="center" dir="auto"><sub>Discord की बैज डायरेक्टरी से लिए गए स्क्रीनशॉट। <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">Discord का केंद्रित डैशबोर्ड। पाँच अनुभाग। पंद्रह भाषाएँ। आपका स्थानीय कार्यक्षेत्र।</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <a href="README.tr.md" dir="auto">Türkçe</a> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <strong dir="auto">हिन्दी</strong> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![अंग्रेज़ी · गहरी थीम](images/panel-dark.png)

Mayor Badges, Mayor Cloud का स्थानीय वेब ऐप है जो गेम, स्ट्रीम, पुराने सत्रों की टेलीमेट्री और Go Live कनेक्शन व्यवस्थित करता है। काले-सफ़ेद इंटरफ़ेस में स्थानीय कुल और लाइव लॉग देखें। अलग डेटाबेस सर्वर या frontend बिल्ड की आवश्यकता नहीं है।

## विषयसूची

- [सुविधाएँ](#features)
- [स्क्रीनशॉट](#screenshots)
- [आवश्यकताएँ](#requirements)
- [जल्दी शुरू करें](#quick-start)
- [पर्यावरण चर](#environment)
- [पैनल का उपयोग](#workflow)
- [भाषाएँ और थीम](#languages)
- [स्टोरेज, गोपनीयता और बैकअप](#storage)
- [विकास और संरचना](#development)
- [समस्याओं का समाधान](#troubleshooting)
- [योगदान और लाइसेंस](#license)

<a id="features"></a>
## सुविधाएँ

| क्षेत्र | शामिल |
| --- | --- |
| अनुभाग | रीलोड, पीछे/आगे और नए टैब के साथ पाँच सीधे रूट। |
| थीम | गहरी, हल्की और सिस्टम थीम, गोलाकार बदलाव और कम गति का समर्थन। |
| भाषा | 15 भाषाएँ; अरबी, कुर्दी और फ़ारसी के लिए RTL। |
| तरीका | चयन चिह्न, स्क्रॉल और कीबोर्ड वाले कस्टम मेन्यू। |
| लॉग | सीमित इतिहास और सफ़ाई के साथ SSE लाइव लॉग। |
| अवलोकन | डेटा सत्यापन, एटॉमिक सेव और स्वीकार किए गए अनुरोधों की गिनती। |

टेलीमेट्री कृत्रिम घटनाएँ बनाती है। HTTP सफलता Discord बैज या वास्तविक खेलने के समय का प्रमाण नहीं है। Go Live सिग्नलिंग और दर्शक संभालता है, पूर्ण स्क्रीन कैप्चर और वीडियो एन्कोडिंग नहीं। बैज या सिंक समय की गारंटी नहीं है।

<a id="screenshots"></a>
## स्क्रीनशॉट

ये बिना कनेक्शन वाले स्थानीय प्रीव्यू के वास्तविक चित्र हैं; कोई वास्तविक खाता या Discord क्रिया नहीं हुई। शून्य और निष्क्रिय बटन कॉन्फ़िगरेशन की कमी दिखाते हैं; इनपुट मान अर्जित परिणाम नहीं हैं। बड़ा देखने के लिए क्लिक करें।

**अरबी · हल्की थीम और RTL**

![अरबी · हल्की थीम और RTL](images/panel-arabic.png)

| कस्टम भाषा मेन्यू | कस्टम तरीका मेन्यू |
| --- | --- |
| [![कस्टम भाषा मेन्यू](images/language-menu.png)](images/language-menu.png) | [![कस्टम तरीका मेन्यू](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>छोटा लेआउट और थीम मेन्यू</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="छोटा लेआउट और थीम मेन्यू" width="360"></a></p>

</details>

<a id="requirements"></a>
## आवश्यकताएँ

Node.js 22+, npm, लिखने योग्य फ़ोल्डर और JavaScript ब्राउज़र चाहिए। बैकएंड को Discord से स्थायी इंटरनेट कनेक्शन चाहिए; इंटरफ़ेस Google Fonts उपयोग करता है। डिफ़ॉल्ट localhost है। होस्टिंग में लगातार चलने वाली Node.js प्रक्रिया और लिखने योग्य स्टोरेज होना चाहिए; स्थिर वेबसाइट होस्टिंग या अल्पकालिक serverless फ़ंक्शन पर्याप्त नहीं हैं।

<a id="quick-start"></a>
## जल्दी शुरू करें

स्रोत डाउनलोड करके प्रोजेक्ट की जड़ में टर्मिनल खोलें। तय निर्भरताएँ स्थापित करें, .env बनाएँ और भरें, फिर शुरू करें। कॉपी आदेश नए इंस्टॉलेशन के लिए है; अपडेट करते समय मौजूदा .env रखें।

**1. निर्भरताएँ स्थापित करें**

```sh
npm ci
```

**2. कॉन्फ़िगरेशन बनाएँ**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. शुरू करें**

```sh
npm start
```

डिफ़ॉल्ट पता http://127.0.0.1:3847/ है। पैनल शुरू होने से पहले खाता प्रमाणित होता है। त्रुटियाँ टर्मिनल में देखें। Ctrl+C प्रक्रिया रोकता है; .env बदलने के बाद पुनः शुरू करें।

### Localhost और स्वयं होस्ट करना

```dotenv
HOST=0.0.0.0
```

<a id="environment"></a>
## पर्यावरण चर

| चर | उद्देश्य |
| --- | --- |
| `DISCORD_TOKEN` | आवश्यक खाता टोकन; Embed Builder OAuth उपयोग नहीं होता। |
| `VIEWER_TOKEN` | मुख्य खाते से अलग दर्शक खाते का टोकन। |
| `CF_CLEARANCE` | मौजूदा टेलीमेट्री के लिए कुकी; बैज की गारंटी नहीं। |
| `GUILD_ID` | स्ट्रीम और इतिहास के लिए वास्तविक सर्वर ID। |
| `VOICE_CHANNEL_ID` | वास्तविक वॉइस चैनल ID। |
| `PORT` | पोर्ट 1–65535; डिफ़ॉल्ट 3847। |
| `HOST` | सुनने का पता; डिफ़ॉल्ट 127.0.0.1, सभी IPv4 इंटरफ़ेस के लिए 0.0.0.0। |

टोकन और कुकी निजी .env या होस्ट की गुप्त सेटिंग में रखें; Git या स्क्रीनशॉट में न डालें। API खाते की लॉगिन जानकारी वापस नहीं देता।

<a id="workflow"></a>
## पैनल का उपयोग

अवलोकन देखें, अनुभाग चुनें, इनपुट जाँचें और लॉग पढ़ें। जॉब लॉक लंबे कार्यों का टकराव रोकता है। आवश्यक कॉन्फ़िगरेशन न होने पर क्रियाएँ बंद रहती हैं। असफल अनुरोध प्रगति नहीं बढ़ाते। / अवलोकन खोलता है; अज्ञात रूट 404 देते हैं।

| रूट | कार्य |
| --- | --- |
| `/overview` | स्वीकार किए स्थानीय अनुरोध और कैटलॉग आकार; सत्यापित बैज नहीं। |
| `/games` | गेम संख्या और घंटे; खाली संख्या पूरा कैटलॉग चुनती है। |
| `/stream` | घंटे, तरीका और अलग Go Live नियंत्रण; असली ID आवश्यक। |
| `/history` | सेट की गई ID से पुराने स्ट्रीम की टेलीमेट्री। |
| `/logs` | लाइव निदान और मेमोरी इतिहास साफ़ करना। |

<a id="languages"></a>
## भाषाएँ और थीम

खाता मेन्यू से भाषा या थीम चुनें। तीर, Home, End और Enter से कस्टम मेन्यू चलाएँ। पसंद ब्राउज़र में सहेजी जाती है और कम गति का सम्मान होता है। मूल बैकएंड निदान अंग्रेज़ी रहते हैं; इंटरफ़ेस और लॉग स्तर अनुवादित हैं।

| Code | भाषा | LTR / RTL |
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
## स्टोरेज, गोपनीयता और बैकअप

npm ci फिर से node_modules/ बनाता है। शुरू होने पर data/ बनता है: progress.json में स्थानीय कुल और detectables.json में कैटलॉग। दोनों रिलीज़ और Git से बाहर हैं। स्थानीय प्रगति मिटाने से Discord खाता नहीं बदलता।

अपडेट से पहले ऐप रोकें और .env व data/ का निजी बैकअप रिपॉज़िटरी के बाहर रखें। बंद ऐप में बहाल करें, निर्भरताएँ डालें और पुनः चलाएँ। खराब फ़ाइल स्पष्ट त्रुटि देती है। cordapi.dolfi.es से क्लाइंट गुण माँगते समय खाता टोकन नहीं भेजा जाता।

<a id="development"></a>
## विकास और संरचना

बदलाव के बाद सीधे मार्ग, पेज रीलोड, फ़ॉर्म सत्यापन, थीम, भाषा बदलना और RTL जाँचें। सभी 15 शब्दकोश और स्क्रीनशॉट अपडेट रखें। इस संस्करण में स्वचालित परीक्षण सूट शामिल नहीं है।

| फ़ाइल | ज़िम्मेदारी |
| --- | --- |
| `index.js` | शुरुआत और बंद करना। |
| `src/config.js · src/hosting.js` | कॉन्फ़िगरेशन और स्थिर मान। |
| `src/server.js` | HTTP रूट, फ़ाइलें और SSE। |
| `src/http.js · src/validation.js` | सीमित JSON और सत्यापन। |
| `src/storage.js` | प्रगति का एटॉमिक सेव। |
| `src/app.js` | स्थिति, लॉक और सत्र। |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | मौजूदा लॉगिन, कैटलॉग और टेलीमेट्री। |
| `src/live.js` | Go Live सिग्नलिंग और दर्शक। |
| `public/app.js` | नेविगेशन, फ़ॉर्म और स्थिति। |
| `public/i18n.js · public/theme.js` | भाषा, पसंद और थीम बदलाव। |
| `public/locales/` | 15 अनुवाद शब्दकोश। |
| `readme/` | अनुवाद और वास्तविक स्क्रीनशॉट। |

<a id="troubleshooting"></a>
## समस्याओं का समाधान

| समस्या | जाँच |
| --- | --- |
| Node संस्करण असंगत | Node.js 22+ पर npm ci चलाएँ। |
| पैनल नहीं खुलता | .env, पोर्ट और लॉगिन त्रुटियाँ देखें। |
| क्रिया बंद है | कनेक्शन, कुकी या दर्शक टोकन जाँचें। |
| ID अमान्य | 17–20 अंकों की असली ID दें। |
| प्रगति खराब है | रोकें, बैकअप लें और progress.json सुधारें। |
| HTTP सफल लेकिन बैज नहीं | निर्णय Discord लेता है, पैनल पुष्टि नहीं करता। |
| Go Live में वीडियो नहीं | पूरा वीडियो कैप्चर और भेजना लागू नहीं है। |

<a id="license"></a>
## योगदान और लाइसेंस

यह परियोजना MIT लाइसेंस के अंतर्गत ओपन सोर्स है। उपयोग, संशोधन, पुनर्वितरण और प्रतियाँ बेचने सहित व्यावसायिक उपयोग की अनुमति है। प्रतियों या सॉफ़्टवेयर के महत्वपूर्ण भागों में कॉपीराइट और अनुमति सूचना बनाए रखें। सॉफ़्टवेयर बिना वारंटी दिया जाता है। निर्भरताओं के अपने लाइसेंस लागू रहते हैं।

[MIT License](../LICENSE)

npm में discord.js-selfbot-v13@3.7.1 पुराना और असमर्थित है। यह Discord का आधिकारिक प्रोजेक्ट नहीं है; खाता स्वचालन नियमों का उल्लंघन कर सकता है। वास्तविक खाता क्रियाएँ और बैज सत्यापित नहीं हैं। योगदान में गोपनीय डेटा न दें।

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
