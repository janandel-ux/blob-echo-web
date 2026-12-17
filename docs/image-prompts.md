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

## Realistické telefony pro sekci „echo v mobilu“

Cíl: telefony mají vypadat jako skutečná fotka iPhonu, ne jako grafika. Referenční styl: **telefon v ruce, lehce natočený, rozmazané pozadí** a **telefon položený na dřevěné lavici, focený shora**. Obrazovku chceme **čistě zelenou** (#00FF00), web do ní přesně vloží skutečný obsah echa, včetně perspektivy.

Uložte jako `src/assets/phones/phone-1.webp` až `phone-3.webp` (formát 4:5, 1600 × 2000 px) a dejte vědět, nastavím přesné rohy obrazovky.

**1 · v ruce (zamykací obrazovka s notifikacemi)**
```
Close-up photograph of a hand holding a modern iPhone 16 Pro in deep titanium color, slightly tilted
to the left and angled about 15 degrees away from the camera, thin black bezels and Dynamic Island visible,
the entire display is a perfectly flat solid chroma green #00FF00 with no reflections and no icons,
blurred warm beige living room background with soft bokeh, natural window light, realistic skin texture,
sharp focus on the phone, shot on 50mm lens, product review photography style, no text, no logos --ar 4:5
```

**2 · položený na dřevě (schválení faktury)**
```
Top-down photograph of a modern iPhone 16 Pro in dark blue titanium lying perfectly flat and centred on
weathered grey wooden bench slats outdoors, green grass visible between the slats, screen facing the camera
straight on, the entire display is a perfectly flat solid chroma green #00FF00 with no reflections and no icons,
soft overcast daylight, realistic shadows and wood texture, product review photography style,
no text, no logos --ar 4:5
```

**3 · v ruce v kanceláři (měsíční účtenka)**
```
A hand holding a modern iPhone 16 Pro in natural titanium upright, slightly tilted to the right,
screen facing the camera, the entire display is a perfectly flat solid chroma green #00FF00 with no reflections,
blurred bright modern office background with a desk and plants, soft daylight, realistic skin and metal reflections,
product review photography style, no text, no logos --ar 4:5
```

Tip: když generátor zelenou obrazovku nezvládne čistě, stačí jakákoli rovná jednobarevná obrazovka. Hlavně ať na ní nejsou ikony ani text.
