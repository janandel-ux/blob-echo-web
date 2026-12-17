# echo by blob.team – web

Marketingový web pro **echo**, AI zaměstnance od blob.team. Vue 3 + Vite, dvě jazykové verze (CZ a EN).

## Spuštění

```bash
npm install
npm run dev      # vývoj na http://localhost:5173
npm run build    # produkční build do dist/
```

Push do `main` automaticky nasadí web na GitHub Pages (`.github/workflows/deploy.yml`).

## Kde co upravit

| Co | Kde |
|---|---|
| Všechny texty | `src/locales/cs.json` a `src/locales/en.json` (stejné klíče v obou) |
| Sekce stránky | `src/components/*Section.vue`, pořadí v `src/App.vue` |
| Barvy, písma, velikosti | `src/assets/main.css` (proměnné nahoře v `:root`) |
| Ikony | `src/icons.js` (SVG cesty, styl Lucide) |
| Formulář „Domluvit ukázku“ | `src/components/DemoModal.vue` – zatím nic neodesílá, viz `TODO` |
| Obrázky v úvodu | `src/assets/scenes/` (office, meeting, field, home) – prompty v `docs/image-prompts.md` |

Jazyk se vybere podle `?lang=cs|en`, pak podle uložené volby a nakonec podle jazyka prohlížeče.
Slovo „echo“ se v textech automaticky píše malým písmem a zvýrazní (`fmt()` v `src/composables/useCopy.js`), nadpisy nemají tečku na konci (`head()`).

## Před spuštěním naostro

- [ ] Doplnit skutečná čísla (počet firem ve skupině, faktury měsíčně) – v textech jako `[--]`
- [ ] Doplnit ceník a obvyklou délku nasazení (FAQ)
- [ ] Ověřit tvrzení: GDPR, AI Act, SSO, „data nikdy do USA ani Číny“, seznam integrací
- [ ] Napojit formulář na backend
- [ ] Smazat `<meta name="robots" content="noindex, nofollow">` v `index.html`
