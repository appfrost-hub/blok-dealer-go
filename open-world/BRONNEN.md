# Bronnen en licenties: De Zilveren Klok

Alles in deze versie is eigen werk of heeft een vrije licentie. Er zit niets uit GTA of andere commerciële spellen in: geen personages, missies, muziek, logo's of modellen.

## Eigen werk (gemaakt voor dit spel)
- Code, verhaal, personages, missies en dialogen (`open-world/src/*.js`, `ONTWERP.md`).
- 3D-modellen: alle gebouwen, auto's, brommers, fietsen, tractoren, mensen, kermis en bos worden in de code opgebouwd uit eenvoudige vormen (three.js). Er worden geen modelbestanden van buitenaf geladen.
- Geluidseffecten, achtervolgingsmuziek en jingles: live opgewekt met WebAudio (oscillatoren en ruis).
- Stemmen: de spraakfunctie van het toestel zelf (speechSynthesis). Er worden geen opgenomen stemmen gebruikt.
- Radioreclames, Geelgram-berichten en merknamen (Kempenrijk Vastgoed, Frituur Moeke, Kleerkast Kempen, Radio Kempenwolk, Zandweg FM, Brouwerij De Zwarte Wilg, Garage De Natte Spons...): zijn allemaal verzonnen.

## Fictie
Alle personages, bedrijven en gebeurtenissen zijn verzonnen. De legende van de Zilveren Klok is verzonnen. Echte namen van winkels uit de kaartgegevens worden niet getoond in het spel.

## Kaart
- Straten, gebouwen, water en groen van Geel: © OpenStreetMap-bijdragers, Open Database License (ODbL), https://www.openstreetmap.org/copyright. Omgezet met een eigen script naar `geel3d.json`. De rest van Geel (buiten het centrum) komt uit OSM-kaarttegels (api.openstreetmap.org, december 2026) en is toegevoegd met `open-world/tools/addgeel.py`.

## Muziek (gedeeld met het originele spel, map `audio/`)
- Kevin MacLeod (incompetech.com): "Ibn Al-Noor", "Desert City", "Montego", "Maccary Bay", "Lewis and Dekalb", "Vicious". Licentie: Creative Commons Naamsvermelding 4.0 (https://creativecommons.org/licenses/by/4.0/).

## Geluiden (gedeeld met het originele spel, map `audio/`)
- OpenGameArt.org, CC0 (publiek domein): "Park ambiences" (Thimras), "Fantozzi's footsteps" (Fantozzi), "Crowd shouting/speaking ambience" (StarNinjas), "Amb outside 1", "High traffic road sounds".

- Bassment (eigen app van de maker, bassmentapp.github.io/Bassment): radiozender "Bassment FM" en de gsm-app spelen nummers uit de Bassment-gegevens. De muziek zelf staat niet in de game: ze wordt rechtstreeks gestreamd van Bandcamp, Internet Archive of Audius, met titel, artiest en label in beeld en een link naar de pagina van het nummer. Rechten blijven bij de artiesten en labels; alleen voor persoonlijk gebruik.

## Software en lettertypes
- three.js r149, MIT-licentie.
- Lettertypes Press Start 2P, VT323, Bungee en Rubik (Google Fonts), SIL Open Font License 1.1.

## Unreal-versie (unreal/)
- Kaart: OpenStreetMap-bijdragers (ODbL), zelfde gegevens als de webgame.
- 3D-vormen: standaardvormen van Unreal Engine (/Engine/BasicShapes). Optioneel de Third Person-mannequin van Epic (Unreal-licentie).
- Alle code eigen werk.

## 3D-personages
- **Ultimate Animated Character Pack** door Quaternius (quaternius.com), licentie **CC0** (publiek domein).
  Bestanden in `chars/` zijn verkleind en samengevoegd (één materiaal, kleuren per vertex) zodat de game ze per persoon kan herkleuren.

## Bibliotheken
- three.js r149 + `GLTFLoader`, `SkeletonUtils` en `meshopt_decoder` uit three.js 0.147 (`lib/`), licentie **MIT**.

## AI-stemmen (map `vox/`)
Gemaakt met **Piper** (neurale tekst-naar-spraak, rhasspy, licentie MIT), op voorhand offline, en opgeslagen als mp3.
- Stem `nl rdh (medium)`, Vlaamse mannenstem, dataset r-dh/dutch-vl-tts, licentie **CC0**.
- Stem `nl nathalie (x-low)`, dataset rhasspy/dataset-voice-nathalie, licentie **CC0**.
- Stemmen `nl mls_5809` en `nl mls_7432` (low), Multilingual LibriSpeech (openslr.org/94, Pratap e.a., 2020), licentie **CC BY 4.0**.

Opnieuw maken nadat teksten veranderd zijn: `node tools/vox.mjs game.js vox <map-met-piper-en-stemmen>` (nodig: Piper, de 4 stemmen, ffmpeg, npm-pakketten acorn en acorn-walk).
Zinnen met wisselende inhoud (namen, getallen) gebruiken nog de stem van de gsm of pc.
