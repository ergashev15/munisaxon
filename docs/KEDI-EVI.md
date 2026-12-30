# Kedi evi - plan ve animasyon listesi

Çocuk derslerden yıldız kazanır, yıldızla kedisine bakar. Her adım İngilizce olur. Gerçek para yoktur.

## Şu an uygulamada olan (30.12.2026)

- Eşya ve yiyecek ancak kelimesi bir derste öğrenilince açılır. Öğrenilmemiş kelime gösterilmez; gölgesi ve hangi derste açılacağı görünür.
- İngilizcesi ile kendi dilindeki karşılığı birlikte yazılır.
- Dükkânda sesi hazır 10 eşya var. Kedi 1, 3, 6 ve 9. seviyede büyür.
- Uzaktan güncellemeyle eklenecekler: dört ev, sesi olmayan eşyalar, tarama, içme, uyanma ve seviye atlama animasyonları, çalışma odası.

## Nasıl oynanır

| Yer | Çocuk ne yapar | Ne öğrenir |
|---|---|---|
| Mutfak | Kedi sesle ister: "I'm hungry. An apple, please!" Çocuk doğru yiyeceği verir | food, fruits, vegetables; I want, please |
| Banyo | "Brush my teeth!", "Wash my face!" Çocuk doğru eşyayı seçip sürer | body, brush, wash; emir cümleleri |
| Yatak odası | "I'm sleepy. Turn off the light!" | home; on, off, in, under |
| Bahçe | "Throw the red ball!" | colors, actions, toys |
| Dükkân | Eşyanın adı İngilizce okunur, fiyat İngilizce söylenir. Alınca "Put the lamp on the table" | numbers, home, in, on, under |

- 6-8 yaş: tek kelime, resim ve ses. 9-12 yaş: tam cümle, yazıyla.
- Kelimeler çocuğun bitirdiği derslerden gelir, yani oyun aynı zamanda tekrardır.
- Yanlış seçerse kedi başını sallar, kelimeyi yeniden söyler. Yıldız eksilmez.
- Kedi günde bir kez acıkır, "Mamam yok, açım" der ve üzgün durur. Hastalanmaz, kaçmaz, ölmez. Çocuk birkaç gün gelmezse de sevinçle karşılar.
- Yıldız yalnızca dersle kazanılır; oyunda sonsuza kadar kazanılmaz. Böylece oyun derse geri götürür.
- XP olduğu gibi kalır. Harcanan yıldız ayrı tutulur, rozetler ve seri bozulmaz.
- Kedi büyür: bakım günleri biriktikçe ev genişler (sepet, küçük oda, ev, bahçeli ev).
- Alt menü: Darslar, Mashq, Hikoyalar, **Kedi evi**, Profil. Dükkân, kedi evinin içinde açılır.

## İstenen animasyonlar

Hepsi için aynı kurallar:
- Şimdiki 16 animasyondaki **aynı turuncu kedi**, aynı çizgi ve renk.
- 1024x1024, şeffaf arka plan, animasyonlu WebP, 24 kare/saniye.
- Kedi karenin yaklaşık %80'ini doldursun (şimdikilerde yarısı boş, büyütünce bulanıklaşıyor).
- Yerdeki yeri her dosyada aynı olsun. İlk ve son kare normal oturuş olsun.
- Yazı, ses ve oda çizilmesin.

| # | Dosya | Hareket | Süre | Döngü |
|---|---|---|---|---|
| 1 | hungry | Karnını tutar, kulakları düşük, üzgün bakar, boş mama kabına bakar | 3 sn | evet |
| 2 | ask_food | Patisini uzatıp ister, umutla bakar | 2 sn | evet |
| 3 | eating | Önündeki kaptan yer, yanakları şişer | 3 sn | evet |
| 4 | full_happy | Karnını okşar, dudağını yalar, mutlu | 2,5 sn | hayır |
| 5 | drinking | Kaseden süt/su içer | 2,5 sn | evet |
| 6 | no_thanks | Başını iki yana sallar, kızmadan | 1,5 sn | hayır |
| 7 | brush_teeth | Ağzı açık, fırçayla dişlerini fırçalar, köpük | 3 sn | evet |
| 8 | clean_smile | Parlak dişlerle gülümser, bir ışıltı | 2 sn | hayır |
| 9 | dirty | Üstünde birkaç çamur lekesi, utangaç durur | 2,5 sn | evet |
| 10 | bath | Küçük küvette köpüklenir | 3 sn | evet |
| 11 | shake_dry | Silkelenir, su damlaları, tüyleri kabarır | 2 sn | hayır |
| 12 | sleeping | Kıvrılmış uyur, yavaş nefes alır | 3 sn | evet |
| 13 | wake_up | Gözünü açar, gerinir, oturur | 2,5 sn | hayır |
| 14 | play_ball | Kırmızı topla oynar | 3 sn | evet |
| 15 | petted | Okşanınca gözlerini kapatır, başını yaslar | 2,5 sn | evet |
| 16 | gift | Hediye kutusunu açar, sevinir | 3 sn | hayır |

Önce 1, 3, 4, 6, 7, 8, 12 ve 15 yeter; oyun bunlarla başlar.

## İstenen resimler

PNG, şeffaf, 1024x1024, aynı çizim tarzı, düz önden görünüş, yazısız:
- Mama kabı: boş ve dolu. Diş fırçası, sabun, havlu, tarak, lamba (açık ve kapalı).
- Eşya, üçer çeşit: yatak, halı, lamba, sandalye, masa, bitki, tablo, oyuncak.
- Oda arka planları, 1080x1600, boş ve sade: mutfak, banyo, yatak odası, bahçe.

Yiyecek ve ev resimlerinin çoğu uygulamada zaten var, sesleriyle birlikte.
