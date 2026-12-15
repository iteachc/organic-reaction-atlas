const {C,figure,cards}=require('./lib.cjs');const{nu,lg,ink,mute}=C;
const HOm=(g,x,y,deg=0)=>{const O=g.at(x,y,'HO','l',nu);g.ch('−',x+(deg===0?8:0),y-30,nu);return[O,g.lp(O,deg,26,nu)];};

figure('1_sn2','S_N2: backside attack','Example: 2-bromooctane + OH^− (aqueous NaOH)',[
 {h:'One step, no intermediate',H:225,cap:'OH^− attacks carbon from the side opposite Br. The C–O bond forms while the C–Br bond breaks.',down:['',''],d(g){
  const c=g.at(350,115),br=g.at(480,115,'Br','f',lg);g.b(c,g.at(318,38,'C6H13'));g.b(c,g.at(278,170,'H3C','l'),'h');g.b(c,g.at(345,200,'H'),'w');const m=g.b(c,br);
  const[,p]=HOm(g,170,115);g.ar(p,[334,110],18);g.ar([m.x,m.y-6],[480,92],18);}},
 {h:'Transition state (cannot be isolated)',H:235,cap:'The three other groups lie in one plane. C is partly bonded to both O and Br.',down:['','− Br^−'],d(g){
  const c=g.at(350,120),o=g.at(225,120,'HO','l',nu),br=g.at(475,120,'Br','f',lg);g.b(o,c,'d',nu);g.b(c,br,'d',lg);
  g.b(c,g.at(350,38,'C6H13'));g.b(c,g.at(318,200,'H3C','l'),'h');g.b(c,g.at(382,205,'H'),'w');
  g.text('δ−',212,86,26,nu);g.text('δ−',468,86,26,lg);
  for(const[x,s]of[[150,1],[545,-1]])g.o.push(`<path d="M${x+14*s} 12 H${x} V225 H${x+14*s}" fill="none" stroke="${ink}" stroke-width="3"/>`);g.text('‡',556,34,32);g.text('−',556,68,28);}},
 {end:1,h:'Product: octan-2-ol, inverted',H:225,cap:'The groups flip like an umbrella in the wind: inversion of configuration.',d(g){
  const c=g.at(370,115);g.b(g.at(245,115,'HO','l',nu),c,1);g.b(c,g.at(402,38,'C6H13'));g.b(c,g.at(442,170,'CH3'),'h');g.b(c,g.at(375,200,'H'),'w');}},
],'Rate = k[R–X][OH^−].  CH3X > 1° > 2° > 3°',['(CH3)3C–CH2Br is 1° but reacts very slowly: the bulky group next door blocks the backside.', 'In water or alcohol: I^− > Br^− > Cl^− > F^− as nucleophile. In polar aprotic solvents such as DMSO or DMF the trend can reverse because small halide ions are less strongly solvated.']);

figure('2_sn1','S_N1: carbocation first','Example: 2-bromo-2-methylpropane + H2O (aqueous solvolysis)',[
 {h:'Step 1 (slow): C–Br breaks',H:225,cap:'Br leaves with the bond pair. This step alone sets the rate.',down:['slow','− Br^−'],d(g){
  const c=g.at(340,118,'C'),br=g.at(460,118,'Br','f',lg);g.b(c,g.at(340,32,'CH3'));g.b(c,g.at(340,204,'CH3'));g.b(c,g.at(230,118,'H3C','l'));const m=g.b(c,br);g.ar([m.x,m.y-6],[460,94],18);}},
 {h:'Step 2 (fast): H2O attacks the carbocation',H:200,cap:'The planar (sp^2) carbocation can be attacked from either face. The water oxygen gains a bond and becomes positively charged.',down:['fast',''],d(g){
  const c=g.at(390,112,'C');g.b(c,g.at(390,28,'CH3'));g.b(c,g.at(318,160,'H3C','l'));g.b(c,g.at(462,160,'CH3'));g.ch('+',418,92,lg);
  const w=g.at(180,72,'H2O','l',nu);const p=g.lp(w,0,28,nu);g.ar(p,[368,102],16);}},
 {h:'Step 3: water removes a proton',H:230,cap:'The O–H bond pair returns to oxygen. Neutral alcohol and hydronium form.',down:['','H3O^+ forms'],d(g){
  const c=g.at(290,140,'C'),o=g.at(405,140,'O','f',nu),h=g.at(492,140,'H');g.b(c,o,1,nu);g.b(o,g.at(405,225,'H'),1,nu);const m=g.b(o,h,1,nu);g.ch('+',409,105,nu);
  g.b(c,g.at(290,49,'CH3'));g.b(c,g.at(290,220,'CH3'));g.b(c,g.at(180,140,'H3C','l'));
  const w=g.at(598,78,'OH2','f',nu);const p=g.lp(w,155,30,nu);g.ar(p,[507,124],-17);g.ar([m.x,m.y+6],[427,150],-15);}},
 {end:1,h:'Product: 2-methylpropan-2-ol',H:225,d(g){const c=g.at(370,118,'C');g.b(g.at(250,118,'HO','l',nu),c);g.b(c,g.at(370,32,'CH3'));g.b(c,g.at(370,204,'CH3'));g.b(c,g.at(480,118,'CH3'));}},
],'Rate = k[R–X].  3° > 2° > 1° > CH3X',['A carbocation can rearrange: H or CH3 shifts from the next carbon if that gives a more stable one.', 'Racemisation is often not complete: the leaving X^− shields its own side for a moment, so there is slightly more inversion.', 'A strong base with a 3° halide gives mostly alkene (E\u200b2), so S_N1 is best with a weak nucleophile such as water.']);

const rows=[['Key steps',['One'],['Two; proton loss','if needed']],['Rate',['k[R–X][Nu^−]'],['k[R–X]']],['In between',['transition state','only'],['carbocation','(intermediate)']],
 ['Best substrate',['CH3X > 1° > 2° > 3°','(less crowding)'],['3° > 2° > 1° > CH3X','(stabler carbocation)']],
 ['Also fast',['unhindered allylic','and benzylic'],['allylic and benzylic']],['At a chiral C',['inversion'],['both faces can react','(often some inversion bias)']],
 ['Nucleophile',['strong one helps'],['strength does not','change the rate']],['Solvent',['polar aprotic','(acetone, DMSO)'],['polar protic','(water, alcohol)']]];
const table=(rows,names)=>({rows,names,H:rows.reduce((a,r)=>a+46+33*Math.max(r[1].length,r[2].length),0)-14,d(g){let y=8;rows.forEach(([h,a,b],i)=>{if(i)g.ln(40,y-6,680,y-6,C.rule,2);g.text(h,360,y+20,23,mute,'middle',true);a.forEach((t,k)=>g.text(t,190,y+50+33*k,28,ink,'middle'));b.forEach((t,k)=>g.text(t,530,y+50+33*k,28,ink,'middle'));y+=46+33*Math.max(a.length,b.length);});}});
figure('3_sn1_vs_sn2','S_N2 or S_N1?','Same reaction, R–X → R–Nu, by two routes',[
 {H:265,d(g){[[40,'S_N2',nu],[380,'S_N1',lg]].forEach(([x,t,col],i)=>{g.text(t,x+150,28,34,col,'middle',true);g.ln(x+12,235,x+12,50);g.ln(x+12,235,x+300,235);g.text('energy',x+22,62,22,mute);g.text('progress',x+300,260,22,mute,'end');
   g.o.push(`<path d="${i?`M${x+25} 190 C${x+75} 190 ${x+75} 85 ${x+110} 85 C${x+140} 85 ${x+135} 145 ${x+160} 145 C${x+182} 145 ${x+180} 115 ${x+203} 115 C${x+240} 115 ${x+230} 215 ${x+290} 215`:`M${x+25} 190 C${x+100} 190 ${x+100} 85 ${x+150} 85 C${x+205} 85 ${x+200} 215 ${x+290} 215`}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`);
   if(i){g.text('R^+',x+160,180,27,ink,'middle');}else g.text('‡',x+150,76,28,ink,'middle');});}},
 table(rows,['S_N2','S_N1']),
],'With secondary halides, check the nucleophile and solvent. A strong base can favour elimination.');

figure('4_e2','E\u200b2: H and X leave together','Example: 2-bromopentane + alcoholic KOH, heat',[
 {h:'One step: three arrows at once',H:250,cap:'The base takes a β-H. Its bond pair becomes the C=C as Br leaves. H–C–C–Br is anti-periplanar, with a dihedral angle of 180°.',down:['heat','− H2O, − Br^−'],d(g){
  const b=g.at(310,135),a=g.at(430,135),h=g.at(295,50,'H'),br=g.at(445,222,'Br','f',lg);const bh=g.b(b,h),ab=g.b(b,a);g.b(b,g.at(232,190,'H3CCH2','l'),'w');g.b(b,g.at(222,128,'H'),'h');
  const m=g.b(a,br);g.b(a,g.at(510,172,'H'),'w');g.b(a,g.at(508,102,'CH3'),'h');g.text('β',318,168,25,mute);g.text('α',412,122,25,mute);
  const[,p]=HOm(g,150,50);g.ar(p,[276,48],14);g.ar([bh.x+6,bh.y],[ab.x,ab.y-8],16);g.ar([m.x-6,m.y],[416,220],-12);}},
 {end:1,h:'Product: trans-pent-2-ene (major)',H:195,cap:'Zaitsev: the alkene with more alkyl groups on C=C is the major product.',d(g){
  const a=g.at(310,100),b=g.at(410,100);g.b(a,b,2);g.b(a,g.at(250,42,'H3CCH2','l'));g.b(a,g.at(250,158,'H'));g.b(b,g.at(470,42,'H'));g.b(b,g.at(470,158,'CH3'));}},
],'Alcoholic KOH: OH^− and C2H5O^− act as the base. Rate = k[R–X][base]',['A bulky base such as (CH3)3CO^− takes the easier-to-reach H, so the less substituted alkene can be major (Hofmann product).', 'In a cyclohexane ring, H and X must both be axial, on opposite faces. This can overrule Zaitsev.']);

figure('5_dehydration','NCERT model: ethanol dehydration','Ethanol, conc. H2SO4, 443 K',[
 {h:'Step 1: O picks up H^+',H:170,cap:'OH^− is a poor leaving group. Protonation turns it into water, a good one.',down:['fast',''],d(g){
  const a=g.at(170,120,'CH3'),b=g.at(290,120,'CH2'),o=g.at(415,120,'O'),h=g.at(495,120,'H');g.b(a,b);g.b(b,o);g.b(o,h);const p=g.lp(o,-90,25);g.at(520,40,'H^+','f',nu);g.ar(p,[500,38],18);}},
 {h:'Step 2 (slow): water leaves',H:140,cap:'In the textbook model, the C–O bond pair goes with oxygen, leaving a carbocation.',down:['slow','− H2O'],d(g){
  const a=g.at(190,90,'CH3'),b=g.at(310,90,'CH2'),o=g.at(450,90,'OH2','f',lg);g.b(a,b);const m=g.b(b,o);g.ch('+',456,58,lg);g.ar([m.x,m.y-6],[436,68],20);}},
 {h:'Step 3 (fast): a β-H is lost',H:180,cap:'Water takes H^+. The C–H bond pair becomes the C=C.',down:['fast','− H3O^+'],d(g){
  const h=g.at(300,42,'H'),b=g.at(300,130,'CH2'),a=g.at(430,130,'CH2');g.ch('+',436,98,lg);const bh=g.b(b,h),ab=g.b(b,a);const w=g.at(160,42,'H2O','l',nu);const p=g.lp(w,0,26,nu);g.ar(p,[280,40],13);g.ar([bh.x+6,bh.y],[ab.x,ab.y-8],14);}},
 {end:1,h:'Product: ethene (acid is given back)',H:90,d(g){g.b(g.at(290,45,'CH2'),g.at(400,45,'CH2'),2);}},
],'Ease of acid dehydration generally follows 3° > 2° > 1°.',['The free ethyl cation is part of NCERT’s model. Primary alcohols are usually explained by concerted loss of water and β-H. Secondary and tertiary examples can proceed by E\u200b1 through a carbocation.', 'Watch for rearrangement: 3,3-dimethylbutan-2-ol gives mainly 2,3-dimethylbut-2-ene, after a CH3 shift.', 'At 413 K ethanol gives ethoxyethane instead (S_N2).']);

figure('6_aldol','Aldol condensation','Example: ethanal, dilute NaOH, then heat',[
 {h:'Step 1: OH^− takes an α-H',H:225,cap:'The α-H is acidic: the negative charge left on C is shared with O (enolate ion).',down:['','− H2O'],d(g){
  const h=g.at(280,50,'H'),a=g.at(280,140,'CH2'),c=g.at(405,140,'C'),o=g.at(405,50,'O');g.b(c,o,2);g.b(c,g.at(495,140,'H'));const ah=g.b(a,h);g.b(a,c);g.text('α',250,150,25,mute,'end');
  const[,p]=HOm(g,140,50);g.ar(p,[260,48],13);g.ar([ah.x+6,ah.y],[298,116],14);}},
 {h:'Step 2: the enolate attacks another C=O',H:215,cap:'The C-centred resonance form shows the bond from the donor’s α-C to the acceptor’s carbonyl carbon.',down:['',''],d(g){
  const l=g.at(135,130,'OHC','l',nu),a=g.at(225,130,'CH2','f',nu);g.b(l,a,1,nu);g.ch('−',200,92,nu);const p=g.lp(a,-90,26,nu);const c=g.at(430,130,'C'),o=g.at(430,42,'O'),m=g.b(c,o,2);g.b(c,g.at(525,130,'CH3'));g.b(c,g.at(430,200,'H'));g.ar(p,[412,112],22);g.ar([m.x+9,m.y],[452,44],-16);}},
 {h:'Step 3: O^− takes H from water',H:175,cap:'OH^− is given back, so it is a catalyst.',down:['','− OH^−'],d(g){
  const l=g.at(120,135,'OHC','l',nu),a=g.at(205,135,'CH2','f',nu),c=g.at(330,135,'CH'),o=g.at(330,50,'O');g.b(l,a,1,nu);g.b(a,c);g.b(c,o);g.b(c,g.at(450,135,'CH3'));g.ch('−',316,16);const p=g.lp(o,0,26);const h=g.at(450,50,'H'),w=g.at(530,50,'OH'),m=g.b(h,w);g.ar(p,[430,48],13);g.ar([m.x,m.y-5],[526,26],14);}},
 {h:'Aldol: 3-hydroxybutanal. Step 4: heat',H:190,cap:'On heating, OH^− takes another α-H from the same carbon.',down:['heat','− H2O'],d(g){
  const l=g.at(195,145,'OHC','l',nu),a=g.at(280,145,'CH','f',nu),c=g.at(400,145,'CH'),h=g.at(280,55,'H');g.b(l,a,1,nu);g.b(a,c);g.b(c,g.at(400,55,'OH','f',lg));g.b(c,g.at(510,145,'CH3'));const m=g.b(a,h);const[,p]=HOm(g,140,55);g.ar(p,[260,53],13);g.ar([m.x+6,m.y],[298,121],14);}},
 {h:'Step 5: OH^− leaves, C=C forms',H:185,cap:'The new C=C is conjugated with C=O, which is why water is lost easily.',down:['','− OH^−'],d(g){
  const l=g.at(175,140,'OHC','l',nu),a=g.at(260,140,'CH','f',nu),c=g.at(390,140,'CH'),o=g.at(390,50,'OH','f',lg);g.b(l,a,1,nu);const ac=g.b(a,c);g.b(c,g.at(500,140,'CH3'));const m=g.b(c,o);g.ch('−',235,102,nu);const p=g.lp(a,-90,26,nu);g.ar(p,[ac.x+4,ac.y-8],16);g.ar([m.x-6,m.y],[366,52],16);}},
 {end:1,h:'Product: but-2-enal',H:90,d(g){const l=g.at(215,45,'OHC','l',nu),a=g.at(290,45,'CH','f',nu),c=g.at(400,45,'CH');g.b(l,a,1,nu);g.b(a,c,2);g.b(c,g.at(500,45,'CH3'));}},
],'The donor needs an α-H for addition and another at that same carbon for the shown dehydration.',['OH^− is a poor leaving group. It can leave in step 5 because the carbanion pushes it out (called E\u200b1cB).', 'If one molecule has two C=O groups, it can attack itself. 5- and 6-membered rings form best.']);

figure('7_cannizzaro','Cannizzaro reaction','Example: benzaldehyde, hot conc. NaOH (no α-H)',[
 {h:'Step 1: OH^− adds to C=O',H:215,cap:'With no α-H to take, OH^− attacks the carbonyl carbon.',down:['',''],d(g){
  const c=g.at(360,128,'C'),o=g.at(360,40,'O'),m=g.b(c,o,2);g.b(c,g.at(455,128,'C6H5'));g.b(c,g.at(360,200,'H'));const[,p]=HOm(g,180,128);g.ar(p,[338,124],16);g.ar([m.x+9,m.y],[382,42],-16);}},
 {h:'Step 2 (slow): hydride (H^−) shifts',H:245,cap:'As C=O re-forms, the C–H bond transfers hydride directly to the second aldehyde carbonyl.',down:['slow',''],d(g){
  const c=g.at(220,145,'C'),o=g.at(220,55,'O'),h=g.at(305,145,'H','f',lg);g.b(g.at(130,145,'HO','l',nu),c);g.b(c,g.at(220,225,'C6H5'));const co=g.b(c,o),ch=g.b(c,h);g.ch('−',232,20);const p=g.lp(o,180,26);g.ar(p,[co.x-7,co.y+4],-20);
  const d=g.at(470,145,'C'),q=g.at(470,55,'O'),m=g.b(d,q,2);g.b(d,g.at(560,145,'C6H5'));g.b(d,g.at(470,225,'H'));g.ar([ch.x,ch.y-6],[450,132],26);g.ar([m.x+9,m.y],[492,57],-16);}},
 {h:'Step 3 (fast): H^+ transfer',H:170,cap:'The acid gives H^+ to the stronger base, the alkoxide.',down:['fast',''],d(g){
  const r=g.at(125,125,'H5C6','l'),c=g.at(205,125,'C'),o=g.at(205,42,'O'),e=g.at(285,125,'O'),h=g.at(355,125,'H');g.b(r,c);g.b(c,o,2);g.b(c,e);const m=g.b(e,h);
  const a=g.at(465,125,'O'),k=g.at(535,125,'CH2','f',lg);g.b(a,k);const z=g.at(620,125,'R');g.b(k,z);g.ch('−',468,90);const p=g.lp(a,180,26);g.ar(p,[376,118],-16);g.ar([m.x,m.y-5],[292,101],-14);g.text('R = C6H5',640,62,26,mute,'end');}},
 {end:1,h:'Products: one oxidised, one reduced',H:125,d(g){g.text('C6H5COO^−',190,52,34,ink,'middle');g.text('benzoate (oxidised)',190,98,26,mute,'middle');g.text('+',360,52,34,ink,'middle');g.text('C6H5CH2OH',525,52,34,ink,'middle');g.text('benzyl alcohol (reduced)',525,98,26,mute,'middle');}},
],'The hydrogen transferred to carbon comes from the donor aldehyde.',['A solvent isotope label can exchange at the alcohol’s O–H; the hydride-transfer step supplies H at carbon.', 'Crossed Cannizzaro with HCHO: Formaldehyde usually serves as the hydride donor and gives formate. The other aldehyde gives the alcohol.']);

figure('8_reimer_tiemann','Reimer–Tiemann reaction','Phenol + CHCl3 + aqueous NaOH, then H3O^+',[
 {h:'Step 1: OH^− takes H from CHCl3',H:120,cap:'Three Cl atoms make this H acidic.',down:['','− H2O'],d(g){
  const c=g.at(270,75,'Cl3C','l'),h=g.at(360,75,'H'),m=g.b(c,h);const o=g.at(490,75,'OH','f',nu);g.ch('−',494,42,nu);const p=g.lp(o,180,26,nu);g.ar(p,[380,70],-14);g.ar([m.x,m.y-5],[272,50],-14);}},
 {h:'Step 2: Cl^− leaves, giving :CCl2',H:130,cap:'Dichlorocarbene has only 6 electrons on C, so it is the electrophile.',down:['','− Cl^−'],d(g){
  const c=g.at(310,80,'Cl2C','l'),l=g.at(420,80,'Cl','f',lg),m=g.b(c,l);g.ch('−',332,44);g.lp(c,-90,26);g.ar([m.x,m.y-6],[420,56],16);}},
 {h:'Step 3: phenoxide attacks :CCl2',H:265,cap:'O^− pushes electrons into the ring; the ortho carbon attacks. (NaOH has already turned phenol into phenoxide.)',down:['',''],d(g){
  const V=g.ring(260,195,[0,2,4]),o=g.at(260,60,'O'),m=g.b(V[0],o);g.ch('−',272,26);const p=g.lp(o,180,26);g.ar(p,[m.x-7,m.y+4],-18);
  const c=g.at(450,120,'CCl2','f',nu);g.lp(c,-90,26,nu);g.ar([287,150],[428,118],22);}},
 {h:'Step 4: proton transfer restores aromaticity',H:265,cap:'The arrows summarise proton transfer from the ring carbon to the dichloromethyl group. Solvent can mediate proton transfer.',down:['',''],d(g){
  const V=g.ring(260,195,[2,4]),o=g.at(260,55,'O'),m=g.b(V[0],o,2);const h=g.at(362,118,'H'),c=g.at(415,195,'CCl2','f',nu);const ch=g.b(V[1],h);g.b(V[1],c);g.ch('−',442,160,nu);const p=g.lp(c,-90,26,nu);g.ar(p,[384,116],-14);g.ar([ch.x-3,ch.y-6],[288,150],-16);g.ar([m.x+9,m.y],[282,57],-16);}},
 {h:'Step 5: OH^− replaces both Cl',H:235,cap:'Each Cl is swapped for OH. Two OH on one carbon is a gem-diol, which is unstable.',down:['',''],d(g){
  let V=g.ring(125,160,[0,2,4],50);g.b(V[0],g.at(125,48,'O'));g.ch('−',152,30);g.b(V[1],g.at(215,105,'CHCl2','f',nu));
  g.rx(330,160,420,160);g.text('2 OH^−',375,146,26,ink,'middle');g.text('− 2Cl^−',375,195,24,ink,'middle');
  V=g.ring(480,160,[0,2,4],50);g.b(V[0],g.at(480,48,'O'));g.ch('−',507,30);g.b(V[1],g.at(565,105,'CH(OH)2','f',nu));}},
 {h:'Step 6: net loss of water',H:250,cap:'The circled OH and H leave together as H2O, and C=O forms. So the aldehyde O comes from OH^−, not from CHCl3. (In base, one O–H first loses H^+, then OH^− leaves.)',down:['H3O^+',''],d(g){
  let V=g.ring(115,170,[0,2,4],48);g.b(V[0],g.at(115,52,'O'));g.ch('−',141,34);
  const c=g.at(222,110,'C');g.b(V[1],c);g.b(c,g.at(222,28,'OH','f',nu));g.b(c,g.at(312,110,'OH','f',nu));g.b(c,g.at(222,192,'H'));
  const ring=(x,y,rx,ry)=>g.o.push(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.ar}" stroke-width="3" stroke-dasharray="7 6"/>`);
  ring(236,28,40,26);ring(339,110,13,22);
  g.rx(380,115,450,115);g.text('− H2O',415,99,26,ink,'middle');
  V=g.ring(530,170,[0,2,4],48);g.b(V[0],g.at(530,52,'O'));g.ch('−',556,34);g.b(V[1],g.at(625,110,'CHO','f',nu));}},
 {end:1,h:'Product: salicylaldehyde (ortho, major)',H:220,d(g){const V=g.ring(340,150,[0,2,4],50);g.b(V[0],g.at(340,38,'OH'));g.b(V[1],g.at(430,95,'CHO','f',nu));}},
],'The electrophile is neutral dichlorocarbene, :CCl2.');

figure('9_e1','E​1: carbocation, then alkene','Example: 2-bromo-2-methylbutane, warm ethanol (weak base)',[
 {h:'Step 1 (slow): C–Br breaks',H:215,cap:'Same first step as S_N1.',down:['slow','− Br^−'],d(g){
  const a=g.at(330,130,'C'),b=g.at(210,130,'CH2'),br=g.at(330,40,'Br','f',lg);g.b(b,a);g.b(g.at(115,130,'H3C','l'),b);g.b(a,g.at(440,130,'CH3'));g.b(a,g.at(330,208,'CH3'));const m=g.b(a,br);g.ar([m.x+6,m.y],[356,42],-14);}},
 {h:'Step 2 (fast): a β-H is lost',H:240,cap:'Ethanol takes H^+. The C–H bond pair becomes the C=C.',down:['fast','− C2H5OH2^+'],d(g){
  const a=g.at(430,145,'C'),b=g.at(310,145,'CH'),h=g.at(310,55,'H');const ab=g.b(b,a);g.b(g.at(205,145,'H3C','l'),b);g.b(a,g.at(530,145,'CH3'));g.b(a,g.at(430,225,'CH3'));g.ch('+',448,112,lg);const m=g.b(b,h);
  g.text('C2H5OH',60,67,33,nu);const p=g.lp({x:150,y:55},-90,26,nu);g.ar(p,[292,42],16);g.ar([m.x+6,m.y],[ab.x,ab.y-8],16);}},
 {end:1,h:'Major alkene: 2-methylbut-2-ene',H:185,cap:'Zaitsev: the more substituted alkene.',d(g){
  const a=g.at(310,95),b=g.at(410,95);g.b(a,b,2);g.b(a,g.at(250,38,'H3C','l'));g.b(a,g.at(250,152,'H'));g.b(b,g.at(470,38,'CH3'));g.b(b,g.at(470,152,'CH3'));}},
],'Rate = k[R–X].  3° > 2° > 1°',['S_N1 and E​1 share the same carbocation, so both products form. Here the ether from S_N1 forms too. Heating raises the share of alkene.','The carbocation can rearrange before it loses H.','H and X need not be anti, because X has already left.']);

figure('10_e1_vs_e2','E​2 or E​1?','Two pathways for β-elimination',[
 {H:34,d(g){g.text('E​2',190,36,34,nu,'middle',true);g.text('E​1',530,36,34,lg,'middle',true);}},
 table([['Steps',['One'],['Two']],['Rate',['k[R–X][base]'],['k[R–X]']],['In between',['transition state','only'],['carbocation','(can rearrange)']],['Base',['strong','(alc. KOH, C2H5O^−)'],['weak','(water, alcohol)']],
  ['Substrate',['3° > 2° > 1°'],['3° > 2° > 1°','(1° almost never)']],['Position of H and X',['anti-periplanar'],['no requirement']],['Main alkene',['Zaitsev; Hofmann','with a bulky base'],['Zaitsev']],['Competes with',['S_N2'],['S_N1']],['Typical case',['R–X + alc. KOH'],['2°, 3° alcohol','+ acid, heat']]],['E\u200b2','E\u200b1']),
],'A strong base favours E​2. E​1 requires a substrate that can form a carbocation.');

figure('11_br2_addition','Br2 + alkene: opposite sides','Example: cyclohexene + Br2 in CCl4',[
 {h:'Step 1: a bromonium ion forms',H:175,cap:'The π bond attacks one Br, the other leaves as Br^−. A lone pair on Br closes the ring at the same time, so there is no open carbocation.',down:['','− Br^− (stays nearby)'],d(g){
  const V=g.ring(220,105,[1]),x=g.at(390,105,'Br','f',nu),y=g.at(510,105,'Br','f',lg),m=g.b(x,y);const p=g.lp(x,-90,26,nu);g.ar([274,108],[366,112],-14);g.ar(p,[276,72],-18);g.ar([m.x,m.y-6],[508,82],14);}},
 {h:'Step 2: Br^− attacks from behind',H:215,cap:'Br^+ covers the front face. Br^− can only reach a carbon from the back, like S_N2.',down:['',''],d(g){
  const V=g.ring(250,100,[]),x=g.at(400,100,'Br','f',nu);g.b(V[1],x,'w',nu);const m=g.b(V[2],x,'w',nu);g.ch('+',410,66,nu);const y=g.at(400,200,'Br','f',lg);g.ch('−',432,182,lg);const p=g.lp(y,180,30,lg);g.ar(p,[299,138],18);g.ar([m.x+2,m.y+9],[396,128],-12);}},
 {end:1,h:'Product: trans-1,2-dibromocyclohexane',H:165,cap:'The two bromines are trans. Attack on either face of cyclohexene gives a racemic pair; one enantiomer is shown.',d(g){const V=g.ring(310,90,[]);g.b(V[1],g.at(430,40,'Br','f',nu),'w',nu);g.b(V[2],g.at(430,140,'Br','f',lg),'h',lg);}},
],'Bromonium ion → anti addition (opposite sides)',['trans-But-2-ene gives the meso dibromide; cis-but-2-ene gives a racemic mixture.','With bromine water, H2O opens the ring instead. OH goes to the more substituted carbon, Br to the other, still anti.','Same-side (syn) additions: H2/Ni, hydroboration, cold dilute KMnO4. These have no bromonium ion.']);

figure('12_neighbouring_br','Neighbouring bromine participation','Example: (2S,3R)-3-bromobutan-2-ol + HBr',[
 {h:'Step 1: the neighbouring Br attacks',H:255,cap:'H^+ has turned OH into OH2^+. Br on the next carbon pushes water out from the back. First inversion.',down:['','− H2O'],d(g){
  const b=g.at(310,135),a=g.at(430,135),x=g.at(295,48,'Br','f',nu),o=g.at(445,222,'OH2','f',lg);g.ch('+',470,196,lg);g.b(b,x,1,nu);g.b(b,a);g.b(b,g.at(232,190,'H3C','l'),'w');g.b(b,g.at(222,128,'H'),'h');const m=g.b(a,o);g.b(a,g.at(512,172,'H'),'w');g.b(a,g.at(508,102,'CH3'),'h');
  const p=g.lp(x,0,30,nu);g.ar(p,[424,118],20);g.ar([m.x-6,m.y],[418,218],-12);}},
 {h:'Step 2: Br^− opens the bromonium ion',H:250,cap:'Br^− must come from the side opposite the ring. Second inversion at the same carbon.',down:['',''],d(g){
  const b=g.at(310,125),a=g.at(430,125),x=g.at(370,38,'Br','f',nu);g.ch('+',402,20,nu);g.b(b,x,1,nu);const m=g.b(a,x,1,nu);g.b(b,a);g.b(b,g.at(240,185,'H3C','l'),'w');g.b(b,g.at(225,135,'H'),'h');g.b(a,g.at(500,185,'H'),'w');g.b(a,g.at(515,135,'CH3'),'h');
  const y=g.at(400,228,'Br','f',lg);g.ch('−',432,212,lg);const p=g.lp(y,-90,26,lg);g.ar(p,[426,144],-10);g.ar([m.x+8,m.y-2],[398,46],-14);}},
 {end:1,h:'Product: new Br where OH was',H:250,cap:'Two inversions = retention. Here the product is meso-2,3-dibromobutane.',d(g){
  const b=g.at(310,130),a=g.at(430,130);g.b(b,g.at(295,45,'Br','f',nu),1,nu);g.b(b,a);g.b(b,g.at(232,185,'H3C','l'),'w');g.b(b,g.at(222,123,'H'),'h');g.b(a,g.at(445,217,'Br','f',lg),1,lg);g.b(a,g.at(512,167,'H'),'w');g.b(a,g.at(508,97,'CH3'),'h');}},
],'Retention = two S_N2-type inversions, one after the other',['This is neighbouring group participation. Intramolecular attack can speed up substitution by holding the attacking group close to the reaction centre.','Other groups that do this: –S–R, –O^−, –COO^−, –I.','For the backside attack shown here, the participating Br must approach opposite the leaving group.']);

require('./cards4.cjs');

require('./cards2.cjs');

if(process.env.TEXT)require('fs').writeFileSync(process.env.TEXT,JSON.stringify(cards));
