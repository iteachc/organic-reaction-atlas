const {C,figure}=require('./lib.cjs');
const {nu,lg,ink,mute}=C;
const step=(h,cap,H,d,labels=[])=>({h,cap,H,d,down:labels});
const answer=(h,formula,cap)=>({h,cap,H:92,end:1,d(g){g.text(formula,360,56,31,ink,'middle',true)}});
const add=(id,title,ex,panels,key,extra)=>figure(id,title,ex,panels,key,[extra]);
const formula=(s,cap='')=>g=>{g.text(s,360,58,32,ink,'middle');if(cap)g.text(cap,360,114,25,mute,'middle')};
function carbonyl(g,ketone=false,protonated=false){
 const c=g.at(384,142,'C'),o=g.at(384,46,protonated?'OH':'O','f',lg),m=g.b(c,o,2);
 if(protonated)g.ch('+',359,24,lg);
 g.b(c,g.at(490,142,'CH3'));g.b(c,g.at(384,226,ketone?'CH3':'H'));
 g.ar([m.x+8,m.y],[407,64],-19);
 return c;
}
function addNu(g,n,ketone,protonated){
 const c=carbonyl(g,ketone,protonated);
 g.ar(g.lp(n,0,26,nu),[c.x-20,c.y-2],28);
}
// The same ethanal skeleton lets students track which end of each nitrogen reagent attacks.
const derivatives=[
 ['51_imine','Imine formation','methylamine','CH3','N-methylethanimine','CH3CH=NCH3','A primary amine gives a C=N bond.','A secondary amine lacks the final N–H after dehydration. With an available α-H it can give an enamine instead.'],
 ['52_hydrazone','Hydrazone formation','hydrazine','NH2','Ethanal hydrazone','CH3CH=NNH2','The N–N bond survives condensation.','Hydrazine has two reactive ends. A second carbonyl molecule can react at the remaining NH2 to give an azine.'],
 ['53_phenylhydrazone','Phenylhydrazone formation','phenylhydrazine','NHC6H5','Ethanal phenylhydrazone','CH3CH=NNHC6H5','The terminal NH2 supplies the imine nitrogen.','The other nitrogen is attached to the phenyl ring. Delocalisation into the ring reduces its nucleophilicity.'],
 ['54_dnph','The 2,4-DNPH test','2,4-dinitrophenylhydrazine','NHAr','2,4-Dinitrophenylhydrazone','CH3CH=NNHAr','Ar is the 2,4-dinitrophenyl group.','A coloured precipitate supports the presence of an aldehyde or ketone. Its colour alone cannot distinguish the two classes.'],
 ['55_semicarbazone','Semicarbazone formation','semicarbazide','NHCONH2','Ethanal semicarbazone','CH3CH=NNHCONH2','The terminal hydrazine nitrogen attacks.','Both N atoms bonded directly to the carbonyl carbon delocalise their lone pairs into C=O. The terminal NH2 has the available lone pair and attacks.']
];
for(const [id,title,reagent,r,name,product,key,extra] of derivatives){
 const label=r==='NHAr'?'Acidic medium':'Mild acid catalysis';
 add(id,title,'Ethanal + '+reagent+' • '+label,[
 step('The nitrogen lone pair attacks',(r==='NHCONH2'?'The terminal NH2 of H2N–NH– attacks ethanal. The amide NH2 stays attached to C=O.':'The free amino group attacks neutral ethanal.')+' The C=O π pair moves to oxygen.',r==='NHCONH2'?332:270,g=>{
 const n=g.at(219,142,'N','f',nu);g.b(n,g.at(219,58,'H'));g.b(n,g.at(219,225,'H'));
 if(['CH3','NH2'].includes(r))g.b(g.at(124,142,r==='CH3'?'H3C':'H2N','l'),n);
 else{
 const second=g.at(143,142,'N');g.b(second,n);g.b(second,g.at(143,64,'H'));
 if(r==='NHCONH2'){
 const co=g.at(143,216,'C');g.b(second,co);g.b(co,g.at(143,293,'O'),2);g.b(g.at(73,216,'H2N','l',ink,24),co);
 }else g.b(g.at(81,142,r==='NHAr'?'Ar':'C6H5','l',ink,23),second);
 }
 addNu(g,n,false,false);
 }),
 step('Proton transfers in solution','One N–H proton is removed and the alkoxide is protonated. The neutral addition product has OH and NH on the same carbon.',142,formula('CH3CH(O^−)–NH2^+–'+r,'Neutral product shown below')),
 step('Prepare the leaving group','Acid protonates OH. These proton transfers are summarised. Water can now leave.',146,formula('CH3CH(OH)–NH–'+r,'Protonate the OH group'),['H3O^+','']),
 step('Water leaves as C=N forms','The N lone pair forms the π bond as the C–O bond pair goes to oxygen.',266,g=>{
 const c=g.at(313,140,'C'),n=g.at(442,140,'N','f',nu),o=g.at(313,48,'OH2','f',lg);
 g.b(g.at(195,140,'H3C','l'),c);g.b(c,g.at(313,229,'H'));const co=g.b(c,o),cn=g.b(c,n);g.ch('+',290,25,lg);
 g.b(n,g.at(442,227,'H'));g.b(n,g.at(517,140,r,'f',ink,27));
 g.ar(g.lp(n,-90,26,nu),[cn.x,cn.y-8],-20);g.ar([co.x-6,co.y],[292,54],18);
 },['','− H2O']),
 step('Remove the last H on the imine N','Water takes H from the positively charged nitrogen. The N–H pair stays on N, regenerating the acid catalyst.',255,g=>{
 const n=g.at(345,142,'N','f',nu),c=g.at(228,142,'C'),h=g.at(345,54,'H'),w=g.at(501,54,'OH2');
 g.b(g.at(121,142,'H3C','l'),c);g.b(c,g.at(228,219,'H'));g.b(c,n,2);g.b(n,g.at(436,142,r,'f',ink,27));g.ch('+',316,110,nu);
 const m=g.b(n,h);g.ar(g.lp(w,180),[365,53],-21);g.ar([m.x+6,m.y],[358,122],13);
 },['','H3O^+ forms']),
 answer('Overall products',product+'  +  H2O',name+' forms. The original carbonyl oxygen leaves in the water shown here.')
 ],key,extra);
}
function splitWater(g,reverse=false){
 const c=g.at(330,134,'CH'),o=g.at(456,134,'O','f',nu),leaving=g.at(330,43,reverse?'O':'OH2','f',lg);
 g.b(g.at(206,134,'H3C','l'),c);const co=g.b(c,o),m=g.b(c,leaving);
 g.b(o,g.at(559,134,'CH3'));g.ch('+',reverse?330:302,reverse?14:28,lg,24);
 if(reverse){g.b(leaving,g.at(430,43,'CH3'));g.b(leaving,g.at(222,43,'H'))}
 g.ar(g.lp(o,90,25,nu),[co.x,co.y+8],20);g.ar([m.x-6,m.y],[308,55],19);
}
function oxoniumAttack(g,water){
 const c=g.at(350,124,'CH'),o=g.at(477,124,'O','f',lg),m=g.b(c,o,2);
 g.b(c,g.at(350,210,'CH3'));g.b(o,g.at(591,124,'CH3'));g.ch('+',500,101,lg);
 const a=g.at(185,124,water?'H2O':'O','l',nu);
 if(!water){g.b(g.at(88,124,'H3C','l'),a);g.b(a,g.at(185,212,'H'))}
 g.ar(g.lp(a,0),[330,122],30);g.ar([m.x,114],[469,102],22);
}
add('56_hemiacetal','Hemiacetal formation','Ethanal + methanol, acid catalyst',[
 step('Activate the carbonyl','A carbonyl oxygen lone pair takes H from hydronium. The O–H pair returns to water.',234,g=>{
 const c=g.at(245,148,'C'),o=g.at(245,53,'O'),h=g.at(397,53,'H'),w=g.at(520,53,'OH2');
 g.b(g.at(121,148,'H3C','l'),c);g.b(c,g.at(353,148,'H'));g.b(c,o,2);g.ch('+',544,27);const m=g.b(h,w);
 g.ar(g.lp(o,0),[377,51],22);g.ar([m.x,58],[512,75],-18);
 },['H3O^+','']),
 step('Methanol attacks','The methanol oxygen forms a C–O bond. The carbonyl π pair moves onto the protonated oxygen.',265,g=>{
 const o=g.at(193,142,'O','f',nu);g.b(g.at(97,142,'H3C','l'),o);g.b(o,g.at(193,224,'H'));addNu(g,o,false,true);
 }),
 step('Remove H from the incoming oxygen','Water removes H from the positively charged methoxy oxygen. Acid is regenerated.',230,g=>{
 const o=g.at(352,141,'O','f',nu),h=g.at(352,49,'H'),w=g.at(196,49,'H2O','l'),m=g.b(h,o);
 g.b(g.at(241,141,'H3C','l'),o);g.b(o,g.at(464,141,'CH(OH)CH3'));g.ch('+',376,115,nu);
 g.ar(g.lp(w,0),[332,47],19);g.ar([m.x-6,m.y],[331,135],-18);
 },['','H3O^+ forms']),
 answer('Hemiacetal','CH3CH(OH)OCH3','OH and OCH3 are both bonded to the former carbonyl carbon.')
 ],'A hemiacetal has OH and OR on the same carbon.','This addition is reversible. A simple open-chain hemiacetal is often present only in equilibrium.');
add('57_acetal','From hemiacetal to acetal','CH3CH(OH)OCH3 + methanol, acid catalyst',[
 step('Protonate the OH group','Protonation converts OH into a water leaving group. The methoxy group stays attached.',110,formula('CH3CH(OH)OCH3'),['H3O^+','']),
 step('Expel water','A lone pair on the methoxy oxygen helps water leave. The oxocarbenium ion is shown in one resonance form.',234,g=>splitWater(g),['','− H2O']),
 step('A second methanol attacks','The new C–O bond forms as the π pair returns to the original methoxy oxygen.',256,g=>oxoniumAttack(g,false)),
 step('Regenerate the acid','Water removes H from the incoming oxygen. This proton transfer is summarised.',102,formula('CH3CH(OCH3)–O^+(H)CH3'),['H2O','H3O^+ forms']),
 answer('Dimethyl acetal of ethanal','CH3CH(OCH3)2  +  H2O','Both methoxy groups are attached to the same carbon.')
 ],'Removing water favours acetal formation.','The acetal can protect an aldehyde during many reactions under basic conditions.');
add('58_acetal-hydrolysis','Acetal hydrolysis','CH3CH(OCH3)2 + H2O, acid catalyst',[
 step('Protonate one methoxy oxygen','Acid makes the first methoxy group a neutral methanol leaving group.',98,formula('CH3CH(OCH3)2'),['H3O^+','']),
 step('The first methanol leaves','The remaining oxygen donates a lone pair to form an oxocarbenium ion.',228,g=>splitWater(g,true),['','− CH3OH']),
 step('Water adds','Water attacks the carbon of the oxocarbenium ion. Its oxygen becomes the new OH after deprotonation.',255,g=>oxoniumAttack(g,true)),
 step('Convert the hemiacetal into a carbonyl','After proton transfers, the remaining methoxy oxygen is protonated. The OH lone pair forms C=O as methanol leaves.',235,g=>{
 const c=g.at(334,137,'CH'),o=g.at(450,137,'O','f',nu),x=g.at(334,45,'O');
 g.b(g.at(222,137,'H3C','l'),c);g.b(o,g.at(550,137,'H'));g.b(x,g.at(430,45,'CH3'));g.b(x,g.at(217,45,'H'));g.ch('+',334,15,ink,24);
 const m=g.b(c,x),v=g.b(c,o);g.ar(g.lp(o,90),[v.x,v.y+8],20);g.ar([m.x-6,m.y],[313,54],19);
 },['','− CH3OH']),
 step('Return H to water','Deprotonating the carbonyl oxygen regenerates the acid catalyst. Both methanol molecules are counted below.',100,formula('CH3CH=OH^+  +  H2O'),['','H3O^+ forms']),
 answer('Overall products','CH3CHO  +  2 CH3OH','The original aldehyde is recovered.')
 ],'Excess water favours hydrolysis.','Acetals usually survive aqueous base because unprotonated alkoxide is a poor leaving group.');
add('59_cyclic-ketal','Closing a cyclic ketal','Propanone + ethylene glycol, acid catalyst',[
 step('The first OH adds','One end of the diol attacks protonated propanone. Deprotonation gives the hemiketal.',269,g=>{
 const o=g.at(233,142,'O','f',nu);g.b(g.at(151,142,'HOCH2CH2','l',ink,23),o);g.b(o,g.at(233,225,'H'));addNu(g,o,true,true);
 },['','− H^+']),
 step('Turn the original carbonyl OH into water','The proton transfers are summarised. Protonation of the central OH and loss of water give the oxocarbenium ion below.',107,formula('(CH3)2C(OH)–O–CH2–CH2–OH'),['H^+','− H2O']),
 step('The second OH closes the ring','The tethered OH attacks the same carbon. The C=O π pair returns to the other oxygen.',328,g=>{
 const c=g.at(360,94,'C'),a=g.at(470,158,'O'),b=g.at(440,269,'CH2'),d=g.at(280,269,'H2C','l'),e=g.at(241,158,'O','f',nu);
 g.b(g.at(270,35,'H3C','l'),c);g.b(c,g.at(450,35,'CH3'));const m=g.b(c,a,2);g.b(a,b);g.b(b,d);g.b(d,e);g.b(g.at(151,158,'H'),e);g.ch('+',499,138);
 g.ar(g.lp(e,-65),[340,92],16);g.ar([m.x+5,m.y-7],[472,135],22);
 },['− H^+','']),
 {h:'Cyclic ketal after deprotonation',cap:'Both ring oxygens came from ethylene glycol. One water molecule also forms overall.',end:1,H:305,d(g){
 const v=[[360,90,'C'],[462,161,'O'],[425,260,'CH2'],[295,260,'H2C'],[258,161,'O']].map(([x,y,t])=>g.at(x,y,t,t==='H2C'?'l':'f'));
 v.forEach((a,i)=>g.b(a,v[(i+1)%5]));g.b(g.at(270,32,'H3C','l'),v[0]);g.b(v[0],g.at(450,32,'CH3'));
 }}
 ],'A two-carbon diol gives a five-membered ring.','Dilute aqueous acid reverses the protection and regenerates propanone.');
for(const ketone of [false,true]){
 const reactant=ketone?'Propanone':'Ethanal';
 add(ketone?'61_ketone-reduction':'60_aldehyde-reduction',reactant+' reduction',reactant+' + NaBH4, then aqueous workup',[
 step('Transfer H from a B–H bond','The B–H bond supplies a pair to the carbonyl carbon. The C=O π pair moves to oxygen. One hydride transfer is shown.',270,g=>{
 carbonyl(g,ketone);const m=g.b(g.at(103,142,'H3B','l'),g.at(213,142,'H','f',nu));g.ch('−',105,109);
 g.ar([m.x,136],[366,133],54);
 }),
 step('Protonate the alkoxide','Water supplies the O–H proton. The drawing uses a free alkoxide to summarise workup of the boron-bound species.',193,g=>{
 const o=g.at(268,118,'O','f',nu),h=g.at(412,118,'H'),w=g.at(532,118,'OH'),m=g.b(h,w);
 g.b(g.at(178,118,ketone?'(CH3)2CH':'H3CCH2','l'),o);g.ch('−',265,85,nu);
 g.ar(g.lp(o,0),[391,114],24);g.ar([m.x,114],[526,95],20);
 }),
 answer(ketone?'Secondary alcohol':'Primary alcohol',ketone?'CH3CH(OH)CH3':'CH3CH2OH','Only the organic product is shown. The original carbonyl oxygen stays in the alcohol.')
 ],ketone?'Two carbon groups stay attached to the alcohol carbon.':'The aldehyde carbon gains a second H.','Using NaBD4 places D on carbon. The O–H hydrogen can exchange with the solvent.');
}
// Keep each line distinct at phone width, especially the three strokes of an alkyne.
function multipleBond(g,a,b,order){
 const [x,y,end]=g.ends(a,b);
 for(const offset of order===3?[-10,0,10]:[-7,7])g.ln(x,y+offset,end,y+offset,ink,2.8);
 return {x:(x+end)/2,y};
}
for(const methyl of [false,true]){
 const enol=methyl?'CH2=C(OH)CH3':'CH2=CHOH';
 add(methyl?'63_propyne-enol':'62_ethyne-enol',methyl?'Propyne to propanone':'Ethyne to ethanal','Enol stage of hydration with HgSO4 and dilute H2SO4',[
 step('Start with the enol','The mercury-catalysed hydration steps are summarised. Water adds across the triple bond and gives an enol.',142,formula((methyl?'CH3C≡CH':'HC≡CH')+'  +  H2O  →  '+enol,'The OH group is on a double-bond carbon.')),
 step('Protonate the terminal CH2','The C=C pair takes H from hydronium. An oxygen lone pair forms C=O. The hydronium ion becomes water.',282,g=>{
 const a=g.at(284,182,'H2C','l'),c=g.at(445,182,methyl?'C':'CH'),o=g.at(445,62,'OH','f',nu),h=g.at(239,66,'H'),w=g.at(105,66,'H2O','l');
 const p=multipleBond(g,a,c,2),q=g.b(c,o),v=g.b(w,h);g.ch('+',107,33);
 if(methyl)g.b(c,g.at(567,182,'CH3'));
 g.ar([p.x,171],[258,69],-23);g.ar([v.x,71],[113,88],25);g.ar(g.lp(o,180),[436,q.y+4],-18);
 g.text('H adds to the end carbon.',360,253,25,mute,'middle');
 },['','− H2O']),
 step('Water removes the O–H proton','The O–H pair returns to oxygen. The carbonyl is now neutral.',260,g=>{
 const c=g.at(283,150,methyl?'C':'CH'),o=g.at(283,54,'O','f',nu),h=g.at(390,54,'H'),w=g.at(532,54,'OH2');
 g.b(g.at(161,150,'H3C','l'),c);g.b(c,o,2);if(methyl)g.b(c,g.at(400,150,'CH3'));g.ch('+',259,32,nu);
 const m=g.b(o,h);g.ar(g.lp(w,180),[411,53],-21);g.ar([m.x,60],[295,76],19);
 },['','H3O^+ forms']),
 answer(methyl?'Propanone':'Ethanal',methyl?'CH3COCH3':'CH3CHO','The enol and the carbonyl compound have the same molecular formula.')
 ],'Keto–enol tautomerisation moves H and shifts a π bond.','The net H shift occurs by two proton transfers through the solvent. The H added to carbon can be different from the H removed from oxygen.');
}
add('64_acetylide','Removing a terminal alkyne proton','Propyne + NaNH2 in liquid ammonia',[
 step('Amide ion takes the terminal H','The N lone pair forms an N–H bond. The C–H pair remains on the terminal carbon.',191,g=>{
 const a=g.at(167,121,'H2N','l',nu),h=g.at(299,121,'H'),c=g.at(413,121,'C'),b=g.at(548,121,'C'),m=g.b(h,c);
 multipleBond(g,c,b,3);g.b(b,g.at(633,121,'CH3'));g.ch('−',169,87,nu);
 g.ar(g.lp(a,0),[278,118],25);g.ar([m.x,116],[405,99],18);
 }),
 answer('Propynide ion','NH3  +  ^−C≡C–CH3','The triple bond remains intact. Na^+ is omitted on both sides.')
 ],'An internal alkyne has no terminal C≡C–H.','The lone pair occupies an sp orbital with 50% s character. Hydroxide is too weak to give appreciable acetylide in water.');
function protonate(g,ether=false){
 const o=g.at(277,128,'O','f',nu),h=g.at(413,128,'H'),x=g.at(548,128,ether?'I':'Br','f',lg);
 g.b(g.at(164,128,ether?'(CH3)3C':'H3CCH2','l'),o);g.b(o,g.at(277,216,ether?'CH3':'H'));
 const m=g.b(h,x);g.ar(g.lp(o,0),[393,125],28);g.ar([m.x,123],[543,105],21);
}
function primary(g,alcohol){
 const c=g.at(350,122,'CH2'),o=g.at(488,122,'OH2','f',lg),m=g.b(c,o);
 g.b(c,g.at(350,212,'CH3'));g.ch('+',501,87,lg);
 const a=g.at(198,122,alcohol?'O':'Br','f',nu);
 if(alcohol){g.b(g.at(122,122,'H3CCH2','l',ink,29),a);g.b(a,g.at(198,211,'H'))}else g.ch('−',202,87,nu);
 g.ar(g.lp(a,0,30,nu),[330,118],25);g.ar([m.x,127],[482,144],-21);
}
add('65_ethanol-hbr','Ethanol to bromoethane','Ethanol + HBr',[
 step('Make water the leaving group','The alcohol oxygen takes H from HBr. The H–Br pair stays on bromine.',253,g=>protonate(g)),
 step('Bromide attacks the primary carbon','The C–Br bond forms while the C–O pair goes to oxygen. Water leaves in this same step.',253,g=>primary(g,false)),
 answer('Bromoethane','CH3CH2Br  +  H2O','The oxygen of ethanol ends up in water.')
 ],'Protonation allows a primary alcohol to undergo S_N2 substitution.','A free ethyl carbocation would be very unstable. Tertiary alcohols can instead ionise after protonation.');
add('66_diethyl-ether','Two ethanols give one ether','Ethanol, concentrated H2SO4, 413 K',[
 step('Protonate one ethanol','Acid converts one OH into OH2^+. A second molecule of ethanol remains available to attack.',112,formula('C2H5OH + H3O^+ ⇌ C2H5OH2^+ + H2O')),
 step('A second ethanol attacks','Oxygen of neutral ethanol attacks the primary carbon. The C–O pair goes to the departing water oxygen.',254,g=>primary(g,true),['','− H2O']),
 step('Deprotonate the oxonium ion','Water takes H. The O–H bond pair remains on the ether oxygen.',210,g=>{
 const o=g.at(340,131,'O','f',nu),h=g.at(340,46,'H'),w=g.at(176,46,'H2O','l'),m=g.b(h,o);
 g.b(g.at(204,131,'H3CCH2','l'),o);g.b(o,g.at(462,131,'C2H5'));g.ch('+',366,107);
 g.ar(g.lp(w,0),[320,45],20);g.ar([m.x-6,m.y],[320,124],-16);
 },['','H3O^+ forms']),
 answer('Overall products','C2H5OC2H5  +  H2O','One oxygen remains in the ether and the other goes into water.')
 ],'At 413 K, intermolecular substitution gives diethyl ether.','At 443 K, elimination to ethene is favoured under the textbook conditions.');
add('67_tertiary-ether','Cleaving a tertiary ether','Methyl tert-butyl ether + one equivalent of HI',[
 step('Protonate the oxygen','The ether oxygen takes H from HI and generates iodide.',254,g=>protonate(g,true)),
 step('The tertiary C–O bond breaks','Oxygen keeps the bond pair. Methanol leaves and a tertiary carbocation forms.',252,g=>{
 const c=g.at(309,130,'C'),o=g.at(448,130,'O','f',nu),m=g.b(c,o);g.b(c,g.at(309,43,'CH3'));g.b(c,g.at(309,215,'CH3'));g.b(g.at(193,130,'H3C','l'),c);
 g.b(o,g.at(568,130,'CH3'));g.b(o,g.at(448,216,'H'));g.ch('+',475,104,nu);g.ar([m.x,124],[440,107],23);
 },['','− CH3OH']),
 step('Iodide captures the cation','Iodide donates a lone pair to the positively charged carbon.',237,g=>{
 const a=g.at(190,117,'I','f',nu),c=g.at(358,117,'C');g.ch('−',193,80,nu);g.ch('+',333,88);
 g.b(c,g.at(361,35,'CH3'));g.b(c,g.at(434,165,'CH3'));g.b(c,g.at(261,182,'H3C','l'));g.ar(g.lp(a,0),[338,115],12);
 }),
 answer('Overall products','(CH3)3C–I  +  CH3OH','The methyl group leaves attached to oxygen.')
 ],'A tertiary group can favour cleavage by ionisation.','With excess hot HI, methanol can react further to form methyl iodide.');
// The aromatic substitution panels use the same ring and the same resonance contributor.
for(const [id,title,e,acid,product,extra] of [
 ['68_benzene-bromination','Brominating benzene','Br','FeBr3','Bromobenzene','Bromine adds to an alkene. In benzene, loss of H restores aromaticity, giving substitution.'],
 ['69_benzene-chlorination','Chlorinating benzene','Cl','FeCl3','Chlorobenzene','Under UV light, chlorine can instead add to benzene. That is a different reaction.'],
 ['70_friedel-methylation','Friedel–Crafts methylation','CH3','AlCl3','Toluene','Methyl activates the ring. Further alkylation can therefore give more highly substituted products.']
]){
 const methyl=e==='CH3',x=e==='Br'?'Br':'Cl',salt=acid.replace('3','4');
 add(id,title,'Benzene + '+(methyl?'CH3Cl':x+'2')+' with '+acid,[
 step('The Lewis acid polarises the reagent','A lone pair on '+x+' coordinates to '+acid+'. The other end of the reagent becomes more electrophilic.',169,g=>{
 const a=g.at(196,108,methyl?'H3C':e,'l'),b=g.at(348,108,x,'f',lg),t=g.at(518,108,acid);
 g.b(a,b);g.ar(g.lp(b,0,29),[496,106],26);
 }),
 step('Make the new ring bond','The ring π pair attacks '+(methyl?'the methyl carbon':'the activated halogen')+'. The '+(methyl?'C–Cl':x+'–'+x)+' pair goes to the halogen bound to '+acid+'.',246,g=>{
 const v=g.ring(155,139,[1,3,5],76);
 const a=g.at(372,139,methyl?'C':e,'f',nu),b=g.at(495,139,x,'f',lg),t=g.at(603,139,acid);
 const m=g.b(a,b);g.b(b,t);g.ch('+',495,102,lg);g.ch('−',604,102);
 if(methyl){g.b(a,g.at(341,56,'H'));g.b(a,g.at(341,217,'H'),'w');g.b(a,g.at(411,209,'H'),'h')}
 g.ar([v[1].x-11,139],[351,133],27);g.ar([m.x,144],[488,163],-23);
 },['',salt+'^− forms']),
 step('Restore the aromatic ring','One resonance form of the σ complex is shown. A halide ligand takes H while the C–H pair restores the missing π bond. The Lewis acid is regenerated.',305,g=>{
 const v=g.ring(215,175,[3,5],87);
 g.b(v[1],g.at(352,64,e,'f',nu));const m=g.b(v[1],g.at(407,151,'H'));
 g.ch('+',315,225);
 const b=g.at(512,151,x,'f',lg),t=g.at(614,151,acid);
 const q=g.b(b,t);g.ch('−',610,115);
 g.ar([q.x,144],[426,144],-40);g.ar([m.x,m.y+6],[295,174],18);
 }),
 {h:product,end:1,H:239,cap:'The incoming group replaces H on the same ring carbon.',d(g){
 const v=g.ring(247,128,[1,3,5],78);g.b(v[1],g.at(403,56,e,'f',nu));g.text('+  H'+x,501,148,32);
 }}
 ],'Aromaticity returns when the σ complex loses H^+.',extra);
}
