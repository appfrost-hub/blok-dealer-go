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

## Open-wereldversie "De Zilveren Klok" (map `open-world/`)
- Speelbaar op https://appfrost-hub.github.io/blok-dealer-go/open-world/ . Het originele spel (root) blijft onaangeroerd; reservekopie in branch `origineel-v1`.
- Ontwerp en verhaal: `ONTWERP.md`. Bronnen en licenties: `open-world/BRONNEN.md` (bijhouden bij elk nieuw bestand of nummer).
- Bouwen: `python3 open-world/build.py` voegt `src/ow_*.js` (op volgorde) in `src/base.js` in op `/*@@OW@@*/` en schrijft `open-world/game.js`. Daarna `node --check open-world/game.js`. Nooit `game.js` in `open-world/` met de hand aanpassen: pas `src/` aan en bouw opnieuw.
- `src/base.js` = kopie van de root-`game.js` met haken (`owInit`, `owMenu`, `owUpdate`, `owUpdateIn`, `owRender`, `owIdle`, `owNear`, `owCaught`, `owCrash`, `owEnteredCar`, `owRoomEntered/Left`, `ROOMBUILD/ROOMOPEN/ROOMPOS`, `radioCat`). Opslag per plek: localStorage `geelow_s1..3`, `geelow_cur`, instellingen `geelow_set`. Mappen `audio/`, `three.min.js`, `geel3d.json` worden gedeeld via `../`.
- Modules: `ow_1_core` (toestand `S.ow`, instellingen, tijd/weer `owSky`, plekken `LOC`/`L()`, markeringen, dialogen `say/ask`, telefoonberichten), `ow_2_mission` (voertuigsoorten `VK`, vijanden `OWE`, bewakers, missiemotor `MS/MIS`, stappen `T.*`), `ow_3_world` (frituur, kleren, Seppe, panden, kermis, bos, verzamelobjecten, klokslagen, politie 2-5 sterren `polTick`, telefoon, radio, spanningsmuziek, gebeurtenissen, `owNear`, controller), `ow_4_ui` (titelscherm, bewaarplekken, pauze, instellingen, aftiteling, minigames `MINI`, `owInit` en spellus-haken), `ow_5_story` (proloog m0 + m1-m16, eindes `ENDS`), `ow_6_side` (s1-s12, k1).
- Missiestap = `{txt, begin(st), tick(st,dt) -> true|'reden mislukt', end, cp, setup}`. `st.tgt` = doel voor de pijl. Plekken mogen een sleutel uit `LOC`, een object `{x,z}` of een functie zijn (`at()`, `near()`).
- Wagens van missies: `c.ign=1` (negeren ander verkeer, worden niet weggerecycled), `c.misV` / `c.owned` (blijven staan).
- Testen: `gdebug.js`/`debug.html` (met `window.E`) maken, Playwright met SwiftShader; een automatische speler (teleporteren per staptype `_k`) speelt alle missies na. Testbestanden niet committen.
