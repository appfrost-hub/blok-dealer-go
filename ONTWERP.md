# Blok Dealer Go: Geel Open Wereld
Game design document, verhaal en stappenplan (versie 1, ter goedkeuring)

Gekozen weg: **C**. Eerst bouwen we in de webgame een speelbaar verhaal. Daarna zetten we alles over naar Unreal Engine 5 op jouw pc.
Het origineel staat veilig in de versie `origineel-v1`. Nieuw werk komt in de versie `open-world`.

---

## 1. Analyse: wat er al is

| Onderdeel | Nu |
|---|---|
| Kaart | Het echte centrum van Geel uit OpenStreetMap. Ongeveer 8.650 gebouwen en 1.265 straten met hun echte namen. Stoepen, fietspaden, parken, spoorweg. Oostelijke strook tot de fly-over aan de Molseweg, met de Molse Nete en vijvers. |
| Besturing | Aanraakscherm: slepen om te lopen, A = actie, B = sprinten, wapenknop. Camera achter de speler. Minikaart en grote kaart. Pijlen naar de dichtste dealer en de dichtste activiteit. |
| Personages | Speler, 16 dealers met eigen zinnen, klanten, ongeveer 30 wandelaars, 5 fietsers, 7 agenten te voet. Stemmen van de voorleesstem van de gsm. |
| Voertuigen | Ongeveer 21 auto's met eigen ritten en parkeerplaatsen, 4 politieauto's. Auto's openbreken (slim jim) of iemand uit de auto zetten. |
| Gameplay | Kopen en verkopen (12 wietsoorten, zeldzaamheid, effecten). Munten, respect, ervaring tot level 60. Upgrades. Vertrouwen per dealer. 3 wapens die sterker worden. Politiecirkels met sterren. Gevangenis met 3 minigames. Uitleg in 5 stappen. Opslaan op het toestel. |
| Binnen | Kebabzaak, coffeeshop, garage (wapens). |
| Geluid | Straatgeluid (vogels, verkeer, mensen), voetstappen op steen en gras, muziek alleen binnen en in de auto (Kevin MacLeod, CC BY). |
| Sfeer | Avond, paarse lucht, mist, droge Vlaamse humor, Kempense en Marokkaans-Vlaamse straattaal. |
| Ontbreekt | Verhaal, missies, dag en nacht, weer, hoofdmenu, meerdere bewaarplekken, telefoon, winkels voor kleding en panden. |

### Wat blijft (alleen uitbreiden, niets weghalen zonder te vragen)
1. Het echte Geel met de echte straatnamen, de Markt, Sint-Dimpna en de fly-over.
2. Het kopen en verkopen met munten, respect, levels en vertrouwen.
3. De 16 dealers met hun eigen zinnen en taalgebruik.
4. De 12 wietsoorten met hun effecten.
5. Politiecirkels en sterren, en de gevangenis met minigames.
6. Kebabzaak, coffeeshop en garage.
7. Auto's stelen, en verkeer dat echt rijdt en parkeert.
8. De rustige straatgeluiden, met muziek alleen op de juiste plekken.
9. Humor en toon.

---

## 2. Game design document (kort)

### Pijlers
1. **Geel zoals je het kent:** echte straten, verzonnen mensen en zaken.
2. **Kempense humor:** droog, nooit gemeen tegen echte mensen.
3. **Keuzes tellen:** wie je helpt of verraadt, zie je later terug.
4. **Kort en vlot spelen:** op de gsm moet een missie in 5 tot 10 minuten kunnen.

### De kern van het spel
Straat (dealen, klusjes) → geld en respect → betere spullen, voertuigen en panden → grotere missies → verhaal.

### Systemen (eerst web, later Unreal)
- **Bewegen:** lopen, sprinten, springen, laag klimmen (muurtjes, containers), vechten met de vuisten, schieten vanuit dekking (wegduiken achter een auto of muur).
- **Voertuigen, elk met eigen rijgedrag:**
  - auto: middelmatig;
  - brommer: snel optrekken, wendbaar, valt om bij botsingen;
  - fiets: stil, past overal door;
  - bestelwagen: traag, veel laadruimte;
  - tractor: zeer traag, rijdt door velden en duwt alles weg.
- **Opsporing van 1 tot 5 sterren:**
  - 1 ster: agenten te voet kijken rond.
  - 2 sterren: een patrouillewagen zoekt in de buurt waar je het laatst gezien bent.
  - 3 sterren: wegversperringen.
  - 4 sterren: interventieteam.
  - 5 sterren: alle wegen de stad uit afgesloten, helikopter.
  - De politie zoekt waar je het laatst gezien bent en niet waar je echt bent. Zo kun je ontsnappen door uit het zicht te gaan.
- **Levende stad:**
  - Dag en nacht (1 speeldag = 48 minuten).
  - Voetgangers met een dagritme: 's morgens naar het werk, 's middags op de Markt, 's avonds op café, 's nachts bijna niemand.
  - Winkels gaan open en dicht.
  - Mensen reageren als je rent, schiet of rijdt.
- **Weer:** zon, bewolkt, regen (natte straten die glimmen, plassen) en Kempense mist (de politie ziet minder ver, maar ook jij).
- **Economie:**
  - munten; een bank waar je geld veilig staat;
  - kledingwinkel ("Kleerkast Kempen");
  - garage met upgrades (motor, remmen, lak, toeter);
  - koopbare panden die elke dag geld opbrengen.
- **Telefoon:**
  - berichten van personages;
  - kaart;
  - de app "Geelgram" (zie de eigen ideeën);
  - bellen naar een taxi of een monteur.
- **Menu's en bediening:**
  - hoofdmenu, 3 bewaarplekken, instellingen (geluid, beeldkwaliteit, ondertitels);
  - aanraakscherm, toetsenbord en spelcontroller.
- **Geluid:**
  - stadsgeluid per wijk, per uur en bij regen;
  - spannende muziek die aanzwelt bij achtervolgingen;
  - 3 verzonnen radiozenders met rechtenvrije muziek en grappige reclames.
- **Taal:** alles in het Nederlands met ondertitels. Stemmen met een Kempens tintje: eerst de voorleesstem van het toestel, later eventueel echte inspreekstemmen (vrienden, met toestemming).

### Wijken
1. **Centrum en Markt:** kermis, markt op woensdag, cafés.
2. **Sint-Dimpna:** de kerk, rustige straatjes, de legende.
3. **Stationsbuurt:** nachtwinkels, de spoorweg.
4. **Molseweg-oost:** de fly-over, de Molse Nete, vijvers, de bouwwerf.
5. **Kempense rand (nieuw):** velden, boerderijen en een dennenbos ten noorden van de stad. Verzonnen, maar met een echte Kempense sfeer.

---

## 3. Het verhaal: "De Zilveren Klok"

### Hoofdpersoon
**Robbe "Robke" Vervloet** (24). Komt terug naar Geel na een mislukt jaar in Antwerpen. Zijn moeder heeft de frituur "Moeke Vervloet" op een hoek bij de Markt en zit diep in de schulden. Robke is grappig en slim, maar neemt altijd de korte weg. Hij begint te dealen "voor één maand, om moeke te helpen".

### Tegenstander
**Victor Mertens** (52). Charmante zakenman van het verzonnen bedrijf "Kempenrijk Vastgoed", en kandidaat bij de volgende gemeenteraadsverkiezingen. Hij wil met het project "Netepark" de Markt en de hele Netevallei opkopen.
- **Wat hij in het geheim doet:** hij brengt via een eigen netwerk "Zilverblad" in de stad, een gevaarlijk namaakspul. Mensen worden ziek, de buurt krijgt een slechte naam en hij koopt de panden goedkoop op.
- **Zijn echte motief** wordt pas laat duidelijk.

### Bijpersonages en hun motief
| Personage | Wie | Wat wil hij of zij? |
|---|---|---|
| **Tante Rita** (bestaande dealer) | Oude rot, kent iedereen | Haar buurt beschermen. Weet meer over de legende dan ze zegt. |
| **Bilal** (bestaande dealer) | Beste vriend van Robke | Zijn kleine broer Ilyas een betere toekomst geven. Wordt door Mertens onder druk gezet. |
| **Moeke Vervloet** | Moeder van Robke | De frituur redden, zonder te weten waar het geld vandaan komt. |
| **Hoofdinspecteur Hilde Claes** | Eerlijke politievrouw | Zilverblad stoppen. Kan een bondgenoot worden. |
| **Agent Dirk Boeckx** | Corrupte agent | Geld. Werkt voor Mertens. |
| **Karim** (van kebabzaak Al Medina) | Hoort alles | Neutraal blijven. Verkoopt informatie voor een schotel en een goed verhaal. |
| **De Netejongens** | Brommerbende van aan de fly-over | Hun terrein houden. Rivalen, later misschien bondgenoten. |
| **De Kollegeclub** | Rijke studenten die feestjes geven | Spanning en geld. Kopen bij wie het goedkoopst is. |
| **Meester Lode** | Gepensioneerde geschiedenisleraar, verzamelt oude kaarten | De legende van de Zilveren Klok oplossen voor hij sterft. |

### De verzonnen legende
In de Middeleeuwen zou een klokkengieter een **zilveren klok** in de Molse Nete hebben laten zakken, zodat plunderaars ze niet konden stelen. Wie de 7 "klokslagen" vindt (aanwijzingen verspreid over de stad), weet waar ze ligt.
De grote wending: **Mertens wil geen vastgoed, hij wil de klok.** De bouwwerf van de fly-over is zijn dekmantel om in de Nete te graven.

### Proloog: "Terug in Geel" (speelbaar, leert de besturing aan)
Robke stapt uit de trein. Je leert lopen en geld oprapen, je eerste aankoop bij Tante Rita en je eerste verkoop. Je loopt een politiecirkel binnen en leert ontsnappen. In de frituur hoor je van de schulden. Een klant van moeke valt ziek neer na "dat nieuwe spul". Het conflict begint.

### Hoofdmissies (16)
| # | Missie | Soort | Wat gebeurt er? |
|---|---|---|---|
| **Akte 1: Wat is er mis in Geel?** ||||
| 1 | Frietje Speciaal | Tijdrit (leert rijden) | Bezorg 5 bestellingen voor moeke voor de frieten koud zijn. Leert brommer en auto. |
| 2 | Rita's Balkon | Onderzoek | De planten van Tante Rita zijn gestolen. Volg modderige sporen tot bij een bestelwagen van Kempenrijk. |
| 3 | Zilverblad | Onderzoek | Koop een staal, laat het onderzoeken bij Karim en ontdek dat het namaak is. Eerste naam: Mertens. |
| 4 | Vroem tot aan de Nete | Achtervolging | De Netejongens stelen je brommer. Achtervolging tot onder de fly-over. Je verliest of wint hun respect (gevolgen later). |
| 5 | Receptie op de Markt | Infiltratie | Sluip als ober binnen op het feest van Mertens en fotografeer de plannen van Netepark. |
| **Akte 2: Groter, gevaarlijker** ||||
| 6 | Kermisnacht | Schieten vanuit dekking | Bescherm Bilal op de kermis tegen mannen van Boeckx. |
| 7 | De Bestelwagen naar Mol | Overval | Overval een transport Zilverblad op de Molseweg. **Keuze:** vernietigen of zelf verkopen. |
| 8 | Feestje bij de Kollegeclub | Infiltratie en keuze | Ontdek wie de studenten bevoorraadt. **Keuze:** hen verraden aan Hilde of afpersen. |
| 9 | Inval | Ontsnapping (5 sterren) | De politie valt binnen in de coffeeshop. Ontsnap met de stash over de daken en door de stad. |
| 10 | Bilal | **Verraad** | Bilal lokt je in een val, onder druk van Mertens (Ilyas wordt bedreigd). **Keuze:** Bilal sparen of laten vallen. |
| 11 | Onder de Fly-over | Onderzoek, **grote wending** | Met Meester Lode ontdek je dat de bouwwerf gaat over de Zilveren Klok. |
| 12 | De Tractorroof | Overval met tractor | Steel de graafkaart van Mertens uit de werfkeet: met een tractor door de velden, de politie op je hielen. |
| **Akte 3: Alles komt samen** ||||
| 13 | Hilde of de Straat | Keuzemissie | Ontmoet Hilde (eerlijk) of Boeckx (vuil). Bepaalt wie je in de finale helpt. |
| 14 | Stroomuit | Infiltratie (nacht, regen) | Leg de stroom plat in het depot van Kempenrijk en steel het bewijs. |
| 15 | Heel Geel op de Been | Grote achtervolging | Je verzamelt je bondgenoten (afhankelijk van eerdere keuzes) en jaagt het transport van Mertens door de hele stad. |
| 16 | De Klok Luidt | Eindbaas | Gevecht met Mertens op de fly-over tijdens een storm, in 3 fasen: zijn lijfwachten, zijn graafmachine, hijzelf. |

### Keuzes met gevolgen
- **Respect van de Netejongens (missie 4):** helpen ze je in missie 15, of jagen ze op je?
- **Zilverblad vernietigd of verkocht (missie 7):** verkoop je het, dan worden er klanten ziek in de stad, zie je minder voetgangers en is Hilde wantrouwig.
- **Kollegeclub verraden of afgeperst (missie 8):** het verschil tussen een bondgenoot en extra geld.
- **Bilal gespaard (missie 10):** Bilal en Ilyas helpen in de finale. Laat je hem vallen, dan verdwijnt hij uit de stad.
- **Hilde of Boeckx (missie 13):** bepaalt het einde.

### Eindes
1. **"Geel Ademt"** (Hilde gekozen): Mertens wordt opgepakt en de frituur wordt gered met een eerlijke lening. Robke stopt met dealen, maar het dealen in de vrije wereld blijft (met meer politie).
2. **"Koning van de Kempen"** (Boeckx gekozen): Robke neemt het netwerk van Mertens over. Het is rijk, maar eenzaam: Rita en Bilal keren hem de rug toe. Er is meer politie, maar je hebt de duurste panden.
3. **Geheim einde, "De Klok van Geel"** (alle 7 klokslagen gevonden): in beide eindes wordt de klok gevonden en luidt ze op de Markt. Er volgt een groot stadsfeest.

Na elk einde komt een **epiloog** (wat er met iedereen gebeurt), daarna de **aftiteling**. Dan speel je vrij verder.

### Zijmissies (12, elk met een eigen klein verhaal)
1. **De Kampioen van Jef:** de oude duivenmelker Jef is zijn beste duif kwijt. Volg ze over de daken. Daarna brengen duiven je berichten (snel reizen).
2. **Het Spook van de Kollegestraat:** een "spook" schrikt mensen af. Het blijkt een student met een drone, die eigenlijk iets anders verbergt.
3. **Kermisliefde:** help de verlegen kermiswerker Gunther zijn lief te veroveren met kermisspelen.
4. **De Fiets van Kevin:** Kevin uit de gevangenis zat er "voor een fiets". Bewijs dat hij onschuldig is.
5. **Frituuroorlog:** een nieuwe snackbar steelt de klanten van moeke. **Keuze:** eerlijk concurreren (kookwedstrijd) of saboteren.
6. **Boer Staf:** boer Staf moet de tractorrace winnen om zijn boerderij te redden van Kempenrijk.
7. **Radio Kempenwolk:** een piratendeejay wil antennes op de daken. Klimmen, met een nieuwe radiozender als beloning.
8. **Taxi Lowie:** rijd een nacht lang dronken klanten naar huis zonder dat ze ziek worden (zacht rijden).
9. **De Laatste Brommerkoning:** een oude bendeleider wil nog één keer racen tegen de Netejongens.
10. **Rita's Verjaardag:** verzamel in het geheim alles voor een verrassingsfeest. Rita vertelt dan een stuk van de legende.
11. **Ilyas Wil Voetballen:** zorg dat Bilals broertje bij de jeugdploeg geraakt (met een gevolg in het verhaal).
12. **De Verloren Brief:** een brief van 1952 in een tweedehands boek leidt naar een oude liefde in een woonzorgcentrum.

### Mysterie, geheimen en extra's
- **De 7 Klokslagen:** in een kerkraam, onder de fly-over, op het menu van de kebabzaak, op een duivenring, in een oude krant bij Meester Lode, in een veld (zichtbaar bij mist) en in de kelder van de frituur.
- **Willekeurige gebeurtenissen:**
  - een ontsnapte koe op de Molseweg;
  - een trouwstoet die toetert;
  - een toerist die in het Frans de weg vraagt;
  - een frituurbrand;
  - een fietser die valt;
  - een overstroming onder de fly-over bij regen;
  - een carnavalsstoet.
- **Verzamelobjecten:**
  - 40 verloren frietvorkjes;
  - 25 graffitiplekken om "BLOK" te spuiten;
  - 20 bierviltjes van het verzonnen "Brouwerij De Zwarte Wilg".
- **Geheime plekken:** een verborgen tuin achter de kerk, een kamer onder de spoorweg, een bunker in het bos.
- **Easter eggs:** een kabouter die je overal volgt als je 100 keer op hetzelfde bankje zit; een radioreclame voor "Kempense Zandtaart Deluxe"; je oude Antwerpse appartement in een droomscène.
- **Minigames:** straatraces, frituurkoerier, kermisspelen (eendjes vissen, schieten, botsauto's), de tractorrace, darts op café en een duivenwedstrijd.

### Vijf eigen ideeën
1. **Geelgram:** een app op je telefoon. Wat je doet, verschijnt als bericht met reacties van verzonnen inwoners. Te veel slechte posts = meer politie.
2. **Frituur Moeke als thuisbasis:** je bouwt de frituur uit (nieuwe friteuse, terras, kelder als stash). Hij verdient geld en is je opslagpunt.
3. **Dialect-meter:** hoe meer respect in een wijk, hoe meer de mensen daar in hun eigen dialect tegen je praten. Ze vertrouwen je dan ook meer (betere prijzen).
4. **Mistmodus:** bij Kempense mist kun je slim dealen (de politie ziet minder), maar rijden wordt gevaarlijk en er duiken "mistverhalen" op.
5. **De Wekelijkse Markt:** op woensdag staan er kraampjes op de Markt. Dat verandert de wegen, en kraamhouders geven eigen klusjes.
6. **Seppe's Brommerwerkplaats** (bestaande dealer Seppe): bouw je eigen brommer met onderdelen die je in de stad vindt.

---

## 4. Stappenplan

Na elke fase: automatische test (een testspeler loopt het nieuwe stuk door) en een verslag aan jou: wat werkt, wat niet, wat volgt.

| Fase | Waar | Wat | Klaar als |
|---|---|---|---|
| **1. Proefstuk** | Web | Hoofdmenu, 3 bewaarplekken, missiesysteem met ondertitels, dag en nacht, regen en mist, de brommer, de proloog en missie 1 "Frietje Speciaal", Frituur Moeke | Van menu tot het einde van missie 1 zonder blokkerende fouten, op gsm en pc |
| **2. Wereld en systemen** | Web | Politie met 5 sterren die zoekt, telefoon met Geelgram, winkels, kleding, garage-upgrades, panden, voertuigen (fiets, bestelwagen, tractor), Kempense rand met bos, kermis | Alles bruikbaar in de vrije wereld |
| **3. Hoofdverhaal** | Web | Missies 2 tot 16, keuzes, 3 eindes, epiloog, aftiteling | Hele verhaal uitspeelbaar |
| **4. Zijmissies en extra's** | Web | 12 zijmissies, 7 klokslagen, gebeurtenissen, verzamelobjecten, minigames | Alles uitspeelbaar |
| **5. Afwerking web** | Web | Snelheid op de gsm, spelcontroller, geluid en radio, bugs oplossen | Speelbaar van hoofdmenu tot aftiteling |
| **6. Unreal Engine 5** | Jouw pc | Kaart van Geel overzetten (eigen omzetscript), basissystemen in C++, missies in Blueprints, alle missies en teksten als data overnemen, licht en reflecties (Lumen), gedetailleerde modellen (Nanite), Windows-versie | Windows-versie start en is uitspeelbaar |

### Wat ik nodig heb voor fase 6 (Unreal)
- Jouw pc: Ryzen 9 7900X, 32 GB geheugen, RTX 5070. **Dat is ruim genoeg.**
- Nog na te kijken: minstens 200 GB vrije ruimte op een SSD.
- Je installeert de Epic Games Launcher, Unreal Engine 5 en Visual Studio 2022 (ik geef de exacte stappen).
- Je verbindt je pc met de Claude-app, zodat ik daar kan bouwen en testen.

---

## 5. Regels en bronnen
- Geen personages, missies, muziek, logo's of andere spullen uit GTA.
- Alle personen, bedrijven en merken zijn verzonnen. De straten en gebouwen van Geel zijn echt (OpenStreetMap).
- Bestaande namen in het spel (bijvoorbeeld kebabzaak Al Medina) kijk ik na. Bestaat er in Geel een echte zaak met die naam, dan stel ik je een andere naam voor.
- Bronnenlijst: zie `README.md` (wordt per fase aangevuld met naam, maker, licentie en link).

---

## 6. Status (web, fase 1 t/m 5)
- Klaar en getest (automatische testspeler): hoofdmenu, 3 bewaarplekken, instellingen, pauzemenu, proloog + 16 hoofdmissies, keuzes, 3 eindes met epiloog en aftiteling, daarna vrij spelen; 12 zijmissies + frituurkoerier; 11 minigames; 7 klokslagen; 3 geheime plekken; verzamelobjecten; gebeurtenissen; politie tot 5 sterren; telefoon; radio; kleren, voertuigen, panden; controller.
- Snelheid op gsm: automatische beeldkwaliteit (resolutie past zich aan), minder mensen/auto's op gsm, geen randverzachting op gsm, bomen/lampen/gebouwen in vakken: alleen wat in beeld is wordt getekend (ongeveer 8 keer minder driehoekjes).
- Niet getest op een echte gsm of met een echte spelcontroller (alleen in een nagebootste browser). Missies zijn getest met een testspeler die naar de doelen springt, niet met een mens die rijdt of vecht: moeilijkheid kan nog bijgesteld worden.
- Fase 6 (Unreal Engine 5) volgt later.
