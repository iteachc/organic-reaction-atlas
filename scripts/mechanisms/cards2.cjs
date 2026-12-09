// Batch 2 of mechanism cards (13-30). Loaded from cards.cjs, uses the same helpers.
const {C,figure}=require('./lib.cjs');const{nu,lg,ink,mute}=C;
const HOm=(g,x,y,deg=0)=>{const O=g.at(x,y,'HO','l',nu);g.ch('−',x+(deg===0?8:0),y-30,nu);return[O,g.lp(O,deg,26,nu)];};
const tri=(g,a,b,col=ink)=>{const[x1,y1,x2,y2,ux,uy]=g.ends(a,b),nx=-uy,ny=ux;for(const s of[-6.5,0,6.5])g.ln(x1+nx*s,y1+ny*s,x2+nx*s,y2+ny*s,col,2.8);};
// 2° carbocation CH3-CH(+)-CH3 with the charged carbon at cx,cy
const cat2=(g,cx,cy)=>{const c=g.at(cx,cy,'CH');g.b(c,g.at(cx-72,cy+48,'H3C','l'));g.b(c,g.at(cx+72,cy+48,'CH3'));g.ch('+',cx+32,cy-22,lg);return c;};
// propene drawn H3C-CH=CH2; returns the midpoint of the double bond
const propene=(g,y)=>{const a=g.at(120,y,'H3C','l'),b=g.at(235,y,'CH'),c=g.at(350,y,'CH2');g.b(a,b);return g.b(b,c,2);};

figure('13_alkene_hx','HBr + alkene: Markovnikov addition','Example: propene + HBr (no peroxide)',[
 {h:'Step 1 (slow): the C=C attacks H of H–Br',H:185,cap:'The π bond pair goes to H and the H–Br bond pair goes to Br. H joins the CH2 end, so the + charge is on the middle carbon: a 2° carbocation.',down:['slow','Br^− is made'],d(g){
  const m=propene(g,140);const h=g.at(470,66,'H'),br=g.at(590,66,'Br','f',lg),hb=g.b(h,br);
  g.ar([m.x,m.y-9],[452,60],16);g.ar([hb.x,hb.y-8],[590,42],12);}},
 {h:'Step 2 (fast): Br^− attacks the carbocation',H:200,cap:'The Br^− lone pair forms the C–Br bond to the + carbon.',down:['fast',''],d(g){
  cat2(g,390,112);const br=g.at(190,72,'Br','f',lg);g.ch('−',216,50,lg);g.ar(g.lp(br,0,28,lg),[366,102],16);}},
 {end:1,h:'Product: 2-bromopropane',H:195,cap:'Br ends on the middle carbon (Markovnikov product).',d(g){
  const c=g.at(370,112,'CH');g.b(c,g.at(370,30,'Br','f',lg));g.b(c,g.at(298,160,'H3C','l'));g.b(c,g.at(442,160,'CH3'));}},
],'Slow step: C=C + H–Br gives the more stable carbocation. H goes to the carbon with more H.',['If H added to the middle carbon instead, a 1° cation would form, which is much less stable. So H usually goes to the carbon that already has more H atoms (Markovnikov’s rule).','Carbocations can rearrange. 3-Methylbut-1-ene + HCl gives 2-chloro-3-methylbutane, and also some 2-chloro-2-methylbutane, because the first 2° cation can take an H from the next carbon and become a 3° cation.']);

figure('14_alkene_hydration','Acid-catalysed hydration of an alkene','Example: propene + H2O, dilute H2SO4 (H3O^+)',[
 {h:'Step 1 (slow): the C=C takes H^+ from H3O^+',H:185,cap:'The π bond pair goes to H and the O–H bond pair goes to O. This leaves water and a 2° carbocation (H joins the CH2 end).',down:['slow','H2O is made'],d(g){
  const m=propene(g,140);const h=g.at(450,66,'H'),o=g.at(570,66,'OH2','f',nu),hb=g.b(h,o,1,nu);g.ch('+',597,40,nu);
  g.ar([m.x,m.y-9],[432,60],16);g.ar([hb.x,hb.y-8],[554,46],10);}},
 {h:'Step 2 (fast): water attacks the carbocation',H:200,cap:'A water lone pair forms the C–O bond. The oxygen now has three bonds, so it carries a + charge.',down:['fast',''],d(g){
  cat2(g,390,112);const w=g.at(185,72,'H2O','l',nu);g.ar(g.lp(w,0,28,nu),[366,102],16);}},
 {h:'Step 3: water removes a proton',H:230,cap:'The O–H bond pair returns to oxygen. This gives the neutral alcohol and H3O^+ again, so the acid is a catalyst.',down:['','H3O^+ is made'],d(g){
  const c=g.at(290,140,'CH'),o=g.at(405,140,'O','f',nu);g.b(c,o,1,nu);g.b(o,g.at(405,225,'H'),1,nu);const m=g.b(o,g.at(492,140,'H'),1,nu);g.ch('+',409,105,nu);
  g.b(c,g.at(290,49,'CH3'));g.b(c,g.at(180,140,'H3C','l'));
  const w=g.at(598,78,'OH2','f',nu);g.ar(g.lp(w,155,30,nu),[507,124],-17);g.ar([m.x,m.y+6],[427,150],-15);}},
 {end:1,h:'Product: propan-2-ol',H:230,cap:'OH ends on the middle carbon (Markovnikov product).',d(g){
  const c=g.at(370,118,'CH');g.b(g.at(250,118,'HO','l',nu),c);g.b(c,g.at(370,32,'CH3'));g.b(c,g.at(370,204,'CH3'));}},
],'Same carbocation as in dehydration: the reaction runs forwards or backwards.',['Hydration and dehydration are the reverse of each other. Excess water and dilute acid favour the alcohol; conc. acid and heat favour the alkene.','Hydroboration–oxidation (1. BH3·THF, 2. H2O2/OH^−) gives propan-1-ol from propene instead. There is no carbocation, so no Markovnikov orientation and no rearrangement.']);

figure('15_hbr_peroxide','Peroxide effect: radical addition of HBr','Example: propene + HBr, with an organic peroxide (R–O–O–R)',[
 {h:'Initiation 1: the O–O bond breaks',H:165,cap:'Half-headed arrows move one electron each. Heat or light splits the weak O–O bond into two RO• radicals (• is an unpaired electron).',down:['',''],d(g){
  const y=110,r1=g.at(50,y,'R'),o1=g.at(145,y,'O'),o2=g.at(255,y,'O'),r2=g.at(350,y,'R');g.b(r1,o1);const m=g.b(o1,o2);g.b(o2,r2);
  g.fh([m.x-6,m.y-8],[o1.x+6,y-24],-12);g.fh([m.x+6,m.y-8],[o2.x-6,y-24],12);
  g.rx(390,y,445,y);g.text('heat',417,y-18,24,mute,'middle');
  const a=g.at(510,y,'RO','l');g.rad(a,0,24);g.text('+',572,y+12,33,ink,'middle');const b=g.at(641,y,'OR','f');g.rad(b,180,24);}},
 {h:'Initiation 2: RO• takes H from H–Br',H:165,cap:'The unpaired electron of RO• and one electron of H–Br make the O–H bond. The other electron of H–Br stays on Br, giving Br•.',down:['',''],d(g){
  const y=110,a=g.at(100,y,'RO','l'),p=g.rad(a,0,24),h=g.at(240,y,'H'),br=g.at(340,y,'Br','f',lg),m=g.b(h,br);
  g.fh([p[0]+2,y-3],[222,y-22],14);g.fh([m.x+8,m.y-8],[340,y-26],12);g.fh([m.x-8,m.y-10],[258,y-24],-8);
  g.rx(415,y,470,y);g.text('ROH',545,y+12,33,ink,'middle');g.text('+',600,y+12,33,ink,'middle');const b=g.at(645,y,'Br','f',lg);g.rad(b,0,30,lg);}},
 {h:'Propagation 1: Br• adds to the CH2 end',H:170,cap:'One electron from Br• and one from the π bond make the C–Br bond. The other π electron stays on the middle carbon: a 2° radical, more stable than 1°.',down:['','2° radical formed'],d(g){
  const y=120,a=g.at(120,y,'H3C','l'),b=g.at(235,y,'CH'),c=g.at(360,y,'CH2');g.b(a,b);const m=g.b(b,c,2);
  const br=g.at(560,y,'Br','f',lg),p=g.rad(br,180,24,lg);
  g.fh([p[0],y-2],[366,y-27],-22);g.fh([m.x,m.y-9],[250,y-27],-10);g.fh([m.x+6,m.y-9],[350,y-29],8,-1);}},
 {h:'Propagation 2: the radical takes H from H–Br',H:240,cap:'The radical electron and one electron of H–Br make the C–H bond. The other electron of H–Br stays on Br, so a new Br• is made.',down:['','Br• is made again'],d(g){
  const y=120,c1=g.at(120,y,'BrH2C','l'),c2=g.at(240,y,'CH'),p=g.rad(c2,-40,40);g.b(c1,c2);g.b(c2,g.at(240,y+80,'CH3'));
  const h=g.at(420,y-45,'H'),br=g.at(560,y-45,'Br','f',lg),m=g.b(h,br);
  g.fh([p[0]+3,p[1]],[402,y-62],10);g.fh([m.x+10,m.y-8],[560,y-72],12);g.fh([m.x-6,m.y-10],[442,y-68],-8);}},
 {end:1,h:'Product: 1-bromopropane',H:95,cap:'Br ends on the end carbon (anti-Markovnikov). The new Br• starts another round of propagation 1, so the chain goes on until two radicals meet.',d(g){
  const y=50,a=g.at(150,y,'BrH2C','l'),b=g.at(270,y,'CH2'),c=g.at(400,y,'CH3');g.b(a,b);g.b(b,c);}},
],'Br• adds to the end carbon, giving the more stable 2° radical, so Br ends up on the CH2 carbon.',['With HCl the H-abstraction step is usually too slow because the H–Cl bond is strong. With HI, I• tends to combine to form I2 instead of adding to the C=C. So the radical route is mainly seen with HBr.','Only a little peroxide is needed: it starts the chain, and each Br• made in propagation 2 goes on to react again.']);

figure('16_radical_halogenation','Radical chain: chlorination of methane','Example: CH4 + Cl2, light (UV)',[
 {h:'Initiation: light splits Cl–Cl',H:165,cap:'Half-headed arrows move one electron each. The Cl–Cl bond splits evenly into two Cl• radicals (• is an unpaired electron).',down:['',''],d(g){
  const y=110,a=g.at(150,y,'Cl','f',lg),b=g.at(290,y,'Cl','f',lg),m=g.b(a,b,1,lg);
  g.fh([m.x-6,m.y-8],[a.x+4,y-26],-12);g.fh([m.x+6,m.y-8],[b.x-4,y-26],12);
  g.rx(360,y,420,y);g.text('light',390,y-18,24,mute,'middle');
  const c=g.at(490,y,'Cl','f',lg);g.rad(c,0,26,lg);g.text('+',555,y+12,33,ink,'middle');const e=g.at(620,y,'Cl','f',lg);g.rad(e,180,26,lg);}},
 {h:'Propagation 1: Cl• takes H from CH4',H:165,cap:'The Cl• electron and one electron of the C–H bond make the H–Cl bond. The other electron of the C–H bond stays on carbon, giving the methyl radical •CH3.',down:['','HCl is made'],d(g){
  const y=120,cl=g.at(90,y,'Cl','f',lg),p=g.rad(cl,0,26,lg),h=g.at(240,y,'H'),c=g.at(350,y,'CH3'),m=g.b(h,c);
  g.fh([p[0],y-2],[222,y-24],14);g.fh([m.x+8,m.y-8],[348,y-28],10);g.fh([m.x-8,m.y-10],[258,y-28],-8);}},
 {h:'Propagation 2: •CH3 takes Cl from Cl–Cl',H:165,cap:'The unpaired electron on carbon and one electron of the Cl–Cl bond make the C–Cl bond. The other electron stays on Cl, so a new Cl• is made.',down:['','Cl• is made again'],d(g){
  const y=120,c=g.at(130,y,'H3C','l'),p=g.rad(c,0,26),a=g.at(270,y,'Cl','f',lg),b=g.at(390,y,'Cl','f',lg),m=g.b(a,b,1,lg);
  g.fh([p[0],y-2],[252,y-26],14);g.fh([m.x+8,m.y-8],[b.x,y-28],12);g.fh([m.x-8,m.y-10],[292,y-28],-8);}},
 {h:'Termination: two radicals join',H:165,cap:'One example: two •CH3 combine and give ethane. Cl• + Cl• → Cl2 and •CH3 + Cl• → CH3Cl also end the chain.',down:['',''],d(g){
  const y=120,a=g.at(130,y,'H3C','l'),b=g.at(290,y,'CH3'),p=g.rad(a,0,26),q=g.rad(b,180,26);
  g.fh([p[0],y-2],[203,y-26],14);g.fh([q[0],y-2],[217,y-26],-14);
  g.rx(360,y,420,y);const c=g.at(490,y,'H3C','l'),d=g.at(610,y,'CH3');g.b(c,d);}},
 {end:1,h:'Product: chloromethane (and HCl)',H:95,cap:'With excess Cl2 the same steps go on to CH2Cl2, CHCl3 and CCl4.',d(g){
  g.b(g.at(310,50,'CH3'),g.at(430,50,'Cl','f',lg));}},
],'Chain reaction: the Cl• used in propagation 1 is made again in propagation 2.',['In larger alkanes the H taken is usually easier in the order 3° > 2° > 1°, because the radical left behind is more stable (more alkyl groups to share the unpaired electron).','Bromination is far more selective than chlorination, because Br• is less reactive. For example, bromination of 2-methylpropane gives almost only 2-bromo-2-methylpropane, while chlorination also gives a good share of 1-chloro-2-methylpropane.']);

figure('17_nitration','Nitration of benzene','Example: benzene + conc. HNO3 / conc. H2SO4, warm',[
 {h:'Step 1: H2SO4 protonates HNO3',H:285,cap:'The OH oxygen of HNO3 takes H^+ from H2SO4, the stronger acid. H2SO4 becomes HSO4^−.',down:['fast','HSO4^− is made'],d(g){
  const n=g.at(240,120,'N'),o=g.at(240,36,'O'),m1=g.b(n,o,2),o2=g.at(160,176,'O'),oh=g.at(330,176,'O','f',nu);g.b(n,o2);g.b(n,oh);g.ch('+',266,98,lg);g.ch('−',138,160,nu);
  g.b(oh,g.at(330,252,'H'));const h=g.at(450,176,'H'),s=g.at(570,176,'OSO3H','f'),hb=g.b(h,s);
  g.ar(g.lp(oh,0,26,nu),[432,160],14);g.ar([hb.x,hb.y-8],[560,152],12);}},
 {h:'Step 2: water leaves, NO2^+ forms',H:190,cap:'The N–O bond pair goes to O, so water leaves. An O^− lone pair moves in to make a second N=O. NO2^+ is linear: O=N^+=O.',down:['','− H2O'],d(g){
  const n=g.at(240,110,'N'),o=g.at(240,30,'O'),o2=g.at(120,110,'O','f',nu),w=g.at(360,110,'OH2','f',lg);g.b(n,o,2);const m1=g.b(o2,n);const m2=g.b(n,w);
  g.ch('+',266,88,lg);g.ch('−',98,88,nu);g.ch('+',386,86,lg);
  g.ar(g.lp(o2,-90,26,nu),[182,100],14);g.ar([m2.x,m2.y+8],[352,132],-10);}},
 {h:'Step 3 (slow): the ring attacks NO2^+',H:225,cap:'The ring π electrons form a bond to N, and one N=O π pair goes to O, so N keeps four bonds. The ring keeps two π bonds and a + charge: the arenium ion.',down:['slow',''],d(g){
  const V=g.ring(160,150,[0,2,4]);const o1=g.at(320,150,'O'),n=g.at(410,150,'N'),o2=g.at(500,150,'O');g.b(o1,n,2);g.b(n,o2,2);g.ch('+',436,178,lg);
  g.ar([192,95],[396,128],20);g.ar([456,138],[500,124],12);}},
 {h:'Step 4 (fast): H^+ is lost from the sp3 carbon',H:280,cap:'The + charge is shared by three ring carbons (one form is drawn). HSO4^− takes H^+, and the C–H bond pair restores the aromatic ring.',down:['fast','H2SO4 is made again'],d(g){
  const V=g.ring(260,190,[2,4],60);g.b(V[0],g.at(200,90,'NO2'));const h=g.at(332,72,'H');const hb=g.b(V[0],h);g.ch('+',340,158,lg);
  const b=g.at(500,100,'HO3SO','l',nu);g.ch('−',526,90,nu);g.ar(g.lp(b,-90,26,nu),[350,62],-14);
  g.ar([hb.x+10,hb.y+6],[303,147],14);}},
 {end:1,h:'Product: nitrobenzene',H:215,cap:'The ring H is replaced by NO2. The acid is regenerated.',d(g){
  const V=g.ring(360,150,[0,2,4],55);g.b(V[0],g.at(360,40,'NO2'));}},
],'Slow step: ring + NO2^+. The ring H is replaced by NO2.',['Directing effects in one line: –OH, –NH2, alkyl groups and halogens send the new group to ortho and para positions; –NO2, –CN, –CHO, –COR and –COOH send it to meta.','H2SO4 is needed because HNO3 alone makes very little NO2^+. H2SO4 protonates HNO3 and takes up the water that is formed.']);

figure('18_friedel_crafts_acylation','Friedel–Crafts acylation','Example: benzene + CH3COCl, anhydrous AlCl3',[
 {h:'Step 1: AlCl3 takes Cl from the acid chloride',H:215,cap:'AlCl3 is a Lewis acid. A Cl lone pair bonds to Al, and the C–Cl bond pair stays on Cl. This leaves the acylium ion, drawn here as CH3–C^+=O (the form CH3–C≡O^+ also contributes).',down:['','AlCl4^− is made'],d(g){
  const a=g.at(110,125,'H3C','l'),c=g.at(215,125,'C'),o=g.at(215,50,'O'),cl=g.at(330,125,'Cl','f',lg);g.b(a,c);g.b(c,o,2);const m=g.b(c,cl);
  const al=g.at(480,125,'Al','f'),c1=g.at(480,45,'Cl','f',lg),c2=g.at(555,170,'Cl','f',lg),c3=g.at(405,170,'Cl','f',lg);g.b(al,c1);g.b(al,c2);g.b(al,c3);
  g.ar(g.lp(cl,0,26,lg),[454,114],14);g.ar([m.x,m.y-8],[330,100],10);}},
 {h:'Step 2 (slow): the ring attacks the acylium ion',H:235,cap:'The ring π electrons form a bond to the carbonyl carbon. The ring keeps two π bonds and a + charge (arenium ion).',down:['slow',''],d(g){
  const V=g.ring(160,125,[0,2,4],55);const o=g.at(470,36,'O'),c=g.at(470,115,'C'),me=g.at(470,195,'CH3');g.b(c,o,2);g.b(c,me);g.ch('+',498,96,lg);
  g.ar([192,80],[448,106],22);}},
 {h:'Step 3 (fast): H^+ is lost from the sp3 carbon',H:280,cap:'AlCl4^− takes H^+, and the C–H bond pair restores the aromatic ring. HCl and AlCl3 are released.',down:['fast','− HCl, − AlCl3'],d(g){
  const V=g.ring(260,190,[2,4],60);const ac=g.at(200,90,'C');g.b(V[0],ac);g.b(ac,g.at(200,28,'O'),2);g.b(ac,g.at(118,90,'H3C','l'));
  const h=g.at(332,72,'H');const hb=g.b(V[0],h);g.ch('+',340,158,lg);
  const cl=g.at(520,100,'Cl','f',nu),al=g.at(615,100,'AlCl3','f');g.b(cl,al);g.ch('−',612,70,nu);
  g.ar(g.lp(cl,180,26,nu),[350,76],-14);g.ar([hb.x+10,hb.y+6],[303,147],14);}},
 {end:1,h:'Product: acetophenone',H:225,cap:'The ketone holds on to AlCl3, so water is added at the end to free it.',d(g){
  const V=g.ring(330,150,[0,2,4],55);const c=g.at(330,50,'C');g.b(V[0],c);g.b(c,g.at(420,50,'O'),2);g.b(c,g.at(245,50,'H3C','l'));}},
],'Slow step: ring + acylium ion. The ring H is replaced by C(=O)CH3.',['There is no rearrangement, unlike alkylation: the acylium ion is stabilised by the O lone pair and keeps its structure. (1-Chloropropane with benzene and AlCl3 gives mainly cumene, via a rearranged carbocation.)','The ring is too poor in electrons for the reaction when it carries a strong electron-withdrawing group such as –NO2, so nitrobenzene does not react. Rings with –NH2 also fail, because the amine binds AlCl3.','At least one equivalent of AlCl3 is needed, not a catalytic amount, because the product ketone binds AlCl3 and keeps it back.']);

figure('19_hcn_addition','Cyanohydrin formation (HCN addition)','Example: propanone + HCN, trace of base',[
 {h:'Step 1 (slow): CN^− attacks the carbonyl carbon',H:230,cap:'CN^− is made when a trace of base takes H^+ from HCN. Its carbon lone pair bonds to the carbonyl carbon, and the C=O π pair goes to O.',down:['slow',''],d(g){
  const c=g.at(380,128,'C'),o=g.at(380,40,'O'),m=g.b(c,o,2);g.b(c,g.at(480,128,'CH3'));g.b(c,g.at(380,205,'CH3'));
  const n=g.at(70,128,'N','f',nu),cn=g.at(190,128,'C','f',nu);tri(g,n,cn,nu);g.ch('−',190,98,nu);
  g.ar(g.lp(cn,0,26,nu),[358,124],16);g.ar([m.x+9,m.y],[402,42],-16);}},
 {h:'Step 2 (fast): O^− takes H^+ from HCN',H:245,cap:'The O^− lone pair bonds to H, and the H–C bond pair stays on carbon. This makes CN^− again, so CN^− is a catalyst.',down:['','CN^− is made again'],d(g){
  const c=g.at(250,150,'C'),o=g.at(250,62,'O','f',nu);g.b(c,o,1,nu);g.ch('−',228,34,nu);g.b(c,g.at(350,150,'CH3'));g.b(c,g.at(250,225,'CH3'));
  const n=g.at(65,150,'N'),cn=g.at(150,150,'C');tri(g,n,cn);g.b(cn,c);
  const h=g.at(440,62,'H'),hc=g.at(550,62,'C'),hn=g.at(650,62,'N'),m=g.b(h,hc);tri(g,hc,hn);
  g.ar(g.lp(o,0,26,nu),[422,52],14);g.ar([m.x,m.y-8],[550,38],12);}},
 {end:1,h:'Product: 2-hydroxy-2-methylpropanenitrile',H:225,cap:'A cyanohydrin: OH and CN are on the same carbon.',d(g){
  const c=g.at(340,115,'C');g.b(c,g.at(340,32,'OH','f',nu));g.b(c,g.at(450,115,'CH3'));g.b(c,g.at(340,198,'CH3'));
  const cn=g.at(230,115,'C'),n=g.at(145,115,'N');g.b(cn,c);tri(g,n,cn);}},
],'The nucleophile is CN^−, not HCN. The reaction is reversible.',['Aldehydes usually react faster than ketones. An aldehyde has one small H where a ketone has a second alkyl group, so its carbonyl carbon is less crowded and is usually more positive (alkyl groups donate electrons).','Heating the cyanohydrin with dilute acid turns C≡N into COOH and gives a 2-hydroxy acid. So the reaction also adds one carbon to the chain.']);

figure('20_grignard_addition','Grignard reagent + aldehyde','Example: CH3MgBr + ethanal (dry ether), then H3O^+',[
 {h:'Step 1: the C–Mg bond pair attacks C=O',H:230,cap:'The carbon of the C–Mg bond is δ− and acts as a carbanion. The bond pair forms a C–C bond to the carbonyl carbon, and the C=O π pair goes to O. This gives an alkoxide and MgBr^+.',down:['',''],d(g){
  const mg=g.at(100,150,'BrMg','l'),me=g.at(210,150,'CH3'),m1=g.b(mg,me);
  const c=g.at(420,150,'C'),o=g.at(420,62,'O'),m2=g.b(c,o,2);g.b(c,g.at(520,150,'CH3'));g.b(c,g.at(420,225,'H'));
  g.ar([m1.x,m1.y-8],[398,140],30);g.ar([m2.x+9,m2.y],[442,64],-16);}},
 {h:'Step 2: acid protonates the alkoxide',H:245,cap:'The O^− lone pair takes H^+ from H3O^+. This gives the alcohol; MgBr^+ stays in the water as a magnesium salt.',down:['','MgBr^+ stays as a Mg salt'],d(g){
  const c=g.at(200,160,'C'),o=g.at(200,70,'O','f',nu);g.b(c,o,1,nu);g.ch('−',178,42,nu);g.b(c,g.at(100,160,'H3C','l'));g.b(c,g.at(300,160,'CH3'));g.b(c,g.at(200,235,'H'));
  const h=g.at(400,70,'H'),w=g.at(510,70,'OH2','f',nu),m=g.b(h,w,1,nu);g.ch('+',536,44,nu);
  g.ar(g.lp(o,0,26,nu),[382,62],14);g.ar([m.x,m.y-8],[500,46],10);}},
 {end:1,h:'Product: propan-2-ol',H:230,cap:'A 2° alcohol: the new CH3 is bonded to the old carbonyl carbon.',d(g){
  const c=g.at(370,118,'CH');g.b(g.at(250,118,'HO','l',nu),c);g.b(c,g.at(370,32,'CH3'));g.b(c,g.at(370,204,'CH3'));}},
],'R^− from R–MgX adds to C=O, then H3O^+ gives the alcohol.',['The carbonyl compound sets the type of alcohol: HCHO gives a 1° alcohol, any other aldehyde a 2° alcohol, and a ketone a 3° alcohol.','Water, alcohols and acids destroy the reagent (R–MgX + H2O → R–H + Mg(OH)X). So the reaction is run in dry ether, and the acid is added only at the end.']);

figure('21_oxime_formation','Oxime formation (ammonia derivatives)','Example: propanone + NH2OH, mildly acidic solution',[
 {h:'Step 1: the N lone pair attacks C=O',H:250,cap:'The N of NH2OH is the nucleophile. The C=O π pair goes to O, giving a charged intermediate.',down:['',''],d(g){
  const c=g.at(360,128,'C'),o=g.at(360,40,'O'),m=g.b(c,o,2);g.b(c,g.at(460,128,'CH3'));g.b(c,g.at(360,205,'CH3'));
  const n=g.at(190,128,'H2N','l',nu);g.b(n,g.at(190,205,'OH','f',nu),1,nu);
  g.ar(g.lp(n,0,26,nu),[338,124],16);g.ar([m.x+9,m.y],[382,42],-16);}},
 {h:'Step 2: proton transfers (summarised)',H:270,cap:'The solvent moves one H^+ from N to O in quick steps. The path is not one step, so no curved arrows are drawn. The result is neutral.',down:['',''],d(g){
  const y=135,c=g.at(160,y,'C'),o=g.at(160,55,'O','f',nu);g.b(c,o,1,nu);g.ch('−',138,33,nu);g.b(c,g.at(80,y,'H3C','l'));g.b(c,g.at(160,y+80,'CH3'));
  const n=g.at(240,y,'NH2','f',nu);g.b(c,n);g.ch('+',266,y-26,nu);g.b(n,g.at(240,y+80,'OH'));
  g.rx(325,y,380,y);g.text('H^+ shifts',352,y-20,24,mute,'middle');
  const c2=g.at(520,y,'C');g.b(c2,g.at(520,55,'OH'));g.b(c2,g.at(440,y,'H3C','l'));g.b(c2,g.at(520,y+80,'CH3'));const n2=g.at(600,y,'NH');g.b(c2,n2);g.b(n2,g.at(600,y+80,'OH'));}},
 {h:'Step 3: acid protonates the C–OH',H:250,cap:'Mild acid puts H^+ on the oxygen of the carbon–OH group, so it can leave as water.',down:['',''],d(g){
  const y=140,c=g.at(200,y,'C'),o=g.at(200,58,'HO','l',nu);g.b(c,o);g.b(c,g.at(110,y,'H3C','l'));g.b(c,g.at(200,y+80,'CH3'));
  const n=g.at(310,y,'NH');g.b(c,n);g.b(n,g.at(310,y+80,'OH'));g.at(340,45,'H^+','f',nu);g.ar(g.lp(o,0,26,nu),[320,48],12);}},
 {h:'Step 4: water leaves, N lone pair forms C=N',H:250,cap:'The C–O bond pair goes to O, so water leaves. The N lone pair moves in to make C=N, and N now carries a + charge.',down:['','− H2O'],d(g){
  const y=130,c=g.at(300,y,'C'),w=g.at(170,y,'H2O','l',lg);g.ch('+',178,y+28,lg);const m1=g.b(c,w);
  g.b(c,g.at(300,y-85,'CH3'));g.b(c,g.at(300,y+85,'CH3'));
  const n=g.at(420,y,'N');g.b(c,n);g.b(n,g.at(420,y+75,'H'));g.b(n,g.at(520,y,'OH'));
  g.ar(g.lp(n,-90,26,nu),[360,y-8],-14);g.ar([m1.x,m1.y-8],[170,y-26],-12);}},
 {h:'Step 5: base removes H^+ from N',H:240,cap:'Water takes H^+ from N. The N–H bond pair becomes a lone pair on N, so the C=N bond is neutral again.',down:['','H3O^+ is made'],d(g){
  const y=125,c=g.at(310,y,'C');g.b(c,g.at(235,y-65,'H3C','l'));g.b(c,g.at(235,y+65,'H3C','l'));
  const n=g.at(420,y,'N');g.b(c,n,2);g.b(n,g.at(420,y-82,'OH'));const hb=g.b(n,g.at(520,y,'H'));g.ch('+',446,y-26,lg);
  const w=g.at(630,y,'OH2','f',nu);g.ar(g.lp(w,180,26,nu),[502,y-12],-14);g.ar([hb.x,hb.y+8],[426,y+26],10);}},
 {end:1,h:'Product: propanone oxime',H:150,cap:'C=O has become C=N–OH. Hydrazine, semicarbazide and 2,4-DNP react in the same way.',d(g){
  const y=80,c=g.at(300,y,'C');g.b(c,g.at(220,y-50,'H3C','l'));g.b(c,g.at(220,y+50,'H3C','l'));const n=g.at(410,y,'N');g.b(c,n,2);g.b(n,g.at(500,y-45,'OH','f',nu));}},
],'Addition, then loss of water: C=O becomes C=N–OH. It runs best in mildly acidic solution.',['Why pH matters (about 4–5): in strong acid, much of the NH2OH is protonated (NH3OH^+) and has no lone pair for step 1. In weak acid or base, there is too little H^+ to turn the C–OH into water in step 3, so step 4 is slow. The rate is highest in between.','The same steps work for other ammonia derivatives (hydrazine, phenylhydrazine, semicarbazide, 2,4-dinitrophenylhydrazine). Only the group on N changes.']);

figure('22_esterification','Fischer esterification','Example: CH3COOH + C2H5OH, conc. H2SO4, heat',[
 {h:'Step 1: the C=O oxygen takes H^+',H:260,cap:'H^+ comes from conc. H2SO4. It goes onto the C=O oxygen, which makes the carbonyl carbon much more positive.',down:['fast',''],d(g){
  const c=g.at(330,130,'C'),o=g.at(330,52,'O','f',nu);g.b(c,o,2,nu);g.b(c,g.at(210,130,'H3C','l'));g.b(c,g.at(330,212,'OH'));
  g.at(480,48,'H^+','f',nu);g.ar(g.lp(o,0,26,nu),[458,44],12);}},
 {h:'Step 2: ethanol attacks the carbonyl carbon',H:260,cap:'An ethanol lone pair bonds to the carbonyl carbon, and the C=O π pair goes to O. The ethanol oxygen now has three bonds, so it is +.',down:['',''],d(g){
  const c=g.at(260,130,'C'),o=g.at(260,52,'O'),m=g.b(c,o,2);g.b(o,g.at(190,52,'H'));g.ch('+',284,24,lg);g.b(c,g.at(140,130,'H3C','l'));g.b(c,g.at(260,212,'OH'));
  const e=g.at(420,130,'O','f',nu);g.b(e,g.at(420,205,'H'),1,nu);g.b(e,g.at(540,130,'C2H5'),1,nu);
  g.ar(g.lp(e,180,26,nu),[284,122],-10);g.ar([m.x+9,m.y],[284,58],-16);}},
 {h:'Step 3: proton transfer (summarised)',H:265,cap:'One H^+ moves from the ethanol oxygen to an OH oxygen in quick steps, so no curved arrows are drawn. This turns an OH into OH2^+, a good leaving group.',down:['',''],d(g){
  const y=127,c=g.at(160,y,'C');g.b(c,g.at(160,45,'OH'));g.b(c,g.at(80,y,'H3C','l'));g.b(c,g.at(250,y,'OH'));
  const o=g.at(160,y+82,'O');g.b(c,o);g.b(o,g.at(90,y+82,'H'));g.b(o,g.at(255,y+82,'C2H5'));g.ch('+',186,y+56,lg);
  g.rx(345,y,400,y);g.text('H^+ shifts',372,y-20,24,mute,'middle');
  const c2=g.at(520,y,'C');g.b(c2,g.at(520,45,'OH2','f',lg));g.ch('+',548,20,lg);g.b(c2,g.at(440,y,'H3C','l'));g.b(c2,g.at(610,y,'OH'));
  const o2=g.at(520,y+82,'O');g.b(c2,o2);g.b(o2,g.at(615,y+82,'C2H5'));}},
 {h:'Step 4: water leaves',H:250,cap:'An OH lone pair moves in to make C=O^+, and the C–OH2^+ bond pair goes to O, so water leaves.',down:['','− H2O'],d(g){
  const y=130,c=g.at(330,y,'C'),w=g.at(330,48,'H2O','l',lg);g.ch('+',358,22,lg);const m=g.b(c,w);g.b(c,g.at(215,y,'H3C','l'));
  const oh=g.at(445,y,'OH',  'f',nu);g.b(c,oh);const o=g.at(330,y+82,'O');g.b(c,o);g.b(o,g.at(440,y+82,'C2H5'));
  g.ar(g.lp(oh,-90,26,nu),[390,y-10],-14);g.ar([m.x+8,m.y],[352,58],-14);}},
 {h:'Step 5: H^+ is lost',H:240,cap:'Water takes H^+ from the C=O^+–H oxygen. The O–H bond pair becomes a lone pair, and the C=O is neutral again.',down:['','H3O^+ is made'],d(g){
  const y=140,c=g.at(300,y,'C'),o=g.at(300,56,'O');g.b(c,o,2);const hb=g.b(o,g.at(230,56,'H'));g.ch('+',326,30,lg);g.b(c,g.at(180,y,'H3C','l'));
  const e=g.at(410,y,'O');g.b(c,e);g.b(e,g.at(525,y,'C2H5'));
  const w=g.at(100,56,'H2O','l',nu);g.ar(g.lp(w,0,26,nu),[212,46],10);g.ar([hb.x,hb.y-8],[292,32],10);}},
 {end:1,h:'Product: ethyl ethanoate',H:150,cap:'The acid catalyst is given back, and water is the other product.',d(g){
  const y=100,c=g.at(310,y,'C');g.b(c,g.at(310,30,'O'),2);g.b(c,g.at(215,y,'H3C','l'));const o=g.at(410,y,'O');g.b(c,o);g.b(o,g.at(520,y,'C2H5'));}},
],'Acid makes C=O more positive; water leaves from the tetrahedral intermediate. Every step is reversible.',['A labelling test shows where the oxygens go. With ethanol labelled with ^{18}O, the ^{18}O ends up in the ester, not in the water. So the water’s oxygen comes from the acid, and the ester keeps the oxygen of the alcohol.','Run backwards, the same steps are acid-catalysed ester hydrolysis. Excess alcohol or removing water pushes the equilibrium towards the ester.']);

figure('23_ether_hi','Ether cleavage by HI','Example: methoxyethane (CH3–O–C2H5) + HI (1 equiv.), heat',[
 {h:'Step 1: the ether oxygen takes H^+ from HI',H:250,cap:'An O lone pair bonds to H, and the H–I bond pair goes to I, so I^− is made. A neutral alcohol group leaves more easily than an alkoxide ion would.',down:['fast','I^− is made'],d(g){
  const o=g.at(250,175,'O','f',nu),a=g.at(130,175,'H3C','l'),b=g.at(370,175,'C2H5');g.b(a,o);g.b(o,b);
  const h=g.at(250,72,'H'),i=g.at(370,72,'I','f',lg),m=g.b(h,i);
  g.ar(g.lp(o,-90,26,nu),[250,92],10);g.ar([m.x,m.y-8],[370,50],12);}},
 {h:'Step 2 (slow): I^− attacks the CH3 carbon',H:240,cap:'I^− attacks the less crowded methyl carbon from the side opposite O (S_N2). The C–I bond forms as the C–O bond breaks.',down:['','C2H5OH is made'],d(g){
  const c=g.at(350,115,'C');g.b(c,g.at(335,36,'H'));g.b(c,g.at(285,172,'H'),'h');g.b(c,g.at(352,200,'H'),'w');
  const i=g.at(170,115,'I','f',lg);g.ch('−',178,85,lg);const o=g.at(500,115,'O','f',lg),m=g.b(c,o);g.b(o,g.at(500,200,'H'));g.b(o,g.at(610,115,'C2H5'));g.ch('+',526,90,lg);
  g.ar(g.lp(i,0,26,lg),[332,110],16);g.ar([m.x,m.y-6],[494,92],18);}},
 {end:1,h:'Products: iodomethane and ethanol',H:125,cap:'With excess HI, the ethanol is also converted to iodoethane.',d(g){
  g.text('CH3I',190,52,34,ink,'middle');g.text('iodomethane',190,98,26,mute,'middle');g.text('+',360,52,34,ink,'middle');g.text('C2H5OH',525,52,34,ink,'middle');g.text('ethanol',525,98,26,mute,'middle');}},
],'HI protonates O, then I^− attacks the smaller alkyl group by S_N2.',['A 3° (or benzylic) group goes the other way: the C–O bond breaks first (S_N1) and I ends up on the 3° carbon. For example, (CH3)3C–O–CH3 + HI gives (CH3)3C–I + CH3OH.','Anisole: the O–C(ring) bond is not cleaved, because I^− cannot attack an sp2 ring carbon by S_N2 or S_N1. So anisole + HI gives phenol + CH3I.','HI works better than HBr or HCl: it is a stronger acid and I^− is a better nucleophile.']);

figure('24_haloform','Iodoform (haloform) reaction','Example: propanone + I2 / NaOH',[
 {h:'Step 1: OH^− takes an α-H',H:225,cap:'The α-H is acidic. The pair left on carbon is shared with O (enolate ion). The C-centred form is drawn.',down:['','− H2O'],d(g){
  const h=g.at(280,50,'H'),a=g.at(280,140,'CH2'),c=g.at(405,140,'C'),o=g.at(405,50,'O');g.b(c,o,2);g.b(c,g.at(495,140,'CH3'));const ah=g.b(a,h);g.b(a,c);g.text('α',250,150,25,mute,'end');
  const[,p]=HOm(g,140,50);g.ar(p,[260,48],13);g.ar([ah.x+6,ah.y],[298,116],14);}},
 {h:'Step 2: the carbanion attacks I2',H:235,cap:'The carbon lone pair bonds to one I of I–I, and the I–I bond pair leaves with the other I as I^−.',down:['','I^− is made'],d(g){
  const c=g.at(200,150,'C'),o=g.at(200,62,'O');g.b(c,o,2);g.b(c,g.at(100,150,'H3C','l'));const a=g.at(320,150,'CH2','f',nu);g.b(c,a);
  g.ch('−',292,122,nu);const p=g.lp(a,-90,26,nu);
  const i1=g.at(470,70,'I','f',lg),i2=g.at(590,70,'I','f',lg),m=g.b(i1,i2,1,lg);g.ar(p,[450,66],14);g.ar([m.x,m.y-8],[590,46],12);}},
 {h:'Steps 1–2 repeat twice more (summarised)',H:290,cap:'Each iodine makes the remaining α-H more acidic, so the next round is faster. The α-carbon ends with three I atoms.',down:['',''],d(g){
  const row=(y,right)=>{const c=g.at(300,y,'C');g.b(c,g.at(300,y-55,'O'),2);g.b(c,g.at(200,y,'H3C','l'));g.b(c,g.at(410,y,right));};
  row(82,'CH2I');row(262,'CI3');g.rx(360,112,360,192);g.text('OH^−, then I2 (twice)',380,146,24,ink);g.text('− 2 H2O, − 2 I^−',380,176,24,ink);}},
 {h:'Step 3: OH^− adds to C=O',H:235,cap:'Three iodines make the carbonyl carbon very positive. OH^− bonds to it, and the C=O π pair goes to O.',down:['',''],d(g){
  const c=g.at(360,128,'C'),o=g.at(360,40,'O'),m=g.b(c,o,2);g.b(c,g.at(470,128,'CI3'));g.b(c,g.at(360,205,'CH3'));
  const[,p]=HOm(g,170,128);g.ar(p,[338,124],16);g.ar([m.x+9,m.y],[382,42],-16);}},
 {h:'Step 4: CI3^− leaves',H:250,cap:'The O^− lone pair re-forms C=O and pushes out CI3^−, which is a fairly stable carbanion because of the three I atoms.',down:['','CI3^− is made'],d(g){
  const c=g.at(330,140,'C'),o=g.at(330,58,'O','f',nu);g.b(c,o,1,nu);g.ch('−',306,36,nu);g.b(c,g.at(215,140,'H3C','l'));g.b(c,g.at(330,222,'OH'));
  const t=g.at(450,140,'CI3'),m=g.b(c,t);g.ar(g.lp(o,0,26,nu),[340,100],14);g.ar([m.x,m.y-8],[438,120],8);}},
 {h:'Step 5: proton transfer',H:215,cap:'The CI3^− lone pair takes the H; the O–H bond pair stays on O as O^−.',down:['',''],d(g){
  const y=130,c=g.at(210,y,'C');g.b(c,g.at(210,45,'O'),2);g.b(c,g.at(100,y,'H3C','l'));const o=g.at(320,y,'O'),h=g.at(425,y,'H'),m=g.b(o,h);g.b(c,o);
  const t=g.at(560,y,'CI3','f',nu);g.ch('−',562,98,nu);g.ar(g.lp(t,180,28,nu),[407,112],-14);g.ar([m.x+2,m.y+8],[318,154],34);}},
 {end:1,h:'Products: iodoform and ethanoate',H:125,cap:'Yellow solid CHI3 comes out of solution. In NaOH the acid is present as its ion.',d(g){
  g.text('CHI3',190,52,34,ink,'middle');g.text('iodoform',190,98,26,mute,'middle');g.text('+',360,52,34,ink,'middle');g.text('CH3COO^−',525,52,34,ink,'middle');g.text('ethanoate ion',525,98,26,mute,'middle');}},
],'Three α-iodinations, then OH^− removes CI3^−. The acid has one carbon fewer than the ketone.',['Positive (yellow CHI3) for methyl ketones R–CO–CH3 and for ethanal, and also for alcohols that I2/NaOH oxidises to them: ethanol and R–CH(OH)–CH3.','Not given by methanal, other aldehydes, or ketones without a CH3–C=O group (for example pentan-3-one). With R = aryl, as in acetophenone, the acid formed is benzoate.']);

// ring with Cl and OH on the top carbon and NO2 at the bottom; form 'carb' (charge on C next to C–Cl) or 'nitro' (charge on the NO2 oxygens)
const meis=(g,cx,cy,r,form)=>{const V=g.ring(cx,cy,form==='carb'?[2,4]:[1,4],r);const cl=g.at(cx-38,cy-r-48,'Cl','f',lg),oh=g.at(cx+40,cy-r-48,'OH','f',nu);g.b(V[0],cl);g.b(V[0],oh);
 const n=g.at(cx,cy+r+52,'N');g.b(V[3],n,form==='carb'?1:2);const oL=g.at(cx-r*1.1,cy+r+92,'O',  'f',nu),oR=g.at(cx+r*1.1,cy+r+92,'O','f',nu);
 const mR=g.b(n,oR,form==='carb'?2:1);g.b(n,oL,1);g.ch('+',cx+26,cy+r+32,lg);g.ch('−',oL.x-22,oL.y-18,nu);if(form==='nitro')g.ch('−',oR.x+22,oR.y-18,nu);
 return{V,cl,oh,n,oL,oR,mR};};

figure('25_snar','Nucleophilic aromatic substitution (S_NAr)','Example: 1-chloro-4-nitrobenzene + OH^− (aqueous NaOH, heat)',[
 {h:'Step 1 (slow): OH^− adds to the carbon bearing Cl',H:335,cap:'OH^− bonds to the ring carbon that carries Cl. The ring loses its aromaticity: the C=C π pair moves onto the next ring carbon as a lone pair.',down:['slow',''],d(g){
  const V=g.ring(200,150,[0,2,4],60);g.b(V[0],g.at(150,36,'Cl','f',lg));const n=g.at(200,265,'N');g.b(V[3],n);const oR=g.at(262,305,'O');g.b(n,oR,2);g.b(n,g.at(138,305,'O','f',nu));g.ch('+',226,246,lg);g.ch('−',116,288,nu);
  const o=g.at(470,50,'OH','f',nu);g.ch('−',470,18,nu);g.ar(g.lp(o,180,26,nu),[222,80],-16);g.ar([232,98],[266,116],10);}},
 {h:'The charge spreads onto the NO2 group',H:360,cap:'Resonance: curved arrows show the electron movement from the left form to the right form. The charge ends up on the two O atoms of NO2. This is only possible with an electron-withdrawing group such as NO2 ortho or para to the attacked carbon.',down:['',''],d(g){
  const a=meis(g,150,150,60,'carb'),V=a.V;g.ar(g.lp({x:V[1].x,y:V[1].y},-30,32,nu),[209,148],12);g.ch('−',240,84,nu);
  const mv=[(V[2].x+V[3].x)/2,(V[2].y+V[3].y)/2];g.ar([mv[0]+8,mv[1]+4],[157,232],12);g.ar([a.mR.x+8,a.mR.y-4],[232,290],10);
  meis(g,510,150,60,'nitro');g.text('↔',330,166,40,ink,'middle');}},
 {h:'Step 2 (fast): Cl^− leaves',H:335,cap:'The ring lone pair re-forms the C=C, and the C–Cl bond pair goes to Cl. The ring is aromatic again: 4-nitrophenol (drawn from the carbanion form of the intermediate).',down:['','Cl^− leaves'],d(g){
  const a=meis(g,250,160,50,'carb'),V=a.V;g.ar(g.lp({x:V[1].x,y:V[1].y},-30,24,nu),[278,112],-12);g.ch('−',320,112,nu);
  const m=g.b(V[0],a.cl);g.ar([m.x-8,m.y+6],[a.cl.x-26,a.cl.y+4],10);}},
 {h:'Step 3: OH^− removes the O–H proton',H:365,cap:'The phenol is acidic (the NO2 group helps), so excess OH^− takes its proton. This gives the phenoxide ion.',down:['','H2O is made'],d(g){
  const V=g.ring(200,180,[0,2,4],55),o=g.at(200,70,'O','f',nu),h=g.at(290,70,'H');g.b(V[0],o);const m=g.b(o,h);
  const n=g.at(200,285,'N');g.b(V[3],n);g.b(n,g.at(258,325,'O'),2);g.b(n,g.at(142,325,'O','f',nu));g.ch('+',226,266,lg);g.ch('−',120,308,nu);
  const b=g.at(470,70,'OH','f',nu);g.ch('−',470,38,nu);g.ar(g.lp(b,180,26,nu),[308,62],-14);g.ar([m.x,m.y-9],[196,46],-14);}},
 {end:1,h:'Product: 4-nitrophenoxide ion',H:300,cap:'Adding acid (H^+) later gives 4-nitrophenol.',d(g){
  const V=g.ring(360,140,[0,2,4],50),o=g.at(360,35,'O','f',nu);g.b(V[0],o);g.ch('−',384,18,nu);const n=g.at(360,240,'N');g.b(V[3],n);g.b(n,g.at(415,280,'O'),2);g.b(n,g.at(305,280,'O','f',nu));g.ch('+',386,222,lg);g.ch('−',282,262,nu);}},
],'Addition first (slow), then loss of Cl^−. An ortho or para electron-withdrawing group holds the negative charge.',['An electron-withdrawing group ortho or para to Cl can activate the ring. NO2 is the example here; cyano or carbonyl groups can work too. Only then can the negative charge be shared with that group, and a meta group cannot do this. Chlorobenzene itself needs about 623 K and 300 atm (NCERT).','Step 1 is usually the slow step, because it breaks the aromatic ring. There is no backside attack (S_N2) and no aryl cation (S_N1) here.']);

figure('26_hofmann_bromamide','Hofmann bromamide degradation','Example: CH3CONH2 + Br2 + NaOH (aqueous)',[
 {h:'Step 1: OH^− removes an N–H proton',H:250,cap:'The N–H bond pair becomes a lone pair on N (the charge is shared with O).',down:['','H2O is made'],d(g){
  const c=g.at(225,140,'C'),n=g.at(340,140,'N');g.b(c,g.at(110,140,'H3C','l'));g.b(c,g.at(225,54,'O'),2);g.b(c,n);g.b(n,g.at(340,215,'H'));const m=g.b(n,g.at(440,140,'H'));
  const o=g.at(600,140,'OH','f',nu);g.ch('−',600,110,nu);g.ar(g.lp(o,180,26,nu),[458,124],-14);g.ar([m.x,m.y+8],[352,162],10);}},
 {h:'Step 2: N attacks Br2',H:250,cap:'The N lone pair bonds to one Br of Br–Br. The Br–Br bond pair leaves with the other Br as Br^−.',down:['','Br^− is made'],d(g){
  const c=g.at(225,140,'C'),n=g.at(340,140,'N','f',nu);g.b(c,g.at(110,140,'H3C','l'));g.b(c,g.at(225,54,'O'),2);g.b(c,n);g.b(n,g.at(340,215,'H'));g.ch('−',322,112,nu);
  const b1=g.at(480,140,'Br','f',lg),b2=g.at(590,140,'Br','f',lg),m=g.b(b1,b2,1,lg);g.ar(g.lp(n,0,26,nu),[458,126],14);g.ar([m.x,m.y-8],[590,116],12);}},
 {h:'Step 3: OH^− removes the second N–H proton',H:260,cap:'N-bromoamide has a more acidic N–H. OH^− removes it, again leaving a lone pair on N.',down:['','H2O is made'],d(g){
  const c=g.at(225,130,'C'),n=g.at(340,130,'N');g.b(c,g.at(110,130,'H3C','l'));g.b(c,g.at(225,44,'O'),2);g.b(c,n);g.b(n,g.at(450,130,'Br','f',lg));const m=g.b(n,g.at(340,225,'H'));
  const o=g.at(500,225,'OH','f',nu);g.ch('−',500,195,nu);g.ar(g.lp(o,180,26,nu),[358,210],-14);g.ar([m.x-8,m.y],[322,156],-10);}},
 {h:'Step 4 (slow): CH3 migrates to N as Br^− leaves',H:250,cap:'Three arrows move together. The CH3 group moves with its bond pair from C to N, Br^− leaves with the N–Br pair, and the N lone pair makes the C=N bond. The product is the isocyanate CH3–N=C=O.',down:['','Br^− is made'],d(g){
  const y=125,h3=g.at(110,y,'H3C','l'),c=g.at(210,y,'C'),n=g.at(330,y,'N'),mA=g.b(h3,c);g.b(c,g.at(210,y-84,'O'),2);const mB=g.b(c,n);const br=g.at(450,y,'Br','f',lg),mC=g.b(n,br);g.ch('−',356,y+26,nu);
  g.ar([mA.x,mA.y+8],[318,y+22],-30);g.ar(g.lp(n,-90,26,nu),[272,y-10],-14);g.ar([mC.x,mC.y-8],[450,y-24],10);}},
 {h:'Step 5: hydrolysis (summarised)',H:150,cap:'OH^− adds to the N=C=O carbon, and CO2 is lost from the carbamate. In the basic solution CO2 is held as carbonate. Net: CH3NCO + 2 OH^− → CH3NH2 + CO3^{2−}.',down:['',''],d(g){
  const y=60,a=g.at(110,y,'H3C','l'),n=g.at(210,y,'N'),c=g.at(310,y,'C'),o=g.at(410,y,'O');g.b(a,n);g.b(n,c,2);g.b(c,o,2);
  g.rx(450,y,515,y);g.text('2 OH^−',482,y-18,24,ink,'middle');g.text('CH3NH2',595,y+12,33,ink,'middle');g.text('+ CO3^{2−}',595,y+62,30,ink,'middle');}},
 {end:1,h:'Product: methanamine (one carbon fewer)',H:100,cap:'The C=O carbon is lost as carbonate, so the amine has one carbon fewer than the amide.',d(g){g.b(g.at(280,50,'H3C','l'),g.at(390,50,'NH2'));}},
],'The amide loses its C=O carbon: R–CONH2 → R–NH2.',['The migrating group keeps its configuration. If it is a chiral carbon, it moves with the bond pair without being freed, so the amine has the same arrangement (retention).','Aromatic amides work too: benzamide gives aniline.']);

figure('27_kolbe_schmitt','Kolbe–Schmitt reaction','Sodium phenoxide + CO2 (heat, pressure), then H^+',[
 {h:'Step 1: the ortho carbon attacks CO2',H:270,cap:'O^− pushes electrons into the ring, and the ortho carbon uses them to bond to the carbon of CO2. The C=O π pair goes to O.',down:['',''],d(g){
  const V=g.ring(260,195,[0,2,4]),o=g.at(260,60,'O','f',nu),m=g.b(V[0],o);g.ch('−',272,26,nu);g.ar(g.lp(o,180,26,nu),[m.x-7,m.y+4],-18);
  const c=g.at(450,120,'C'),u=g.at(450,34,'O'),d2=g.at(450,206,'O');const m2=g.b(c,u,2);g.b(c,d2,2);g.ar([287,150],[428,118],22);g.ar([m2.x+9,m2.y],[472,36],-16);}},
 {h:'Step 2: proton transfer restores aromaticity',H:285,cap:'The ring C–H proton moves to the oxygen in quick steps, so no curved arrows are drawn. The ring is aromatic again.',down:['',''],d(g){
  const V=g.ring(95,200,[2,4],50);g.b(V[0],g.at(95,75,'O'),2);const c=g.at(205,135,'C');g.b(V[1],c);g.b(c,g.at(205,55,'O'),2);g.b(c,g.at(285,135,'O','f',nu));g.ch('−',310,110,nu);g.b(V[1],g.at(200,210,'H'));
  g.rx(325,200,385,200);g.text('H^+ shifts',355,180,24,mute,'middle');
  const W=g.ring(490,200,[0,2,4],50);g.b(W[0],g.at(490,75,'OH','f',nu));const c2=g.at(590,135,'C');g.b(W[1],c2);g.b(c2,g.at(590,55,'O'),2);g.b(c2,g.at(665,135,'O','f',nu));g.ch('−',688,110,nu);}},
 {h:'Step 3: acid protonates the carboxylate',H:285,cap:'The carboxylate O^− takes H^+ when acid is added.',down:['',''],d(g){
  const W=g.ring(200,200,[0,2,4],50);g.b(W[0],g.at(200,75,'OH','f',nu));const c=g.at(305,135,'C');g.b(W[1],c);g.b(c,g.at(305,55,'O'),2);const o=g.at(385,135,'O','f',nu);g.b(c,o);g.ch('−',385,105,nu);
  g.at(500,120,'H^+','f',nu);g.ar(g.lp(o,0,26,nu),[480,112],12);}},
 {end:1,h:'Product: salicylic acid (2-hydroxybenzoic acid)',H:240,d(g){
  const W=g.ring(300,170,[0,2,4],50);g.b(W[0],g.at(300,65,'OH'));const c=g.at(405,115,'C');g.b(W[1],c);g.b(c,g.at(405,35,'O'),2);g.b(c,g.at(490,115,'OH'));}},
],'Simplified mechanism: the ring carbon attacks CO2; the product is the ortho acid.',['Sodium phenoxide mainly gives the ortho product. The small Na^+ ion is thought to hold CO2 close to the ortho carbon. Potassium phenoxide at higher temperature gives more para product (4-hydroxybenzoic acid).','The phenoxide ion is used, not phenol, because O^− makes the ring a much stronger nucleophile, and CO2 is only a weak electrophile.']);

figure('28_diazotisation','Diazotisation of aniline','Example: C6H5NH2 + NaNO2 / HCl, 273–278 K',[
 {h:'Step 1: HNO2 is protonated',H:150,cap:'NaNO2 and HCl give nitrous acid, HNO2. The acid puts H^+ on its OH oxygen.',down:['fast',''],d(g){
  const o=g.at(200,110,'HO','l',nu),n=g.at(310,110,'N'),o2=g.at(410,110,'O');g.b(o,n);g.b(n,o2,2);g.at(250,34,'H^+','f',nu);g.ar(g.lp(o,-90,26,nu),[234,42],10);}},
 {h:'Step 2: water leaves, NO^+ forms',H:150,cap:'The N–O bond pair goes to O, so water leaves. An O lone pair moves in, giving NO^+ (O=N^+ ↔ N≡O^+), the electrophile.',down:['','− H2O'],d(g){
  const w=g.at(170,110,'H2O','l',lg);g.ch('+',198,82,lg);const n=g.at(290,110,'N'),o2=g.at(390,110,'O'),m=g.b(w,n);g.b(n,o2,2);
  g.ar([m.x,m.y+8],[178,134],10);g.ar(g.lp(o2,-90,26,nu),[342,98],-14);}},
 {h:'Step 3: the amine N attacks NO^+',H:240,cap:'The N lone pair of aniline bonds to the N of NO^+. One N≡O π pair goes to O.',down:['',''],d(g){
  const V=g.ring(150,175,[0,2,4],50),a=g.at(150,80,'H2N','l',nu);g.b(V[0],a);
  const n=g.at(330,80,'N'),o=g.at(440,80,'O');tri(g,n,o);g.ch('+',466,54,lg);
  g.ar(g.lp(a,0,26,nu),[308,72],12);g.ar([385,66],[436,56],12);}},
 {h:'Step 4: proton transfers (summarised)',H:270,cap:'Two H^+ move from N to O in quick steps, so no curved arrows are drawn. No atoms are lost.',down:['',''],d(g){
  const y=60,a=g.at(110,y,'H5C6','l'),n=g.at(215,y,'NH2','f',nu);g.b(a,n);g.ch('+',240,y-26,nu);const n2=g.at(320,y,'N'),o=g.at(415,y,'O');g.b(n,n2);g.b(n2,o,2);
  g.rx(300,100,300,150);g.text('2 H^+ move from N to O',320,132,24,ink);
  const y2=215,b=g.at(110,y2,'H5C6','l'),m1=g.at(215,y2,'N'),m2=g.at(320,y2,'N'),w=g.at(430,y2,'OH2','f',lg);g.b(b,m1);g.b(m1,m2,2);g.b(m2,w);g.ch('+',456,y2-26,lg);}},
 {h:'Step 5: water leaves',H:150,cap:'The OH2^+ group leaves with the N–O bond pair, and the lone pair on the N bonded to the ring forms the third N–N bond.',down:['','− H2O'],d(g){
  const y=100,a=g.at(110,y,'H5C6','l'),m1=g.at(215,y,'N'),m2=g.at(320,y,'N'),w=g.at(430,y,'OH2','f',lg);g.b(a,m1);g.b(m1,m2,2);const m=g.b(m2,w);g.ch('+',456,y-28,lg);
  g.ar(g.lp(m1,-90,26,nu),[268,y-10],14);g.ar([m.x,m.y+8],[430,y+24],-10);}},
 {end:1,h:'Product: benzenediazonium ion',H:100,cap:'It stays in solution as the chloride, C6H5N2^+ Cl^−.',d(g){const a=g.at(250,50,'H5C6','l'),n=g.at(350,50,'N'),n2=g.at(450,50,'N');g.b(a,n);tri(g,n,n2);g.ch('+',374,24,lg);g.text('Cl^−',570,62,30,ink,'middle');}},
],'Amine N attacks NO^+; after proton transfers, water leaves and N≡N^+ forms.',['Keep it cold (273–278 K). Warmer, the benzenediazonium ion reacts with water to give phenol and N2 (NCERT).','Aliphatic diazonium ions lose N2 at once and leave a carbocation, so primary aliphatic amines give mixtures (mainly alcohols, also alkenes), not a stable salt. The aryl ion lasts longer in the cold, which is usually explained by the ring electrons overlapping with N≡N^+.']);

figure('29_carbylamine','Carbylamine reaction','Example: CH3NH2 + CHCl3 + alcoholic KOH, heat',[
 {h:'Step 1: dichlorocarbene forms (summarised)',H:190,cap:'Same two steps as in the Reimer–Tiemann card: OH^− removes H^+ from CHCl3 to give CCl3^−, then Cl^− leaves. The carbene :CCl2 has only 6 electrons on C, so it is an electrophile.',down:['',''],d(g){
  const y=70,a=g.at(130,y,'Cl3C','l'),h=g.at(215,y,'H');g.b(a,h);g.text('+',270,y+12,33,ink,'middle');g.text('OH^−',345,y+12,33,nu,'middle');g.rx(400,y,460,y);
  const c=g.at(540,y,'Cl2C','l');g.lp(c,-90,26);g.text('+ H2O + Cl^−',540,150,30,ink,'middle');}},
 {h:'Step 2: the amine N attacks :CCl2',H:235,cap:'The N lone pair bonds to the carbene carbon. The carbene’s own lone pair stays on C, so N becomes + and C becomes −.',down:['',''],d(g){
  const n=g.at(230,100,'N','f',nu);g.b(g.at(130,100,'H3C','l'),n);g.b(n,g.at(230,25,'H'));g.b(n,g.at(230,175,'H'));
  const c=g.at(420,150,'C','f',lg);g.b(c,g.at(360,205,'Cl','f',lg));g.b(c,g.at(480,205,'Cl','f',lg));g.lp(c,-60,26,lg);g.ar(g.lp(n,0,26,nu),[398,140],10);}},
 {h:'Step 3: proton transfer (summarised)',H:275,cap:'One H^+ moves from N to C in quick steps, so no curved arrows are drawn.',down:['',''],d(g){
  const y=65,a=g.at(90,y,'H3C','l'),n=g.at(190,y,'NH2','f',nu),c=g.at(300,y,'CCl2');g.b(a,n);g.b(n,c);g.ch('+',216,y-26,nu);g.ch('−',276,y-22,nu);g.lp(c,-90,26);
  g.rx(300,105,300,150);g.text('H^+ moves from N to C',320,132,24,ink);
  const y2=215,b=g.at(90,y2,'H3C','l'),m=g.at(190,y2,'NH'),k=g.at(300,y2,'CHCl2');g.b(b,m);g.b(m,k);}},
 {h:'Step 4: base removes HCl',H:250,cap:'OH^− takes the N–H proton. The N–H pair forms C=N, and Cl^− leaves from carbon.',down:['','H2O, Cl^− are made'],d(g){
  const y=130,h3=g.at(110,y,'H3C','l'),n=g.at(200,y,'N'),c=g.at(320,y,'CH');g.b(h3,n);const mn=g.b(n,c);const hu=g.at(200,50,'H'),mh=g.b(n,hu);const cl=g.at(320,30,'Cl','f',lg),mc=g.b(c,cl);g.b(c,g.at(320,212,'Cl','f',lg));
  const[,p]=HOm(g,60,50);g.ar(p,[182,44],10);g.ar([mh.x+8,mh.y],[mn.x,mn.y-8],-12);g.ar([mc.x+9,mc.y],[342,40],-12);}},
 {h:'Step 5: second loss of HCl (summarised)',H:150,cap:'The same base removes H^+ from C, and Cl^− leaves from the same carbon. The N lone pair joins C to form the triple bond.',down:['',''],d(g){
  const y=100,a=g.at(80,y,'H3C','l'),n=g.at(160,y,'N'),c=g.at(240,y,'CH');g.b(a,n);g.b(n,c,2);g.b(c,g.at(310,45,'Cl','f',lg));
  g.rx(345,y,405,y);g.text('+ OH^−',375,y-18,24,ink,'middle');g.text('− H2O, − Cl^−',375,y+34,24,ink,'middle');
  const a2=g.at(470,y,'H3C','l'),n2=g.at(550,y,'N'),c2=g.at(640,y,'C');g.b(a2,n2);tri(g,n2,c2);g.ch('+',574,y-26,lg);g.ch('−',640,y-30,nu);g.lp(c2,0,26,nu);}},
 {end:1,h:'Product: methyl isocyanide (CH3–N≡C)',H:105,cap:'N is bonded to CH3 (an isocyanide, not a nitrile). It has a very unpleasant smell.',d(g){
  const a=g.at(250,60,'H3C','l'),n=g.at(340,60,'N'),c=g.at(440,60,'C');g.b(a,n);tri(g,n,c);g.ch('+',364,34,lg);g.ch('−',440,30,nu);g.lp(c,0,26,nu);}},
],'Only a 1° amine has the two N–H needed to lose two HCl.',['Only primary amines (aliphatic or aromatic) give it. Two H atoms on N are needed for the two losses of HCl, so 2° and 3° amines do not react.','The product is an isocyanide R–N≡C (N bonded to R, C with a lone pair), not a nitrile R–C≡N. Its smell makes this a simple test for 1° amines.']);

figure('30_hvz','Hell–Volhard–Zelinsky reaction','Example: CH3COOH + Br2 / red P, then H2O',[
 {h:'Step 1: the acid becomes an acyl bromide (summarised)',H:160,cap:'Red P and Br2 make PBr3, which swaps OH for Br: 3 R–COOH + PBr3 → 3 R–COBr + H3PO3.',down:['',''],d(g){
  const y=118,a=g.at(85,y,'H3C','l'),c=g.at(175,y,'C');g.b(a,c);g.b(c,g.at(175,48,'O'),2);g.b(c,g.at(260,y,'OH'));
  g.rx(305,y,365,y);g.text('PBr3',335,y-18,24,mute,'middle');
  const a2=g.at(430,y,'H3C','l'),c2=g.at(520,y,'C');g.b(a2,c2);g.b(c2,g.at(520,48,'O'),2);g.b(c2,g.at(605,y,'Br','f',lg));}},
 {h:'Step 2: the acyl bromide forms its enol (summarised)',H:160,cap:'HBr catalyses this: H^+ adds to the C=O oxygen, then Br^− takes H^+ from the α-carbon. The equilibrium lies far to the left, but the small amount of enol reacts on.',down:['',''],d(g){
  const y=118,a=g.at(85,y,'H3C','l'),c=g.at(175,y,'C');g.b(a,c);g.b(c,g.at(175,48,'O'),2);g.b(c,g.at(262,y,'Br','f',lg));
  g.rx(310,y,370,y);g.text('HBr',340,y-18,24,mute,'middle');
  const e=g.at(445,y,'H2C','l'),c2=g.at(540,y,'C');g.b(e,c2,2);g.b(c2,g.at(540,48,'OH'));g.b(c2,g.at(625,y,'Br','f',lg));}},
 {h:'Step 3: the enol attacks Br2',H:225,cap:'The enol C=C attacks Br of Br–Br, the Br–Br bond pair leaves as Br^−, and an OH lone pair pushes in to make C=O^+–H.',down:['','Br^− is made'],d(g){
  const bb=g.at(70,165,'Br','f',lg),ba=g.at(170,165,'Br','f',lg),mb=g.b(bb,ba,1,lg);
  const t=g.at(300,80,'C'),bot=g.at(300,165,'CH2');const mt=g.b(t,bot,2);g.b(t,g.at(300,22,'Br','f',lg));const oh=g.at(400,80,'OH','f',nu);const mo=g.b(t,oh);
  g.ar(g.lp(oh,-90,26,nu),[mo.x,mo.y-6],-14);g.ar([mt.x-9,mt.y],[198,152],14);g.ar([mb.x,mb.y-8],[70,143],-12);}},
 {h:'Step 4: H^+ is lost',H:225,cap:'Br^− takes H^+ from the O–H. The O–H bond pair becomes a lone pair, and the C=O is neutral again: BrCH2–COBr.',down:['','HBr is made'],d(g){
  const y=130,a=g.at(110,y,'BrH2C','l'),c=g.at(230,y,'C');g.b(a,c);g.b(c,g.at(340,y,'Br','f',lg));const o=g.at(230,55,'O');g.b(c,o,2);const m=g.b(o,g.at(310,55,'H'));g.ch('+',206,28,lg);
  const b=g.at(440,55,'Br','f',nu);g.ch('−',466,28,nu);g.ar(g.lp(b,180,26,nu),[292,46],-14);g.ar([m.x,m.y-8],[240,30],10);}},
 {h:'Step 5: hydrolysis (summarised)',H:160,cap:'Water adds to C=O and Br^− leaves, as in the hydrolysis of any acyl halide.',down:['',''],d(g){
  const y=118,a=g.at(125,y,'BrH2C','l'),c=g.at(205,y,'C');g.b(a,c);g.b(c,g.at(205,48,'O'),2);g.b(c,g.at(283,y,'Br','f',lg));
  g.rx(330,y,375,y);g.text('H2O',352,y-18,24,mute,'middle');g.text('− HBr',352,y+34,24,mute,'middle');
  const a2=g.at(480,y,'BrH2C','l'),c2=g.at(560,y,'C');g.b(a2,c2);g.b(c2,g.at(560,48,'O'),2);g.b(c2,g.at(640,y,'OH'));}},
 {end:1,h:'Product: 2-bromoethanoic acid',H:150,cap:'Br is on the α-carbon.',d(g){
  const a=g.at(260,100,'BrH2C','l'),c=g.at(350,100,'C');g.b(a,c);g.b(c,g.at(350,30,'O'),2);g.b(c,g.at(440,100,'OH'));}},
],'Acyl bromide → enol → α-bromination → hydrolysis: Br ends up on the α-carbon.',['An α-H is needed, because the enol cannot form without one. So methanoic acid, benzoic acid and 2,2-dimethylpropanoic acid do not react.','The acid itself enolises very slowly; the acyl bromide does so much faster. Only a little PBr3 is needed, because the α-bromo acyl bromide swaps its Br for OH with fresh acid (R–COOH + BrCH2COBr → BrCH2COOH + R–COBr) and the cycle continues.']);
