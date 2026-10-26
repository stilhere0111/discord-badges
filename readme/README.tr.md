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

<p align="center" dir="auto"><sub>Discord rozet dizininden alınan görüntüler. <a href="images/badges/SOURCES.md">Discord ©</a></sub></p>

<p align="center" dir="auto">Odaklı bir Discord paneli. Beş bölüm. On beş dil. Yerel çalışma alanınız.</p>

<p align="center"><strong>Node.js 22+ · JavaScript · CSS · 15 languages · MIT License</strong></p>

<p align="center" dir="ltr"><a href="../README.md" dir="auto">English</a> · <a href="README.ar.md" dir="auto">العربية</a> · <a href="README.ku.md" dir="auto">کوردی</a> · <a href="README.fa.md" dir="auto">فارسی</a> · <strong dir="auto">Türkçe</strong> · <a href="README.fr.md" dir="auto">Français</a> · <a href="README.de.md" dir="auto">Deutsch</a> · <a href="README.es.md" dir="auto">Español</a> · <a href="README.pt.md" dir="auto">Português</a> · <a href="README.ru.md" dir="auto">Русский</a> · <a href="README.zh.md" dir="auto">中文</a> · <a href="README.ja.md" dir="auto">日本語</a> · <a href="README.hi.md" dir="auto">हिन्दी</a> · <a href="README.it.md" dir="auto">Italiano</a> · <a href="README.nl.md" dir="auto">Nederlands</a></p>

![İngilizce · koyu tema](images/panel-dark.png)

Mayor Badges, Mayor Cloud tarafından geliştirilen; oyun ve yayın telemetrisi, geçmiş oturumlar ve Go Live bağlantılarını düzenleyen yerel bir web uygulamasıdır. Siyah-beyaz arayüzde yerel toplamları ve canlı günlükleri izleyin. Ayrı veritabanı sunucusu veya frontend derlemesi gerekmez.

## İçindekiler

- [Özellikler](#features)
- [Ekran görüntüleri](#screenshots)
- [Gereksinimler](#requirements)
- [Hızlı başlangıç](#quick-start)
- [Ortam değişkenleri](#environment)
- [Paneli kullanma](#workflow)
- [Diller ve temalar](#languages)
- [Depolama, gizlilik ve yedekleme](#storage)
- [Geliştirme ve yapı](#development)
- [Sorun giderme](#troubleshooting)
- [Katkı ve lisans](#license)

<a id="features"></a>
## Özellikler

| Alan | İçerik |
| --- | --- |
| Bölümler | Yenileme ve tarayıcı geçmişini destekleyen beş doğrudan yol. |
| Tema | Dairesel geçişli koyu, açık ve sistem temaları. |
| Dil | 15 dil; Arapça, Kürtçe ve Farsça için RTL. |
| Yöntem | Seçim işaretli, kaydırılabilir ve klavyeyle kullanılan özel menüler. |
| Günlükler | Sınırlı geçmiş ve temizleme özellikli canlı SSE günlükleri. |
| Genel bakış | Doğrulanmış veri, atomik kayıt ve kabul edilen isteklerin sayımı. |

Telemetri iş akışları yapay olaylar üretir. HTTP başarısı rozet veya gerçek oyun süresini doğrulamaz. Go Live, sinyalleşme ve izleyiciyi yönetir; tam ekran yakalama ve video kodlama içermez. Rozet veya eşitleme süresi garanti edilmez.

<a id="screenshots"></a>
## Ekran görüntüleri

Bağlantısız yerel önizlemeden gerçek ekran görüntüleridir; hesap veya Discord işlemi kullanılmadı. Sıfırlar ve devre dışı düğmeler eksik yapılandırmayı gösterir. Giriş değerleri kazanılmış ilerleme değildir. Büyütmek için tıklayın.

**Arapça · açık tema ve RTL**

![Arapça · açık tema ve RTL](images/panel-arabic.png)

| Özel dil menüsü | Özel yöntem menüsü |
| --- | --- |
| [![Özel dil menüsü](images/language-menu.png)](images/language-menu.png) | [![Özel yöntem menüsü](images/strategy-menu.png)](images/strategy-menu.png) |

<details>
<summary><strong>Dar düzen ve görünüm menüsü</strong></summary>

<p align="center"><a href="images/panel-compact.png"><img src="images/panel-compact.png" alt="Dar düzen ve görünüm menüsü" width="360"></a></p>

</details>

<a id="requirements"></a>
## Gereksinimler

Node.js 22+, npm, yazılabilir klasör ve JavaScript tarayıcısı gerekir. Backend Discord ile kalıcı internet bağlantıları kurar; arayüz Google Fonts kullanır. Varsayılan localhost’tur. Barındırma sürekli Node.js süreci ve yazılabilir depolama sağlamalıdır; statik hosting veya kısa ömürlü serverless işlevler yeterli değildir.

<a id="quick-start"></a>
## Hızlı başlangıç

Kaynak kodu indirin ve kök klasörde terminal açın. Kilitli bağımlılıkları kurun, .env dosyasını oluşturup doldurun ve başlatın. Güncellerken mevcut .env dosyanızı koruyun; kopyalama komutu yeni kurulum içindir.

**1. Bağımlılıkları kur**

```sh
npm ci
```

**2. Yapılandırmayı oluştur**

Windows PowerShell:

```powershell
Copy-Item -LiteralPath .env.example -Destination .env
```

macOS / Linux:

```sh
cp .env.example .env
```

**3. Başlat**

```sh
npm start
```

Varsayılan adres http://127.0.0.1:3847/. Panelden önce hesap doğrulanır. Hataları terminalden okuyun. Ctrl+C işlemi durdurur; .env değişikliklerinden sonra yeniden başlatın.

### Localhost ve barındırma

Yerelde HOST=127.0.0.1 ve PORT=3847 kullanın. Tüm arayüzler için HOST=0.0.0.0 ayarlayın. Kurulum npm ci, başlatma npm start. Değişkenler ortamdan gelebilir; .env isteğe bağlıdır. Değişiklikten sonra yeniden başlatın.

```dotenv
HOST=0.0.0.0
```

Sunucunun sağladığı PORT değerini kullanın; varsayılan 3847. Tüm değişkenler ortamdan verilebilir; .env zorunlu değildir. Değişiklikten sonra yeniden başlatın. Aynı makinedeki proxy için HOST=127.0.0.1 kalabilir; konteynerler genellikle HOST=0.0.0.0 ister. HTTPS’yi proxy’de sonlandırın, Host ve Authorization başlıklarını ve /api/events dahil tüm yolları iletin; SSE tamponlamasını kapatıp uzun bağlantılara izin verin. data/ için kalıcı depolama ve her veri klasörü için tek süreç kullanın. Uzak ayarda veya NODE_ENV=production ile tarayıcı otomatik açılmaz. Testler yerelde, gerçek hosting veya Discord hesabı olmadan yapıldı.

<a id="environment"></a>
## Ortam değişkenleri

| Değişken | Amaç |
| --- | --- |
| `DISCORD_TOKEN` | Gerekli hesap tokenı; Embed Builder OAuth kullanılmaz. |
| `VIEWER_TOKEN` | Ana hesaptan farklı izleyici hesabının tokenı. |
| `CF_CLEARANCE` | Mevcut telemetri için gereken çerez; rozet garantisi yoktur. |
| `GUILD_ID` | Yayın ve geçmiş için gerçek sunucu kimliği. |
| `VOICE_CHANNEL_ID` | Gerçek ses kanalı kimliği. |
| `PORT` | 1–65535 arası port; varsayılan 3847. |
| `HOST` | Dinleme adresi; varsayılan 127.0.0.1. Tüm IPv4 arayüzleri için 0.0.0.0. |

Token ve çerezleri özel .env veya sunucu gizlerinde tutun. Git, issue veya ekran görüntülerinde paylaşmayın. Panel API’si hesap bilgilerini döndürmez.

<a id="workflow"></a>
## Paneli kullanma

Genel bakışı kontrol edin, bölümü açın, girişleri gözden geçirin ve günlükleri okuyun. İş kilidi uzun işlemlerin çakışmasını önler. Gereksinimleri eksik işlemler devre dışıdır; başarısız istekler ilerlemeyi artırmaz. / genel bakışı açar, bilinmeyen yollar 404 döndürür.

| Yol | İşlev |
| --- | --- |
| `/overview` | Kabul edilen yerel istekler ve katalog büyüklüğü; doğrulanmış rozetler değil. |
| `/games` | Oyun sayısı ve oyun başına saat; boş sayı tüm kataloğu kullanır. |
| `/stream` | Saat, yöntem ve ayrı Go Live kontrolleri; gerçek kimlikler gerekir. |
| `/history` | Yapılandırılan kimliklerle geçmiş yayın telemetrisi. |
| `/logs` | Canlı tanılama ve bellekteki geçmişi temizleme. |

<a id="languages"></a>
## Diller ve temalar

Hesap menüsünden Dil veya Tema seçin. Oklar, Home, End ve Enter özel dil menüsünü yönetir. Tercihler tarayıcıda saklanır; azaltılmış hareket ayarı korunur. Ham backend mesajları İngilizce kalır; arayüz ve günlük seviyeleri çevrilidir.

| Code | Dil | LTR / RTL |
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
## Depolama, gizlilik ve yedekleme

npm ci, node_modules/ klasörünü yeniden oluşturur. Başlangıçta data/ oluşturulur: progress.json yerel toplamları, detectables.json kataloğu tutar. Bu klasörler sürüme eklenmez ve Git tarafından yok sayılır. Yerel ilerlemeyi silmek Discord hesabını değiştirmez.

Güncellemeden önce uygulamayı durdurup .env ve data/ klasörünü depo dışında özel bir yere yedekleyin. Durmuş halde geri yükleyip bağımlılıkları kurun. Bozuk dosyalar açık hata verir. İstemci özellikleri cordapi.dolfi.es adresinden hesap tokenı gönderilmeden alınır.

<a id="development"></a>
## Geliştirme ve yapı

Değişikliklerden sonra doğrudan yolları, sayfa yenilemeyi, form doğrulamasını, temaları, dil değişimini ve RTL düzenini kontrol edin. 15 sözlüğü ve ekran görüntülerini güncel tutun. Bu sürüm otomatik test paketi içermez.

| Dosya | Sorumluluk |
| --- | --- |
| `index.js` | Başlatma ve kapatma. |
| `src/config.js · src/hosting.js` | Yapılandırma ve sabitler. |
| `src/server.js` | HTTP yolları, dosyalar ve SSE. |
| `src/http.js · src/validation.js` | Sınırlı JSON okuma ve doğrulama. |
| `src/storage.js` | Atomik ilerleme kaydı. |
| `src/app.js` | Durum, kilitler ve oturumlar. |
| `src/client.js · src/catalog.js · src/science.js · src/games.js · src/stream.js` | Giriş, katalog ve mevcut telemetri. |
| `src/live.js` | Go Live sinyalleşmesi ve izleyici. |
| `public/app.js` | Gezinme, formlar ve durum. |
| `public/i18n.js · public/theme.js` | Diller, tercihler ve geçişler. |
| `public/locales/` | 15 sözlük. |
| `readme/` | Çeviriler ve görüntüler. |

<a id="troubleshooting"></a>
## Sorun giderme

| Sorun | Kontrol |
| --- | --- |
| Node sürümü uyumsuz | Node.js 22+ ve npm ci kullanın. |
| Panel açılmıyor | .env, port ve giriş hatalarını inceleyin. |
| İşlem devre dışı | Bağlantı, çerez veya izleyici tokenını kontrol edin. |
| Geçersiz kimlik | 17–20 basamaklı gerçek kimlik kullanın. |
| Bozuk ilerleme | Durdurun, yedekleyin ve progress.json dosyasını onarın. |
| HTTP başarılı, rozet yok | Kararı Discord verir; panel doğrulamaz. |
| Go Live var, video yok | Tam video yakalama ve aktarımı uygulanmamıştır. |

<a id="license"></a>
## Katkı ve lisans

Proje MIT Lisansı altında açık kaynaklıdır. Kullanım, değişiklik, yeniden dağıtım ve kopya satışı dahil ticari kullanım serbesttir. Telif hakkı ve izin bildirimini kopyalarda veya yazılımın önemli bölümlerinde koruyun. Yazılım garantisiz sunulur. Bağımlılıklar kendi lisanslarına tabidir.

[MIT License](../LICENSE)

discord.js-selfbot-v13@3.7.1 npm’de eski/desteklenmeyen olarak işaretlidir. Proje Discord’a bağlı değildir; hesap otomasyonu kuralları ihlal edebilir. Gerçek hesap işlemleri ve rozetler doğrulanmamıştır. Katkılara gizli veri eklemeyin.

<p align="center">Mayor Cloud · <a href="https://mayor-cloud.com/">mayor-cloud.com</a></p>
