// ================= OPEN WERELD 5: het hoofdverhaal "De Zilveren Klok" (proloog, 16 missies, 3 eindes)
// extra stappen
const at=(k,dx=0,dz=0)=>()=>{const q=typeof k==='function'?k():L(k);return freeNear(q.x+dx,q.z+dz)};
const near=(k,a,b)=>()=>{const q=typeof k==='function'?k():L(k);return roadSpot(a,b,q)};
T.room=(kind,txt)=>({txt,begin(st){const q=kind==='keb'?keb:kind==='gar'?gar:kind==='shop'?shop:ROOMPOS[kind];st.tgt=q;if(q)MS.mk=mark(q,'#ffcf3f','',{r:2})},tick(){return P.in===kind}});
T.out=(txt='Ga naar buiten.')=>({txt,tick(){return !P.in}});
T.msg=(from,txt)=>({begin(){owMsg(from,txt)},tick(){return true}});
T.when=(c,s)=>({get _k(){return s._k},cp:s.cp,setup:s.setup?()=>{if(c())s.setup()}:null,get txt(){return s.txt},begin(st){st.skip=!c();if(st.skip)return;s.begin&&s.begin(st)},tick(st,dt){return st.skip?true:(s.tick?s.tick(st,dt):true)},end(st){if(!st.skip&&s.end)s.end(st)}});
T.gram=(who,txt)=>({begin(){owGram(who,txt)},tick(){return true}});
T.race=o=>({cp:o.cp,txt:st=>`${o.txt||'Win de race'}: punt ${Math.min(st.i+1,st.cps.length)}/${st.cps.length}`,
  begin(st){st.cps=o.cps().map(f=>typeof f==='function'?f():L(f));st.i=0;st.tgt=st.cps[0];MS.mk=mark(st.tgt,'#2ee6ff','',{r:3,h:18});st.ops=[];
    for(let k=0;k<(o.n||2);k++){const s=roadSpot(4,16);const c=spawnVeh(o.kind||'car',s,P.car?P.car.a:P.a,{col:pick(['#2a5ad0','#c83a2a','#ffcf3f','#2a8a3a'])});c.driver=true;c.ign=1;c.state='drive';c.stolen=true;c.vmax=(o.vmax||12)*(MS.easy?.82:1)*(1-k*.05);c.misV=0;MS.v['op'+k]=c;
      let nodes=[];let from=nearNode(c.x,c.z,c.a)||nearNode(c.x,c.z);for(const q of st.cps){const g=nearNode(q.x,q.z);const r=from&&g&&astar(from,g);if(r)nodes=nodes.concat(nodes.length?r.slice(1):r);from=g}c.path=nodes.length>1?lanePts(nodes):null;c.pi=0;st.ops.push({c,path:c.path});{const bb=bubble('#2ee6ff',String(k+2));bb.position.y=3;c.g.add(bb)}}
    st.go=3;toast('3... 2... 1...')},
  tick(st,dt){if(st.go>0){st.go-=dt;for(const o2 of st.ops){o2.c.speed=0}if(st.go<=0){toast('GO!');blip(1400)}return false}
    if(o.kind&&!(P.car&&(P.car.kind===o.kind||(o.kind==='car'&&!vkOf(P.car).two))))st.off=(st.off||0)+dt;else st.off=0;if(st.off>12)return 'Je bent van je voertuig gestapt.';
    for(const o2 of st.ops){if(o2.path&&o2.c.path!==o2.path)return 'Een tegenstander was eerst over de finish.';if(!o2.path)continue;o2.c.state='drive';o2.c.driver=true}
    const q=st.cps[st.i];if(Math.hypot(q.x-P.x,q.z-P.z)<6.5){st.i++;blip(1200);unmark(MS.mk);MS.mk=null;if(st.i>=st.cps.length){for(const o2 of st.ops){o2.c.vmax=0;o2.c.path=null;o2.c.driver=false;o2.c.state='parked';o2.c.park=1e9}return true}st.tgt=st.cps[st.i];MS.mk=mark(st.tgt,'#2ee6ff','',{r:3,h:18});objUi()}return false}});
T.boss=o=>({cp:o.cp,txt:o.txt,begin(st){const q=typeof o.at==='function'?o.at():L(o.at);st.tgt=q;MS.quiet=true;MS.tension=1;const b=spawnEnemy(q,{hp:o.hp*(MS.easy?.65:1),boss:1,name:o.name,shirt:o.shirt||'#e8e8f0',acc:.35,dmg:9,keep:9,cap:0});b.mode='attack';st.b=b;
    for(let i=0;i<(o.adds||0);i++)spawnEnemy(freeNear(q.x+rnd(-8,8),q.z+rnd(-8,8)),{hp:50,aggro:40}).mode='attack';
    if(!S.weapons.pistol&&!S.weapons.uzi&&!S.weapons.shotgun){S.weapons.pistol=40;S.wcur='pistol';wpnUi()}$('owBoss').style.display='block';$('owBossN').textContent=o.name.toUpperCase()},
  tick(st){const b=st.b;$('owBossI').style.width=Math.max(0,b.hp/b.max*100)+'%';if(o.phase&&b.hp<b.max*.5&&!st.p2){st.p2=1;o.phase(st)}return b.mode==='dead'||b.hp<=0},end(){$('owBoss').style.display='none';MS.tension=0}});
const flag=(k,v)=>{S.ow.f[k]=v};
const MAIN=['m0','m1','m2','m3','m4','m5','m6','m7','m8','m9','m10','m11','m12','m13','m14','m15','m16'];
const prev=id=>()=>!!S.ow.done[MAIN[MAIN.indexOf(id)-1]];
// stemmen: wie klinkt hoe (zie speak/accentTxt in het basisspel)
const M_=(id,m)=>{m.req=m.req||(id==='m0'?()=>true:prev(id));m.icon='★';MIS[id]=m};

// ---------- PROLOOG
M_('m0',{t:'Terug in Geel',act:0,giver:'stationsplein',desc:'Na drie jaar in Antwerpen stapt Robke Vervloet weer uit de trein in Geel. Zijn moeder heeft hem nodig.',reward:{coins:30,xp:10},
 steps:()=>[T.wx('clear',17),
  T.say([['Robke','Geel. Drie jaar weg, en het station ruikt nog altijd naar natte fietsen.'],['Robke','Moeke zei dat het dringend was. Ze zegt nooit dat iets dringend is.']],{cut:()=>({x:P.x,z:P.z}),cam:{r:9,y:3.5}}),
  T.msg('Moeke','Robke! Zijt ge er? Kom direct naar de frituur. En doe uw jas dicht, het is fris.'),
  T.say([['📱 Moeke','Robke! Zijt ge er? Kom direct naar de frituur. En doe uw jas dicht, het is fris.'],['Robke','(Rustig, Robke. Volg de gele pijl naar Frituur Moeke.)']]),
  T.go('frituur','Loop naar Frituur Moeke (volg de pijl).',{r:3}),
  T.room('fri','Ga binnen in Frituur Moeke.'),
  T.say([['Moeke','Robke! Laat u eens bekijken. Ge zijt mager. Eet een frietje.'],['Robke','Moeke, wat is er zo dringend?'],['Moeke','Een zekere Victor Mertens. Van Kempenrijk Vastgoed. Hij wil heel de straat kopen voor zijn "Netepark".'],['Moeke','Ik heb nee gezegd. Sindsdien komen er rare mannen langs. En de klanten blijven weg.'],['Robke','Dan blijf ik. Ik help u, Moeke.'],['Moeke','Goed. Morgen begint ge met leveren. Vanavond slaapt ge in uw oude kamer. Ik heb de posters van vroeger laten hangen.'],['Robke','...Bedankt, Moeke.']]),
  T.say([['','TIP: in Frituur Moeke kun je opslaan en later geld ophalen. Via je telefoon (📱) zie je je missies en berichten.']])],
 outro:'Robke is terug. Zijn moeder heeft hulp nodig, en Geel ook.',after(){S.ow.owned.brommer=1;owGram('Moeke','Mijne jongen is terug!!! Kom allemaal een frietje eten 🍟❤️')}});

// ---------- AKTE 1: Terug op straat
M_('m1',{t:'Frietje Speciaal',act:1,giver:'frituur',kind:'leveren',desc:'Moeke heeft bestellingen, maar geen bezorger. Neem de brommer en lever vier bestellingen af voor het eten koud is.',reward:{coins:80,rep:4,xp:25},
 steps:()=>[T.say([['Moeke','Vier bestellingen. Bicky, stoofvlees, en twee keer friet speciaal. Uw oude brommer staat buiten.'],['Moeke','En niet te hard rijden. Of wel, als het koud wordt.']]),
  T.vehicle('bro','brommer',at('frituur',3,3),{owned:1,keep:1,col:'#e8c22a'}),
  T.enter('bro','Stap op je brommer.'),
  T.deliver(()=>[near('frituur',60,120)(),near('frituur',90,170)(),near('frituur',100,200)(),near('frituur',40,140)()],'Lever de bestellingen af',{time:240,veh:'bro',each:k=>toast(pick(['"Merci, jong!"','"Amai, nog warm!"','"Zeg aan Moeke dat ze de beste is."','"Is dat Robke? Groot geworden!"']))}),
  T.say([['📱 Moeke','Klaar? Kom maar terug. Ah, en ge moet langs bij Tante Rita. Ze belt al de hele dag.']]),
  T.go('frituur','Rij terug naar Frituur Moeke.',{r:4})],
 outro:'De brommer is nu van jou. Roep hem op via je telefoon.',after(){S.ow.owned.brommer=1;S.ow.ride='brommer'}});

M_('m2',{t:'Rita\'s Balkon',act:1,giver:'rita',kind:'vechten',desc:'Tante Rita woont al veertig jaar in de Kollegestraat. Kempenrijk wil haar huis. Vandaag staan er mannen voor haar deur.',reward:{coins:100,rep:6,xp:30},
 steps:()=>[T.say([['Tante Rita','Robke! Godzijdank. Ze zijn er weer. Twee kleerkasten in maatpak. Ze zeggen dat mijn balkon "niet veilig" is.'],['Robke','Ik ga eens met ze praten, Tante.'],['Tante Rita','Praten? Die verstaan alleen geld en vuisten. Pas op, jongen.']],{cut:'rita',cam:{r:9,y:4}}),
  T.fight(at('rita',8,4),3,{txt:'Jaag de mannen van Kempenrijk weg (met je vuisten)',melee:true,gun:false,hp:45,name:'Kempenrijk-man',shirt:'#22242a',aggro:true,quiet:true}),
  T.say([['Kempenrijk-man','Au! Meneer Mertens gaat dit niet leuk vinden...'],['Robke','Zeg aan uw meneer Mertens dat Tante Rita haar balkon houdt.'],['Tante Rita','Haha! Zo ken ik u. Hier, een stuk taart. En luister: Bilal is terug in Geel. Hij vroeg naar u.'],['Robke','Bilal? Mijn beste vriend van vroeger?'],['Tante Rita','Hij zit elke avond in Al Medina, bij Karim.']])],
 outro:'Kempenrijk weet nu wie Robke is.'});

M_('m3',{t:'Zilverblad',act:1,giver:()=>keb,kind:'volgen en sluipen',desc:'Bilal vertelt over Zilverblad, een nieuw goedje dat jongeren in Geel ziek maakt. Volg de bestelwagen naar de bron.',reward:{coins:150,rep:5,xp:40},
 steps:()=>[T.room('keb','Ga binnen bij kebab Al Medina.'),
  T.say([['Karim','Robke! Durum zoals vroeger? Bilal zit achteraan.'],['Bilal','Wollah, Robke Vervloet. Gij zijt groter geworden, ik ben knapper geworden.'],['Robke','Bilal! Hoe is het met Ilyas?'],['Bilal','Mijn broertje is twaalf en denkt dat hij Messi is. Maar luister. Er is iets nieuws in Geel: Zilverblad.'],['Bilal','Zilveren pilletjes. Kinderen worden er raar van. Elke avond komt er een witte bestelwagen naar het station.'],['Bilal','Volg hem. Niet te dicht, he. Ik heb een slecht gevoel bij die mannen.']]),
  T.out(),T.go('stationsplein','Ga naar het station en wacht op de bestelwagen.',{r:6}),T.say([['','Volg de witte bestelwagen. Blijf uit de buurt (meer dan 9 m), maar verlies hem niet.']]),
  T.tail({from:near('station',20,60),to:'depot',kind:'van',col:'#f4f4f4',vmax:8.5,txt:'Volg de witte bestelwagen op afstand.',near:9,far:110,cp:1}),
  T.say([['Robke','Een loods aan de rand van de stad. Er staan bewakers.'],['Robke','(Blijf uit hun gele kijkhoek. Als ze rood kleuren hebben ze je gezien.)']]),
  T.stealth({cp:1,txt:'Sluip naar de kisten in de loods (blijf uit het zicht).',to:at('depot',6,-6),act:'Kisten doorzoeken',guards:()=>{const q=LOC.depot;return [{pts:[{x:q.x-6,z:q.z},{x:q.x+8,z:q.z}],r:10},{pts:[{x:q.x+4,z:q.z-12}],r:11,a:1.5},{pts:[{x:q.x-3,z:q.z-10},{x:q.x-3,z:q.z+4}],r:9}]}}),
  T.say([['Robke','Dozen vol Zilverblad. Met het logo van... een klok?'],['Robke','Dit is genoeg om half Geel ziek te maken. Of om rijk te worden.']]),
  T.choice('Robke','Wat doe je met de lading?',[{t:'Alles in de fik steken',flag:'zb',val:'weg'},{t:'Meenemen en verkopen (+400 munten)',flag:'zb',val:'verkocht',red:1,fn:()=>{S.coins+=400;hud()}}]),
  T.run(()=>{if(S.ow.f.zb==='weg'){bang(1,1);owGram('GeelNieuws','Brand in loods aan de rand van Geel. Niemand gewond. Politie onderzoekt.')}else owGram('Robke','💸')}),
  T.escape(2,'Wegwezen! De politie komt eraan. Ontsnap.')],
 outro:'Kempenrijk mist een lading. Ze zullen zoeken wie dat gedaan heeft.'});

M_('m4',{t:'Vroem tot aan de Nete',act:1,giver:'seppe',kind:'race',desc:'Seppe van de werkplaats heeft een schuld bij de Netejongens. Win hun brommerrace tot aan de fly-over en de schuld is weg.',reward:{coins:180,rep:8,xp:45},
 steps:()=>[T.say([['Seppe','Robke! Gij rijdt toch brommer? Ik heb een probleem. De Netejongens zeggen dat ik hen geld schuld ben.'],['Seppe','Is niet waar. Een klein beetje maar. Maar als gij hun race wint, staan we quitte.'],['Robke','Waar is de race?'],['Seppe','Van hier tot onder de fly-over. Drie punten. Zij rijden vals, gij niet. Denk ik.']],{cut:'seppe'}),
  T.vehicle('bro','brommer',at('seppe',4,2),{owned:1,keep:1}),T.enter('bro','Stap op je brommer bij Seppe.'),
  T.race({cp:1,kind:'brommer',n:3,vmax:12.5,txt:'Win de race van de Netejongens',cps:()=>[near('seppe',140,220),near('flyover',150,260),at('onderbrug')]}),
  T.say([['Netejongen','Pff. Ge rijdt als een zot, Vervloet. Respect.'],['Netejongen','Seppe zijn schuld is weg. En als ge ooit hulp nodig hebt: de Netejongens staan klaar.'],['Robke','Wat doen die bouwvakkers hier eigenlijk, midden in de nacht?'],['Netejongen','Geen idee. Ze graven. Altijd bij de Nete. Rare gasten.']],{cut:'onderbrug'})],
 after(){S.ow.f.nete=1;S.ow.wijk.oost=(S.ow.wijk.oost||0)+10}});

// ---------- AKTE 2: Het Netepark
M_('m5',{t:'Receptie op de Markt',act:2,giver:'stadhuis',kind:'infiltreren',desc:'Victor Mertens stelt het Netepark voor in het stadhuis. Robke gaat binnen als ober en fotografeert de bouwplannen.',reward:{coins:200,rep:4,xp:50},
 steps:()=>[T.wx('clear',19.5),T.say([['Gunther','Psst. Ik ben Gunther, ik doe de catering. Gij zijt vanavond mijn ober. Hier, een vlinderdas.'],['Robke','Een vlinderdas?'],['Gunther','Iedereen ziet er beter uit met een vlinderdas. Zelfs ik.']]),
  T.say([['Victor Mertens','Dames en heren van Geel. Kempenrijk Vastgoed brengt de toekomst naar de Kempen!'],['Victor Mertens','Het Netepark: appartementen, een golfterrein en een parkeergarage. Alles langs de Nete.'],['Victor Mertens','Enkele oude huisjes en een frituur moeten wijken. Maar vooruitgang vraagt offers.'],['Robke','(Een frituur... Die bedoelt Moeke.)']],{cut:'stadhuis',cam:{r:16,y:7,orbit:.08}}),
  T.act(at('stadhuis',5,-3),'Bouwplannen fotograferen','Sluip naar de tafel met de bouwplannen.'),
  T.game('foto','Fotografeer de bouwplannen.',{failTxt:'De foto\'s zijn bewogen. Iemand heeft je gezien.'}),
  T.say([['Robke','Wacht. Op de plannen staat geen golfterrein bij de fly-over. Alleen "ZOEKZONE N" en een tekening van een klok.'],['Hilde Claes','Ober. Uw vlinderdas staat scheef.'],['Robke','Euh... merci, mevrouw.'],['Hilde Claes','Hoofdinspecteur Hilde Claes. Ik zie u, Vervloet. Ik weet niet wat ge van plan zijt, maar ik hou u in het oog.'],['Hilde Claes','En als ge iets weet over Mertens... dan weet ge waar ik werk.']])],
 after(){S.ow.f.plans=1;owMsg('Meester Lode','Robke, ik zag u op de receptie. Kom eens langs. Ik heb oude verhalen over die "klok" die u zullen interesseren.')}});

M_('m6',{t:'Kermisnacht',act:2,giver:'gunther',kind:'kermis en vechten',desc:'Het is kermis op de Markt. Gunther wil Robke bedanken. Maar Kempenrijk heeft andere plannen.',reward:{coins:220,rep:6,xp:55},
 steps:()=>[T.wx('clear',21.5),T.say([['Gunther','Kermis, Robke! Kom, ik trakteer. Win iets aan de schietkraam!']],{cut:'gunther',cam:{r:18,y:8,orbit:.1}}),
  T.game('schiet','Win een prijs aan de schietkraam.',{failTxt:'Niks gewonnen. Gunther lacht je uit. Probeer opnieuw.'}),
  T.say([['Gunther','Een roze olifant! Schoon. Die geef ik aan Mariette van het woonzorgcentrum.'],['Robke','Gunther... die mannen bij de botsauto\'s. Die dragen Kempenrijk-jassen.'],['Kempenrijk-man','Daar is hij! Vervloet! Meneer Mertens heeft een boodschap voor u.']]),
  T.fight(at('gunther',-6,6),4,{txt:'Verdedig je op de kermis',hp:50,name:'Kempenrijk-man',shirt:'#22242a',aggro:true,cp:1}),
  T.say([['Robke','Eén loopt weg naar een auto! Hij heeft de sleutels van hun loods.']]),
  T.chase({from:near('markt',20,45),kind:'car',col:'#1e1d28',vmax:12,txt:'Haal de vluchtende man in (blijf dicht bij zijn auto).',catchR:7,catchT:2.2,lose:170,cp:1}),
  T.say([['Kempenrijk-man','Oké, oké! Hier zijn de sleutels. Ze graven bij de Nete naar iets. Meer weet ik niet!'],['Robke','Zeg aan Mertens dat de kermis van Geel blijft.']])],
 after(){S.ow.f.keys=1;S.ow.wijk.centrum=(S.ow.wijk.centrum||0)+10}});

M_('m7',{t:'De Bestelwagen naar Mol',act:2,giver:'werf',kind:'stelen en rijden',desc:'Met de sleutels steelt Robke een bestelwagen van Kempenrijk vol bewijs. Breng hem naar de hoeve van Boer Staf.',reward:{coins:260,rep:5,xp:60},
 steps:()=>[T.say([['Robke','Daar staat hij. Witte bestelwagen, "Kempenrijk Vastgoed" op de zijkant. Met de sleutels is het kinderspel.']],{cut:'werf'}),
  T.vehicle('van','van',at('werf',4,4),{col:'#f4f4f4',txt:'KEMPENRIJK'}),
  T.enter('van','Stap in de bestelwagen.'),
  T.escape(2,'Alarm! Ontsnap met de bestelwagen.'),
  T.go('boer','Rij naar de hoeve van Boer Staf aan de Molseweg.',{veh:'van',r:5,cp:1}),
  T.say([['Boer Staf','Wat staat er hier op mijn erf? Ah, Robke Vervloet! Ik kende uw vader.'],['Robke','Kan ik die bestelwagen in uw schuur zetten, Staf?'],['Boer Staf','Mijn schuur staat leeg. Kempenrijk heeft mijn tractor "geleend". Twee maanden geleden.'],['Robke','In de wagen: kaarten van de Nete, duikpakken en een metaaldetector. Wat zoekt die Mertens?']]),
  T.leave()],after(){S.ow.f.van=1}});

M_('m8',{t:'Feestje bij de Kollegeclub',act:2,giver:'kollege',kind:'feest en kraken',desc:'De rijke studenten van de Kollegeclub feesten met Mertens\' zoon. In hun kluis ligt het contract met de stad.',reward:{coins:300,rep:3,xp:60},
 steps:()=>[T.wx(null,23),T.say([['Portier','Naam?'],['Robke','Euh... Robrecht van der Frietkot. Van de Antwerpse van der Frietkots.'],['Portier','...Ga maar binnen.']],{cut:'kollege',cam:{r:10,y:4}}),
  T.act(at('kollege',4,-5),'De kluis zoeken','Zoek de kluis in het studentenhuis.'),
  T.game('code','Kraak het cijferslot van de kluis.',{failTxt:'Verkeerde code. Iemand komt eraan!'}),
  T.say([['Robke','Het contract. De stad verkoopt de oevers van de Nete voor één euro. Ondertekend door... schepen Wouters.'],['Kollegeclub-voorzitter','Hé! Wat doet gij in onze kluis?'],['Robke','Jullie club heeft hierbij geholpen. Dat kan ik aan heel Geel vertellen.']]),
  T.choice('Kollegeclub-voorzitter','Wat wilt ge?',[{t:'"Jullie werken voortaan voor mij." (chantage, +respect)',flag:'kc',val:'chantage',fn:()=>{S.rep+=6}},{t:'"Geef me geld en ik zwijg." (+500 munten)',flag:'kc',val:'geld',red:1,fn:()=>{S.coins+=500;hud()}}]),
  T.say([['Robke','Wegwezen voor iemand de politie belt.']]),T.go(near('kollege',60,100),'Verlaat de Kollegestraat.',{r:4})],
 after(){S.ow.f.contract=1}});

M_('m9',{t:'Inval',act:2,giver:'frituur',kind:'ontsnappen',desc:'Agent Dirk Boeckx valt de frituur binnen. Iemand heeft Zilverblad in de kelder gelegd. Ontsnap en zuiver je naam.',reward:{coins:150,rep:4,xp:60},
 steps:()=>[T.say([['Moeke','Robke! Er staat politie voor de deur!'],['Dirk Boeckx','Agent Boeckx. We hebben een tip gekregen. Zilverblad, hier in de kelder. Wat een toeval, he Vervloet?'],['Robke','Dat is niet van ons! Dat hebt ge zelf gelegd!'],['Dirk Boeckx','Vertel dat maar aan de rechter. Pak hem!'],['Moeke','LOOP, Robke!']],{cut:'frituur',cam:{r:9,y:4}}),
  T.escape(3,'Ontsnap aan Boeckx en zijn mannen (3 sterren).'),
  T.say([['📱 Bilal','Robke, ik heb het gehoord. Kom naar de spoorweg bij het station. Ik heb een plek waar ge kunt onderduiken.']]),
  T.go(at('spoorkamer'),'Ga naar Bilal bij de spoorweg.',{r:3,cp:1}),
  T.say([['Bilal','Hier zijt ge veilig. Moeke is vrijgelaten, maar de frituur is verzegeld.'],['Robke','Boeckx werkt voor Mertens. Dat weet ik zeker.'],['Bilal','...Ja. Rust wat, broer.']])],
 after(){S.ow.f.raid=1;owGram('GeelNieuws','Drugs gevonden in Frituur Moeke?! Uitbaatster ontkent. "Mijn frieten zijn het enige verslavende hier."')}});

M_('m10',{t:'Bilal',act:2,giver:'spoorkamer',kind:'achtervolging en keuze',desc:'Hoe wist Boeckx van de kelder? Er is maar één persoon die Robke dat verteld heeft...',reward:{coins:200,rep:5,xp:70},
 steps:()=>[T.say([['Robke','Bilal. De enige die wist dat ik iets in de kelder verstopte, was gij.'],['Bilal','...Robke, ik...'],['Robke','Gij hebt mij verraden.'],['Bilal','Ze hebben Ilyas bedreigd! Wat moest ik doen?!']],{cut:'spoorkamer'}),
  T.say([['','Bilal springt in een auto en rijdt weg!']]),
  T.vehicle('car','car',near('spoorkamer',4,12),{col:'#3a5a8a'}),T.enter('car','Spring in de auto en zet de achtervolging in.'),
  T.chase({from:near('spoorkamer',20,40),kind:'car',col:'#c8c8c8',vmax:12.5,txt:'Haal Bilal in.',catchR:7,catchT:2,lose:170,cp:1}),
  T.say([['Bilal','Stop! Stop... Ik ben moe van het lopen, Robke.'],['Bilal','Boeckx zei dat Ilyas in een jeugdinstelling zou belanden als ik niet meewerkte. Hij is twaalf...'],['Robke','Ge had het mij kunnen zeggen.'],['Bilal','Ik weet het. Doe wat ge moet doen.']]),
  T.choice('Robke','Wat doe je met Bilal?',[{t:'"Ge zijt mijn broer. Maar ge helpt mij nu tegen Boeckx."',flag:'bil',val:'spaar',fn:()=>{S.rep+=5}},{t:'"Ge zijt dood voor mij. Uit Geel, nu."',flag:'bil',val:'weg',red:1}]),
  T.run(()=>{if(S.ow.f.bil==='spaar')owMsg('Bilal','Merci, broer. Ik zal het goedmaken. Ilyas vraagt of ge eens komt voetballen.');else owGram('Bilal','Vertrokken. Geel, salut.')})],
 outro:'Akte 2 voorbij. Robke weet wie zijn vrienden zijn.'});

// ---------- AKTE 3: De Klok
M_('m11',{t:'Onder de Fly-over',act:3,giver:'lode',kind:'sluipen',desc:'Meester Lode vertelt de legende van de Zilveren Klok. Onder de fly-over graaft Kempenrijk in het geheim.',reward:{coins:250,rep:4,xp:70},
 steps:()=>[T.say([['Meester Lode','Robke Vervloet. In 1586 hing er in Geel een klok van puur zilver. Toen de soldaten kwamen, lieten de monniken ze in de Nete zakken.'],['Meester Lode','Niemand heeft ze ooit gevonden. Volgens de legende luidt ze vanzelf als Geel in gevaar is.'],['Robke','En Mertens zoekt die klok. Het Netepark is een dekmantel!'],['Meester Lode','Een klok van die grootte is miljoenen waard. Ga kijken onder de fly-over. Maar wees voorzichtig.']],{cut:'lode'}),
  T.wx('fog',22),T.go('onderbrug','Ga naar onder de fly-over (het is mistig).',{r:5}),
  T.stealth({cp:1,txt:'Sluip naar de graafput onder de brug.',to:at('onderbrug',10,6),act:'In de put kijken',guards:()=>{const q=LOC.onderbrug;return [{pts:[{x:q.x-8,z:q.z},{x:q.x+8,z:q.z+3}],r:10},{pts:[{x:q.x+12,z:q.z-6}],r:11,a:2.4},{pts:[{x:q.x,z:q.z+10},{x:q.x+10,z:q.z+12}],r:9}]}}),
  T.game('foto','Fotografeer de graafwerken als bewijs.'),
  T.say([['Robke','Een zilveren scherf. Met een inscriptie: "VII". Ze zijn dichtbij.'],['📱 Meester Lode','Zeven? Robke, in mijn oude kranten staat iets over zeven tekens. "Zeven slagen en de klok spreekt." Zoek ze!']])],
 after(){S.ow.f.scherf=1;owMsg('Meester Lode','Ik heb een oude krant voor u klaargelegd. En vergeet de kelder van de frituur niet: uw grootvader groef daar ooit iets in.');setTimeout(()=>clueGot('krant'),900)}});

M_('m12',{t:'De Tractorroof',act:3,giver:'boer',kind:'stelen en rijden',desc:'Boer Staf wil zijn tractor terug. Hij staat op de bouwwerf van Kempenrijk. Haal hem op en rij hem dwars door de velden naar huis.',reward:{coins:280,rep:6,xp:70},
 steps:()=>[T.say([['Boer Staf','Mijn Clementine! Ik bedoel: mijn tractor. Ze staat op hun werf. Haal ze terug en ik help u met wat ge maar wilt.'],['Robke','Een tractor stelen. Dat stond niet op mijn lijstje.']],{cut:'boer'}),
  T.go('werf','Ga naar de bouwwerf.',{r:6}),
  T.vehicle('tr','tractor',at('werf',-4,6),{col:'#2f8a3a'}),T.enter('tr','Stap op de tractor van Staf.'),
  T.escape(2,'De bewaking heeft je gezien! Ontsnap op de tractor.'),
  T.go('boer','Rij de tractor terug naar de hoeve.',{veh:'tr',r:6,time:300,cp:1}),
  T.say([['Boer Staf','CLEMENTINE! Robke, ge zijt een held. Als ge mannen nodig hebt voor uw strijd: de boeren van de Molseweg staan achter u.']])],
 after(){S.ow.f.staf=1}});

M_('m13',{t:'Hilde of de Straat',act:3,giver:'stadhuis',kind:'keuze',desc:'Met het bewijs kan Robke naar Hoofdinspecteur Hilde Claes. Maar Agent Boeckx doet hem een ander voorstel.',reward:{coins:250,rep:5,xp:80},
 steps:()=>[T.say([['📱 Dirk Boeckx','Vervloet. Ik weet dat ge bewijs hebt. Geef het aan mij en ik laat de zaak tegen uw moeder vallen. Plus vijfduizend.'],['📱 Hilde Claes','Robke, ik weet dat Boeckx u belt. Breng het bewijs naar mij. Dan pakken we Mertens en Boeckx samen.']]),
  T.choice('Robke','Aan wie geef je het bewijs?',[{t:'Aan Hilde Claes (eerlijk, moeilijk)',flag:'side',val:'hilde'},{t:'Aan Boeckx (snel geld, vuile handen)',flag:'side',val:'boeckx',red:1}]),
  ...[T.go('stadhuis','Breng het bewijs naar Hilde aan het stadhuis.',{r:4}),
     T.say([['Hilde Claes','Goed gedaan. Maar Boeckx weet het al. Zijn mannen komen eraan. Help me!']]),
     T.fight(at('stadhuis',6,6),4,{txt:'Verdedig Hilde tegen Boeckx\' mannen',hp:60,name:'Boeckx\' handlanger',shirt:'#203a78',aggro:true,cp:1}),
     T.say([['Hilde Claes','Boeckx is gevlucht. Maar nu heb ik een officieel bevel. Mertens is de volgende. Merci, Robke.']])].map(x=>T.when(()=>S.ow.f.side==='hilde',x)),
  ...[T.go('onderbrug','Breng het bewijs naar Boeckx onder de fly-over.',{r:4}),
     T.say([['Dirk Boeckx','Verstandige jongen. Hier, vijfduizend. En de zaak tegen uw moeder is weg. Voorlopig.'],['Robke','(Hilde gaat dit niet leuk vinden.)']]),
     T.run(()=>{S.coins+=5000;hud()}),
     T.escape(3,'Hilde heeft je gezien met Boeckx! Ontsnap aan haar team.')].map(x=>T.when(()=>S.ow.f.side==='boeckx',x))],
 after(){owGram('GeelNieuws',S.ow.f.side==='hilde'?'Agent geschorst na onderzoek naar corruptie. Hoofdinspecteur Claes: "Niemand staat boven de wet."':'Onderzoek naar Kempenrijk "zonder resultaat" afgesloten.')}});

M_('m14',{t:'Stroomuit',act:3,giver:'werf',kind:'sabotage',desc:'Mertens wil vannacht de klok bovenhalen. Leg de stroom op de bouwwerf stil zodat zijn graafmachines niet kunnen werken.',reward:{coins:300,rep:5,xp:90},
 steps:()=>[T.wx('cloudy',23.5),T.say([['Netejongen','Vervloet! De Netejongens zijn er. Wij leiden de bewaking af, gij legt de stroom stil.'],['Robke','Waar staat de stroomkast?'],['Netejongen','Achter de containers. Pas op voor de bewakers.']],{cut:'werf'}),
  T.stealth({cp:1,txt:'Sluip naar de stroomkast.',to:at('werf',-10,-8),act:'Stroomkast openen',guards:()=>{const q=LOC.werf;return [{pts:[{x:q.x-4,z:q.z-2},{x:q.x-14,z:q.z-2}],r:10},{pts:[{x:q.x-6,z:q.z-14}],r:12,a:.5},{pts:[{x:q.x+4,z:q.z-10},{x:q.x-4,z:q.z-16}],r:9}]}}),
  T.game('draad','Knip de draden in de juiste volgorde.',{failTxt:'Vonken! De bewaking hoort je.'}),
  T.run(()=>{S.ow.f.dark=1;$('owFlash').style.opacity=.6;setTimeout(()=>$('owFlash').style.opacity=0,200);toast('De werf ligt stil.')}),
  T.fight(at('werf',-6,-6),5,{txt:'De bewaking valt aan! Vecht je een weg naar buiten',hp:55,name:'Bewaker',shirt:'#1a1a22',aggro:true,cp:1}),
  T.say([['Robke','De graafmachines liggen stil. Maar Mertens geeft niet op.'],['📱 Meester Lode','Robke, er komt storm. In de legende luidt de klok in de storm. Mertens gaat het morgen proberen. Op de fly-over zelf.']])]});

M_('m15',{t:'Heel Geel op de Been',act:3,giver:'frituur',kind:'bondgenoten',desc:'Morgen valt alles. Robke trommelt zijn bondgenoten op: Rita, Karim, Gunther en Seppe.',reward:{coins:200,rep:10,xp:80},
 steps:()=>[T.say([['Moeke','Robke. De frituur is weer open. Ik heb gehoord wat ge doet. Ik ben trots op u.'],['Moeke','Maar ge kunt dit niet alleen. Ga uw vrienden halen.']]),
  T.go('rita','Vraag Tante Rita om hulp.',{r:3}),T.say([['Tante Rita','Natuurlijk help ik! Ik bel de hele Kollegestraat. Wij gaan met pannen en deksels lawaai maken.']]),
  T.go(()=>keb,'Vraag Karim van Al Medina om hulp.',{r:3}),T.say([['Karim','Robke, ge hebt mijn zaak gered van die mannen. Ik breng iedereen mee. En durums voor de helden.']]),
  T.go('gunther','Vraag Gunther om hulp.',{r:3}),T.say([['Gunther','Ik zet de kermismuziek op het hoogste volume. Mertens zal ons horen tot in Mol!']]),
  T.go('seppe','Vraag Seppe om hulp.',{r:3}),T.say([['Seppe','Ik heb uw brommer opgefokt. Gratis. Eén keer. Zeg het tegen niemand.']]),
  T.run(()=>{S.ow.vup.brommer=Math.max(S.ow.vup.brommer||0,2)}),T.wx('rain'),
  T.say([['Robke','Het begint te regenen. De storm komt. Morgen op de fly-over.'],['📱 Bilal',S.ow.f.bil==='spaar'?'Ik ben erbij, broer. Ilyas zit veilig bij tante Rita.':'...'],['📱 Hilde Claes',S.ow.f.side==='hilde'?'Mijn team staat klaar. Wacht op mijn teken.':'Vervloet. Ik weet wat ge gedaan hebt. Maar Mertens is erger. Ik zal er zijn.']])]});

M_('m16',{t:'De Klok Luidt',act:3,giver:'flyover',kind:'finale',desc:'De storm raast over Geel. Op de fly-over probeert Victor Mertens de Zilveren Klok uit de Nete te takelen. Dit is het einde.',reward:{coins:1000,rep:20,xp:200},
 steps:()=>[T.wx('rain',22.5),T.say([['Victor Mertens','Vervloet! Ge zijt koppig, net als uw vader. Hij weigerde ook te verkopen.'],['Robke','Mijn vader? Wat weet gij van mijn vader?'],['Victor Mertens','Dat hij de klok ook zocht. En dat hij te veel vroeg. Mannen, maak het af!']],{cut:'flyover',cam:{r:18,y:9}}),
  T.fight(at('flyover',0,0),5,{txt:'Fase 1: versla de lijfwachten van Mertens',hp:60,name:'Lijfwacht',shirt:'#1a1a1e',aggro:true,cp:1}),
  T.say([['Robke','Mertens vlucht met de klok in zijn auto!']]),
  T.vehicle('car','sport',near('flyover',4,14),{col:'#c83a2a'}),T.enter('car','Neem de raceauto en ga achter hem aan.'),
  T.chase({from:near('flyover',20,40),kind:'sport',col:'#f4f4f4',vmax:14,txt:'Fase 2: haal Mertens in!',catchR:8,catchT:2.4,lose:200,route:['molseweg','flyover','markt'],cp:1}),
  T.leave('Stap uit en confronteer Mertens.'),
  T.boss({at:()=>freeNear(P.x+6,P.z+4),hp:420,name:'Victor Mertens',txt:'Fase 3: versla Victor Mertens',adds:2,cp:1,phase(){toast('Mertens roept versterking!',true);for(let i=0;i<2;i++)spawnEnemy(freeNear(P.x+rnd(-10,10),P.z+rnd(-10,10)),{hp:50}).mode='attack'}}),
  T.say(()=>[['Victor Mertens','Nee... het zilver... het is van mij...'],['Robke','Het is van Geel.'],...(S.ow.f.side==='hilde'?[['Hilde Claes','Victor Mertens, u staat onder arrest. Voor fraude, omkoping en drugshandel.']]:[['Dirk Boeckx','Ik neem het over, Vervloet. Ge hebt ons allebei een dienst bewezen. Wij spreken later.']]),...(S.ow.f.bil==='spaar'?[['Bilal','Broer! Gij zijt gek. Maar ge hebt het gedaan.']]:[])]),
  T.run(()=>{const opts=[{t:'De klok aan Geel geven (museum, gratis voor iedereen)',v:'adem'},{t:'De klok zelf houden en verkopen',v:'koning',red:1}];if(Object.keys(S.ow.clues).length>=7)opts.unshift({t:'✨ De zeven klokslagen gebruiken: laat de klok luiden',v:'klok'});MS.v_end=opts}),
  {begin(st){st.done=false;ask('Robke','De Zilveren Klok ligt voor je, nat en glanzend. Wat doe je?',MS.v_end,i=>{S.ow.ending=MS.v_end[i].v;st.done=true})},tick(st){return st.done}}],
 then(){owEnding(S.ow.ending)},after(){S.ow.wx='clear'}});

// ---------- eindes
const ENDS={adem:{n:'EINDE: GEEL ADEMT',l:[['Robke','De Zilveren Klok hangt nu in de Sint-Dimpnakerk. Iedereen mag ze zien.'],['Moeke','Het Netepark is van de baan. De Nete blijft van ons. En de frituur zit elke avond vol.'],['Hilde Claes','Mertens zit vast. Kempenrijk is failliet. Geel ademt weer.'],['Robke','Antwerpen was groot. Maar Geel... Geel is thuis.']]},
  koning:{n:'EINDE: KONING VAN DE KEMPEN',l:[['Robke','Ik heb de klok verkocht aan een verzamelaar in Zwitserland. Niemand stelt vragen.'],['Dirk Boeckx','Gij zijt nu de baas, Vervloet. Kempenrijk is van u. De halve Kempen ook.'],['Moeke','Robke... ik herken u niet meer. Maar ik zal altijd frieten voor u bakken.'],['Robke','Koning van de Kempen. Waarom voelt het dan zo koud?']]},
  klok:{n:'GEHEIM EINDE: DE KLOK VAN GEEL',l:[['','Robke slaat zeven keer op de klok, zoals de tekens zeiden. De storm valt stil.'],['','Over heel Geel klinkt een zuivere toon. Mensen komen naar buiten in hun pyjama.'],['Meester Lode','Ze luidt... Ik heb ze horen luiden. Mijn leven is compleet, jongen.'],['Moeke','Uw vader zou zo trots zijn geweest. Hij zocht ze niet voor het geld. Hij zocht ze voor Geel.'],['Robke','De klok blijft in de Nete. Waar ze hoort. Alleen wij weten waar.']]}};
function owEnding(k){const E=ENDS[k]||ENDS.adem;pause();cutTo(k==='klok'?'onderbrug':k==='koning'?'flyover':'kerk',{r:30,y:18,orbit:.05});
  say(E.l,()=>{cutEnd();S.ow.f['end_'+k]=1;save();credits(E.n,()=>{owBox(`<h2>VRIJ SPELEN</h2><p>Het verhaal is uit, maar Geel draait door. Doe de zijmissies, zoek alle frietvorkjes, graffiti en klokslagen, koop panden en race met Seppe.</p><p class="muted">${Object.keys(S.ow.f).filter(x=>x.startsWith('end_')).length}/3 eindes gezien. Een ander einde zien? Begin een nieuw spel op een andere bewaarplek.</p><div class="col"><button class="btn" id="fxOk">Verder spelen</button></div>`);pause();$('fxOk').onclick=()=>{owBoxClose();resume()}})})}
