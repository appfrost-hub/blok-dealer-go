# Seffes Dealen (vroeger Blok Dealer Go): notities voor Claude

Antwoord de gebruiker in het Nederlands (Vlaanderen), simpel uitgelegd; hij is geen programmeur.

## Werkwijze
- Werk altijd rechtstreeks in deze repo, op `main`. Na elke aanpassing: commit + push. GitHub Pages zet de site dan vanzelf online: https://appfrost-hub.github.io/blok-dealer-go/
- Altijd liggend op gsm/tablet: script in `<head>` van index.html (`fit()`) zet `html.rot` als het scherm rechtop staat; dan wordt `body` 90° gedraaid (CSS). `html.land` = liggende gsm-indeling (vervangt de oude media query). Alle vw/vh/vmin in de CSS zijn `calc(var(--vw)*N)` enz. (bij `rot` omgewisseld). In game.js: `LW()/LH()` = logische schermmaat, `TP(e)` = aanraakpunt omgerekend; nooit rechtstreeks `innerWidth`/`clientX` gebruiken. Eerste aanraking op Android: schermvullend + `screen.orientation.lock`. Liggend krijgt elk venster een vaste sluitknop `.xClose`.
- Geen build: `index.html` (HUD/CSS), `game.js` (alle spelcode, three.js r149 in `three.min.js`), `geel3d.json` (kaart van Geel uit OpenStreetMap, decimeter-ints).
- Testen: `python3 -m http.server` in de repo, kopie van game.js met `window.E=s=>eval(s);` vóór `requestAnimationFrame(tick);` (game.js zit in een functie-scope), Playwright met SwiftShader. Testkopieën nooit committen.

## Belangrijke stukken in game.js
- Straatprofiel: `SPOT/AH/SWE` (parkeerplek, asfalt, stoep), `gy()` hoogte stoep, `segAdd/SEGG`. Gebouwen worden bij het laden achter de stoep geduwd.
- Camera: `camUpdate`, `camBlock`; doorkijk door muren met `cutMat` (shader-uitsparing).
- Verkeer: `navBuild` (NAV + SPOTS), `astar`, `carTrip/carPark/carDrive`, `carTraffic`.
- Figuren: `human()`, `hero()`; wandelaars `stroll()` (blijven op hun kant, `e.sd`).
- Pijlen: alleen dichtste dealer + dichtste activiteit.
- Menu ☰ (`#menuB`, `menuOpen`, Esc) en gsm 📱 (`#gsmB`, `gsmOpen(app)`, toets P) linksboven, zoals in de open-wereldversie. HUD-balk staat in het midden.
- Grote kaart: `bigBase/bigImg/bigDraw`, beeld via `BIG.vx/vz` (midden in meters) en `BIG.z` (zoom 1-8, `bigZoom`); slepen, knijpen, scrollwiel, knoppen `#bmIn/#bmOut/#bmMe/#bmDel/#bmClose`. Tik = marker `S.wp` (`wpSet`), opgeslagen; roze pijl `WPA` + lichtstraal `WPB` in de wereld, ruitje op minikaart, afstand in `#near`; verdwijnt bij aankomst.
- Wapens/mikken: `WEAP` (pistol, uzi, shotgun, sniper), `ZOOM/KICK/PEL`. MIK-knop `#bZ` (of C / rechtermuisklik) = `aimSet()`: eerste persoon door scope (`#scope` in index.html), `aimCam`, rechts slepen = rondkijken (`AIM.lid`), links = langzaam lopen. `fireScope` schiet een straal vanuit het midden van het dradenkruis (muren via `blocked`, agenten als cilinder `COPH`, hoofd = bovenste 20% = x2,2 schade), daarna `recoil()`. Heupvuur zonder scope mikt nog automatisch. Treffers: `hitCop` + hitmarker `#hm/#hmT`.

## Open-wereldversie "De Zilveren Klok" (map `open-world/`)
- Speelbaar op https://appfrost-hub.github.io/blok-dealer-go/open-world/ . Het originele spel (root) blijft onaangeroerd; reservekopie in branch `origineel-v1`.
- Eigen kaart: `open-world/geel3d_ow.json` = root-`geel3d.json` + zuidcorridor naar de brug over het Albertkanaal (Geel-Punt, Koning-Albertstraat), gemaakt met `open-world/tools/addsouth.py <geel3d.json> <uit> <map met OSM-tegels t_*.xml>`. Rechthoeken in `ext2` (`EXTS` in base.js); de brug (`br`) is nu die over het kanaal, de oude fly-over aan de Molseweg is een gewone weg. Autowegen worden bij het laden 1,55x breder gemaakt; lantaarns, bomen en straatmeubilair komen niet op het asfalt (`nearRoad`).
- Drift: `ow_9_drift.js` (`owSteer`: gecontroleerde drift, stuur bepaalt rijrichting `c.va`, neus `c.a` hangt schuin; ✕/A, spatie of DRIFT-knop, of vol sturen + vol gas boven 54 km/u; drifts aaneenrijgen binnen 1,6 s; mini-turbo na de drift). Lange drift (≥3 s, ook aaneengeregen) = +1 respect. Cheats/gadgets/controller: `ow_8_extra.js`. Gaten/gevels/politie/navigatie: `ow_7_fix.js`.
- Bassment: `ow_9c_bassment.js` (radio = alleen Bassment of uit, + gsm-app, eigen `<audio>`, `owBass()` rond `musTick`). Nummerlijst `bassment.json` (500 stuks) uit `open-world/tools/bassment.py`; `.github/workflows/bassment.yml` zet ze elke 3 uur op de tak `bassment-data` (game leest raw.githubusercontent.com, terugval `open-world/bassment.json`).
- Ontwerp en verhaal: `ONTWERP.md`. Bronnen en licenties: `open-world/BRONNEN.md` (bijhouden bij elk nieuw bestand of nummer).
- Bouwen: `python3 open-world/build.py` voegt `src/ow_*.js` (op volgorde) in `src/base.js` in op `/*@@OW@@*/` en schrijft `open-world/game.js`. Daarna `node --check open-world/game.js`. Nooit `game.js` in `open-world/` met de hand aanpassen: pas `src/` aan en bouw opnieuw.
- `src/base.js` = kopie van de root-`game.js` met haken (`owInit`, `owMenu`, `owUpdate`, `owUpdateIn`, `owRender`, `owIdle`, `owNear`, `owCaught`, `owCrash`, `owEnteredCar`, `owRoomEntered/Left`, `ROOMBUILD/ROOMOPEN/ROOMPOS`, `radioCat`). Opslag per plek: localStorage `geelow_s1..3`, `geelow_cur`, instellingen `geelow_set`. Mappen `audio/`, `three.min.js`, `geel3d.json` worden gedeeld via `../`.
- Modules: `ow_1_core` (toestand `S.ow`, instellingen, tijd/weer `owSky`, plekken `LOC`/`L()`, markeringen, dialogen `say/ask`, telefoonberichten), `ow_2_mission` (voertuigsoorten `VK`, vijanden `OWE`, bewakers, missiemotor `MS/MIS`, stappen `T.*`), `ow_3_world` (frituur, kleren, Seppe, panden, kermis, bos, verzamelobjecten, klokslagen, politie 2-5 sterren `polTick`, telefoon, radio, spanningsmuziek, gebeurtenissen, `owNear`, controller), `ow_4_ui` (titelscherm, bewaarplekken, pauze, instellingen, aftiteling, minigames `MINI`, `owInit` en spellus-haken), `ow_5_story` (proloog m0 + m1-m16, eindes `ENDS`), `ow_6_side` (s1-s12, k1).
- Missiestap = `{txt, begin(st), tick(st,dt) -> true|'reden mislukt', end, cp, setup}`. `st.tgt` = doel voor de pijl. Plekken mogen een sleutel uit `LOC`, een object `{x,z}` of een functie zijn (`at()`, `near()`).
- Wagens van missies: `c.ign=1` (negeren ander verkeer, worden niet weggerecycled), `c.misV` / `c.owned` (blijven staan).
- Testen: `gdebug.js`/`debug.html` (met `window.E`) maken, Playwright met SwiftShader; een automatische speler (teleporteren per staptype `_k`) speelt alle missies na. Testbestanden niet committen.
