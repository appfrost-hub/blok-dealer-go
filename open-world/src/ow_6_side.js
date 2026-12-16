// ================= OPEN WERELD 6: zijmissies en bijverdiensten
const Z_=(id,m)=>{m.side=1;MIS[id]=m};
// herhaalbare bijverdienste vanuit de frituur (niet op de kaart)
Z_('k1',{t:'Frituurkoerier',rep:1,hidden:1,giver:'frituur',desc:'Lever drie bestellingen voor Moeke. Hoe sneller, hoe meer fooi.',req:()=>!!S.ow.done.m1,reward:{coins:45,xp:10},
 steps:()=>[T.give(()=>{if(!(P.car&&vkOf(P.car).two)&&!S.ow.owned.brommer)toast('Tip: met een brommer gaat het sneller.')}),
  T.deliver(()=>[near('frituur',50,140)(),near('frituur',70,180)(),near('frituur',40,160)()],'Lever de frieten af',{time:200,each:()=>{S.coins+=5;hud()}})],
 after(){delete S.ow.done.k1;S.ow.best.koerier=(S.ow.best.koerier||0)+1}});

Z_('s1',{t:'De Kampioen van Jef',giver:'jef',kind:'duiven',desc:'Duivenmelker Jef is zijn kampioensduif "Blixem" kwijt. Zoek haar en win de wedstrijd.',reward:{coins:120,rep:4,xp:30},req:()=>!!S.ow.done.m1,
 steps:()=>[T.say([['Jef','Blixem is weg! Mijn beste duif. Ze vliegt altijd naar torens en daken. Zoek haar, jong!']]),
  T.collect(()=>[near('kerk',10,40)(),near('station',10,50)(),near('markt',40,90)()],'Zoek Blixem (ze fladdert van plek naar plek)',{col:'#c3b6d4'}),
  T.go('jef','Breng Blixem terug naar Jef.',{r:3}),T.game('duif','Laat Blixem los bij de wedstrijd.'),
  T.say([['Jef','EERSTE! Blixem wint! Hier, jong, en kijk eens naar die ring aan haar poot. Raar nummer, he?']])],after(){clueGot('duif')}});

Z_('s2',{t:'Het Spook van de Kollegestraat',giver:'kollege',kind:'mysterie',desc:'Studenten zien \'s nachts een spook in de Kollegestraat. Robke zoekt het uit.',reward:{coins:120,rep:3,xp:30},req:()=>!!S.ow.done.m2,
 steps:()=>[T.wx('fog',23.2),T.say([['Student','Ik zweer het! Een wit ding, het kreunt "mijn biiieer". Elke nacht.']]),
  T.collect(()=>[at('kollege',12,6)(),at('kollege',-14,4)(),at('kollege',4,-16)()],'Volg de natte voetsporen van het "spook"',{col:'#f4f4f4'}),
  T.say([['Spook','Oooooh... mijn biiiieeer...'],['Robke','Meneer Wouters? De schepen?!'],['Schepen Wouters','Sst! Mijn vrouw denkt dat ik op vergadering ben. Ik verstop mijn bier in de Kollegestraat.'],['Robke','Uw geheim is veilig. Voor deze keer.']])],after(){owGram('KollegeclubGeel','Het spook is weg?? Wie heeft het opgelost? 👻')}});

Z_('s3',{t:'Kermisliefde',giver:'gunther',kind:'kermis',desc:'Gunther is verliefd op Mariette van het woonzorgcentrum. Win een knuffel en breng ze haar.',reward:{coins:100,rep:5,xp:30},req:()=>!!S.ow.done.m6,
 steps:()=>[T.say([['Gunther','Robke... Mariette. Ze heeft ogen als twee bitterballen. Win een knuffel voor haar, ik durf niet.']]),
  T.game('eend','Win een knuffel bij het eendjes vissen.'),
  T.go('woonzorg','Breng de knuffel naar Mariette in het woonzorgcentrum.',{r:3}),
  T.say([['Mariette','Van Gunther? Die van de kermis? Zeg hem dat hij zondag mag komen dansen. Om drie uur. Niet te laat.'],['📱 Gunther','ZE ZEI JA?! Robke, ge zijt een engel!']])]});

Z_('s4',{t:'De Fiets van Kevin',giver:'station',kind:'achtervolging',desc:'Iemand stal de fiets van Kevin aan het station. Haal de dief in.',reward:{coins:80,rep:4,xp:25},req:()=>!!S.ow.done.m1,
 steps:()=>[T.say([['Kevin','Mijn fiets! Daar gaat hij! Die gast met de rode muts!']]),
  T.chase({from:near('station',15,35),kind:'fiets',vmax:8,txt:'Haal de fietsdief in (te voet of met een voertuig).',catchR:4,catchT:1.2,lose:140}),
  T.say([['Fietsdief','Ja ja, hier is hij. Ik had haast, oké?']]),
  T.go('station','Breng de fiets terug naar Kevin.',{r:4}),T.say([['Kevin','Merci! Mijn grootvader gaf me die fiets. Hier, voor de moeite.']])]});

Z_('s5',{t:'Frituuroorlog',giver:'snack',kind:'koken',desc:'Snackbar Pol beweert dat zijn frieten beter zijn dan die van Moeke. Bewijs het tegendeel in een bakwedstrijd.',reward:{coins:150,rep:5,xp:35},req:()=>!!S.ow.done.m3,
 steps:()=>[T.say([['Pol','Moeke Vervloet? Haar frieten zijn zo slap als haar zoon. Bakwedstrijd. Nu.'],['Robke','Afgesproken.']]),
  T.game('friet','Bak de perfecte frieten.',{failTxt:'Verbrand! Pol lacht.'}),
  T.deliver(()=>[near('snack',40,100)(),near('snack',60,130)()],'Breng je frieten naar de jury',{time:120}),
  T.say([['Jury','Krokant. Goudbruin. Een vleugje Kempen. Winnaar: Frituur Moeke!'],['Pol','Pff. Volgende keer.']])],after(){owGram('Moeke','Wij hebben de frituuroorlog gewonnen!!! 🏆🍟')}});

Z_('s6',{t:'Boer Staf',giver:'boer',kind:'tractorrace',desc:'De jaarlijkse tractorrace van de Molseweg. Staf wil dat Robke zijn Clementine rijdt.',reward:{coins:200,rep:6,xp:40},req:()=>!!S.ow.done.m12,
 steps:()=>[T.say([['Boer Staf','De tractorrace! Neem Clementine. Zachtjes in de bochten, ze is gevoelig.']]),
  T.vehicle('tr','tractor',at('boer',4,4),{col:'#2f8a3a'}),T.enter('tr','Stap op Clementine.'),
  T.race({kind:'tractor',n:2,vmax:7.2,txt:'Win de tractorrace',cps:()=>[near('boer',80,140),near('molseweg',60,140),at('boer')]}),
  T.say([['Boer Staf','Clementine heeft gewonnen! Ik ga huilen. Van blijdschap. En hooikoorts.']])],after(){S.ow.owned.tractor=1;owMsg('Boer Staf','Neem een tractor van mij, jong. Ik heb er nog een staan. Hij heet Gerard.')}});

Z_('s7',{t:'Radio Kempenwolk',giver:'laar',kind:'klussen',desc:'Piratenzender Radio Kempenwolk zit zonder antenne. Zoek de onderdelen en sluit alles aan.',reward:{coins:140,rep:4,xp:35},req:()=>!!S.ow.done.m4,
 steps:()=>[T.say([['DJ Wolkie','Yo yo yo, Radio Kempenwolk! Of toch niet. De antenne is gestolen in stukken. Drie stukken. Help!']]),
  T.collect(()=>[near('laar',40,120)(),near('laar',60,150)(),near('laar',80,160)()],'Zoek de drie antennestukken'),
  T.go('laar','Breng de stukken naar DJ Wolkie.',{r:3}),T.game('draad','Sluit de antenne aan.'),
  T.say([['DJ Wolkie','We zijn terug in de lucht! Dit nummer is voor Robke Vervloet, de held van de Kempen!']])],after(){S.ow.f.radio=1}});

Z_('s8',{t:'Taxi Lowie',giver:'taxi',kind:'rijden',desc:'Taxichauffeur Lowie heeft rugpijn. Rij drie klanten voor hem, op tijd en zonder krassen.',reward:{coins:160,rep:3,xp:35},req:()=>!!S.ow.done.m2,
 steps:()=>[T.say([['Lowie','Mijn rug, jong. Rij gij mijn taxi vandaag. Drie klanten. Ze betalen per minuut, maar ze klagen per seconde.']]),
  T.vehicle('taxi','car',at('taxi',4,4),{col:'#e8c22a'}),T.enter('taxi','Stap in de taxi van Lowie.'),
  T.go(near('taxi',120,220),'Klant 1: "Naar mijn zus, en rap!"',{veh:'taxi',r:4,time:90}),
  T.go(near('markt',60,180),'Klant 2: "Naar de Markt. Rustig rijden, ik heb gegeten."',{veh:'taxi',r:4,time:110}),
  T.go(near('kerk',80,200),'Klant 3: "Naar de kerk. Ik trouw over 2 minuten!"',{veh:'taxi',r:4,time:120}),
  T.go('taxi','Breng de taxi terug naar het station.',{veh:'taxi',r:5}),T.say([['Lowie','Geen kras! Gij zijt een natuurtalent. Ge moogt mijn taxi altijd bellen.']])]});

Z_('s9',{t:'De Laatste Brommerkoning',giver:'brommerkoning',kind:'race',desc:'De oude Brommerkoning daagt Robke uit voor één laatste race door heel Geel.',reward:{coins:250,rep:8,xp:50},req:()=>!!S.ow.done.m4,
 steps:()=>[T.say([['Brommerkoning','Veertig jaar ongeslagen op mijn Kreidler. Gij zijt de eerste die mij nerveus maakt, jongen. Eén race.']]),
  T.vehicle('bro','brommer',at('brommerkoning',3,3),{owned:1,keep:1}),T.enter('bro','Stap op je brommer.'),
  T.race({kind:'brommer',n:3,vmax:13.5,txt:'Versla de Brommerkoning',cps:()=>[near('brommerkoning',120,200),near('markt',0,60),near('station',20,80),at('brommerkoning')]}),
  T.say([['Brommerkoning','Verslagen... Eindelijk. Hier, mijn kroon. Hij is van plastic, maar hij betekent alles.']])],after(){S.ow.f.kroon=1;S.ow.owned.sport=S.ow.owned.sport||0}});

Z_('s10',{t:'Rita\'s Verjaardag',giver:'rita',kind:'boodschappen',desc:'Tante Rita wordt 75. Haal taart, bloemen en de hele familie.',reward:{coins:120,rep:6,xp:35},req:()=>!!S.ow.done.m5,
 steps:()=>[T.say([['Robke','(Tante Rita wordt 75 en niemand heeft iets geregeld. Tijd voor actie.)']]),
  T.go('snack','Haal de taart.',{r:3}),T.go('markt','Haal bloemen op de Markt.',{r:4}),T.go('frituur','Haal Moeke op.',{r:3}),T.go('rita','Verras Tante Rita!',{r:3}),
  T.say([['Iedereen','VERRASSING!'],['Tante Rita','Ach jongens... Ik ga wenen. Robke, gij hebt dit geregeld? Ge zijt de beste neef van de Kempen.']])]});

Z_('s11',{t:'Ilyas Wil Voetballen',giver:'voetbal',kind:'voetbal',desc:'Ilyas, het broertje van Bilal, wordt gepest op het voetbalveld. Toon wat je kunt.',reward:{coins:100,rep:6,xp:35},req:()=>S.ow.f.bil==='spaar',
 steps:()=>[T.say([['Ilyas','Robke! Die gasten zeggen dat ik niet mag meespelen. Omdat mijn broer "een verrader" is.'],['Robke','Kom. We laten zien wat Vervloet-voetbal is.']]),
  T.game('bal','Scoor penalty\'s voor Ilyas.'),
  T.fight(at('voetbal',5,5),2,{txt:'De pestkoppen worden boos. Jaag ze weg (vuisten)',melee:true,gun:false,hp:30,name:'Pestkop',aggro:true}),
  T.say([['Ilyas','Ge zijt de beste! Mag ik volgende week weer?'],['Robke','Elke week, kampioen.']])]});

Z_('s12',{t:'De Verloren Brief',giver:'lode',kind:'bezorgen',desc:'Meester Lode vond een brief uit 1952 die nooit bezorgd werd. De ontvanger leeft nog.',reward:{coins:100,rep:5,xp:30},req:()=>!!S.ow.done.m11,
 steps:()=>[T.say([['Meester Lode','Deze brief is gericht aan "Josée Peeters, Geel". Ze woont nu in het woonzorgcentrum. Ze is 93.']]),
  T.go('woonzorg','Breng de brief naar Josée.',{r:3}),
  T.say([['Josée','Van... Frans? Hij schreef me na de graafwerken aan de Nete. Hij vond zilveren scherven. Hij wou me ten huwelijk vragen.'],['Josée','Ik dacht zeventig jaar dat hij me vergeten was. Dank u, jongen. Dank u.'],['Robke','(Zilveren scherven in 1952. Mertens was niet de eerste.)']])],after(){owGram('Woonzorg Lindenhof','Een brief van 70 jaar oud bezorgd aan bewoonster Josée. Tranen bij iedereen ❤️')}});

// stapsoort bijhouden (handig voor testen en voor de doel-uitleg)
for(const k in T){if(k==='when')continue;const f=T[k];T[k]=(...a)=>{const o=f(...a);o._k=k;return o}}
