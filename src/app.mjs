import {compounds} from '../data/compounds.mjs';
import {reactions} from '../data/reactions.mjs';
import {chapters, chapterUrl, chapterLabel, class11ChapterIds, class12ChapterIds, coverageNotes, reactionCitation, reactionIsInChapter, routeExamples} from '../data/curriculum.mjs';
import {skeletalArt} from '../data/skeletal-art.mjs';
import {mechanismLibraryMarkup, mechanismMarkup} from './mechanisms.mjs';
import {chemical, esc, formatStructure, matches, norm} from './format.mjs';
import {nodeWidth, nodeHeight, lanes, branchPorts, commonLabels, pairKey, mainPath, spinePairs, coreIds, graphNodes} from './map-layout.mjs';
import {findRoutes, routeStepLimit} from './conversions.mjs';
import {initializeQuiz} from './quiz.mjs';
import {initializeReview} from './review.mjs';
import {initializeTour} from './tour.mjs';

const family = {
 h:['Hydrocarbons & halides','Hydrocarbons / halides'],
 ar:['Aromatic compounds','Aromatic'],
 o:['Alcohols & ethers','Alcohols / ethers'],
 c:['Carbonyls & acids','Carbonyls / acids'],
 n:['Nitrogen compounds','Nitrogen'],
 b:['Biomolecules','Biomolecules']
};
const byId = Object.fromEntries(compounds.map(group => [group.id,group]));
const ordered = [...compounds].sort((a,b)=>a.name.localeCompare(b.name));
const preferred = ['cn','amine1','aniline','benzonitrile','diazo','acid','halo','alc1','ald','ket','phenol'];
const browseOrder = [...preferred.map(id=>byId[id]), ...ordered.filter(group=>!preferred.includes(group.id))];
const presets = [
  ['alkane','acid','Alkane → Carboxylic acid'],
  ['methane','acetic','Methane → Ethanoic acid'],
  ['benzene','aniline','Benzene → Aniline'],
  ['aniline','benzo','Aniline → Benzoic acid'],
  ['ethanamine','propanoic','Ethanamine → Propanoic acid'],
  ['benzaldehyde','acetophenone','Benzaldehyde → Acetophenone']
];
const ui = Object.fromEntries([...document.querySelectorAll('[id]')].map(el=>[el.id,el]));
const detail = ui['reaction-detail'];
const adjacency = new Map(compounds.map(group=>[group.id,[]]));
for(const reaction of reactions) adjacency.get(reaction.from).push(reaction);
const hasOnward=id=>(adjacency.get(id)?.length||0)>0;
const canStartRoute=id=>adjacency.get(id)?.some(reaction=>!reaction.exclude);
const preferMainPath = reaction => spinePairs.has(pairKey(reaction.from,reaction.to));
const productIds=new Set(reactions.map(reaction=>reaction.to));
const state = {family:'all', page:0, chapterLimits:new Map()};
let dialogAnchor;
const terms = group => [group.name, group.formula, group.structure, group.alias || '', family[group.family][0]].join(' ');
const namedReactionAliases = [
 [/reimer/i,'reimmen tiemenn reimer tiemann reimer-tiemann reimer tiemmen'],
 [/hofmann/i,'hoffmann hofman bromamide hofmann rearrangement'],
 [/kolbe.schmitt/i,"kolbe reaction kolbe's reaction phenol carboxylation salicylic"],
 [/kolbe electrolysis/i,'kolbe electrolytic decarboxylation'],
 [/hell.volhard/i,'HVZ alpha halogenation'],
 [/gattermann.koch/i,'gatterman koch formylation'],
 [/gattermann/i,'gatterman diazonium'],
 [/etard/i,'étard chromyl chloride'],
 [/cannizzaro/i,'cannizaro disproportionation'],
 [/clemmensen/i,'clemensen'],
 [/wolff.kishner/i,'wolf kishner'],
 [/balz.schiemann/i,'balz schiemann schieman'],
 [/friedel.crafts/i,'friedel craft'],
 [/lindlar|wurtz|fittig|finkelstein|swarts|sandmeyer|williamson|dow|cumene process|rosenmund|stephen|gabriel|aldol|tollens|fehling|iodoform|carbylamine|hinsberg|kharasch|grignard|fischer esterification|schiff|lucas/i,''],
 [/^2,4-DNPH test/i,'brady brady reagent 2 4 dnp 2 4 dnph'],
];
const namedTags = new Map();
for(const reaction of reactions){
 const entry=namedReactionAliases.find(([pattern])=>pattern.test(reaction.name));
 if(entry) namedTags.set(reaction.id,entry[1]);
}
const routeOption = group=>`<option value="${group.id}">${esc(group.name)}</option>`;
ui.from.innerHTML=ordered.filter(group=>canStartRoute(group.id)).map(routeOption).join('');
ui.to.innerHTML=ordered.filter(group=>productIds.has(group.id)).map(routeOption).join('');
ui.from.value='benzaldehyde'; ui.to.value='acetophenone';
ui.stats.innerHTML = `<b>${reactions.length}</b> reaction entries · <b>${compounds.length}</b> compound entries`;
ui.presets.innerHTML = presets.map(([a,b,label])=>`<button class="preset" type="button" data-preset="${a},${b}">${esc(label)}</button>`).join('');
const chapterOrder = [...class11ChapterIds, ...class12ChapterIds];
const chapterOptions = ids => ids.map(id=>`<option value="${id}">${esc(chapters[id])}</option>`).join('');
ui.chapter.innerHTML = '<option value="">All chapters</option>' +
 `<optgroup label="Class 11">${chapterOptions(class11ChapterIds)}</optgroup>` +
 `<optgroup label="Class 12">${chapterOptions(class12ChapterIds)}</optgroup>`;
ui['source-list'].innerHTML = chapterOrder.map(id=>`<li><a href="${chapterUrl(id)}" target="_blank" rel="noopener">${esc(chapterLabel(id))}</a></li>`).join('');
function renderDirectory(){
 ui.families.innerHTML = [['all','All'], ...Object.entries(family).map(([id,labels])=>[id,labels[1]])].map(([id,label])=>`<button type="button" data-family-filter="${id}" aria-pressed="${id===state.family}">${esc(label)}</button>`).join('');
 const list = browseOrder.filter(group=>(graph.showFinalProducts||hasOnward(group.id))&&(state.family==='all'||group.family===state.family)&&matches(ui['compound-search'].value,terms(group)));
 ui['compound-list'].innerHTML = list.length ? list.map(group=>`<button type="button" class="compound" data-group="${group.id}" data-family="${group.family}" aria-current="${group.id===graph.selected}"><span class="dot"></span><span><strong>${esc(group.name)}</strong><small class="formula">${formatStructure(group.structure)}</small></span></button>`).join('') : '<p class="empty">No matching compounds.</p>';
}
const linksByPair=new Map();
for(const reaction of reactions){
 const key=[reaction.from,reaction.to].sort().join('/');
 if(!linksByPair.has(key)){
  linksByPair.set(key,{id:linksByPair.size,from:reaction.from,to:reaction.to,methods:[]});
 }
 linksByPair.get(key).methods.push(reaction);
}
const connections=[...linksByPair.values()];
const connectedByNode=new Map(compounds.map(group=>[group.id,[]]));
for(const link of connections){
 const pair=pairKey(link.from,link.to);
 link.trunk=spinePairs.has(pair);
 const common=commonLabels[pair];
 link.shortLabel=common?.label;
 link.labelFrom=common?.from||link.from;
 link.key=Boolean(common);
 if(!link.shortLabel){
  const method=link.methods[0];
  const name=method.name.replace(/ (?:reaction|reduction|test)$/i,'');
  const reagent=method.reagent.split(/(?:,|;|\s+2\.)/)[0].replace(/^1\. /,'');
  link.shortLabel=(namedTags.has(method.id)||name.length<=20)?name:reagent;
 }
 link.both=link.methods.some(r=>r.from===link.to);
 connectedByNode.get(link.from).push(link);
 connectedByNode.get(link.to).push(link);
}
function connectionLabel(link){
 return byId[link.from].name+(link.both?' ⇄ ':' → ')+byId[link.to].name;
}
function arrowLabel(link){
 const target=link.labelFrom===link.from?link.to:link.from;
 return byId[link.labelFrom].name+' → '+byId[target].name+' · '+link.shortLabel;
}
const graph={
 showFinalProducts:false,
 mode:'core', commonOnly:true, selected:null, hover:null, active:null, zoom:1, x:0, y:0,
 width:0,height:0, visible:[], edges:[], cameraReady:false
};
const mapCanvas=ui['network-lines'];
const viewport=ui['network-viewport'];
const compactMap=matchMedia('(max-width: 600px)');
const nodesLayer=ui['network-nodes'];
const laneLayer=ui['network-lanes'];
const edgeLabels=ui['network-edge-labels'];
const labelButtons=new Map();
let labelLayoutKey;
const ctx=mapCanvas.getContext('2d');
function port(x,y,dx,dy){
 const range=Math.min((nodeWidth/2+2)/Math.abs(dx||.001),(nodeHeight/2+2)/Math.abs(dy||.001));
 return [x+dx*range,y+dy*range];
}
function quadraticPath(sx,sy,mx,my,ex,ey){
 const path=new Path2D();
 path.moveTo(sx,sy);
 path.quadraticCurveTo(mx,my,ex,ey);
 return {path,sx,sy,ex,ey,mx,my};
}
function geometry(link){
 const branch=branchPorts.get(pairKey(link.from,link.to));
 if(branch){
  const [px,py]=graphNodes[branch.parent];
  const [cx,cy]=graphNodes[branch.child];
  const source=[px+branch.offset,py+nodeHeight/2+2];
  const target=[cx,cy-nodeHeight/2-2];
  const mid=[source[0]*.42+target[0]*.58,(source[1]+target[1])/2];
  return link.from===branch.parent
   ? quadraticPath(...source,...mid,...target)
   : quadraticPath(...target,...mid,...source);
 }
 const [ax,ay]=graphNodes[link.from], [bx,by]=graphNodes[link.to];
 const dx=bx-ax,dy=by-ay;
 const d=Math.hypot(dx,dy);
 const bend=(link.id%2===0?1:-1)*Math.min(112,26+d*.12);
 const nx=-dy/d,ny=dx/d;
 const blockers=Object.entries(graphNodes).filter(([id,[x,y]])=>
  id!==link.from && id!==link.to &&
  x>Math.min(ax,bx)-280 && x<Math.max(ax,bx)+280 &&
  y>Math.min(ay,by)-280 && y<Math.max(ay,by)+280);
 let best=null;
 const anchors=Math.abs(dx)<8||Math.abs(dy)<8 ? [0,bend,-bend,bend*2,-bend*2] : [bend,-bend,bend*2,-bend*2];
 for(const offset of anchors){
  const mx=(ax+bx)/2+nx*offset,my=(ay+by)/2+ny*offset;
  const [sx,sy]=port(ax,ay,mx-ax,my-ay),[ex,ey]=port(bx,by,mx-bx,my-by);
  let score=0;
  const samples=Math.max(12,Math.ceil(d/19));
  for(let i=1;i<samples;i++){
   const t=i/samples, u=1-t;
   const x=u*u*sx+2*u*t*mx+t*t*ex;
   const y=u*u*sy+2*u*t*my+t*t*ey;
   if(blockers.some(([,point])=>Math.abs(x-point[0])<nodeWidth/2+7&&Math.abs(y-point[1])<nodeHeight/2+7)) score++;
  }
  if(!best||score<best.score) best={mx,my,sx,sy,ex,ey,score};
  if(score===0) break;
 }
 const {mx,my,sx,sy,ex,ey}=best;
 return quadraticPath(sx,sy,mx,my,ex,ey);
}
for(const link of connections) link.shape=geometry(link);
function arrow(x,y,angle,color,size){
 ctx.fillStyle=color;
 ctx.beginPath();
 ctx.moveTo(x,y);
 ctx.lineTo(x-Math.cos(angle-.49)*size,y-Math.sin(angle-.49)*size);
 ctx.lineTo(x-Math.cos(angle+.49)*size,y-Math.sin(angle+.49)*size);
 ctx.closePath();
 ctx.fill();
}
function highlighted(link){
 return link.id===graph.hover||link.id===graph.active;
}
function shownEdges(){
 return graph.commonOnly
  ? graph.edges.filter(link=>link.key||link.id===graph.active)
  : graph.edges;
}
function pointOnLine(shape,t){
 const {sx,sy,mx,my,ex,ey}=shape;
 const u=1-t;
 return [u*u*sx+2*u*t*mx+t*t*ex,u*u*sy+2*u*t*my+t*t*ey];
}
function syncArrowLabels(visibleEdges){
 // Keep buttons in place across pan/zoom so keyboard focus and hit targets stay stable.
 const expandedLabels=!graph.commonOnly&&graph.zoom>=.75;
 const prominent=visibleEdges.filter(link=>expandedLabels||link.key||link.id===graph.active||
  (graph.selected&&(link.from===graph.selected||link.to===graph.selected)));
 const key=`${graph.mode}:${graph.commonOnly}:${graph.selected}:${graph.active}:${graph.zoom>=.42}:${expandedLabels}`;
 if(labelLayoutKey===key) return;
 labelLayoutKey=key;
 const showAllShortLabels=graph.mode==='core'||graph.zoom>=.42;
 const list=prominent.filter(link=>showAllShortLabels||link.id===graph.active||graph.selected);
 const placed=[];
 const taken=([x,y],w,h)=>graph.visible.some(id=>{
  const [nx,ny]=graphNodes[id];
  return Math.abs(x-nx)<(w+nodeWidth)/2+3&&Math.abs(y-ny)<(h+nodeHeight)/2+3;
 })||placed.some(p=>Math.abs(x-p.x)<(w+p.w)/2+5&&Math.abs(y-p.y)<(h+p.h)/2+4);
 const available=new Set();
 ctx.save();
 ctx.font='650 12px Arial';
 for(const link of [...list].sort((a,b)=>Number(b.trunk)-Number(a.trunk)||Number(b.key)-Number(a.key))){
  const raw=link.shortLabel;
  const text=chemical(raw);
  const {sx,sy,ex,ey}=link.shape;
  const fastHorizontal=Math.abs(sy-ey)<4&&Math.abs(ex-sx)>60;
  const limit=fastHorizontal ? Math.abs(ex-sx)-7 : 102;
  const textWidth=ctx.measureText(raw).width;
  const width=Math.min(limit,102,Math.max(34,textWidth+11));
  const height=textWidth>width-7?35:22;
  const positions=[.50,.42,.58,.33,.67,.25,.75].flatMap(t=>{
   const [x,y]=pointOnLine(link.shape,t);
   return fastHorizontal?[[x,y-height/2-5],[x,y+height/2+5],[x,y]]:[[x,y]];
  });
  if(!fastHorizontal){
   const length=Math.hypot(ex-sx,ey-sy)||1;
   const dx=10*(ey-sy)/length, dy=10*(sx-ex)/length;
   positions.push(...positions.slice(0,5).flatMap(([x,y])=>[[x+dx,y+dy],[x-dx,y-dy]]));
  }
  const center=positions.find(pos=>!taken(pos,width,height));
  if(!center) continue;
  const [x,y]=center;
  placed.push({x,y,w:width,h:height});
  available.add(link.id);
  let button=labelButtons.get(link.id);
  if(!button){
   button=document.createElement('button');
   button.type='button'; button.className='network-edge-label';
   button.dataset.connection=String(link.id);
   button.dataset.trunk=String(link.trunk);
   button.setAttribute('aria-label',arrowLabel(link));
   button.innerHTML=text;
   labelButtons.set(link.id,button);
   edgeLabels.append(button);
  }
  button.style.left=x+'px'; button.style.top=y+'px'; button.style.width=width+'px';
  button.classList.toggle('muted',!link.key);
  button.setAttribute('aria-pressed',String(link.id===graph.active));
 }
 ctx.restore();
 for(const [id,button] of labelButtons) button.hidden=!available.has(id);
}
function drawGraph(){
 if(!graph.width||!graph.height) return;
 const pixel=mapCanvas.width/graph.width;
 ctx.setTransform(pixel,0,0,pixel,0,0);
 ctx.clearRect(0,0,graph.width,graph.height);
 ctx.save();
 ctx.translate(graph.x,graph.y);
 ctx.scale(graph.zoom,graph.zoom);
 ctx.lineCap='round';
 const visibleEdges=shownEdges();
 for(const link of visibleEdges){
  if(highlighted(link)||link.key) continue;
  drawLink(link,graph.selected&&link.from!==graph.selected&&link.to!==graph.selected);
 }
 for(const link of visibleEdges){
  if(link.key&&!highlighted(link)) drawLink(link,graph.selected&&link.from!==graph.selected&&link.to!==graph.selected);
 }
 for(const link of visibleEdges){
  if(highlighted(link)) drawLink(link,false);
 }
 ctx.restore();
 nodesLayer.style.transform=`translate(${graph.x}px,${graph.y}px) scale(${graph.zoom})`;
 laneLayer.style.transform=nodesLayer.style.transform;
 edgeLabels.style.transform=nodesLayer.style.transform;
 syncArrowLabels(visibleEdges);
 mapCanvas.classList.toggle('over-line',graph.hover!==null);
 ui['map-count'].textContent=`${graph.visible.length} compounds · ${visibleEdges.length} lines`;
 ui['network-zoom'].textContent=Math.round(graph.zoom*100)+'%';
}
function readEdgeColors(){
 const style=getComputedStyle(document.documentElement);
 return Object.fromEntries([
  ['normal','--edge'],['muted','--edge-muted'],['faint','--edge-faint'],
  ['highlight','--edge-highlight'],['path','--edge-path']
 ].map(([name,variable])=>[name,style.getPropertyValue(variable).trim()]));
}
let edgeColors=readEdgeColors();
window.addEventListener('atlas-themechange',()=>{
 edgeColors=readEdgeColors();
 drawGraph();
});
function drawLink(link,faded){
 const {path,sx,sy,ex,ey,mx,my}=link.shape;
 const active=highlighted(link);
 const strong=link.key||Boolean(graph.selected&&!faded);
 const color=edgeColors[active?'highlight':faded?'faint':link.trunk?'path':strong?'normal':'muted'];
 ctx.strokeStyle=color;
 ctx.lineWidth=(active ? 3.5 : faded ? 1 : link.trunk ? 2.7 : strong ? 2.1 : 1.25)/graph.zoom;
 ctx.stroke(path);
 const size=(active?10.5:strong?8:6.2)/graph.zoom;
 if(link.labelFrom===link.from) arrow(ex,ey,Math.atan2(ey-my,ex-mx),color,size);
 else arrow(sx,sy,Math.atan2(sy-my,sx-mx),color,size);
}
function setZoom(value, x=graph.width/2, y=graph.height/2){
 const next=Math.max(.075,Math.min(2.6,value));
 const ratio=next/graph.zoom;
 graph.x=x-(x-graph.x)*ratio;
 graph.y=y-(y-graph.y)*ratio;
 graph.zoom=next;
 drawGraph();
}
function fitMap(initial=false){
 if(!graph.width||!graph.height||!graph.visible.length) return;
 const xs=graph.visible.map(id=>graphNodes[id][0]),ys=graph.visible.map(id=>graphNodes[id][1]);
 const left=Math.min(...xs)-nodeWidth/2-26, right=Math.max(...xs)+nodeWidth/2+26;
 const top=Math.min(...ys)-nodeHeight/2-45, bottom=Math.max(...ys)+nodeHeight/2+28;
 const target=Math.min(graph.width/(right-left),graph.height/(bottom-top),1.1);
 graph.zoom=initial&&graph.mode==='core'&&graph.width<600 ? Math.max(.75,target) : target;
 graph.x=(graph.width-(left+right)*graph.zoom)/2;
 graph.y=(graph.height-(top+bottom)*graph.zoom)/2;
 if(initial&&graph.mode==='core'&&graph.width<600){
  graph.x=22-Math.max(0,108-nodeWidth/2)*graph.zoom;
  graph.y=17-57*graph.zoom;
 }
 graph.cameraReady=true;
 drawGraph();
}
function setFinalProducts(visible){
 graph.showFinalProducts=visible;
 if(!visible&&graph.selected&&!hasOnward(graph.selected)) graph.selected=null;
 if(!visible) graph.active=graph.hover=null;
 document.querySelector('[data-map-action="terminals"]').setAttribute('aria-pressed',String(visible));
}
function renderMap(fit=false){
 for(const button of document.querySelectorAll('[data-map-mode]')){
  button.setAttribute('aria-pressed',String(button.dataset.mapMode===graph.mode));
 }
 labelLayoutKey=null;
 graph.visible=(graph.mode==='core'?[...coreIds]:Object.keys(graphNodes)).filter(id=>graph.showFinalProducts||hasOnward(id));
 const visibleSet=new Set(graph.visible);
 graph.edges=connections.filter(link=>visibleSet.has(link.from)&&visibleSet.has(link.to));
 laneLayer.innerHTML=lanes.map(lane=>`<div class="lane ${lane.className||''}" style="left:${lane.x}px;top:${lane.y}px;width:${lane.w}px;height:${lane.h}px"><span class="lane-label">${esc(lane.name)}</span></div>`).join('');
 nodesLayer.innerHTML=graph.visible.map(id=>{
  const group=byId[id], [x,y]=graphNodes[id];
  return `<button type="button" class="graph-node" data-group="${id}" data-family="${group.family}" aria-pressed="${id===graph.selected}" style="left:${x}px;top:${y}px">${structureImage(group,group.structure)||`<span class="formula">${formatStructure(group.structure)}</span>`}<strong>${esc(group.name)}</strong></button>`;
 }).join('');
 renderSelection();
 if(fit) fitMap();
 else drawGraph();
}
function renderSelection(){
 const item=byId[graph.selected];
 const panel=ui['network-selection'];
 panel.hidden=!item;
 if(!item){
  panel.replaceChildren();
  return;
 }
 const outgoing=adjacency.get(item.id);
 const featured=outgoing.filter(r=>/^(Reimer–Tiemann|Kolbe–Schmitt|Nitration of benzene)/.test(r.name));
 const first=featured.length?featured:outgoing.slice(0,2);
 const itemButton=r=>`<button type="button" data-reaction="${r.id}" class="${featured.includes(r)?'featured-reaction':''}">${esc(r.name)} → ${esc(byId[r.to].name)}</button>`;
 const remaining=outgoing.filter(r=>!first.includes(r));
 panel.innerHTML=`<div class="selection-title"><strong>${esc(item.name)} reactions</strong><button type="button" data-map-action="clear" aria-label="Close compound reactions">×</button></div>
 <div class="connection-list">${first.map(itemButton).join('')}</div>
 ${remaining.length?`<details><summary>${remaining.length} more outgoing reactions</summary><div class="connection-list">${remaining.map(itemButton).join('')}</div></details>`:''}
 <div class="study-tools">${productIds.has(item.id)?`<button type="button" data-study="making" data-compound="${item.id}">Ways to make it</button>`:''}${outgoing.length?`<button type="button" data-study="starting" data-compound="${item.id}">Open in compound lookup</button>`:''}</div>`;
}
function focusCompound(id, origin){
 graph.selected=id; graph.hover=graph.active=null;
 if(!coreIds.has(id)){
  graph.mode='all';
  graph.commonOnly=false;
  document.querySelector('[data-map-action="common"]').setAttribute('aria-pressed','false');
 }
 renderDirectory();
 renderMap();
 if(origin!=='map'){
  const [x,y]=graphNodes[id];
  graph.zoom=Math.max(graph.zoom,graph.width<600?.85:1);
  graph.x=graph.width/2-x*graph.zoom;
  graph.y=graph.height/2-y*graph.zoom;
  drawGraph();
 }
 if(origin==='directory') ui['compound-list'].querySelector('[aria-current=true]')?.focus({preventScroll:true});
 if(origin==='map'){
  ui['network-selection'].querySelector('[data-reaction], [data-study], [data-map-action]').focus({preventScroll:true});
 }
 if(origin==='other') ui['tab-map'].scrollIntoView({block:'start'});
}
function hitLine(x,y){
 const wx=(x-graph.x)/graph.zoom,wy=(y-graph.y)/graph.zoom;
 ctx.save();
 ctx.setTransform(1,0,0,1,0,0);
 let match=null;
 const orderedEdges=graph.selected
  ? [...shownEdges()].sort((a,b)=>Number(a.from===graph.selected||a.to===graph.selected)-Number(b.from===graph.selected||b.to===graph.selected))
  : shownEdges();
 for(const width of [5,12,20]){
  ctx.lineWidth=width/graph.zoom;
  for(let i=orderedEdges.length-1;i>=0;i--){
   if(ctx.isPointInStroke(orderedEdges[i].shape.path,wx,wy)){
    match=orderedEdges[i]; break;
   }
  }
  if(match) break;
 }
 ctx.restore();
 return match;
}
function pointerAt(event){
 const rect=viewport.getBoundingClientRect();
 return [event.clientX-rect.left,event.clientY-rect.top];
}
let drag;
mapCanvas.addEventListener('pointerdown',event=>{
 if(event.button!==0||!event.isPrimary) return;
 const [x,y]=pointerAt(event);
 drag={x,y,left:graph.x,top:graph.y,moved:false};
 mapCanvas.setPointerCapture(event.pointerId);
});
mapCanvas.addEventListener('pointermove',event=>{
 const [x,y]=pointerAt(event);
 if(drag){
  const dx=x-drag.x, dy=y-drag.y;
  const horizontalOnly=event.pointerType==='touch'&&compactMap.matches&&!viewport.classList.contains('pan-map');
  if(horizontalOnly&&Math.abs(dy)>Math.abs(dx)) return;
  if(Math.hypot(dx,dy)>5) drag.moved=true;
  if(!drag.moved) return;
  graph.hover=null;
  graph.x=drag.left+dx; graph.y=drag.top+(horizontalOnly?0:dy);
  viewport.classList.add('dragging');
 }else{
  graph.hover=hitLine(x,y)?.id??null;
 }
 drawGraph();
});
mapCanvas.addEventListener('pointerup',event=>{
 if(!drag) return;
 const moved=drag.moved;
 drag=null;
 viewport.classList.remove('dragging');
 if(moved) return;
 const link=hitLine(...pointerAt(event));
 if(link) showConnection(link,viewport);
});
mapCanvas.addEventListener('pointercancel',()=>{drag=null;viewport.classList.remove('dragging');});
mapCanvas.addEventListener('pointerleave',()=>{graph.hover=null;drawGraph();});
viewport.addEventListener('wheel',event=>{
 if(!event.ctrlKey&&!event.metaKey) return;
 event.preventDefault();
 setZoom(graph.zoom*Math.exp(-event.deltaY*.008),...pointerAt(event));
},{passive:false});
viewport.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!ui['network-selection'].hidden){
  ui['network-selection'].querySelector('[data-map-action="clear"]').click();
  return;
 }
 if(event.target!==viewport) return;
 const shift={ArrowLeft:[45,0],ArrowRight:[-45,0],ArrowUp:[0,45],ArrowDown:[0,-45]}[event.key];
 if(!shift) return;
 event.preventDefault();
 graph.x+=shift[0];graph.y+=shift[1];drawGraph();
});
nodesLayer.addEventListener('focusin',event=>{
 const id=event.target.dataset.group;
 if(!id) return;
 // Absolute nodes can be tabbed to after a pan. Keep the focused one in view.
 viewport.scrollLeft=viewport.scrollTop=0;
 const [x,y]=graphNodes[id], boxX=x*graph.zoom+graph.x, boxY=y*graph.zoom+graph.y;
 if(boxX<35||boxX>graph.width-35||boxY<28||boxY>graph.height-28){
  graph.x=graph.width/2-x*graph.zoom;
  graph.y=graph.height/2-y*graph.zoom;
  drawGraph();
 }
});
function resizeReactionMap(width,height){
 if(!width||!height) return;
 const hadSize=graph.width>0&&graph.height>0;
 if(hadSize){
  graph.x+=(width-graph.width)/2;
  graph.y+=(height-graph.height)/2;
 }
 graph.width=width; graph.height=height;
 const scale=Math.min(window.devicePixelRatio||1,2);
 mapCanvas.width=Math.round(width*scale);
 mapCanvas.height=Math.round(height*scale);
 if(!graph.cameraReady) fitMap(true);
 else drawGraph();
}
new ResizeObserver(([entry])=>{
 resizeReactionMap(entry.contentRect.width,entry.contentRect.height);
}).observe(viewport);

const atlasToolbar=document.querySelector('.toolbar');
function measureToolbar(){
 document.documentElement.style.setProperty('--atlas-nav-height',atlasToolbar.offsetHeight+'px');
}
new ResizeObserver(measureToolbar).observe(atlasToolbar);
measureToolbar();
function switchView(view, scroll=false, updateURL=true){
 for(const list of document.querySelectorAll('[role=tablist]')){
  const buttons=[...list.querySelectorAll('[data-view]')];
  const tabStop=buttons.find(tab=>tab.dataset.view===view)||buttons.find(tab=>tab.tabIndex===0)||buttons[0];
  for(const tab of buttons){
   const current=tab.dataset.view===view;
   tab.setAttribute('aria-selected',String(current));
   tab.tabIndex=tab===tabStop?0:-1;
   ui['view-'+tab.dataset.view].hidden=!current;
  }
 }
 const chapterTab=ui['tab-'+view];
 if(chapterTab.dataset.chapterView){
  if(!chapterTab.dataset.rendered){
   renderChapter(Number(chapterTab.dataset.chapterView));
   chapterTab.dataset.rendered='true';
  }
 }
 const strip=chapterTab.closest('[role=tablist]');
 const start=chapterTab.getBoundingClientRect().left-strip.getBoundingClientRect().left;
 if(start<0||start+chapterTab.offsetWidth>strip.clientWidth) strip.scrollLeft+=start;
 const actionHost=ui[view==='map'?'map-sidebar':'atlas-footer'];
 if(ui['atlas-actions'].parentElement!==actionHost) actionHost.prepend(ui['atlas-actions']);
 if(updateURL) syncViewURL(view);
 if(scroll) ui['view-'+view].scrollIntoView({block:'start',behavior:'instant'});
 document.dispatchEvent(new CustomEvent('atlas-view-change',{detail:view}));
}
function reactionStructures(reaction){
 const [left,right]=reaction.scheme || [];
 return [left||byId[reaction.from].structure,right||byId[reaction.to].structure];
}
function reagentLines(value){
 return value.split(/\s+(?=\d+\.\s)/).map(line=>`<span class="reagent-line">${chemical(line)}</span>`).join('');
}
const byStructure=new Map();
for(const group of compounds){
 if(skeletalArt[group.id] && !byStructure.has(group.structure)) byStructure.set(group.structure,group.id);
}
function structureImage(group,formula,decorative=false,lazy=false){
 const coefficient=formula.match(/^(\d+)\s/);
 const bare=coefficient?formula.slice(coefficient[0].length):formula;
 const asset=skeletalArt[bare]||skeletalArt[formula]||skeletalArt[formula===group.structure?group.id:byStructure.get(bare)];
 if(!asset) return '';
 const alt=decorative?'':formula+' · '+group.name;
 return `<img class="skeletal" src="data:image/png;base64,${asset}" alt="${esc(alt)}" draggable="false"${lazy?' loading="lazy" decoding="async"':''}>`;
}
const routeStructures = {
 alkene: {terminal: 'R–CH=CH2'},
 halo: {primary: 'R–CH2–X', secondary: 'R–CH(X)–R′', tertiary: 'R–C(X)(R′)–R″'},
};
const routeQualifiers = {primary:'Primary',secondary:'Secondary',tertiary:'Tertiary',terminal:'Terminal'};
function flowNode(group, clickable=true, form){
 const attributes=clickable ? `button type="button" data-group="${group.id}"` : 'div';
 const name=routeQualifiers[form]?`${routeQualifiers[form]} ${group.name.toLowerCase()}`:group.name;
 const formula=routeStructures[group.id]?.[form] ?? group.structure;
 return `<${attributes} class="flow-node" data-family="${group.family}">${structureImage(group,formula)||`<span class="formula">${formatStructure(formula)}</span>`}<strong class="compound-name">${esc(name)}</strong></${clickable?'button':'div'}>`;
}
function flowEdge(r){
 const delta=r.carbonChange;
 const carbon=delta==='var'?'Adds carbon':delta?`${delta>0?'+':'−'}${Math.abs(delta)} ${Math.abs(delta)===1?'carbon':'carbons'}`:'';
 return `<button type="button" data-reaction="${r.id}" class="flow-edge" aria-label="${esc([r.name,r.reagent,carbon].filter(Boolean).join(', '))}"><span class="reag">${reagentLines(r.reagent)}${carbon?`<span class="route-carbon">${carbon}</span>`:''}</span></button>`;
}
function setPathOverview(active){
 const panel=ui['path-overview'];
 if(active&&!panel.children.length){
  panel.innerHTML=mainPath.map((id,index)=>{
   const link=index&&linksByPair.get(pairKey(mainPath[index-1],id));
   const arrow=link?`<button type="button" class="flow-edge" data-connection="${link.id}" aria-label="${esc(arrowLabel(link))}"><span class="reag">${esc(link.shortLabel)}</span></button>`:'';
   return arrow+flowNode(byId[id]);
  }).join('');
 }
 panel.hidden=!active;
 viewport.hidden=active;
 if(active) setMapPanning(false);
 else if(!graph.cameraReady) resizeReactionMap(viewport.clientWidth,viewport.clientHeight);
 const toggle=document.querySelector('[data-map-action="path"]');
 toggle.setAttribute('aria-pressed',String(active));
 toggle.textContent=active?'Show full flowchart':'Main pathway only';
}
function setMapPanning(active){
 viewport.classList.toggle('pan-map',active);
 const control=document.querySelector('[data-map-action="pan"]');
 control.setAttribute('aria-pressed',String(active));
 control.textContent=active?'Done panning':'Pan map';
}
function schemeMolecule(group,formula){
 return `<div class="scheme-molecule">${structureImage(group,formula,true)}<span class="formula">${formatStructure(formula)}</span><span class="scheme-name">${esc(group.name)}</span></div>`;
}
function reactionScheme(r){
 const [left,right]=reactionStructures(r);
 return `<div class="scheme" role="group" aria-label="Reaction scheme">${schemeMolecule(byId[r.from],left)}<div class="scheme-arrow"><span class="scheme-reagents">${reagentLines(r.reagent)}</span><span class="reaction-arrow" aria-label="yields" role="img"></span></div>${schemeMolecule(byId[r.to],right)}</div>`;
}
let workedRoute;
function syncViewURL(view){
 let hash=view==='map'?'':'#'+view;
 if(view==='quiz'){
  const quiz=ui['view-quiz'].dataset, params=new URLSearchParams();
  if(quiz.exam!=='jee') params.set('exam',quiz.exam);
  if(quiz.quizMode==='missed') params.set('view','missed');
  if(params.size) hash+='?'+params.toString();
 }
 if(view==='route'){
  const query=new URLSearchParams({from:ui.from.value,to:ui.to.value});
  if(workedRoute) query.set('exercise',workedRoute.ref);
  hash+='?'+query.toString();
 }
 if(location.hash!==hash) history.pushState(null,'',location.pathname+location.search+hash);
}
function restoreSharedView(){
 const [view,search='']=location.hash.slice(1).split('?');
 if(view==='sources'){
  ui.sources.open=true;
  return;
 }
 if(view==='route'){
  const params=new URLSearchParams(search);
  const from=params.get('from'), to=params.get('to'), ref=params.get('exercise');
  if(from&&Array.from(ui.from.options).some(option=>option.value===from)) ui.from.value=from;
  if(to&&productIds.has(to)) ui.to.value=to;
  workedRoute=undefined;
  if(ref){
   const candidates=coverageNotes.filter(note=>note.ref===ref).flatMap(note=>note.points);
   const point=candidates.find(point=>point.steps&&reactions[point.steps[0]].from===from&&reactions[point.steps.at(-1)].to===to);
   if(point) workedRoute={ref,steps:point.steps.map(id=>reactions[id])};
  }
  renderRoutes();
 }
 if(view==='quiz'){
  const params=new URLSearchParams(search);
  document.dispatchEvent(new CustomEvent('atlas-quiz-restore',{detail:{exam:params.get('exam'),view:params.get('view')}}));
 }
 if(!view||ui['tab-'+view]) switchView(view||'map',false,false);
}
function renderRoutes(){
 const from=ui.from.value, to=ui.to.value;
 ui.swap.disabled=!canStartRoute(to)||!productIds.has(from);
 if(!from||!to){
  ui['route-result'].innerHTML='<p class="empty">Choose a starting compound and a target.</p>';
  return;
 }
 if(from===to){
  ui['route-result'].innerHTML='<p class="empty">The start and target are the same compound. Choose a different target to see a conversion.</p>';
  return;
 }
 const example=routeExamples[from+'/'+to]?.map(id=>reactions[id]);
 const results=workedRoute?[workedRoute.steps]:example?[example]:findRoutes(from,to,{adjacency,prefer:preferMainPath});
 if(!results.length){
  const related=studyClassReactions(from,'from').filter(r=>r.to===to);
  ui['route-result'].innerHTML=related.length?`<div class="route-card"><h3>Applicable class reactions for ${esc(byId[from].name)}</h3><p class="route-help">These entries use general structures for the compound class.</p><div class="reagent-list">${related.map(reactionRecord).join('')}</div></div>`:
   `<div class="route-card diagram-empty"><span>No compatible route found within ${routeStepLimit} steps.</span><button class="more" type="button" data-group="${from}">Explore ${esc(byId[from].name)}</button><button class="more" type="button" data-group="${to}">Explore ${esc(byId[to].name)}</button></div>`;
  return;
 }
 ui['route-result'].innerHTML=results.map((route,i)=>{
  const heading=workedRoute?esc(workedRoute.ref)+' · ':example?'Worked example · ':results.length>1?`Route ${i+1} · `:'';
  return `<div class="route-card"><h3>${heading}${route.length} ${route.length===1?'step':'steps'}</h3><div class="flow">${flowNode(byId[route[0].from],true,route[0].requires)}${route.map(r=>flowEdge(r)+flowNode(byId[r.to],true,r.produces)).join('')}</div><ol class="route-notes">${route.map(r=>`<li><b>${esc(r.name)}.</b> ${chemical(r.note)}</li>`).join('')}</ol>${workedRoute?`<button class="more" type="button" data-clear-worked>Show all routes for this pair</button>`:''}</div>`;
 }).join('');
}
function usePreset(a,b,exercise){
 workedRoute=exercise;
 ui.from.value=a; ui.to.value=b;
 switchView('route',true); renderRoutes();
 ui['tab-route'].focus({preventScroll:true});
}
function reactionRecord(r){
 const [left,right]=reactionStructures(r);
 return `<button class="record ${namedTags.has(r.id)?'named':''}" type="button" data-reaction="${r.id}"><span><strong>${esc(r.name)}</strong><span class="record-structure formula">${formatStructure(left)} <span aria-hidden="true">→</span> ${formatStructure(right)}</span><small>${esc(byId[r.from].name)} → ${esc(byId[r.to].name)}</small></span><span class="record-reagent">${reagentLines(r.reagent)}</span></button>`;
}
function renderIndex(){
 const query=ui['reaction-search'].value;
 const chapter=ui.chapter.value;
 const namedOnly=ui['reaction-type'].value==='named';
 const list=reactions.filter(r=>(!chapter||reactionIsInChapter(r,Number(chapter)))
  &&(!namedOnly||namedTags.has(r.id))
  &&matches(query,reactionTerms(r)));
 if(namedOnly) list.sort((a,b)=>a.name.localeCompare(b.name));
 const size=24, total=Math.ceil(list.length/size), offset=state.page*size;
 ui['index-count'].textContent=list.length?`Showing ${offset+1}–${Math.min(offset+size,list.length)} of ${list.length} entries`:'No matching reactions';
 ui['reagent-list'].innerHTML=list.slice(offset,offset+size).map(reactionRecord).join('');
 ui['page-nav'].innerHTML=total>1?`<button type="button" class="more" data-page="-1" ${state.page===0?'disabled':''}>← Previous</button><span>Page ${state.page+1} of ${total}</span><button type="button" class="more" data-page="1" ${state.page+1===total?'disabled':''}>Next →</button>`:'';
}
const schemeKey='<p class="scheme-key">Ph = phenyl (C₆H₅) · Ar = aryl · R = organic group · X = halogen. Schemes follow the main organic products.</p>';
function reactionChapter(reaction, selectedChapter){
 const {chapter,url}=reactionCitation(reaction,selectedChapter);
 return `<a class="chapter-link" href="${url}" target="_blank" rel="noopener">NCERT · ${esc(chapterLabel(chapter))} ↗</a>`;
}
const quickRules=[
 {title:'Markovnikov rule', note:'Halogenation, addition and halogen exchange', reaction:/^(?:Hydrohalogenation|Markovnikov hydration|Acid-catalysed hydration)$/,
  text:'In ordinary ionic addition, H adds to the double-bond carbon that already has more H atoms. The halogen (or OH in acid-catalysed hydration) adds to the other carbon. Check for a more stable carbocation or rearrangement when the example calls for it.'},
 {title:'Peroxide effect', note:'Ring versus side-chain reaction', reaction:/^Kharasch peroxide effect$/,
  text:'With HBr and peroxide, Br goes to the less substituted carbon and H to the more substituted carbon. This peroxide rule applies to HBr.'},
 {title:'Hydroboration–oxidation', note:'Hydration and hydroboration', reaction:/^Hydroboration–oxidation$/,
  text:'Put OH on the less substituted carbon. H and OH add to the same face of the double bond.'},
 {title:'Aldol condensation', note:'Aldol or Cannizzaro', reaction:/^Aldol (?:condensation|dehydration)(?:$| · )/,
  text:'First find the carbonyl, then count outward to α and β. Water leaves using H from α and OH from β. Draw the new C=C between α and β.'},
 {title:'Aqueous or alcoholic KOH?', note:'Aqueous versus alcoholic KOH', reaction:/^(?:Hydrolysis|β-Elimination)$/, substrate:'halo',
  text:'Aqueous KOH usually swaps X for OH. Hot alcoholic KOH usually removes X and a β-H to make a double bond.'},
 {title:'Williamson ether synthesis', note:'Williamson synthesis and which bond HI cleaves', reaction:/^Williamson ether synthesis$/,
  text:'Put the more hindered group on oxygen. Put the leaving group on the methyl or primary partner so SN2 can occur.'},
 {title:'One carbon in or out', note:'Ascending and descending one-carbon series', reaction:/^Cyanide substitution|^Hofmann bromamide degradation$/,
  text:'Adding CN to an alkyl halide adds one carbon. Hofmann bromamide degradation removes the amide carbonyl carbon.'},
 {title:'Spot the iodoform pattern', note:'Tollens, Fehling and iodoform', reaction:/^Iodoform (?:test|reaction)/,
  text:'Look for a methyl ketone, CH3–CO–R, or a group that oxidises to one, CH3–CH(OH)–R. Ethanal and ethanol also give yellow CHI3.'}
];
function quickRule(rule){
 return `<aside class="quick-rule" aria-label="Quick rule"><strong>${esc(rule.title)}</strong>${chemical(rule.text)}</aside>`;
}
function applicableRule(rule,r){
 return (!rule.substrate||rule.substrate===r.from)&&rule.reaction.test(r.name);
}
function reactionQuickRules(r){
 return quickRules.filter(rule=>applicableRule(rule,r)).map(quickRule).join('');
}
function ruleTerms(rule){
 return rule.title+' '+rule.text;
}
function reactionTerms(r){
 return [r.name,namedTags.get(r.id),r.reagent,r.note,terms(byId[r.from]),terms(byId[r.to]),
  ...quickRules.filter(rule=>applicableRule(rule,r)).map(ruleTerms)].join(' ');
}
const {atlasAccountBridge, connectRevisionEditors, flushRevisionDrafts, releaseRevisionPictures, renderReview, revisionMarkup} =
 initializeReview({ui, detail, reactionRecord, getQuizAccount: () => quizAccountBridge});

function openReactionDetails(){
 detail.showModal();
 detail.querySelector('[data-close]').focus();
 connectRevisionEditors();
}
function closeReactionDetails(){
 flushRevisionDrafts();
 releaseRevisionPictures();
 if(dialogAnchor?.closest('#review-list')){
  const id=dialogAnchor.dataset.reaction;
  renderReview();
  (ui['review-list'].querySelector(`[data-reaction="${id}"]`)||
   ui['review-filters'].querySelector('[aria-pressed="true"]')).focus({preventScroll:true});
 }else{
  renderReview();
  dialogAnchor?.focus({preventScroll:true});
 }
}

function showReaction(r, anchor, selectedChapter){
 dialogAnchor=anchor;
 ui['dialog-title'].textContent=r.name;
 ui['dialog-body'].innerHTML=`${reactionScheme(r)}${reactionQuickRules(r)}<p>${chemical(r.note)}</p>${mechanismMarkup(r)}${reactionChapter(r, selectedChapter)}<button type="button" class="more show-on-map" data-show-reaction="${r.id}">Show line on map</button>${revisionMarkup(r,true)}${schemeKey}`;
 openReactionDetails();
}
function showConnection(link,anchor){
 graph.active=link.id;
 graph.hover=null;
 drawGraph();
 dialogAnchor=anchor;
 ui['dialog-title'].textContent=connectionLabel(link);
 const directions=link.both ? [[link.from,link.to],[link.to,link.from]]:[[link.from,link.to]];
 ui['dialog-body'].innerHTML=directions.map(([from,to])=>{
  const methods=link.methods.filter(reaction=>reaction.from===from);
 return `<section class="method-section"><h3>${esc(byId[from].name)} → ${esc(byId[to].name)}</h3>${methods.map(r=>`<article class="method-card"><h4>${esc(r.name)}</h4>${reactionScheme(r)}${reactionQuickRules(r)}<p>${chemical(r.note)}</p>${mechanismMarkup(r)}${reactionChapter(r)}${revisionMarkup(r)}</article>`).join('')}</section>`;
 }).join('')+schemeKey;
 openReactionDetails();
}
const study={mode:'starting',compound:'cn'};
const reactionOrder = r => r.chapter*10000+r.id;
// These links are for study lookup. Generic templates do not enter the exact conversion graph.
const studyProfiles=[
 {ids:'acetone acetophenone',group:'ket',
  from:'alc3 alkane iodoform aldol cyanohydrin bisulfite oxime hydrazone phenylhydrazone dnp semicarbazone imine cyclic_ketal',
  to:'alc2 alkyne acidcl cn cyclic_ketal'},
 {ids:'benzophenone cyclohexanone',group:'ket',
  from:'alc3 alc2 alkane cyanohydrin oxime hydrazone phenylhydrazone dnp semicarbazone imine cyclic_ketal',
  to:'alc2 cyclic_ketal'},
 {ids:'acetaldehyde',group:'ald',
  from:'alc2 alkane carboxylate aldol cyanohydrin bisulfite hemi oxime hydrazone phenylhydrazone dnp semicarbazone imine',
  to:'alc1 acidcl cn ester acetal'},
 {ids:'benzaldehyde',group:'ald',
  from:'carboxylate bisulfite hemi oxime hydrazone phenylhydrazone dnp semicarbazone imine',
  to:'alc1 acidcl cn ester acetal',omit:/Fehling/},
 {ids:'etoh propanol1',group:'alc1',
  from:'halo alkene ald acid alkoxide ester iodo',to:'halo alkene mg formaldehyde ald acid ester'},
 {ids:'propanol2 phenylethanol',group:'alc2',
  from:'halo alkene ket iodoform alkoxide',to:'halo alkene mg ald ket'},
 {ids:'ethanenitrile propanenitrile benzylcyanide',group:'cn',from:'ald ket amide acid amine1 carboxylate',to:'halo'},
 {ids:'benzonitrile',group:'cn',from:'ald ket amide acid amine1 carboxylate'},
 {ids:'acetic propanoic',group:'acid',from:'carboxylate acidcl anhydride ester amide alc1 alphaacid',
  to:'alc1 ald cn mg acidcl anhydride ester amide carboxylate'},
 {ids:'benzo',group:'acid',from:'carboxylate acidcl anhydride ester amide alc1',
  to:'alc1 ald cn mg acidcl anhydride ester amide carboxylate'},
 {ids:'ethanamine propylamine',group:'amine1',from:'amine2 ammonium subamide nc alc1 hin1',
  to:'halo no2 cn amide nphthalimide ammonium'}
];
const studyClassById=new Map(studyProfiles.flatMap(profile=>profile.ids.split(' ').map(id=>[id,profile])));
function studyClassReactions(id,scope){
 const profile=studyClassById.get(id);
 if(!profile?.[scope]) return [];
 const opposite=scope==='from'?'to':'from';
 const endpoints=profile[scope].split(' ');
 return reactions.filter(r=>r[scope]===profile.group&&endpoints.includes(r[opposite])&&!profile.omit?.test(r.name));
}
function studyCompoundOptions(){
 const select=ui['study-compound'];
 const query=ui['study-search'].value;
 const normalized=norm(query);
 const exact=group=>[group.name,group.formula,group.structure,group.alias].some(value=>value&&norm(value)===normalized);
 const scope=study.mode==='making'?'to':'from';
 const allowed=id=>(scope==='to'?productIds.has(id):hasOnward(id))||studyClassReactions(id,scope).length;
 const matching=ordered.filter(group=>matches(query,terms(group)));
 const filtered=matching.filter(group=>allowed(group.id)||group.id===study.compound||normalized&&exact(group));
 if(normalized&&!filtered.length) filtered.push(...matching);
 if(normalized) filtered.sort((a,b)=>Number(exact(b))-Number(exact(a))
  || Number(norm(b.name).startsWith(normalized))-Number(norm(a.name).startsWith(normalized))
  || a.name.localeCompare(b.name));
 select.innerHTML='<option value="">Choose a compound</option>'+filtered.map(group=>`<option value="${group.id}">${esc(group.name)} · ${chemical(group.structure)}</option>`).join('');
 if(normalized&&filtered.length&&exact(filtered[0])){
  study.compound=filtered[0].id;
 }else if(!filtered.some(group=>group.id===study.compound)){
  study.compound=normalized&&filtered.length?filtered[0].id:'';
 }
 select.value=study.compound;
}
function setStudyMode(mode){
 study.mode=mode;
 if(mode==='reagent') ui['study-filters'].open=true;
 else studyCompoundOptions();
 for(const button of document.querySelectorAll('[data-study-mode]')){
  button.setAttribute('aria-pressed',String(button.dataset.studyMode===mode));
 }
 for(const key of ['study-compound','study-search']){
  ui[key].disabled=mode==='reagent';
 }
 renderStudy();
}
function openStudy(mode,id){
 study.compound=id;
 ui['study-search'].value='';
 ui['study-reagent'].value='';
 ui['study-filters'].open=false;
 setStudyMode(mode);
 switchView('compounds',true);
 ui['tab-compounds'].focus({preventScroll:true});
}
function reagentMatches(query,r){
 const aliases=(/LiAlH4/.test(r.reagent)?' lithium aluminium aluminum hydride LAH':'')
  +(/NaBH4/.test(r.reagent)?' sodium borohydride':'')
  +(/DIBAL/i.test(r.reagent)?' diisobutylaluminium hydride':'')
  +(/\bPCC\b/.test(r.reagent)?' pyridinium chlorochromate':'')
  +(/Zn\(Hg\)/.test(r.reagent)?' zinc amalgam':'')
  +(/\bKCN\b/.test(r.reagent)?' potassium cyanide':'')
  +(/KMnO4/.test(r.reagent)?' potassium permanganate':'');
 return matches(query,r.reagent+' '+aliases);
}
function studyMolecule(group,formula,direction){
 return `<div class="study-molecule"><button type="button" class="study-compound" data-study="${direction}" data-compound="${group.id}">${esc(group.name)} ↗</button>${structureImage(group,formula,true,true)}<span class="formula">${formatStructure(formula)}</span></div>`;
}
function studyTable(rows,label){
 return `<div class="study-table-wrap"><table class="study-table" aria-label="${esc(label)}">
 <thead><tr><th scope="col">Reaction</th><th scope="col">Starting compound</th><th scope="col">Reagents &amp; conditions</th><th scope="col">Product</th></tr></thead>
 <tbody>${rows.map(r=>{
  const [left,right]=reactionStructures(r);
  return `<tr><td data-column="Reaction"><span><button type="button" class="study-reaction" data-reaction="${r.id}">${esc(r.name)}</button></span></td>
  <td data-column="Starting compound" data-slot="from">${studyMolecule(byId[r.from],left,'starting')}</td>
  <td data-column="Reagents"><span>${reagentLines(r.reagent)}</span></td>
  <td data-column="Product" data-slot="to">${studyMolecule(byId[r.to],right,'making')}</td></tr>`;
 }).join('')}</tbody></table></div>`;
}
function renderStudy(){
 const reagent=ui['study-reagent'].value;
 const reagentMode=study.mode==='reagent';
 const outgoing=study.mode!=='making';
 const id=reagentMode?'':ui['study-compound'].value;
 const scope=outgoing?'from':'to';
 const panel=ui['study-result'];
 if(!id&&(!reagentMode||!reagent.trim())){
  panel.innerHTML='<p class="study-small">'+(reagentMode?'Enter a reagent to see all of its uses.':(ui['study-search'].value.trim()?'No compounds match your search.':'Choose a compound to list its reactions.'))+'</p>';
  return;
 }
 const exact=id?reactions.filter(r=>r[scope]===id):reactions;
 const rows=exact.filter(r=>reagentMatches(reagent,r)).sort((a,b)=>reactionOrder(a)-reactionOrder(b));
 const templates=studyClassReactions(id,scope).filter(r=>reagentMatches(reagent,r)
  &&!exact.some(s=>s.name===r.name&&s.reagent===r.reagent));
 const group=byId[id];
 const title=group?esc(group.name):'Uses of '+esc(reagent);
 const heading=group?`<strong>${title}</strong> <span class="study-formula-inline formula">${formatStructure(group.structure)}</span>`:`<strong>${title}</strong>`;
 const otherMode=outgoing?'making':'starting';
 const hasOther=id&&(reactions.some(r=>r[outgoing?'to':'from']===id)||studyClassReactions(id,outgoing?'to':'from').length);
 const empty=reagent.trim()?'No reactions match this reagent filter.':
  outgoing?`No reactions starting with ${title} are listed.`:`No reactions producing ${title} are listed.`;
 const jump=hasOther?` <button class="more" type="button" data-study="${otherMode}" data-compound="${id}">${outgoing?'See ways to make it':'See reactions from it'}</button>`:'';
 const profile=studyClassById.get(id);
 const classSection=templates.length?`<section class="study-reference"><h3>Applicable ${esc(byId[profile.group].name.toLowerCase())} reactions</h3>
 <p>These entries show the general structures for this compound class.</p>${studyTable(templates,'Applicable class reactions')}</section>`:'';
 panel.innerHTML=`<div class="study-meta"><div>${heading} <span class="study-count">· ${rows.length} ${reagentMode?'uses':'direct entries'}${templates.length?` + ${templates.length} class reactions`:''}</span></div></div>${
  rows.length?studyTable(rows,outgoing?'Reactions from the selection':'Reactions producing the selection'):
  templates.length?'':`<div class="empty">${reagentMode?'No uses match this reagent search.':empty}${jump}</div>`
 }${classSection}`;
}
function initializeStudy(){
 studyCompoundOptions();
 ui['study-search'].addEventListener('input',()=>{
  studyCompoundOptions();
  renderStudy();
 });
 ui['study-compound'].addEventListener('change',()=>{
  study.compound=ui['study-compound'].value;
  renderStudy();
 });
 ui['study-reagent'].addEventListener('input',renderStudy);
 setStudyMode('starting');
 ui['coverage-chapter'].innerHTML=ui.chapter.innerHTML;
 for(const control of [ui['coverage-chapter'],ui['coverage-search']]){
  control.addEventListener(control.tagName==='SELECT'?'change':'input',renderCoverage);
 }
}
function coverageCard(note,featuredRules=[]){
 const steps=note.chapter===7&&note.ref==='Ex. 7.19'?[
  ['Protonate the alcohol','CH3–CH2–OH + H⁺ ⇌ CH3–CH2–OH2⁺','An oxygen lone pair takes up a proton.'],
  ['Lose water','CH3–CH2–OH2⁺ → CH3–CH2⁺ + H2O','The C–O bond breaks and its electron pair goes with oxygen. NCERT shows this as the slow step.'],
  ['Form ethene and regenerate the acid','CH3–CH2⁺ → CH2=CH2 + H⁺','The neighbouring C–H bond supplies the electrons for the C=C bond as a proton is lost.']
 ]:[];
 const mechanism=steps.length?`<ol class="mechanism-steps">${steps.map(([title,equation,description])=>`<li><strong>${esc(title)}</strong><span class="formula">${chemical(equation)}</span><p>${esc(description)}</p></li>`).join('')}</ol>`:'';
 const points=note.points;
 const body=points.length===1&&!points[0].label?`<p>${chemical(points[0].text)}</p>`:`<ul class="coverage-points" role="list">${points.map(({label,text,steps})=>{
  const action=steps?`<button type="button" class="worked-link" data-worked-route="${steps.join(',')}" data-exercise="${esc(note.ref)}" aria-label="Open worked conversion to ${esc(label)}">Open worked conversion ↗</button>`:'';
  return label?`<li class="coverage-point has-label"><strong>${chemical(label)}</strong><div>${chemical(text)}${action}</div></li>`:
   `<li class="coverage-point">${chemical(text)}</li>`;
 }).join('')}</ul>`;
 const rules=quickRules.filter(rule=>rule.note===note.title&&!featuredRules.includes(rule)).map(quickRule).join('');
 return `<article class="coverage-item"><span class="coverage-tag">${esc(note.kind)} · ${esc(note.ref)}</span><h4>${esc(note.title)}</h4>${rules}${body}${mechanism}<div class="coverage-actions"><a href="${chapterUrl(note.chapter)}#page=${note.page}" target="_blank" rel="noopener">Textbook page ↗</a>${note.compound?`<button type="button" class="more" data-study="starting" data-compound="${note.compound}">Reactions from ${esc(byId[note.compound].name)}</button>`:''}</div></article>`;
}
function matchesCoverage(query,note){
 const rules=quickRules.filter(rule=>rule.note===note.title).map(ruleTerms);
 const points=note.points.flatMap(point=>[point.label,point.text]);
 return matches(query,[note.title,note.kind,note.ref,chapters[note.chapter],...points,...rules].join(' '));
}
function updateChapterScroll(){
 const strip=ui['chapter-tabs'];
 const controls=ui['chapter-scroll'];
 const extra=controls.hidden?0:controls.offsetWidth+parseFloat(getComputedStyle(controls.parentElement).columnGap);
 controls.hidden=strip.scrollWidth-strip.clientWidth-extra<=1;
 const max=strip.scrollWidth-strip.clientWidth;
 const [back,next]=controls.querySelectorAll('button');
 back.disabled=strip.scrollLeft<=1;
 next.disabled=strip.scrollLeft>=max-1;
}
function hydrocarbonFlowchart(){
 const paths=[[371,363],[393],[369],[370]];
 return `<details class="coverage-unit hydrocarbon-flowchart"><summary>Hydrocarbon flowchart</summary>
  <div class="route-result">${paths.map(ids=>{
   const route=ids.map(id=>reactions[id]);
   return `<div class="flow">${flowNode(byId[route[0].from],true,route[0].requires)}${route.map(r=>flowEdge(r)+flowNode(byId[r.to],true,r.produces)).join('')}</div>`;
  }).join('')}</div></details>`;
}
function initializeChapterTabs(){
 const labels={6:'Haloalkanes & haloarenes',7:'Alcohols, phenols & ethers',8:'Carbonyls & acids',9:'Amines',10:'Biomolecules',12:'Organic basics',13:'Hydrocarbons'};
 const bookNumber=chapter=>chapter===12?8:chapter===13?9:chapter;
 const chapterCaption=chapter=>`Class ${class11ChapterIds.includes(chapter)?11:12} · Chapter ${bookNumber(chapter)}`;
 const tabButtons=ids=>ids.map((number,i)=>
  `<button type="button" role="tab" id="tab-chapter-${number}" aria-controls="view-chapter-${number}" aria-label="${chapterCaption(number)} · ${esc(chapters[number])}" aria-selected="false" tabindex="${i===0?0:-1}" data-view="chapter-${number}" data-chapter-view="${number}"><span>${bookNumber(number)}</span>${esc(labels[number])}</button>`
 ).join('');
 ui['class11-chapter-tabs'].innerHTML=tabButtons(class11ChapterIds);
 ui['chapter-tabs'].innerHTML=tabButtons(class12ChapterIds);
 ui['chapter-panels'].innerHTML=chapterOrder.map(number=>
  `<section class="panel chapter-panel" role="tabpanel" id="view-chapter-${number}" aria-labelledby="tab-chapter-${number}" data-source-chapter="${number}" hidden>
   <div class="section-head"><div><p class="chapter-number">${chapterCaption(number)}</p><h2>${esc(chapters[number])}</h2></div><a class="chapter-source" href="${chapterUrl(number)}" target="_blank" rel="noopener">Open NCERT chapter ↗</a></div>
   <div class="study-panel"><label class="search chapter-search">Search this chapter<input type="search" id="chapter-${number}-search" placeholder="Compound, reaction, reagent, or topic" autocomplete="off"></label>
   <div id="chapter-${number}-rules" aria-live="polite"></div>
   ${number===13?hydrocarbonFlowchart():''}
   <details class="coverage-unit chapter-notes" ${number===12?'open':''}><summary id="chapter-${number}-notes-label">Chapter notes and special cases</summary><div class="coverage-cards" id="chapter-${number}-notes"></div></details>
   <h3 class="chapter-reaction-title">Reactions</h3><p class="reference-count" id="chapter-${number}-count" aria-live="polite"></p><div class="reagent-list" id="chapter-${number}-reactions"></div><div class="chapter-more" id="chapter-${number}-more"></div></div>
  </section>`
 ).join('');
 for(const element of document.querySelectorAll('#class11-chapter-tabs [id], #chapter-tabs [id], #chapter-panels [id]')){
  ui[element.id]=element;
 }
 for(const number of Object.keys(chapters)){
  ui[`chapter-${number}-search`].addEventListener('input',()=>{
   state.chapterLimits.delete(Number(number));
   renderChapter(Number(number));
  });
 }
 ui['chapter-tabs'].addEventListener('scroll',updateChapterScroll,{passive:true});
 new ResizeObserver(updateChapterScroll).observe(ui['chapter-tabs']);
 updateChapterScroll();
}
function renderChapter(chapter){
 const value=ui[`chapter-${chapter}-search`].value;
 const chapterReactions=reactions.filter(r=>reactionIsInChapter(r,chapter));
 const rows=chapterReactions.filter(r=>matches(value,reactionTerms(r)));
 const notes=coverageNotes.filter(note=>note.chapter===chapter&&matchesCoverage(value,note));
 const featuredRules=norm(value).length>=3?quickRules.filter(rule=>
  matches(value,ruleTerms(rule))&&(notes.some(note=>note.title===rule.note)
   ||chapterReactions.some(r=>applicableRule(rule,r)))):[];
 ui[`chapter-${chapter}-rules`].innerHTML=featuredRules.map(quickRule).join('');
 ui[`chapter-${chapter}-count`].textContent=rows.length===1?'1 reaction':`${rows.length} reactions`;
 const limit=state.chapterLimits.get(chapter)||12;
 ui[`chapter-${chapter}-reactions`].innerHTML=rows.length?rows.slice(0,limit).map(reactionRecord).join(''):'<p class="empty">No reactions match your search.</p>';
 ui[`chapter-${chapter}-more`].innerHTML=rows.length>limit
  ?`<button type="button" class="more" data-chapter-more="${chapter}">Show ${Math.min(12,rows.length-limit)} more</button>`:'';

 const label=ui[`chapter-${chapter}-notes-label`];
 label.textContent=`Chapter notes and special cases · ${notes.length}`;
 if(value.trim()&&notes.length&&(class11ChapterIds.includes(chapter)||!rows.length||notes.some(note=>note.ref==='Ex. 7.19'))) label.parentElement.open=true;
 ui[`chapter-${chapter}-notes`].innerHTML=notes.length?notes.map(note=>coverageCard(note,featuredRules)).join(''):'<p class="empty">No chapter notes match your search.</p>';
}
function renderCoverage(){
 const q=ui['coverage-search'].value;
 const chapter=ui['coverage-chapter'].value;
 const rows=coverageNotes.filter(note=>(!chapter||String(note.chapter)===chapter)&&matchesCoverage(q,note));
 ui['coverage-result'].innerHTML=rows.length?chapterOrder.map(n=>{
  const notes=rows.filter(note=>note.chapter===n);
  if(!notes.length) return '';
  return `<details class="coverage-unit" ${q||chapter?'open':''}><summary>${esc(chapterLabel(n))} · ${notes.length} topics</summary><div class="coverage-cards">${notes.map(note=>coverageCard(note)).join('')}</div></details>`;
 }).join(''):'<p class="empty">No checklist topics match this search.</p>';
}
function showReductionComparison(anchor){
 dialogAnchor=anchor;
 const methods=reactions.filter(r=>r.from==='ket'&&r.to==='alkane'&&/Clemmensen|Wolff/.test(r.name));
 ui['dialog-title'].textContent='Clemmensen vs. Wolff–Kishner';
 ui['dialog-body'].innerHTML=`<p>Both replace C=O with two hydrogen atoms. A ketone gives a –CH₂– unit. For an aldehyde, the terminal –CHO becomes –CH₃.</p>${methods.map(r=>`<article class="method-card"><h4>${esc(r.name)} · ${r.name.startsWith('Clemmensen')?'acidic':'basic'} medium</h4>${reactionScheme(r)}<p>${chemical(r.note)}</p>${mechanismMarkup(r)}${reactionChapter(r)}${revisionMarkup(r)}</article>`).join('')}${schemeKey}`;
 openReactionDetails();
}

function renderNamedReactions(){
 const query=ui['named-search'].value;
 const chapter=ui['named-chapter'].value;
 const testsOnly=/^(Lucas reaction|Tollens|Fehling|Hinsberg|2,4-DNPH test|Iodoform test)/i;
 const results=reactions.filter(r=>namedTags.has(r.id)&&!testsOnly.test(r.name)
  &&(!chapter||reactionIsInChapter(r,Number(chapter)))
  &&matches(query,reactionTerms(r)))
  .sort((a,b)=>a.name.localeCompare(b.name));
 const groups=new Map();
 for(const reaction of results){
  const key=reaction.name+'/'+reaction.chapter;
  if(!groups.has(key)) groups.set(key,[]);
  groups.get(key).push(reaction);
 }
 ui['named-count'].textContent=groups.size+' '+(groups.size===1?'named reaction':'named reactions');
 function namedScheme(r){
  const [from,to]=reactionStructures(r);
  return `<div class="named-scheme">
   <button type="button" class="study-reaction named-equation" data-reaction="${r.id}" aria-label="${esc(`${from} produces ${to}. View reaction details.`)}">
    <span class="formula">${formatStructure(from)}</span>
    <span class="scheme-direction" aria-hidden="true">→</span>
    <span class="formula">${formatStructure(to)}</span>
   </button>
   <dl class="named-reagent"><dt>Reagents</dt><dd>${reagentLines(r.reagent)}</dd></dl>
  </div>`;
 }
 ui['named-result'].innerHTML=groups.size?[...groups.values()].map(([first,...variants])=>
  `<article class="named-entry"><div class="named-title"><h3><button class="study-reaction" type="button" data-reaction="${first.id}">${esc(first.name)}</button></h3><span>${esc(chapterLabel(first.class11?13:first.chapter))}</span></div>
  ${namedScheme(first)}${variants.length?`<details class="named-variants"><summary>${variants.length} more ${variants.length===1?'example':'examples'}</summary>${variants.map(namedScheme).join('')}</details>`:''}</article>`
 ).join(''):'<p class="empty">No named reactions match.</p>';
}
const identificationTests=[
 ['Alcohols','Lucas test','Classify primary, secondary and tertiary alcohols','Concentrated HCl and ZnCl2','Tertiary alcohol gives immediate cloudiness. Secondary alcohol turns cloudy after a few minutes.','A primary alcohol typically stays clear at room temperature. The cloudiness is insoluble alkyl chloride.','Lucas reaction · secondary alcohol'],
 ['Carbonyl compounds','2,4-DNPH test','Detect an aldehyde or ketone','2,4-Dinitrophenylhydrazine in acidic medium','Yellow, orange or red precipitate of a hydrazone.','Both aldehydes and ketones can respond, so use another test to tell them apart.','2,4-DNPH test'],
 ['Carbonyl compounds','Tollens’ test','Distinguish aldehydes from ordinary ketones','Fresh ammoniacal AgNO3, warm','Aldehyde gives a silver mirror.','Most ordinary ketones show no mirror. Reducing sugars can also give a positive result.','Tollens’ test'],
 ['Carbonyl compounds','Fehling’s test','Detect most aliphatic aldehydes','Fehling A and B, warm','Reddish-brown Cu2O precipitate.','Aromatic aldehydes generally give a negative result. Reducing sugars can also react.','Fehling’s test'],
 ['Carbonyl compounds','Iodoform test','Detect a methyl ketone or a group that oxidises to one','I2 and aqueous NaOH, warm','Yellow CHI3 precipitate. Ethanal and ethanol also respond.','Use this to distinguish, for example, pentan-2-one and pentan-3-one.','Iodoform reaction'],
 ['Phenols & acids','Bromine water test','Identify phenol in the relevant comparison','Bromine water','White precipitate of 2,4,6-tribromophenol.','Aniline can also give a white tribromo product, and other groups can decolourise bromine.','Bromination in water'],
 ['Phenols & acids','Sodium hydrogencarbonate test','Distinguish an ordinary carboxylic acid from phenol or an ester','Aqueous NaHCO3','Effervescence from CO2.','Ordinary phenol and neutral esters do not give this result.','Acid–base reaction','acid'],
 ['Amines','Carbylamine test','Identify a primary amine','CHCl3 and alcoholic KOH, heat','Forms an isocyanide with a characteristic offensive odour.','Secondary and tertiary amines do not form the isocyanide.','Carbylamine reaction'],
 ['Amines','Hinsberg test','Classify primary, secondary and tertiary amines','Benzenesulphonyl chloride, then check in alkali and dilute acid','Primary gives a sulphonamide soluble in alkali; secondary gives an insoluble sulphonamide.','Tertiary amine forms no sulphonamide and dissolves in dilute acid as an amine salt.','Hinsberg test'],
 ['Amines','Nitrous acid test','Compare primary aliphatic and aromatic amines','NaNO2 and dilute HCl; keep aromatic diazotisation cold','Primary aliphatic amine liberates N2 and commonly gives alcohol. A primary aromatic amine forms a diazonium salt at 273–278 K.','The aliphatic diazonium intermediate is unstable; product mixtures are possible.','Diazotisation'],
 ['Unsaturation','Bromine decolourisation','Detect alkene unsaturation in the illustrated reaction','Br2 in CCl4','Bromine colour disappears as the vicinal dibromide forms.','Use the observation with context, since other reactions can also decolourise bromine.','Halogen addition'],
 ['Unsaturation','Baeyer’s test','Screen for an oxidisable double bond','Cold dilute alkaline KMnO4','The purple colour disappears. An alkene forms a vicinal diol.','Other oxidisable groups can also decolourise permanganate.','Baeyer oxidation'],
 ['Carbohydrates','Reducing-sugar tests','Distinguish reducing and non-reducing sugars','Tollens’ or Fehling’s reagent','Glucose, fructose, maltose and lactose are reducing sugars.','Sucrose is non-reducing before hydrolysis.','Sucrose hydrolysis']
];
const identificationPairs=[
 ['Ethane','Ethene',['Baeyer’s test','Purple colour persists.','Purple colour disappears as a vicinal diol forms.']],
 ['Propanal','Propanone (acetone)',['Tollens’ test','Silver mirror.','No silver mirror.']],
 ['Acetophenone','Benzophenone',['Iodoform test','Yellow CHI3 precipitate.','No yellow precipitate.']],
 ['Phenol','Benzoic acid',['Sodium hydrogencarbonate test','No effervescence.','Effervescence from CO2.']],
 ['Benzoic acid','Ethyl benzoate',['Sodium hydrogencarbonate test','Effervescence from CO2.','No effervescence.']],
 ['Pentan-2-one (2-pentanone)','Pentan-3-one (3-pentanone)',['Iodoform test','Yellow CHI3 precipitate.','No yellow precipitate.']],
 ['Benzaldehyde','Acetophenone',['Tollens’ test','Silver mirror.','No silver mirror.']],
 ['Ethanal (acetaldehyde)','Propanal',['Iodoform test','Yellow CHI3 precipitate.','No yellow precipitate.']],
 ['Phenol','Aniline',
  ['Carbylamine test','No isocyanide forms.','Phenyl isocyanide forms.',false,'aniline'],
  ['Bromine water test','White precipitate of 2,4,6-tribromophenol.','White precipitate of 2,4,6-tribromoaniline.',true]]
];
function renderTestPair(left,right,[test,first,second,same,example]){
 const [, , ,reagent, , ,reaction,from]=identificationTests.find(entry=>entry[1]===test);
 const entry=reactions.find(r=>r.name===reaction&&(!(example||from)||r.from===(example||from)));
 const verdict=same?'Same observation · does not distinguish this pair':'Distinguishes this pair';
 return `<article class="test-card"><h3>${esc(test)}</h3><p class="pair-verdict ${same?'same':''}">${verdict}</p><dl><div><dt>Reagent</dt><dd>${chemical(reagent)}</dd></div>
 <div><dt>${esc(left)}</dt><dd>${chemical(first)}</dd></div><div><dt>${esc(right)}</dt><dd>${chemical(second)}</dd></div></dl>
 ${entry?`<button class="more" type="button" data-reaction="${entry.id}">Open related reaction ↗</button>`:''}</article>`;
}
function renderIdentification(){
 const query=ui['tests-search'].value;
 const group=ui['tests-group'].value;
 const picked=ui['test-pair'].value;
 const phrase=' '+norm(query)+' ';
 const contains=name=>name.split(/[()]/).some(alias=>alias.trim()&&phrase.includes(' '+norm(alias)+' '));
 const knownNameMatches=new Set(ordered.filter(compound=>contains(compound.name)).map(compound=>norm(compound.name)));
 const cards=identificationPairs.flatMap(([left,right,...tests],index)=>{
  for(const name of [left,right]){
   if(contains(name)) knownNameMatches.add(norm(name.split('(')[0]));
  }
  if(picked!==''?Number(picked)!==index:!(contains(left)&&contains(right))) return [];
  return tests.filter(([test])=>!group||identificationTests.find(entry=>entry[1]===test)[0]===group)
   .map(result=>renderTestPair(left,right,result));
 });
 const comparing=picked!==''||knownNameMatches.size>=2;
 ui['test-pair-result'].innerHTML=cards.length?`<div class="pair-results">${cards.join('')}</div>`:
  comparing?'<p class="empty">No side-by-side comparison is listed for this pair and filter.</p>':'';
 ui['tests-result'].hidden=comparing;
 ui['tests-count'].hidden=comparing;
 if(comparing) return;
 const rows=identificationTests.filter(test=>(!group||group===test[0])&&matches(query,test.join(' ')));
 ui['tests-count'].textContent=rows.length?rows.length+' '+(rows.length===1?'test':'tests'):'';
 ui['tests-result'].innerHTML=rows.length?rows.map(([family,name,aim,reagent,positive,distinction,reaction,from])=>{
  const entry=reactions.find(r=>r.name===reaction&&(!from||r.from===from));
  return `<article class="test-card"><p class="test-group">${esc(family)}</p><h3>${esc(name)}</h3><p>${esc(aim)}</p>
  <dl><div><dt>Reagent</dt><dd>${chemical(reagent)}</dd></div><div><dt>Positive result</dt><dd>${chemical(positive)}</dd></div><div><dt>How to distinguish</dt><dd>${chemical(distinction)}</dd></div></dl>
  ${entry?`<button class="more" type="button" data-reaction="${entry.id}">Open related reaction ↗</button>`:''}</article>`;
 }).join(''):'<p class="empty">No identification tests match.</p>';
}
function initializeReferenceTabs(){
 if(!ui['mechanism-list'].children.length || new URLSearchParams(location.search).get('mechanisms')==='preview'){
  ui['mechanism-list'].innerHTML=mechanismLibraryMarkup();
 }
 ui['named-chapter'].innerHTML=ui.chapter.innerHTML;
 ui['tests-group'].innerHTML='<option value="">All compound classes</option>'+[...new Set(identificationTests.map(test=>test[0]))].map(group=>`<option>${esc(group)}</option>`).join('');
 ui['named-search'].addEventListener('input',renderNamedReactions);
 ui['named-chapter'].addEventListener('change',renderNamedReactions);
 ui['test-pair'].innerHTML='<option value="">All tests</option>'+identificationPairs.map(([left,right],index)=>`<option value="${index}">${esc(left)} and ${esc(right)}</option>`).join('');
 for(const [id,event] of [['tests-search','input'],['tests-group','change']]){
  ui[id].addEventListener(event,()=>{
   ui['test-pair'].value='';
   renderIdentification();
  });
 }
 ui['test-pair'].addEventListener('change',()=>{
  ui['tests-search'].value='';
  ui['tests-group'].value='';
  renderIdentification();
 });
 renderNamedReactions();
 renderIdentification();
}

document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button) return;
 const d=button.dataset;
 if(d.view) switchView(d.view);
 if(d.familyFilter){
  state.family=d.familyFilter; renderDirectory();
  ui.families.querySelector(`[data-family-filter="${d.familyFilter}"]`).focus({preventScroll:true});
 }
 if(d.group&& !hasOnward(d.group)&&!graph.showFinalProducts){
  openStudy('making',d.group);
 }else if(d.group){
  const overview=button.closest('#path-overview');
  if(overview) setPathOverview(false);
  const origin=button.closest('.directory')?'directory':button.closest('#view-map')&&!overview?'map':'other';
  switchView('map'); focusCompound(d.group,origin);
 }
 if(d.reaction){
  const panel=button.closest('[data-source-chapter]');
  const selectedChapter=panel?.dataset.sourceChapter ??
   (button.closest('#view-index')?ui.chapter.value:button.closest('#view-named')?ui['named-chapter'].value:'');
  showReaction(reactions[Number(d.reaction)],button,Number(selectedChapter));
 }
 if(d.study) openStudy(d.study,d.compound);
 if(d.studyMode){
  setStudyMode(d.studyMode);
  if(d.studyMode==='reagent') ui['study-reagent'].focus();
 }
 if(d.compare==='carbonyl') showReductionComparison(button);
 if(d.close!==undefined) detail.close();
 if(d.mapMode){
  setPathOverview(false);
  if(d.mapMode==='core'&&!coreIds.has(graph.selected)) graph.selected=null;
  graph.mode=d.mapMode;
  graph.commonOnly=d.mapMode==='core';
  document.querySelector('[data-map-action="common"]').setAttribute('aria-pressed',String(graph.commonOnly));
  graph.active=graph.hover=null;
  renderDirectory(); renderMap(true);
 }
 if(d.showReaction){
  const r=reactions[Number(d.showReaction)];
  const link=linksByPair.get([r.from,r.to].sort().join('/'));
  detail.close();
  dialogAnchor=viewport;
  switchView('map');
  setPathOverview(false);
  if(!hasOnward(r.to)) setFinalProducts(true);
  focusCompound(r.from,'other');
  if(!coreIds.has(r.to)){
   graph.mode='all';
   graph.commonOnly=false;
   document.querySelector('[data-map-action="common"]').setAttribute('aria-pressed','false');
  }
  graph.active=link.id;
  renderMap();
  const [sx,sy]=graphNodes[r.from],[ex,ey]=graphNodes[r.to];
  graph.zoom=Math.min(1,graph.width/(Math.abs(ex-sx)+nodeWidth+46),graph.height/(Math.abs(ey-sy)+nodeHeight+64));
  graph.x=graph.width/2-(sx+ex)/2*graph.zoom;
  graph.y=graph.height/2-(sy+ey)/2*graph.zoom;
  drawGraph();
  viewport.focus({preventScroll:true});
 }
 if(d.connection) showConnection(connections[Number(d.connection)],button);
 if(d.mapAction==='path') setPathOverview(ui['path-overview'].hidden);
 if(d.mapAction==='in') setZoom(graph.zoom*1.25);
 if(d.mapAction==='out') setZoom(graph.zoom/1.25);
 if(d.mapAction==='fit') fitMap();
 if(d.mapAction==='pan') setMapPanning(!viewport.classList.contains('pan-map'));
 if(d.lane!==undefined){
  setPathOverview(false);
  const lane=lanes[Number(d.lane)];
  graph.zoom=Math.min(1,Math.max(compactMap.matches?.75:.6,graph.width/(lane.w+20)));
  graph.x=Math.max(12,(graph.width-lane.w*graph.zoom)/2)-lane.x*graph.zoom;
  graph.y=(graph.height-lane.h*graph.zoom)/2-lane.y*graph.zoom;
  drawGraph();
 }
 if(d.directory!==undefined){
  setPathOverview(false);
  ui['map-directory'].open=true;
  ui['compound-search'].scrollIntoView({block:'nearest'});
  ui['compound-search'].focus({preventScroll:true});
 }
 if(d.mapAction==='terminals'){
  setPathOverview(false);
  setFinalProducts(!graph.showFinalProducts);
  renderDirectory();
  renderMap(true);
 }
 if(d.mapAction==='common'){
  setPathOverview(false);
  graph.commonOnly=!graph.commonOnly;
  graph.active=graph.hover=null;
  button.setAttribute('aria-pressed',String(graph.commonOnly));
  drawGraph();
 }
 if(d.mapAction==='clear'){
  const previousSelection=graph.selected;
  graph.selected=graph.active=graph.hover=null;
  renderDirectory(); renderMap();
  (nodesLayer.querySelector(`[data-group="${previousSelection}"]`)||viewport).focus({preventScroll:true});
 }
 if(d.preset) usePreset(...d.preset.split(','));
 if(d.workedRoute){
  const steps=d.workedRoute.split(',').map(id=>reactions[Number(id)]);
  usePreset(steps[0].from,steps.at(-1).to,{steps,ref:d.exercise});
 }
 if(d.clearWorked!==undefined){
  workedRoute=undefined;
  renderRoutes();
  syncViewURL('route');
  ui['route-form'].querySelector('[type="submit"]').focus({preventScroll:true});
 }
 if(button.id==='swap'){
  workedRoute=undefined;
  [ui.from.value,ui.to.value]=[ui.to.value,ui.from.value]; renderRoutes();
  syncViewURL('route');
 }
 if(d.chapterMore){
  const chapter=Number(d.chapterMore);
  const oldLimit=state.chapterLimits.get(chapter)||12;
  state.chapterLimits.set(chapter,oldLimit+12);
  renderChapter(chapter);
  const firstNew=ui[`chapter-${chapter}-reactions`].children[oldLimit];
  firstNew?.focus();
 }
 if(d.chapterScroll) ui['chapter-tabs'].scrollBy({left:Number(d.chapterScroll)*ui['chapter-tabs'].clientWidth*.8,behavior:'instant'});
 if(d.page){
  state.page+=Number(d.page); renderIndex();
  ui['index-count'].tabIndex=-1; ui['index-count'].focus();
 }
});
initializeChapterTabs();
for(const tablist of document.querySelectorAll('[role=tablist]')){
 tablist.addEventListener('keydown',event=>{
 const order=[...event.currentTarget.querySelectorAll('[data-view]')].map(tab=>tab.dataset.view), here=order.indexOf(event.target.dataset.view);
 if(here<0) return;
 const next={ArrowLeft:(here+order.length-1)%order.length,ArrowRight:(here+1)%order.length,Home:0,End:order.length-1}[event.key];
 if(next===undefined) return;
 event.preventDefault(); switchView(order[next]); ui['tab-'+order[next]].focus({preventScroll:true});
 });
}
ui['route-form'].addEventListener('submit',event=>{event.preventDefault();renderRoutes();syncViewURL('route');});
ui['route-form'].addEventListener('change',()=>{
 workedRoute=undefined;
 renderRoutes();
 syncViewURL('route');
});
ui['compound-search'].addEventListener('input',renderDirectory);
ui['reaction-search'].addEventListener('input',()=>{state.page=0;renderIndex();});
for(const filter of [ui.chapter,ui['reaction-type']]) filter.addEventListener('change',()=>{state.page=0;renderIndex();});
detail.addEventListener('click',event=>{if(event.target===detail) detail.close();});
detail.addEventListener('close',closeReactionDetails);
document.querySelector('.masthead-nav a[href="#sources"]').addEventListener('click',()=>ui.sources.open=true);
ui['cover-scheme'].innerHTML=['benzene','aniline'].map(id=>structureImage(byId[id],byId[id].structure,true)).join('<span>→</span>');
renderDirectory();
renderMap();
ui['route-step-limit'].textContent=routeStepLimit;
renderRoutes();
renderIndex();
initializeStudy();
initializeReferenceTabs();
renderCoverage();
const quizAccountBridge = initializeQuiz({ui, byId, atlasToolbar, structureImage, syncViewURL});
if(window.matchMedia('(max-width: 850px)').matches) ui['map-directory'].open=false;
if(compactMap.matches) setPathOverview(true);
window.addEventListener('hashchange',restoreSharedView);
restoreSharedView();
initializeTour({switchView, measureToolbar, syncViewURL});
const authParams=new URLSearchParams(location.search);
if(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1'){
 ui['account-testing'].hidden=false;
 import('../sync/account.mjs?v=quiz-sync-1').then(({startAtlasAccount})=>startAtlasAccount(atlasAccountBridge)).catch(()=>{
  ui['account-testing'].hidden=true;
 });
}
if(!authParams.has('code')&&!authParams.has('error')){
 const counter=document.createElement('script');
 counter.dataset.goatcounter='https://thetarocks.goatcounter.com/count';
 counter.async=true;
 counter.src='https://gc.zgo.at/count.js';
 document.head.append(counter);
}
