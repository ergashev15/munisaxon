# Mağazaya yükleme listesi

Metinler `listing.md`, afişler `screenshots/`, Play kapağı ve simge `graphics/`, inceleme ekibi için hesap silme (`delete-*`) videoları `videos/` içinde. Tanıtım videosu kullanılmıyor.

Play afişleri 9:16: `android-phone`, `android-tablet`. Dosya adları dile göre: `uz` App Store'da English (U.K.), Play'de varsayılan dil sayfasına; `ru` Russian; `en` English (U.S.). Türkçe sonraki sürümde eklenecek.

App Store'a her yeni pakette `app.json` içindeki `buildNumber` bir artırılır.

## Senin yapman gerekenler

1. Gizlilik adresi yayında olmalı: site güncellenince `https://jajji-english.vercel.app/privacy.html`.
2. Mağaza sayfasında görünecek bir iletişim e-postası seç.
3. Google Play Console ve App Store Connect'te uygulamayı oluştur. Kimlik ikisinde de `uz.jajjienglish.app`; yayından sonra değişmez.
4. Yeni kişisel Google Play hesaplarında yayından önce kapalı test istenir. Güncel şart Play Console'da yazar.

## Derleme ve gönderme

```
npx eas-cli init
npx eas-cli build --platform all --profile production
npx eas-cli submit --platform ios --latest
```

İlk Android sürümünde `.aab` dosyasını Play Console'a elle yükle; sonrakiler için `submit` yeterli. İmza anahtarını EAS saklar, `npx eas-cli credentials` ile yedeğini al.

## Uzaktan güncelleme (OTA)

Expo bir güncellemede en çok 1000 dosya kabul eder; uygulamada daha fazlası var. `app.json` içindeki `extra.updates.assetPatternsToBeBundled` yalnızca mağazadaki paketten sonra eklenen veya değişen dosyaları seçer. Yeni resim ya da ses eklenince buraya yazılır. Mağazaya yeni paket konsa da eski paketi kullanan kaldıkça liste kısaltılmaz. İçerik 1000 dosyayı aşınca yeni mağaza sürümü çıkarılır: `fingerprint.config.js` içindeki `content` sayısı bir artırılır ve liste baştan başlar. Bundan sonraki güncellemeler yalnız yeni pakete gider; eski pakete düzeltme gerekirse eski commit'ten gönderilir (2.0.0 için `eb262ae`, 2.1.0 için `25caf45`). 2.1.0 ve 2.2.0 böyle çıktı.

Yayından önce eksik dosya kontrolü (`app.manifest`, mağazadaki paketin `assets` klasöründen alınır):

```
npx expo export --platform android --dump-assetmap --output-dir /tmp/ota
npx expo-updates assets:verify -a /tmp/ota/assetmap.json -e /tmp/ota/metadata.json -b app.manifest -p android
npx eas-cli update --channel preview --platform android
npx eas-cli update --channel production --platform android
```

## Google Play: Uygulama içeriği

| Soru | Cevap |
| --- | --- |
| Reklam | Yok |
| Uygulama erişimi | Kısıtlama yok; giriş isteğe bağlı, bütün dersler girişsiz açık |
| Hedef yaş | 6-8, 9-12 |
| Aile politikası | Reklam ve izleme SDK'sı yok. Girişten önce yetişkin sorusu çıkar; çocuğun verisi ancak ebeveyn e-postadaki bağlantıyla izin verince sunucuya gider |
| Veri güvenliği: veri toplanıyor mu | Evet. Kişisel bilgi yalnızca isteyerek giriş yapanlardan |
| Toplanan türler | Kişisel bilgi: ad, e-posta, kullanıcı kimliği. Uygulama etkinliği: ders sonuçları. Diğer bilgi: seçilen yaş. Cihaz veya diğer kimlikler: Expo güncelleme hizmetinin rastgele kurulum numarası (giriş yapmayanlarda da) |
| Amaç | Uygulama işlevi, hesap yönetimi. Hepsi isteğe bağlı |
| Aktarımda şifreleme | Evet |
| Veri silme | Evet. Uygulamada Ayarlar > Hisob > Hisobni o‘chirish; web adresi `https://jajji-english.vercel.app/delete.html` |
| Veri güvenliği: paylaşılıyor mu | Hayır |
| Mikrofon izni | Yalnızca telaffuz alıştırması; kayıt cihazdan çıkmaz |
| Bildirim izni | İsteğe bağlı günlük ders hatırlatması. Telefonun içinde planlanır, sunucudan bildirim gönderilmez |
| Kategori | Eğitim |

## Ebeveyn izni

Sıra önemli: önce `supabase/consent.sql`, sonra Vercel ayarları ve site, sonra yeni uygulama sürümleri. `supabase/consent-gate.sql` ancak izinsiz eski sürüm kullanımdan kalkınca çalıştırılır; daha önce çalışırsa eski sürüm sonuç kaydedemez.

Vercel ayarları: `MAIL_USER`, `MAIL_APP_PASSWORD` (Gmail uygulama şifresi), `CRON_SECRET`. Apple'ın gizli e-posta adreslerine mektup gitmesi için gönderen adres Apple Developer'da "Sign in with Apple for Email Communication" bölümüne eklenir.

## App Store Connect

| Soru | Cevap |
| --- | --- |
| Kategori | Education |
| App Privacy | Data Collected, Linked to You, izleme yok: Name, Email Address, User ID, Product Interaction (ders sonuçları), Other Data (yaş). Not Linked to You: Device ID (Expo güncelleme numarası). Amaç: App Functionality |
| Hesap silme | Uygulama içinde: Ayarlar > Hisob > Hisobni o‘chirish |
| Apple ile giriş | Var (Google girişi sunulduğu için zorunlu) |
| Şifreleme | Yok, `app.json` içinde belirtildi |
| Yaş sınırı soruları | Şiddet, kumar, sohbet, serbest web erişimi: hepsi yok |
| Kids Category | Seçilmez, kategori Education. Kids Category tek yaş aralığı ister (6-8 veya 9-11), sonradan çıkmak zordur ve üçüncü taraflara cihaz bilgisi gitmesini yasaklar; Expo güncelleme hizmeti IP ve kurulum numarası görür. Bu yüzden adda ve metinde "for Kids" yazılmaz |
| İnceleme notu | `listing.md` sonunda |

## Görsel ve ses hakları

- Yazı tipi Nunito: SIL Open Font License.
- Telaffuzlar: Kokoro-82M, Apache License 2.0. macOS `say` sesleri mağaza uygulamasında kullanılamaz.
- Resimler ve kedi: ticari kullanıma izin veren bir yapay zekâ aracıyla üretildi.

## Android'de zorunlu güncelleme

- `public/version.json` içindeki `android` sayısı, uygulamanın çalışması için gereken en düşük `versionCode`.
- Telefondaki sürüm bundan küçükse "Yangilash / Обновить" ekranı çıkar ve doğrudan Play'i açar. Açık ders önce biter; internet yoksa kimse durdurulmaz.
- Sayı ancak yeni sürüm Play'de **gerçekten indirilebilir** olunca yükseltilir, sonra site yayınlanır. Erken yükseltilirse çocuk ekranda kalır.
- 2.0.0'da bu ekran yok; 2.1.0'dan (versionCode 2) sonraki sürümler için çalışır.
