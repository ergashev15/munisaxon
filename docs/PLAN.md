# Jajji English: plan

Son güncelleme: 02.01.2027. Bir iş bitince kutusunu işaretle, sıra değişirse burada değiştir.

## Şu an neredeyiz

| Parça | Durum |
|---|---|
| Mağazadaki / OTA'daki sürüm | App Store: 2.0.0 yayında. Play: 2.1.0 kapalı testte. 2.2.0 iki mağazaya da 02.01.2027'de gönderildi, incelemede |
| Pre-A1 (bosqich 1-5) | tamam; sitede yayında, uygulamada 2.1.0 ile çıkacak |
| A1 (bosqich 6-10) | tamam; sitede yayında, uygulamada 2.1.0 ile çıkacak |
| Uycha | tamam; sitede yayında, uygulamada 2.1.0 ile çıkacak |
| A2 (bosqich 11-15) | tamam; `a2` dalında, 2.2.0 ile çıkacak |

Yeni içerik OTA ile gidemedi: Expo bir güncellemede en çok 1000 dosya kabul ediyor, bizde 1972 vardı. Bu yüzden 2.1.0 mağaza sürümüyle çıkacak; küçük düzeltmeler yine OTA ile gider.

## 1. Pre-A1'i yayınla (öncelik)

- [x] Paket 1-5 resimlerini yaptır: `docs/resim-listesi-pre-a1.md` (sen)
- [x] Paket 11, uycha eşyaları: `docs/resim-listesi-uycha.md` (sen)
- [ ] Pre-A1 seslerini ve çevirilerini dinle, "Hatalı" listesini gönder: `jajji-araclar/ses-dinle.html` (sen)
- [x] Resimleri yerleştir, her birini renkli zeminde kontrol et (Claude)
- [x] 10 eşyayı odalara ve dükkâna koy (Claude)
- [x] Yeni resim ve sesleri OTA listesine ekle, "yenilikler" metnini yaz (Claude)
- [x] Yolun her adımı denetlendi: mashq, oyunlar, bakım ve odalar yalnız öğrenilmiş kelimeleri kullanıyor (`scripts/known-words.test.mjs`)
- [x] Android'de güncelleme ekranı, doğrudan Play'e götürür (`store/YAYIN.md`)
- [ ] Gerçek telefonda dene (birlikte)
- [x] Site yayında (31.12.2026)
- [x] 2.1.0 Play kapalı testinde yayında; App Store'da atlandı, yerine 2.2.0 gitti

## 2. A1'i yayınla

- [x] Paket 6-10 resimlerini yaptır: `docs/resim-listesi-a1.md` (sen)
- [ ] A1 seslerini ve çevirilerini dinle: `jajji-araclar/ses-dinle-a1.html` (sen)
- [ ] Emin olmadığımız çeviriler: Pancake = Quymoq, Noodles = Ugra osh, Sauce = Qayla, Naughty = Sho‘x, Fat = Semiz (sen)
- [ ] Yerleştir, dene, onaydan sonra yayınla

## 3. A2'yi yaz

Ölçü: Cambridge A2 Flyers listesi, 484 kelime. 54'ü konu olarak var, 90'ı cümlelerde geçiyor, 340'ı yok.

| Bosqich | Konu |
|---|---|
| 11 | Vaqt va kunlar: aylar, saat, takvim, resmi selamlaşma |
| 12 | Uy va taomlar: mutfak, sofra, restoran, malzemeler |
| 13 | Shahar va kasblar: kurumlar, meslekler, yön tarifi |
| 14 | Sayohat va tabiat: valiz, havaalanı, kamp, çöl, okyanus |
| 15 | Hikoyalar va kelajak: sahne, yarışma, icatlar, haberler, gelecek planları |

- [x] 35 kelime konusu (280 kelime), 23 gramer dersi, 5 suhbat (Claude)
- [x] 8 hikâye; her satırın kendi sahnesi var (Claude)
- [x] 275 resim, paket 12-19: `docs/resim-listesi-a2.md` (sen)
- [x] Resimleri yerleştir, renkli zeminde kontrol et (Claude)
- [ ] Yeni sesleri ve çevirileri dinle (sen)
- [x] Mağaza sürümü 2.2.0 derlendi, kelime resimleri WebP (60 MB yerine 14 MB) (Claude)
- [x] 2.2.0'ı App Store ve Play'e gönder
- [ ] Siteyi 2.2.0 ile yayınla (onay gerekir)

Ayrıntılı karşılaştırma: `docs/mufredat-denetimi.md`

## 4. Sunucu ve büyüme

Bugün: 3 hesap, veritabanında 11 MB / 500 MB. Şimdi ödeme gerekmiyor. "Ne zaman" sütunu tahmindir.

| Ne zaman | Ne yaparız | Aylık |
|---|---|---|
| Yakında | Kendi alan adımızı alırız; site adresi, giriş ayarları ve mağaza bağlantıları ona geçer | yalnız yıllık alan adı ücreti |
| 500 aktif telefon | Expo kullanımına bakarız, 1.000 olmadan ücretli plana geçeriz | 19 $'dan |
| Uygulama para kazanmaya başlayınca | Siteyi Cloudflare'e taşırız (Vercel'in ücretsiz planı ticari kullanıma kapalı) | 5 $'dan |
| Her gün çalışan birkaç bin çocuk | Supabase ücretli plan; günlük yedek de gelir | 25 $'dan |
| Binlerce aktif telefon | Kendi OTA sunucumuzu Cloudflare'de kurmayı değerlendiririz (büyük ihtimalle yeni mağaza sürümü ister) | hesaplanacak |

Veritabanı ve hesaplar Supabase'de kalır.

- [ ] Alan adı seç (birlikte), satın al (sen)
- [ ] Taşınmadan önce Cloudflare'in ticari kullanım şartını ve e-posta gönderimini kontrol et (Claude)

## 5. Daha sonra

- [x] İlk açılış tanıtımı: üç kısa ekran (ders, yıldız, uycha), dil seçiminden sonra (Claude)
- [x] Hikâye ve konuşmalarda okunan kelime işaretlenir, basılan kelimenin sesi ve çevirisi çıkar (Claude)
- [ ] 8 fiil için kısa animasyon: climb, hop, skip, fall, drop, hide, get on, get off
- [ ] Elimizdeki filmleri kullan: diş fırçalama, yemek pişirme, restoran
- [ ] Türkçe dil seçeneği
- [ ] Yedekten geri yükleme denemesi
- [ ] Mağaza metinlerini ve ekran görüntülerini yeni içeriğe göre yenile

## Unutulmayacak tarihler

| Tarih | İş |
|---|---|
| Şubat 2027 | Play'de satıcı durumu beyanı |
| 28.06.2027 | Apple girişi anahtarının süresi doluyor, öncesinde yenilenmeli |

## Kurallar

- Önce göster, onaydan sonra yayınla.
- Öğrenilmemiş kelime hiçbir yerde çıkmaz (dersler, mashq, uycha, dükkân).
- Bosqichlar sırayla açılır. Yıldız parayla satılmaz.
- Kelime ve konular resmi listeden doğrulanır: eksik de fazla da olmasın.
