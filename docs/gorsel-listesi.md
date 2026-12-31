# Görsel listesi

Hepsini birden yapmak gerekmez. Sırayla paket paket gönder, gelen paketi hemen eklerim.
Her paketi bir zip olarak Downloads klasörüne koy. Dosya adlarını aynen kullan.

| Paket | Ne | Adet |
|---|---|---|
| 1 | Kedi hareketleri | 6 |
| 2 | Yeni yerler ve sınav hediyeleri | 7 |
| 3 | Yeni kelimeler | 80 |
| 4 | Hikâye resimleri | 24 |

Kurallar:
- Resmin içinde yazı, harf, rakam ve logo olmasın.
- Bir pakette bütün resimler aynı çizim tarzında olsun.
- Karakter başka bir çizgi filme benzemesin.

## Paket 1: Kedi hareketleri

Önceki hareketlerle aynı kedi ve aynı biçim: kare, en az 512 x 512, saydam arka plan, 3-4 saniye. İlk ve son kare aynı olsun. Kedi karede hep aynı büyüklükte ve ortada dursun.

Komutun başı (her hareket için aynı, bizim kedi resmini de ekle):

> Same orange and white kitten as in the reference picture, same outline and colours, full body, centred, transparent background, smooth loop, no text.

| Dosya adı | Komutun devamı |
|---|---|
| `sick` | The kitten sits wrapped in a small blue blanket with a thermometer in its mouth, looks a little tired, blinks slowly. Not scary, no tears. |
| `medicine` | The kitten drinks syrup from a spoon, makes a funny face, then smiles. |
| `doctor` | The kitten sits while a stethoscope touches its chest, breathes in and out, then smiles. Only the hands of the doctor are seen. |
| `brush_teeth` | The kitten brushes its teeth with a small toothbrush, foam on its mouth, then shows clean teeth. |
| `cook` | The kitten wears a chef hat and stirs a pot with a wooden spoon, steam comes up. |
| `restaurant_eat` | The kitten sits at a small round table with a napkin and eats with a fork, happy. |

## Paket 2: Yeni yerler ve sınav hediyeleri

**Yerler:** dikey, 1080 x 1920, JPG. Evdeki odalarla aynı tarz. Alt yarı boş zemin olsun, eşyaları ve kediyi oraya koyuyoruz. İçinde insan ve hayvan olmasın.

| Dosya adı | Komut |
|---|---|
| `place_clinic.jpg` | Cosy children's clinic room, mint walls, arched window, small examination bed at the back, shelf with medicine, empty light floor in the lower half, warm soft light, storybook style, no people, no text |
| `place_restaurant.jpg` | Cosy small restaurant, warm walls, arched window, counter and open kitchen at the back, hanging lamps, empty wooden floor in the lower half, warm soft light, storybook style, no people, no text |

**Sınav hediyeleri:** kare, 1024 x 1024, saydam arka planlı PNG, evdeki eşyalarla aynı tarz. Yıldızla satılmaz, sadece sınavı geçince verilir.

| Dosya adı | Hangi sınav | Komut |
|---|---|---|
| `prize_1.png` | 1. bosqich | A small cat scratching post with a hanging ball |
| `prize_2.png` | 2. bosqich | A round fish tank with one orange fish and plants |
| `prize_3.png` | 3. bosqich | A tall cat tree with a little house and a platform |
| `prize_4.png` | 4. bosqich | A cat bed that looks like a small rocket |
| `prize_5.png` | 5. bosqich | A golden cup with a paw on it, on a wooden stand |

Komutun sonu: `cute storybook style, soft colours, front view, whole object, transparent background, no text`

## Paket 3: Yeni kelimeler

Kare, 1024 x 1024, PNG, beyaz arka plan. Şimdiki kelime resimleriyle aynı tarz. Her resimde tek şey, ortada ve büyük olsun.

Komut (`...` yerine tablodaki yazı gelir):

> ..., single subject, centred, soft watercolour children's book illustration, gentle colours, clean white background, no text, no letters

### Restoran - klasör `restaurant`

| Dosya adı | Ne çizilecek |
|---|---|
| `menu.png` | an open restaurant menu with food pictures, no letters |
| `waiter.png` | a waiter carrying a tray |
| `plate.png` | plate |
| `fork.png` | fork |
| `spoon.png` | spoon |
| `knife.png` | knife |
| `glass.png` | an empty drinking glass |
| `bill.png` | a paper restaurant bill on a small tray |

### Ana yemekler - klasör `dishes`

| Dosya adı | Ne çizilecek |
|---|---|
| `pizza.png` | pizza |
| `burger.png` | burger |
| `pasta.png` | pasta |
| `salad.png` | salad |
| `chips.png` | french fries in a paper cone |
| `noodles.png` | noodles |
| `omelette.png` | omelette |
| `pancake.png` | pancake |

### Tatlı ve içecek - klasör `treats`

| Dosya adı | Ne çizilecek |
|---|---|
| `ice-cream.png` | ice cream |
| `juice.png` | juice |
| `tea.png` | tea |
| `coffee.png` | coffee |
| `honey.png` | honey |
| `chocolate.png` | chocolate |
| `biscuit.png` | round cookies |
| `lemonade.png` | lemonade |

### Doktorda - klasör `doctor`

| Dosya adı | Ne çizilecek |
|---|---|
| `thermometer.png` | thermometer |
| `bandage.png` | bandage |
| `ambulance.png` | ambulance |
| `dentist.png` | dentist |
| `patient.png` | a child in a hospital bed, smiling |
| `pill.png` | two capsules |
| `sneeze.png` | a child sneezing into a tissue |
| `broken-arm.png` | a child with an arm in a white cast, smiling |

### Doğum günü - klasör `party`

| Dosya adı | Ne çizilecek |
|---|---|
| `party.png` | children in party hats around a cake |
| `present.png` | present |
| `candle.png` | candle |
| `birthday-card.png` | a greeting card with a balloon drawing, no letters |
| `costume.png` | costume |
| `cupcake.png` | cupcake |
| `guest.png` | a child at the door holding a present |
| `fireworks.png` | fireworks |

### Seyahat - klasör `travel`

| Dosya adı | Ne çizilecek |
|---|---|
| `suitcase.png` | suitcase |
| `passport.png` | a passport booklet without letters |
| `ticket.png` | a travel ticket without letters |
| `map.png` | an unfolded paper map without letters |
| `airport.png` | airport |
| `hotel.png` | hotel |
| `camera.png` | camera |
| `tent.png` | tent |

### Kamp ve doğa - klasör `camping`

| Dosya adı | Ne çizilecek |
|---|---|
| `campfire.png` | campfire |
| `backpack.png` | backpack |
| `torch.png` | a hand flashlight that is switched on |
| `sleeping-bag.png` | sleeping bag |
| `forest.png` | forest |
| `lake.png` | lake |
| `island.png` | island |
| `waterfall.png` | waterfall |

### Ev işleri - klasör `housework`

| Dosya adı | Ne çizilecek |
|---|---|
| `broom.png` | broom |
| `bucket.png` | bucket |
| `iron.png` | a clothes iron |
| `washing-machine.png` | washing machine |
| `hammer.png` | hammer |
| `ladder.png` | ladder |
| `vacuum-cleaner.png` | vacuum cleaner |
| `rubbish-bin.png` | a rubbish bin with a lid |

### Teknoloji - klasör `technology`

| Dosya adı | Ne çizilecek |
|---|---|
| `computer.png` | computer |
| `tablet.png` | tablet |
| `keyboard.png` | keyboard |
| `printer.png` | printer |
| `television.png` | television |
| `radio.png` | radio |
| `battery.png` | battery |
| `smartwatch.png` | smartwatch |

### Masal dünyası - klasör `fairytale`

| Dosya adı | Ne çizilecek |
|---|---|
| `king.png` | king |
| `queen.png` | queen |
| `prince.png` | prince |
| `princess.png` | princess |
| `dragon.png` | dragon |
| `castle.png` | castle |
| `wizard.png` | wizard |
| `treasure.png` | treasure |

## Paket 4: Hikâye resimleri

Yatay, 1600 x 1200, JPG. Her hikâye için 3 resim: `hikaye-adi_1.jpg`, `hikaye-adi_2.jpg`, `hikaye-adi_3.jpg`. Aynı hikâyede karakterlerin yüzü ve kıyafeti hiç değişmesin. Bunun için ilk resmi ikinci ve üçüncü resme örnek olarak ver.

Komutun sonu: `children's storybook scene, soft watercolour, warm light, friendly, not scary, no text`

| Dosya adı | Hikâye | Resim 1 / Resim 2 / Resim 3 |
|---|---|---|
| `kitten-doctor` | Kedi doktorda | kitten holds its tummy in bed / a kind vet listens with a stethoscope / kitten jumps happily at home |
| `restaurant-day` | İlk restoran | kitten and a girl read a menu / the waiter brings the wrong plate, a whole fish / they laugh and share a pizza |
| `lost-suitcase` | Kayıp bavul | a boy waits at an airport belt / he opens a wrong suitcase full of toys / a girl brings his suitcase, both smile |
| `dragon-birthday` | Ejderhanın doğum günü | a small dragon sits alone with a cake / it cannot blow out the candle, fire comes out / friends bring many cakes and candles |
| `town-mouse` | Şehir faresi ve köy faresi | two mice eat grain in a field / they eat cake on a big table in a city house, a cat looks in / the country mouse walks home happily |
| `fox-grapes` | Tilki ve üzümler | a fox looks up at grapes / the fox jumps and misses / the fox walks away with its nose up |
| `three-pigs` | Üç küçük domuz | three pigs build houses of straw, wood and brick / a wolf blows at the straw house / the pigs are safe in the brick house |
| `ugly-duckling` | Çirkin ördek yavrusu | a grey duckling among yellow ones / it sits alone in the snow / a white swan sees itself in the lake |
