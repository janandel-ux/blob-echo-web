# Prompty na obrázky pro web echo

Obrázky vygenerujte v AI generátoru (Midjourney, ChatGPT / DALL·E, Gemini, Flux…). Prompty jsou anglicky, protože jim generátory rozumí nejlépe.

## Jak obrázky vložit do webu

1. Uložte je do `src/assets/scenes/` přesně pod těmito názvy (formát `.webp` nebo `.jpg`):

   | Scéna | Desktop (16:9) | Mobil (9:16, volitelné) |
   |---|---|---|
   | 1 · ráno v kanceláři | `office.webp` | `office-mobile.webp` |
   | 2 · porada | `meeting.webp` | `meeting-mobile.webp` |
   | 3 · v terénu, dílna | `field.webp` | `field-mobile.webp` |
   | 4 · večer doma | `home.webp` | `home-mobile.webp` |

2. Web je načte sám, nic dalšího se nemění. Dokud obrázek chybí, je na jeho místě barevná plocha.
3. Doporučená velikost: desktop 2560 × 1440 px, mobil 1080 × 1920 px, každý soubor do 400 kB (webp, kvalita ~75).

## Společný styl (přidejte ke každému promptu)

```
editorial photography, shot on medium format camera, 35mm lens, natural soft daylight,
muted palette of deep navy, warm sand and off-white with a few small warm orange accents,
subtle film grain, calm and premium mood, real people with natural expressions,
modern Central European small business, no text, no logos, no readable screens,
composition with empty calm space in the lower left third for a headline
and empty space in the upper right third for a notification overlay --ar 16:9
```

Pro mobilní verzi nahraďte `--ar 16:9` za `--ar 9:16` a místo „lower left third“ napište „lower third“, místo „upper right third“ „upper third“.

> Obrazovky telefonů a notebooků nechte prázdné nebo mimo záběr. Generátory vymýšlejí nesmyslné texty a tvary. Zprávu od echa přes fotku vkládá web sám.

## 1 · Ráno v kanceláři (07:30)

```
A business owner in her early forties sitting at a light oak desk in a bright, modern small office
in the early morning, holding a cup of coffee in one hand and looking calmly at a smartphone
in the other, screen facing away from the camera, soft golden morning light through large windows,
a few plants, a laptop closed on the desk, relaxed and confident, seen from a slight side angle,
[společný styl]
```

## 2 · Porada (09:00), čtyři lidé a echo, které poslouchá

```
Four colleagues in a modern meeting room around a pale wooden table, two women and two men aged
28 to 50, mid conversation, one gesturing while explaining, the others listening, natural and candid.
In the centre of the table stands a small minimalist round conference speaker device in matte
off-white with a soft glowing warm orange light ring on top, clearly listening, it is the visual focus.
Notebooks and coffee cups on the table, laptops closed, large window with soft daylight,
shot from slightly above eye level so the glowing device is visible,
[společný styl]
```

## 3 · V terénu a v dílně (12:15)

```
A small business workshop and warehouse at midday, a technician in a navy work jacket standing next to
a white delivery van with its side door open, checking a smartphone, shelves with neatly stacked boxes
in the background, polished concrete floor, daylight from a large open roller door,
calm and organised, no branding on the van or clothing,
[společný styl]
```

## 4 · Večer doma (19:00)

```
A man in his late thirties relaxing on a soft beige sofa in a warm, tastefully furnished living room
in the evening, holding a tablet on his lap and smiling slightly, warm table lamp light and the last
blue light of dusk through the window, a knitted blanket, a cup of tea on a side table,
cosy, calm and private,
[společný styl]
```

## Realistické telefony pro sekci „echo v mobilu“ (volitelné)

Telefony v sekci „echo v mobilu“ jsou teď kreslené kódem (titanový rám, sklo, písmo iOS). Pro úplně fotografický vzhled vygenerujte tyto tři fotky. Obrazovku chceme **čistě zelenou**, web na ni přesně vloží skutečný obsah echa.

Uložte je jako `src/assets/phones/phone-1.webp` až `phone-3.webp` (formát 4:5, 1600 × 2000 px).

```
Top-down photograph of a modern titanium smartphone lying flat on a light oak desk, screen facing the
camera perfectly front-on and centred, the screen is a solid flat chroma green #00FF00 with no reflections,
a coffee cup and a notebook partly in frame, soft natural daylight from the left, realistic shadows,
editorial product photography, no text, no logos --ar 4:5
```

```
A hand holding a modern titanium smartphone upright, screen facing the camera straight on,
the screen is solid flat chroma green #00FF00, blurred warm office background,
soft daylight, realistic skin and reflections on the frame, editorial photography, no text, no logos --ar 4:5
```

```
A smartphone lying on a sofa armrest next to a cup of tea in warm evening lamp light, top-down,
screen facing the camera front-on, solid flat chroma green #00FF00, cosy textures, editorial photography,
no text, no logos --ar 4:5
```

Až budou fotky hotové, dejte vědět a zapojím je.
