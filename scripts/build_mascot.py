"""Cut the kitten into layers that can move, and draw the app icons from it (needs Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageChops, ImageFilter, ImageFont

IMAGES = Path(__file__).resolve().parents[1] / 'assets/images'
OUT = IMAGES / 'mascot'
OUT.mkdir(exist_ok=True)
FUR, LINE = (251, 167, 93, 255), (66, 16, 18, 255)
GREEN, YELLOW, PINK = (27, 94, 67, 255), (255, 194, 26, 255), (196, 38, 94, 255)

source = Image.open(IMAGES / 'kitten-mascot.png').convert('RGBA')
width, height = source.size
# Drop the almost invisible specks around the drawing.
source.putalpha(source.getchannel('A').point(lambda a: 0 if a < 24 else a))


def find_chin(x):
    """Lower edge of the dark line under the face."""
    guess = round(350 - 0.0016 * (x - 313) ** 2)
    y = max(range(guess - 8, guess + 9), key=lambda row: -sum(source.getpixel((x, row))[:3]))
    while sum(source.getpixel((x, y + 1))[:3]) < 260 and y < guess + 6:
        y += 1
    return y


chins = {x: find_chin(x) for x in range(216, 405)}


def chin(x):
    return chins[x]


edge = [(396, 408), (408, 418), (420, 424), (447, 433), (470, 433), (490, 431), (500, 428), (512, 424), (530, 424)]


def side(y):
    """Outer edge of the body on the tail side."""
    for (y0, x0), (y1, x1) in zip(edge, edge[1:]):
        if y0 <= y <= y1:
            return x0 + (x1 - x0) * (y - y0) / (y1 - y0)
    return edge[0][1] if y < edge[0][0] else edge[-1][1]


head, body, tail = (Image.new('RGBA', source.size) for _ in range(3))
ImageDraw.Draw(tail).polygon([(396, 402), (420, 400), (440, 440), (440, 500), (404, 508)], fill=(243, 104, 48, 255), outline=LINE, width=5)
pixels, h, b, t = source.load(), head.load(), body.load(), tail.load()
for y in range(height):
    for x in range(width):
        value = pixels[x, y]
        if not value[3]:
            continue
        in_head = y <= chin(x) if 215 < x < 405 else y < 362
        if in_head:
            h[x, y] = value
            if 236 < x < 386 and y > chin(x) - 12:
                b[x, y] = value  # the neck continues a little under the chin
        elif x > side(y) and y > 368:
            t[x, y] = value
        else:
            b[x, y] = value


def eyes(happy):
    scale = 4
    layer = Image.new('RGBA', (width * scale, height * scale))
    draw = ImageDraw.Draw(layer)
    for cx, cy in ((252, 238), (376.5, 238)):
        draw.ellipse([(cx - 31.5) * scale, (cy - 31.5) * scale, (cx + 31.5) * scale, (cy + 31.5) * scale], fill=FUR)
        dy, span = (10, (200, 340)) if happy else (-10, (20, 160))
        box = [(cx - 22) * scale, (cy - 20 + dy) * scale, (cx + 22) * scale, (cy + 20 + dy) * scale]
        draw.arc(box, *span, fill=LINE, width=7 * scale)
    return layer.resize((width, height), Image.LANCZOS)


for name, layer in {'head': head, 'body': body, 'tail': tail, 'blink': eyes(False), 'happy': eyes(True)}.items():
    layer.save(OUT / f'{name}.png', optimize=True)

# App icons: the face on plain bottle green.
face = head.crop(head.getbbox())
# Remove the two stubs of the neck line that hang below the chin.
alpha = face.getchannel('A').load()
bottom = [max((y for y in range(face.height) if alpha[x, y] > 40), default=0) for x in range(face.width)]
for x in range(face.width // 6, face.width * 5 // 6):
    around = sorted(bottom[max(0, x - 24):x + 25])
    for y in range(around[len(around) // 2] + 2, face.height):
        face.putpixel((x, y), (0, 0, 0, 0))


def icon(size, face_share, background=True):
    big = Image.new('RGBA', (1024, 1024), GREEN if background else (0, 0, 0, 0))
    if face_share:
        w = int(1024 * face_share)
        scaled = face.resize((w, int(w * face.height / face.width)), Image.LANCZOS)
        big.alpha_composite(scaled, ((1024 - w) // 2, (1024 - scaled.height) // 2 - 10))
    return big.resize((size, size), Image.LANCZOS)


def rounded(image, share=0.22):
    mask = Image.new('L', (image.width * 4,) * 2)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, mask.width - 1, mask.height - 1], int(mask.width * share), fill=255)
    image.putalpha(mask.resize(image.size, Image.LANCZOS))
    return image


icon(1024, 0.86).convert('RGB').save(IMAGES / 'icon.png', optimize=True)
rounded(icon(196, 0.94)).save(IMAGES / 'favicon.png', optimize=True)
icon(512, 0.56, background=False).save(IMAGES / 'android-icon-foreground.png', optimize=True)

PUBLIC = IMAGES.parents[1] / 'public'
icon(180, 0.86).convert('RGB').save(PUBLIC / 'apple-touch-icon.png', optimize=True)
icon(512, 0.74).convert('RGB').save(PUBLIC / 'icon-512.png', optimize=True)

# Splash screen: the face alone, large enough for the sharpest screens.
splash = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))
big = face.resize((820, int(820 * face.height / face.width)), Image.LANCZOS)
splash.alpha_composite(big, ((1024 - big.width) // 2, (1024 - big.height) // 2))
splash.save(IMAGES / 'splash-icon.png', optimize=True)

# Themed Android icon: one flat silhouette; the dark lines and eyes are cut out of it.
solid = icon(1024, 0.56, background=False)
dark = solid.convert('L').point(lambda value: 0 if value < 70 else 255)
flat = Image.new('RGBA', solid.size, (255, 255, 255, 0))
flat.putalpha(ImageChops.multiply(solid.getchannel('A').point(lambda value: 255 if value > 250 else 0), dark).filter(ImageFilter.MedianFilter(5)))
flat.resize((432, 432), Image.LANCZOS).save(IMAGES / 'android-icon-monochrome.png', optimize=True)

# Store pictures: the Play icon and the wide banner.
STORE = IMAGES.parents[1] / 'store/graphics'
STORE.mkdir(parents=True, exist_ok=True)
icon(512, 0.86).convert('RGB').save(STORE / 'play-icon-512.png', optimize=True)
banner = Image.new('RGB', (1024, 500), GREEN[:3] if isinstance(GREEN, tuple) else GREEN)
draw = ImageDraw.Draw(banner)
draw.ellipse([380, 380, 1344, 900], fill='#EDF5D9')
kitten = Image.alpha_composite(Image.alpha_composite(tail, body), head)
kitten = kitten.crop(kitten.getbbox())
kitten = kitten.resize((int(380 * kitten.width / kitten.height), 380), Image.LANCZOS)
banner.paste(kitten, (806 - kitten.width // 2, 62), kitten)
fonts = IMAGES.parents[1] / 'node_modules/@expo-google-fonts/nunito'
draw.text((64, 150), 'Jajji English', font=ImageFont.truetype(str(fonts / '900Black/Nunito_900Black.ttf'), 82), fill=YELLOW)
draw.text((66, 262), 'O‘zbekcha / Русский', font=ImageFont.truetype(str(fonts / '800ExtraBold/Nunito_800ExtraBold.ttf'), 38), fill='white')
banner.save(STORE / 'feature-graphic-1024x500.png', optimize=True)
