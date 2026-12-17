# Blok Dealer Go in Unreal Engine 5 (eerste versie)

Een kopie van Geel in Unreal Engine 5. De webgame blijft onaangeroerd.

## Wat zit erin
- Heel Geel uit dezelfde kaartgegevens (OpenStreetMap) als de webgame: 8971 gebouwen, wegen met stoepen, parken, water, 3645 bomen en de kerk met toren.
- Gebouwen zijn gesloten blokken. Smalle spleten tussen gebouwen zijn opgevuld met muren (12.732 blokjes op de hoogte van de buren), zodat je er niet tussen kunt vastraken.
- Te voet: lopen, sprinten en springen.
- Auto's (10 rond de Markt): instappen, rijden en driften, met punten, combo's tot ×8, titels, een mini-turbo en +1 respect voor een lange drift.
- De auto glijdt langs muren. Raakt hij toch vast, dan draait hij naar de vrije kant, en na 3 seconden zet de game hem terug op de weg. Te voet word je ook teruggezet als je ergens in vastzit.
- Toetsenbord en muis, en PS- of Xbox-controller.

## Starten (Windows)
1. Download het project: GitHub → appfrost-hub/blok-dealer-go → groene knop **Code** → **Download ZIP**. Pak het uit.
2. Ga naar de map `unreal\BlokDealerUE`.
3. Klik met de rechtermuisknop op `BlokDealerUE.uproject` → **Switch Unreal Engine version** → kies jouw versie (5.4 of nieuwer).
4. Dubbelklik `BlokDealerUE.uproject`. Unreal vraagt "modules opnieuw bouwen?" → **Ja**. De eerste keer duurt dat 2–10 minuten (Visual Studio 2022 met "Game development with C++" moet geïnstalleerd zijn).
5. Druk in de editor op **Play** (▶). Geel wordt opgebouwd en je staat op de Markt.

Lukt stap 4 niet, stuur dan de foutmelding door (of het bestand `Saved\Logs\BlokDealerUE.log`).

### Mooier personage (optioneel)
In de editor: **Add → Add Feature or Content Pack → Third Person → Add**. Daarna gebruikt de game vanzelf de Unreal-mannequin met animaties in plaats van het blokpoppetje.

## Besturing
| | Toetsenbord | Controller |
|---|---|---|
| Lopen / sturen | WASD | linker stick |
| Kijken | muis | rechter stick |
| Springen (te voet) | spatie | ✕ / A |
| Sprinten | Shift | L3 of ○ / B |
| Instappen / uitstappen | E | △ / Y |
| Gas / rem | W / S | R2 / L2 |
| Drift | spatie | ✕ / A of R1 |

## Hoe het werkt
- `Content/Data/geel_ue.json`: kaart, gemaakt uit `open-world/geel3d_ow.json`. Gebouwvormen zijn opgekuist zoals in de webgame (geen pieken) en de spleten zijn opgevuld (zelfde raster als `owRaster`).
- `Source/BlokDealerUE/GeelWorld.*`: bouwt de stad als procedurele meshes in vakken van 200 m, met botsing op gebouwen en opvulblokken.
- `GeelCharacter.*`: speler. `GeelCar.*`: auto en drift. `GeelGameMode.*`: licht, lucht, mist, startpunt, auto's en het scherm (HUD).
- Alles wordt in code gemaakt: geen assets van anderen, alleen de standaardvormen van Unreal (kubus, cilinder, bol).

## Getest
NIET getest in Unreal: er was geen toegang tot de pc. De kaartgegevens zijn gecontroleerd (uit de werkende webgame gehaald). De C++-code is zorgvuldig nagelezen, maar nog niet gecompileerd. Verwacht bij de eerste keer mogelijk een kleine compileerfout. Stuur die door, dan los ik ze op.
