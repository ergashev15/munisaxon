# Mağazaya yükleme listesi

Metinler `listing.md`, görseller `graphics/` ve `screenshots/` içinde.

## Senin yapman gerekenler

1. Gizlilik adresi yayında olmalı: site güncellenince `https://munisaxon-omega.vercel.app/privacy.html`.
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

## Google Play: Uygulama içeriği

| Soru | Cevap |
| --- | --- |
| Reklam | Yok |
| Uygulama erişimi | Kısıtlama yok, giriş gerekmez |
| Hedef yaş | 6–8, 9–12, 13–15 |
| Aile politikası | Reklam ve izleme SDK'sı yok, dış bağlantı yok |
| Veri güvenliği: veri toplanıyor mu | Hayır |
| Veri güvenliği: paylaşılıyor mu | Hayır |
| Mikrofon izni | Yalnızca telaffuz alıştırması; kayıt cihazdan çıkmaz |
| Kategori | Eğitim |

## App Store Connect

| Soru | Cevap |
| --- | --- |
| Kategori | Education |
| App Privacy | Data Not Collected |
| Şifreleme | Yok, `app.json` içinde belirtildi |
| Yaş sınırı soruları | Şiddet, kumar, sohbet, serbest web erişimi: hepsi yok |
| Kids Category | İsteğe bağlı. Seçilirse yaş aralığı 6–8 veya 9–11 olur; sonradan kaldırmak zordur |
| İnceleme notu | `listing.md` sonunda |

## Görsel ve ses hakları

- Yazı tipi Nunito: SIL Open Font License.
- Telaffuzlar: Kokoro-82M, Apache License 2.0. macOS `say` sesleri mağaza uygulamasında kullanılamaz.
- Resimler ve kedi: kaynağının ticari kullanıma izin verdiğini sen doğrulamalısın.
