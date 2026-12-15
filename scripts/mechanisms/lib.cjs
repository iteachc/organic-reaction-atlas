// Standalone SVG helpers for curved-arrow mechanisms (no outside artwork). Canvas is 720 wide, shown at about half that on a phone.
const fs=require('fs');
const themes={
 light:{bg:'#fffdfa',panel:'#ffffff',ink:'#292342',mute:'#554c6e',rule:'#d9d2e5',ar:'#c2330c',nu:'#0f7264',lg:'#2059a6',head:'#352662',soft:'#f1edf9',gold:'#fff5d9',goldRule:'#bb8b2b',goldInk:'#594014'},
 dark:{bg:'#211c34',panel:'#2b263d',ink:'#f4efff',mute:'#c9bfde',rule:'#5d5080',ar:'#ff9a6b',nu:'#6fe0c3',lg:'#99c8ff',head:'#f0e4ff',soft:'#382f59',gold:'#403624',goldRule:'#cca75c',goldInk:'#ffdf92'}};
const theme=process.env.THEME||'light',C=themes[theme],cards={};
const CW={'\u200b':0,' ':.278,'.':.278,',':.278,':':.278,'l':.222,'i':.222,'j':.222,'r':.333,'t':.278,'f':.278,'(':.333,')':.333,'-':.333,'C':.722,'H':.722,'N':.722,'B':.667,'O':.778,'S':.667,'m':.833,'w':.722,'M':.833,'+':.584,'−':.584,'=':.584,'→':1,'I':.278};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function runs(s){const r=[];let i=0,last='';while(i<s.length){const ch=s[i];
  if((ch==='_'||ch==='^')&&i+1<s.length){let t;if(s[i+1]==='{'){const e=s.indexOf('}',i);t=s.slice(i+2,e);i=e+1;}else{t=s[i+1];i+=2;}r.push([t,ch]);last='';continue;}
  if(/\d/.test(ch)&&/[A-Za-z)]/.test(last)){let t='';while(/\d/.test(s[i]||''))t+=s[i++];r.push([t,'_']);last='';continue;}
  if(r.length&&r[r.length-1][1]==='')r[r.length-1][0]+=ch;else r.push([ch,'']);last=ch;i++;}return r;}
const tw=(s,z,b)=>runs(s).reduce((a,[t,m])=>a+[...t].reduce((q,c)=>q+(CW[c]||.556),0)*z*(m?.7:1),0)*(b?1.07:1);
function pen(){const o=[];const g={C,o,
 text(s,x,y,z=27,col=C.ink,anchor='start',bold=false){const w=tw(s,z,bold);let X=anchor==='middle'?x-w/2:anchor==='end'?x-w:x;
   let d=0,t='';for(const [q,m] of runs(s)){const want=m==='_'?z*.2:m==='^'?-z*.36:0;t+=`<tspan dy="${(want-d).toFixed(1)}"${m?` font-size="${z*.7}"`:''}>${esc(q).replace(/I(?![a-z])/g,'<tspan font-family="Georgia, serif">I</tspan>')}</tspan>`;d=want;}
   o.push(`<text xml:space="preserve" x="${X.toFixed(1)}" y="${y}" font-size="${z}" fill="${col}"${bold?' font-weight="700"':''}>${t}</text>`);return w;},
 // atom or group whose bonded atom (f = first, l = last) sits on x,y
 at(x,y,s,al='f',col=C.ink,z=33){if(!s)return{x,y,l:0,r:0,h:0};const w=tw(s,z),m=al==='f'?s.match(/^[A-Z][a-z]?/)[0]:s.match(/[A-Z][a-z]?\d*$/)[0];
   const aw=tw(m.replace(/\d/g,''),z);const left=al==='f'?aw/2:w-tw('C'+m.replace(/\D/g,''),z)+tw('C',z)-aw/2;
   g.text(s,x-left,y+z*.36,z,col);return{x,y,l:left+5,r:w-left+5,h:z*.36+6,hb:z*.36+(/\d/.test(s)?13:6)};},
 ends(a,b){const dx=b.x-a.x,dy=b.y-a.y,clip=(p,ux,uy)=>{if(!p.h)return 0;const tx=Math.abs(ux)<1e-6?9e9:(ux>0?p.r:p.l)/Math.abs(ux),ty=Math.abs(uy)<1e-6?9e9:(uy>0?p.hb||p.h:p.h)/Math.abs(uy);return Math.min(tx,ty);};
   const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,s=clip(a,ux,uy),e=clip(b,-ux,-uy);return[a.x+ux*s,a.y+uy*s,b.x-ux*e,b.y-uy*e,ux,uy];},
 ln(x1,y1,x2,y2,col=C.ink,w=3.6,ex=''){o.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${ex}/>`);},
 b(a,b,k=1,col=C.ink){const[x1,y1,x2,y2,ux,uy]=g.ends(a,b),nx=-uy,ny=ux;
   if(k===1)g.ln(x1,y1,x2,y2,col);
   else if(k===2)for(const s of[-4.5,4.5])g.ln(x1+nx*s,y1+ny*s,x2+nx*s,y2+ny*s,col);
   else if(k==='w')o.push(`<path d="M${x1} ${y1} L${x2+nx*7} ${y2+ny*7} L${x2-nx*7} ${y2-ny*7}Z" fill="${col}"/>`);
   else if(k==='h'){const n=6;for(let i=1;i<=n;i++){const t=i/n,w=1.5+6*t,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;g.ln(x+nx*w,y+ny*w,x-nx*w,y-ny*w,col,2.8);}}
   else if(k==='d')g.ln(x1,y1,x2,y2,col,3.6,' stroke-dasharray="3 9"');
   return{x:(x1+x2)/2,y:(y1+y2)/2};},
 lp(a,deg,d=26,col=C.ink){const t=deg*Math.PI/180,x=a.x+d*Math.cos(t),y=a.y+d*Math.sin(t),nx=-Math.sin(t)*6,ny=Math.cos(t)*6;
   for(const s of[-1,1])o.push(`<circle cx="${x+nx*s}" cy="${y+ny*s}" r="3.3" fill="${col}"/>`);return[x+7*Math.cos(t),y+7*Math.sin(t)];},
 ch(s,x,y,col=C.ink,z=30){g.text(s,x,y+z*.36,z,col,'middle',true);},
 // electron-pair arrow: p -> q, bulge is the sideways offset (positive = left of travel on screen)
 ar(p,q,bulge){const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),cx=(p[0]+q[0])/2+dy/L*bulge*2,cy=(p[1]+q[1])/2-dx/L*bulge*2;
   const a=Math.atan2(q[1]-cy,q[0]-cx),H=15,bx=q[0]-H*.8*Math.cos(a),by=q[1]-H*.8*Math.sin(a);
   o.push(`<path d="M${p[0]} ${p[1]} Q${cx} ${cy} ${bx} ${by}" fill="none" stroke="${C.ar}" stroke-width="3.4" stroke-linecap="round"/>`);
   const w=7,hx=q[0]-H*Math.cos(a),hy=q[1]-H*Math.sin(a);o.push(`<path d="M${q[0]} ${q[1]} L${hx-w*Math.sin(a)} ${hy+w*Math.cos(a)} L${hx+w*Math.sin(a)} ${hy-w*Math.cos(a)}Z" fill="${C.ar}"/>`);},
 // half-headed (fishhook) arrow for one-electron moves; side flips the barb
 fh(p,q,bulge,side=1){const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),cx=(p[0]+q[0])/2+dy/L*bulge*2,cy=(p[1]+q[1])/2-dx/L*bulge*2;
   const a=Math.atan2(q[1]-cy,q[0]-cx),H=14,bx=q[0]-H*.8*Math.cos(a),by=q[1]-H*.8*Math.sin(a);
   o.push(`<path d="M${p[0]} ${p[1]} Q${cx} ${cy} ${bx} ${by}" fill="none" stroke="${C.ar}" stroke-width="3.4" stroke-linecap="round"/>`);
   const w=9*side,hx=q[0]-H*Math.cos(a),hy=q[1]-H*Math.sin(a);o.push(`<path d="M${q[0]} ${q[1]} L${hx-w*Math.sin(a)} ${hy+w*Math.cos(a)} L${hx} ${hy}Z" fill="${C.ar}"/>`);},
 // single unpaired electron next to atom a; returns the start point for a fishhook
 rad(a,deg,d=24,col=C.ink){const t=deg*Math.PI/180;o.push(`<circle cx="${a.x+d*Math.cos(t)}" cy="${a.y+d*Math.sin(t)}" r="4.2" fill="${col}"/>`);return[a.x+(d+8)*Math.cos(t),a.y+(d+8)*Math.sin(t)];},
 rx(x1,y1,x2,y2){const a=Math.atan2(y2-y1,x2-x1),H=16;g.ln(x1,y1,x2-H*Math.cos(a),y2-H*Math.sin(a),C.ink,3.2);const hx=x2-H*Math.cos(a),hy=y2-H*Math.sin(a);
   o.push(`<path d="M${x2} ${y2} L${hx-8*Math.sin(a)} ${hy+8*Math.cos(a)} L${hx+8*Math.sin(a)} ${hy-8*Math.cos(a)}Z" fill="${C.ink}"/>`);},
 ring(cx,cy,dbl,r=55){const V=[...Array(6)].map((_,i)=>({x:cx+r*Math.cos((-90+60*i)*Math.PI/180),y:cy+r*Math.sin((-90+60*i)*Math.PI/180),l:0,r:0,h:0}));
   V.forEach((v,i)=>{const w=V[(i+1)%6];g.ln(v.x,v.y,w.x,w.y);if(dbl.includes(i)){const k=.8,q=p=>[cx+(p.x-cx)*k,cy+(p.y-cy)*k];const a=q(v),b=q(w),s=.1;g.ln(a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,b[0]+(a[0]-b[0])*s,b[1]+(a[1]-b[1])*s);}});return V;},
 };return g;}
function wrap(s,z,max,b){const L=[];let c='';for(const w of s.split(' ')){const t=c?c+' '+w:w;if(tw(t,z,b)>max&&c){L.push(c);c=w;}else c=t;}L.push(c);return L;}
// steps: {h heading, cap caption, H drawing height, d(g), down:[left label, right label]}
function figure(name,title,sub,steps,foot,extra){const g=pen();let y=56;
  for(const l of wrap(title,38,670,true)){g.text(l,360,y,38,C.head,'middle',true);y+=44;}
  for(const l of wrap(sub,27,660)){g.text(l,360,y,27,C.mute,'middle');y+=35;}
  y+=4;
  steps.forEach(s=>{s.H+=14;const caps=s.cap?wrap(s.cap,27,630):[],hs=s.h?wrap(s.h,28,630,true):[];const H=(hs.length?14+hs.length*34:10)+s.H+(caps.length?caps.length*34+12:4);
    g.o.push(`<rect x="20" y="${y}" width="680" height="${H}" rx="14" fill="${s.end?C.soft:C.panel}" stroke="${C.rule}" stroke-width="2"/>`);
    let yy=y+38;for(const l of hs){g.text(l,44,yy,28,C.head,'start',true);yy+=34;}
    const top=y+(hs.length?14+hs.length*34:10);g.o.push(`<g transform="translate(0 ${top})">`);s.d(g);g.o.push('</g>');
    yy=top+s.H+24;for(const l of caps){g.text(l,44,yy,27,C.ink);yy+=34;}
    y+=H;if(s.down){
      if(s.reversible){
        g.ln(352,y+10,352,y+60);g.ln(352,y+60,341,y+44);
        g.ln(368,y+60,368,y+10);g.ln(368,y+10,379,y+26);
      }else g.rx(360,y+8,360,y+62);
      if(s.down[0])g.text(s.down[0],340,y+44,27,C.ink,'end');if(s.down[1])g.text(s.down[1],382,y+44,27,C.ink);y+=70;}else y+=14;});
  if(foot)for(const l of wrap(foot,27,650)){y+=30;g.text(l,360,y,27,C.head,'middle',true);y+=5;}
  if(extra){y+=26;const L=extra.map(t=>wrap(t,26,600));const H=58+L.reduce((a,l)=>a+l.length*33+8,0);
    g.o.push(`<rect x="20" y="${y}" width="680" height="${H}" rx="14" fill="${C.gold}" stroke="${C.goldRule}" stroke-width="2"/>`);g.text('Beyond NCERT',44,y+37,27,C.goldInk,'start',true);
    let yy=y+72;for(const l of L){g.o.push(`<circle cx="50" cy="${yy-9}" r="4.5" fill="${C.goldRule}"/>`);for(const t of l){g.text(t,66,yy,26);yy+=33;}yy+=8;}y+=H;}
  const h=Math.ceil(y+24);fs.writeFileSync(`${process.env.OUT}/${name.replace(/^\d+_/,'').replace(/_/g,'-')}-${theme}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${h}" width="720" height="${h}" font-family="Arial, Helvetica, 'Liberation Sans', sans-serif" role="img"><title>${esc(title.replace(/[_^{}]/g,''))}</title><rect width="720" height="${h}" fill="${C.bg}"/>${g.o.join('\n')}</svg>`);
  cards[name.replace(/^\d+_/,'').replace(/_/g,'-')]={title:plain(title),example:plain(sub),height:h,steps:steps.flatMap(s=>s.rows?s.rows.map(([k,a,b])=>[plain(k),plain(`${s.names[0]}: ${a.join(' ')}. ${s.names[1]}: ${b.join(' ')}.`)]):s.h?[[plain(s.h),plain(s.cap||'')]]:[]),key:plain(foot||''),beyond:(extra||[]).map(plain)};}
const up={'−':'⁻','+':'⁺','2':'²'};
const plain=s=>s.replace(/S_N(\d)/g,'SN\u200b$1').replace(/\^(.)/g,(_,c)=>up[c]||c).replace(/[_{}]/g,'');
module.exports={C,figure,tw,cards};
