# Werkplan: De Zilveren Klok zo goed en realistisch mogelijk

Dit is de opdracht die Claude zichzelf geeft. Werk de stappen **op volgorde** af en **commit + push na elke stap**,
zodat het spel op elk moment speelbaar blijft als het werk halverwege moet stoppen.

## Opdracht (prompt)
> Maak van De Zilveren Klok een echte third-person open-world game in Geel, die vlot draait op een gsm (liggend) en mooi is op pc.
> Hou de stijl één geheel: licht gestileerd maar geloofwaardig (Vlaamse rijhuizen, baksteen, pannendaken, winkelpuien).
> Alles moet gratis en vrij te gebruiken zijn (CC0/MIT of zelf gemaakt) en in `open-world/BRONNEN.md` staan.
> Nooit iets stuk maken: na elke stap bouwen (`python3 open-world/build.py`), `node --check`, testen in de browser
> (gsm liggend 844x390 + pc 1280x720), pas dan committen.
> Prestaties: op gsm moet het minstens zo vlot blijven als ervoor. Zware dingen alleen bij beeldkwaliteit "Hoog" of op pc.

## Stappen
1. ✅ **Speelbaarheid eerst** (klein, snel):
   - Alleen De Zilveren Klok op de link (root stuurt door naar `open-world/`).
   - Geen muzieknaam in beeld.
   - HUD-vakjes duidelijker maar kleiner en minder in de weg.
   - Grote kaart: zoomen, verschuiven, marker zetten, pijl en afstand naar de marker.
   - Cheat voor alle voertuigen met alle upgrades.
2. 🔶 **Gebouwen realistischer** (het grootste zichtbare verschil): gevels, ramen, deuren, winkelpuien, kroonlijsten en verlichte ramen zijn KLAAR (`FACADES` in base.js). Nog te doen: pannen-textuur op daken, stoep- en wegtextuur.
   - Gevels met echte textuur (baksteen in verschillende kleuren, pleister), gemaakt met canvas in de code (geen downloads nodig).
   - Ramen met kozijn, dorpel en weerkaatsing; 's avonds sommige ramen verlicht.
   - Daken: schuine pannendaken op lage huizen, platte daken met rand op hoge gebouwen.
   - Winkelpuien op het gelijkvloers in het centrum (etalage, luifel).
   - Stoepranden, stoeptegels en betere wegtextuur (asfalt, witte lijnen).
3. **Licht en sfeer**: schaduwen (klaar), mist en lucht per uur van de dag, straatlampen die 's avonds gloeien.
4. **Leven in de stad**: meer verschillende personages, voetgangers die stilstaan, praten, op bankjes zitten.
5. **Afwerking**: geluid, kleine details (vuilbakken, fietsen, verkeersborden), laadtijd en prestaties nakijken.

## Als het werk moet stoppen
Elke stap staat apart op GitHub. Wat af is, werkt. Begin de volgende keer bij de eerste stap hierboven zonder ✅.
