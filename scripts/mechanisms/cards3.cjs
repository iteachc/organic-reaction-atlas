const {figure,C}=require('./lib.cjs');
const {nu,lg,ink}=C;
const panel=(h,cap,d,H=170)=>({h,cap,d,H,down:[]});
const result=(h,eq,cap)=>({h,end:1,H:90,cap,d(g){g.text(eq,360,55,32,ink,'middle',true)}});
const card=(id,title,example,steps,key,extra)=>figure(id,title,example,steps,key,[extra]);
function phenyl(g,x,y){
 const v=g.ring(x,y,[0,2,4],52);
 return v[1];
}
function transfer(g,base,acid,rest,negative=true,positive=false){
 const a=g.at(212,110,base==='C2H5NH2'?'N':base,'l',nu),h=g.at(373,110,'H'),b=g.at(496,110,acid,'f',lg);
 if(base==='C2H5NH2'){
   g.b(a,g.at(100,110,'H5C2','l'));g.b(a,g.at(212,36,'H'));g.b(a,g.at(212,178,'H'));
 }
 if(negative)g.ch('−',206,76,nu);
 if(positive)g.ch('+',518,75,lg);
 if(rest)g.b(b,g.at(594,110,rest));
 const m=g.b(h,b);
 g.ar(g.lp(a,0,25,nu),[353,107],30);
 g.ar([m.x,106],[487,88],20);
}
function attack(g,left,right,leaving,negative=true){
 let a;
 if(left==='PhO'){
   a=g.at(225,121,'O','f',nu);g.b(phenyl(g,104,147),a);
 }else if(left==='NC'){
   a=g.at(215,121,'C','f',nu);g.b(g.at(130,121,'N'),a,2);g.ln(150,121,195,121);
 }else a=g.at(215,121,left,'l',nu);
 if(negative)g.ch('−',a.x,86,nu);
 const c=g.at(385,121,right==='CH2CH3'?'CH2':right),x=g.at(585,121,leaving,'f',lg),m=g.b(c,x);
 if(right==='CH2CH3')g.b(c,g.at(385,207,'CH3'));
 g.ar(g.lp(a,0,26,nu),[365,117],34);
 g.ar([m.x,116],[580,98],26);
}
card('31_williamson','Williamson ether synthesis','Sodium phenoxide + methyl iodide',[
 panel('Which carbon can oxygen attack?','The phenoxide oxygen attacks the methyl carbon from behind. The C–I bond pair goes to iodine in the same step.',g=>attack(g,'PhO','CH3','I'),215),
 {h:'Anisole forms in one step',end:1,H:170,cap:'The ring keeps its original C–O bond. The new bond joins O to the methyl carbon.',d(g){
 const o=g.at(301,73,'O','f',nu);g.b(phenyl(g,165,99),o);g.b(o,g.at(405,73,'CH3'),1,nu);g.text('+   I^−',530,85,34,lg);
 }}],'Use the methyl or primary partner as the halide.','Reversing the partners fails. In iodobenzene the carbon bearing I is part of the aromatic ring and cannot undergo ordinary S_N2 attack.');
card('32_finkelstein','Finkelstein exchange','Bromoethane + sodium iodide in dry acetone',[
 panel('Iodide displaces bromide','I^− attacks the CH2 bearing Br. Bond formation and departure of Br^− occur together.',g=>{g.text('Na^+',115,133,33,ink,'middle');attack(g,'I','CH2CH3','Br')},250),
 result('The salt separates','CH3CH2I  +  NaBr(s)','Sodium bromide precipitates in dry acetone. Removing bromide favours the forward reaction.')],'The solvent helps drive this reversible exchange.','A stereocentre at the reacting carbon would invert. The CH2 in bromoethane has two identical H atoms.');
card('33_nitrile-extension','Adding a carbon with cyanide','Bromoethane + KCN in ethanol',[
 panel('The carbon end attacks','Carbon donates its lone pair to the CH2 bearing Br. The C–Br pair moves to Br.',g=>attack(g,'NC','CH2CH3','Br'),250),
 result('Propanenitrile','N≡C–CH2–CH3  +  Br^−','Count from the nitrile carbon. The starting chain had two carbons and the product has three.')],'The carbon of CN^− becomes carbon 1.','Cyanide can react at either end. Silver cyanide often favours attack through N, giving an isocyanide.');
card('34_methyl-hydrolysis','Hydrolysis of methyl chloride','CH3Cl + aqueous NaOH',[
 panel('Backside attack at methyl carbon','An oxygen lone pair forms the C–O bond while the C–Cl bond pair goes to chlorine.',g=>attack(g,'HO','CH3','Cl')),
 result('Methanol','CH3OH  +  Cl^−','The attacking OH^− already carries H. Its oxygen becomes neutral on forming the second bond.')],'There is no methyl carbocation intermediate.','Methyl chloride has no neighbouring carbon, so elimination of a β-H is impossible.');
card('35_ammonolysis','Ammonolysis of a haloalkane','Bromoethane + excess alcoholic ammonia',[
 panel('Ammonia attacks carbon','The N lone pair makes a fourth bond. Nitrogen now carries a positive charge and Br^− leaves.',g=>attack(g,'H3N','CH2CH3','Br',false),250),
 {...panel('Proton exchange in excess ammonia','A second NH3 can take H^+ from ethylammonium. The N–H pair returns to the ethylamine nitrogen. This step is reversible. Br^− is a spectator.',g=>transfer(g,'H3N','NH2','C2H5',false,true)),reversible:true},
 result('Ethylamine and ammonium bromide','C2H5NH2  +  NH4^+  +  Br^−','These species are in equilibrium with ethylammonium bromide and ammonia. A later NaOH workup releases free ethylamine from its salt.')],'Excess ammonia favours the primary amine.','The product still has an N lone pair, so it can react with more haloalkane.');
card('36_quaternisation','Quaternisation of an amine','Trimethylamine + methyl iodide',[
 panel('One more methyl group attaches','The nitrogen lone pair attacks methyl carbon as I^− leaves.',g=>attack(g,'(CH3)3N','CH3','I',false)),
 result('Tetramethylammonium iodide','(CH3)4N^+  +  I^−','Nitrogen has four C–N bonds. There is no N–H bond from which a base could remove a proton.')],'Alkylation stops at the quaternary salt.','Compare this with protonated trimethylamine. That ion has an N–H bond and reacts with OH^− to regenerate the amine.');
card('37_anisole-cleavage','Cleaving anisole with HI','Anisole + hot HI',[
 panel('Protonate the ether oxygen','The oxygen lone pair takes H from HI. The H–I pair goes to iodine.',g=>{
 const o=g.at(260,93,'O','f',nu);g.b(phenyl(g,130,119),o);g.b(o,g.at(260,177,'CH3'));
 const h=g.at(410,93,'H'),i=g.at(540,93,'I','f',lg),m=g.b(h,i);g.ar(g.lp(o,0),[390,90],25);g.ar([m.x,88],[536,70],21);
 },216),
 panel('Iodide attacks the methyl group','The methyl C–O pair returns to oxygen. The aryl C–O bond stays intact.',g=>{
 const o=g.at(291,117,'O','f',nu);g.b(phenyl(g,164,143),o);g.ch('+',263,94);g.b(o,g.at(291,39,'H'));
 const c=g.at(425,117,'C'),m=g.b(o,c);
 g.b(c,g.at(410,39,'H'));g.b(c,g.at(391,191,'H'),'w');g.b(c,g.at(475,181,'H'),'h');
 g.ar(g.lp(g.at(586,117,'I','f',lg),180,26,lg),[445,115],-16);g.ch('−',594,83,lg);g.ar([m.x,122],[297,139],24);
 },216),
 result('Phenol and methyl iodide','C6H5OH  +  CH3I','The original ether oxygen stays with the ring.')],'Find the carbon accessible to S_N2 attack.','In the Williamson synthesis of anisole, phenoxide attacks the same methyl carbon in methyl iodide.');
const acidCards=[
 ['38_phenoxide','Making phenoxide','Phenol + aqueous NaOH','HO','O','C6H5',true,false,'Phenoxide','C6H5O^−  +  H2O','In aqueous NaOH, OH^− takes the phenolic H to form H2O. The O–H pair stays on the oxygen bonded to the ring. The separate sodium metal route gives phenoxide and H2 gas.','The phenoxide charge is shared with the ring.','Ethanol gives very little ethoxide with aqueous NaOH. Its conjugate base lacks this resonance stabilisation.'],
 ['39_phenol-recovery','Recovering phenol','Sodium phenoxide + dilute acid','C6H5O','OH2','',true,true,'Phenol','C6H5OH  +  H2O','Phenoxide takes a proton from hydronium. The O–H pair returns to the water oxygen.','Acidification regenerates neutral phenol.','The equilibrium depends on pH. At a pH well below the pKa of phenol (about 10), the neutral form predominates.'],
 ['40_amine-salt','Protonating an amine','Ethylamine + dilute hydrochloric acid','C2H5NH2','OH2','',false,true,'Ethylammonium ion','C2H5NH3^+  +  H2O','Nitrogen donates its lone pair to H. The hydronium O–H pair returns to oxygen.','A fourth bond gives N a positive charge. Water surrounds and stabilises the ion.','Ethylamine already dissolves in water. Protonation helps extract less soluble amines into aqueous acid.'],
 ['41_free-amine','Recovering a free amine','Ethylammonium chloride + aqueous NaOH','HO','NH2','C2H5',true,true,'Ethylamine','H2O  +  C2H5NH2','Hydroxide takes one N-bound H. The N–H bond pair returns to nitrogen.','The free amine regains its lone pair.','A quaternary ammonium ion has no N–H bond, so this method cannot regenerate a tertiary amine from it.']
];
for(const [id,title,ex,base,acid,rest,neg,pos,name,eq,cap,key,extra] of acidCards){
 card(id,title,ex,[panel('Follow the proton',cap,g=>transfer(g,base,acid,rest,neg,pos),217),
 result(name,eq,'Only the reacting species are shown. Spectator ions remain in solution.')],key,extra);
}
card('42_grignard-quench','Why Grignard reagents need dry ether','Methylmagnesium bromide + water',[
 panel('The C–Mg bond supplies the pair','Carbon takes a proton from water. The O–H pair stays on oxygen.',g=>{
 const m=g.b(g.at(105,115,'BrMg','l'),g.at(246,115,'CH3','f',nu)),v=g.b(g.at(412,115,'H'),g.at(550,115,'OH','f',lg));
 g.ar([m.x,109],[400,96],58);g.ar([v.x,109],[543,92],22);
 }),
 result('Methane','CH4  +  Mg(OH)Br','The hydroxide associates with magnesium. The organic group has gained H.')],'Water consumes the reagent before C–C bond formation.','D2O gives CH3D instead. This labels the carbon that was bonded to magnesium.');
card('43_grignard-co2','Adding one carbon with CO2','CH3MgBr + dry ice in dry ether, then acid',[
 panel('Make a new carbon–carbon bond','The C–Mg pair attacks the central carbon. One C=O pair moves to oxygen.',g=>{
 const m=g.b(g.at(114,144,'BrMg','l'),g.at(234,144,'CH3','f',nu)),c=g.at(434,144,'C'),v=g.b(c,g.at(434,46,'O'),2);
 g.b(c,g.at(434,240,'O'),2);g.ar([m.x,138],[415,134],64);g.ar([v.x+9,v.y],[456,50],-21);
 },275),
 panel('Protonate the carboxylate','Acid is added after the new bond forms. The negatively charged oxygen takes H from hydronium. The magnesium counterion is omitted.',g=>{
 const c=g.at(208,150,'C'),o=g.at(325,150,'O','f',nu);g.b(g.at(104,150,'H3C','l'),c);g.b(c,g.at(208,46,'O'),2);g.b(c,o);g.ch('−',325,115,nu);
 const m=g.b(g.at(469,150,'H'),g.at(581,150,'OH2'));g.ch('+',581,116);g.ar(g.lp(o,0),[448,146],27);g.ar([m.x,155],[576,173],-18);
 },206),
 result('Ethanoic acid','CH3COOH  +  H2O','The carbon of CO2 becomes the carboxyl carbon.')],'Add CO2 first and aqueous acid last.','Reversing the order gives methane because the reagent takes a proton before it can attack CO2.');
card('44_bisulfite','Bisulfite addition','Ethanal + aqueous sodium hydrogensulfite',[
 panel('Sulfur attacks carbonyl carbon','Sulfur donates its lone pair. The C=O pair moves onto oxygen. This reversible addition is shown using HSO3^−.',g=>{
 const s=g.at(195,144,'S','f',nu);g.b(s,g.at(80,144,'HO','l'));g.b(s,g.at(195,48,'O'),2);g.b(s,g.at(195,230,'O'));g.ch('−',227,223);
 const c=g.at(432,144,'C'),m=g.b(c,g.at(432,48,'O'),2);g.b(c,g.at(535,144,'CH3'));g.b(c,g.at(432,230,'H'));g.ar(g.lp(s,0),[412,140],35);g.ar([m.x+9,m.y],[454,50],-20);
 },268),
 panel('Proton transfer in water','The alkoxide gains H and the sulfur-bound OH loses H. The intermediate has two negative charges and one positive charge. Proton transfer in water is summarised.',g=>{
 const sulfur=g.at(195,144,'S','f',nu),carbon=g.at(432,144,'C');
 g.b(sulfur,g.at(80,144,'HO','l'));g.b(sulfur,g.at(195,48,'O'),2);
 g.b(sulfur,g.at(195,230,'O'));g.ch('−',227,223);g.ch('+',227,117,nu);
 g.b(sulfur,carbon,1,nu);g.b(carbon,g.at(432,48,'O'));g.ch('−',463,40);
 g.b(carbon,g.at(535,144,'CH3'));g.b(carbon,g.at(432,230,'H'));
 },268),
 result('Hydroxysulfonate','CH3–CH(OH)–SO3^−','The new bond joins carbon to sulfur. Sodium is the counterion.')],'The carbonyl oxygen becomes the alcohol oxygen.','Many aldehydes give crystalline adducts. Reversing the addition can recover the carbonyl compound.');
// The same orientation across the acyl series makes the changing bonds easy to compare.
const acyl=[
 ['45_acyl-hydrolysis','Acyl chloride hydrolysis','Ethanoyl chloride + excess water','Cl','H2O','OH2','CH3COOH','H2O','H3O^+','Ethanoic acid','Water acts first as a nucleophile and then as a base.','Acyl chlorides react readily because the carbonyl carbon is electrophilic and chloride can leave.'],
 ['46_anhydride-hydrolysis','Anhydride hydrolysis','Ethanoic anhydride + water','OCOCH3','H2O','OH2','CH3COOH','acetate','CH3COOH','Two ethanoic acid molecules','One acid comes from each half of the anhydride.','Either carbonyl of this symmetrical anhydride gives the same products.'],
 ['47_saponification','Saponification','Methyl ethanoate + aqueous NaOH, heat','OCH3','HO','OH','CH3COO^−','methoxide','CH3OH','Ethanoate and methanol','Proton transfer traps the product as a carboxylate.','Acid workup gives ethanoic acid. Without that workup, write the salt.'],
 ['48_acyl-alcoholysis','Making an ester from an acyl chloride','Ethanoyl chloride + methanol, pyridine','Cl','H3COH','O','CH3COOCH3','pyridine','C5H5NH^+','Methyl ethanoate','Methanol supplies the single-bonded ester oxygen.','Pyridine captures acid. The drawing shows the direct alcohol attack pathway.'],
 ['49_acyl-ammonia','Making an amide with ammonia','Ethanoyl chloride + excess ammonia','Cl','H3N','NH3','CH3CONH2','ammonia','NH4^+','Ethanamide','Two ammonia molecules serve different roles.','One nitrogen enters the amide. The other appears in ammonium chloride.'],
 ['50_acyl-amine','Acylating a primary amine','Ethanoyl chloride + excess methylamine','Cl','H3CNH2','NH2','CH3CONHCH3','methylamine','CH3NH3^+','N-methylethanamide','The amine makes a new C–N bond at the acyl carbon.','The product is less basic than methylamine because its lone pair can delocalise into C=O.']
];
for(const [id,title,ex,x,donor,attached,product,base,salt,name,key,extra] of acyl){
 const basic=x==='OCH3', methyl=attached==='O'||attached==='NH2',atom=attached[0];
 const primaryAmine=id==='50_acyl-amine';
 const leaving=x==='Cl'?'Cl^−':basic?'CH3O^−':'CH3COO^−';
 card(id,title,ex,[
 panel('Addition to the carbonyl','The '+atom+' lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate.',g=>{
 const c=g.at(364,134,'C'),m=g.b(c,g.at(364,43,'O'),2);
 g.b(c,g.at(480,134,x,'f',lg));g.b(c,g.at(364,224,'CH3'));
 const n=g.at(173,134,methyl?atom:donor,'l',nu);
 if(methyl){g.b(n,g.at(83,134,'H3C','l'));g.b(n,g.at(173,224,'H'));if(atom==='N')g.b(n,g.at(173,43,'H'));}
 if(basic)g.ch('−',173,99,nu);
 g.ar(g.lp(n,0,26,nu),[344,130],32);g.ar([m.x+9,m.y],[385,45],-21);
 },265),
 panel('Re-form the carbonyl','The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing '+leaving+'.'+(primaryAmine?' With an acid anhydride, a carboxylate (RCOO^−) leaves instead.':''),g=>{
 const c=g.at(364,143,'C'),o=g.at(364,53,'O'),m=g.b(c,o),v=g.b(c,g.at(480,143,x,'f',lg));
 g.b(c,g.at(364,234,'CH3'));g.ch('−',335,38);
 const a=g.at(237,143,methyl?atom:donor,'l',nu);g.b(a,c);if(!basic)g.ch('+',213,113,nu);
 if(methyl){g.b(a,g.at(132,143,'H3C','l'));g.b(a,g.at(237,234,'H'));if(atom==='N')g.b(a,g.at(237,53,'H'));}
 g.ar(g.lp(o,0),[m.x+8,m.y+4],19);g.ar([v.x,138],[477,121],23);
 },273),
 panel('Proton transfer',''+base[0].toUpperCase()+base.slice(1)+' takes a proton from '+(basic?'the acid':'the positively charged '+atom)+'. The bond pair stays on '+atom+'. '+(primaryAmine?'Excess methylamine traps HCl here. With an acid chloride, pyridine can serve the same role, forming pyridinium chloride.':'This is one possible order of proton transfers.'),g=>{
 const b=({H2O:'H2O',acetate:'CH3COO',methoxide:'CH3O',pyridine:'C5H5N',ammonia:'H3N',methylamine:'N'})[base];
 const a=g.at(191,135,b,'l',nu);if(x!=='Cl')g.ch('−',190,103,nu);
 if(b==='N'){g.b(a,g.at(87,135,'H3C','l'));g.b(a,g.at(191,43,'H'));g.b(a,g.at(191,226,'H'));}
 const q=g.at(424,135,atom),m=g.b(g.at(328,135,'H'),q),c=g.at(536,135,'C');g.b(q,c);g.b(c,g.at(536,43,'O'),2);g.b(c,g.at(618,135,'CH3'));
 if(!basic){g.ch('+',452,105);g.b(q,g.at(424,226,methyl?'CH3':'H'));if(atom==='N')g.b(q,g.at(424,43,'H'));}
 g.ar(g.lp(a,0),[307,131],24);g.ar([m.x,140],[414,156],-20);
 },269),
 result(name,product+'  +  '+salt+(x==='Cl'?'  +  Cl^−':''),'The original carbonyl oxygen is shown returning to C=O in this pathway.')
 ],key,extra);
}
