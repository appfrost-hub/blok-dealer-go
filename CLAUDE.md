# Blok Dealer Go: notities voor Claude

Antwoord de gebruiker in het Nederlands (Vlaanderen), simpel uitgelegd; hij is geen programmeur.

## Werkwijze
- Werk altijd rechtstreeks in deze repo, op `main`. Na elke aanpassing: commit + push. GitHub Pages zet de site dan vanzelf online: https://appfrost-hub.github.io/blok-dealer-go/
- Geen build: `index.html` (HUD/CSS), `game.js` (alle spelcode, three.js r149 in `three.min.js`), `geel3d.json` (kaart van Geel uit OpenStreetMap, decimeter-ints).
- Testen: `python3 -m http.server` in de repo, kopie van game.js met `window.E=s=>eval(s);` vóór `requestAnimationFrame(tick);` (game.js zit in een functie-scope), Playwright met SwiftShader. Testkopieën nooit committen.

## Belangrijke stukken in game.js
- Straatprofiel: `SPOT/AH/SWE` (parkeerplek, asfalt, stoep), `gy()` hoogte stoep, `segAdd/SEGG`. Gebouwen worden bij het laden achter de stoep geduwd.
- Camera: `camUpdate`, `camBlock`; doorkijk door muren met `cutMat` (shader-uitsparing).
- Verkeer: `navBuild` (NAV + SPOTS), `astar`, `carTrip/carPark/carDrive`, `carTraffic`.
- Figuren: `human()`, `hero()`; wandelaars `stroll()` (blijven op hun kant, `e.sd`).
- Pijlen: alleen dichtste dealer + dichtste activiteit.
