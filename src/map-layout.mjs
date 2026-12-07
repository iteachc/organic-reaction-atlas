import {compounds} from '../data/compounds.mjs';

const nodeWidth=136, nodeHeight=88;
const corePositions={
 alkane:[108,150], halo:[326,150], cn:[544,150], acid:[762,150], ester:[980,150],
 alkene:[90,330], ether:[232,330], mg:[374,330], alc1:[516,330],
 amine1:[658,330], ket:[800,330], acidcl:[942,330], amide:[1084,330], carboxylate:[1226,330],
 ald:[516,519], nc:[658,519], alc2:[800,519], alc3:[942,519],
 aniline:[108,730], diazo:[326,730], benzonitrile:[544,730], benzo:[762,730], benzaldehyde:[980,730],
 benzene:[108,905], chlorobenzene:[326,905], phenol:[544,905], salicylaldehyde:[762,905], anisole:[980,905]
};
const lanes=[
 {name:'Main conversion path and its branches',x:13,y:57,w:1292,h:531,className:'primary'},
 {name:'Aromatic conversions',x:13,y:641,w:1292,h:332,className:'aromatic'}
];
const branchFamilies={
 halo:['alkene','ether','mg','alc1'],
 cn:['amine1','ket'],
 acid:['acidcl','amide'],
 ester:['carboxylate'],
 alc1:['ald'],
 amine1:['nc'],
 ket:['alc2','alc3']
};
const pairKey=(from,to)=>[from,to].sort().join('/');
const branchPorts=new Map(Object.entries(branchFamilies).flatMap(([parent,children])=>
 children.map((child,index)=>[pairKey(parent,child),{parent,child,offset:(index-(children.length-1)/2)*23}])
));
// Each label identifies one method or direction. The details retain all listed methods.
const commonLabels=Object.fromEntries([
 ['alkane/halo','Cl₂, light'],
 ['halo/cn','alc. KCN'],
 ['cn/acid','H₃O⁺, heat'],
 ['acid/ester','R′OH / H⁺'],
 ['halo/alkene','KOH (alc.)'],
 ['halo/ether','Williamson'],
 ['halo/mg','Mg, dry ether'],
 ['halo/alc1','KOH (aq.)'],
 ['cn/amine1','LiAlH₄'],
 ['cn/ket','Grignard'],
 ['acid/acidcl','SOCl₂'],
 ['acid/amide','NH₃, heat'],
 ['ester/carboxylate','NaOH (aq.)'],
 ['alc1/ald','PCC'],
 ['amine1/nc','Carbylamine'],
 ['ket/alc2','NaBH₄'],
 ['ket/alc3','Grignard'],
 ['aniline/diazo','NaNO₂ / HCl'],
 ['diazo/benzonitrile','Sandmeyer'],
 ['benzonitrile/benzo','H₃O⁺, heat'],
 ['benzaldehyde/benzo','Oxidation'],
 ['benzene/chlorobenzene','Cl₂ / FeCl₃'],
 ['chlorobenzene/phenol','Dow process'],
 ['diazo/phenol','Warm H₂O'],
 ['phenol/salicylaldehyde','Reimer–Tiemann'],
 ['anisole/phenol','Hot HI']
].map(([pair,label])=>{
 const [from,to]=pair.split('/');
 return [pairKey(from,to),{label,from}];
}));
const mainPath=['alkane','halo','cn','acid','ester'];
const spinePairs=new Set(mainPath.slice(1).map((id,index)=>pairKey(mainPath[index],id)));
const coreIds=new Set(Object.keys(corePositions));
const graphNodes={...corePositions};
const shelves={
 h:[106,-312,200],
 o:[-670,100,200],
 c:[106,1080,200],
 n:[688,-610,200],
 ar:[1420,100,200],
 b:[-670,840,200]
};
for(const [code,anchor] of Object.entries(shelves)){
 const [x,baseY,step]=anchor;
 const remaining=compounds.filter(group=>group.family===code&&!coreIds.has(group.id));
 const y=(code==='h'||code==='n')?Math.min(baseY,-88-(Math.ceil(remaining.length/3)-1)*112):baseY;
 remaining.forEach((group,i)=>{
  graphNodes[group.id]=[x+i%3*step,y+Math.floor(i/3)*112];
 });
}
export {nodeWidth, nodeHeight, lanes, branchPorts, commonLabels, pairKey, mainPath, spinePairs, coreIds, graphNodes};
