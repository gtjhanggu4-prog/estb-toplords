/* S29 briefing rehearsal. No damage, scoring or teleport-success model. */
(()=>{'use strict';
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
const SUPPORT=['REST','NEX1','ITFr','Kil','OCE','FTW','KWA','FAm2','Art','LOX2','mnZl','nnn','BDH','PDA2'];
const GUILDS=['ESTB','MAF7','VKGS','Loxo','PDA','RDK',...SUPPORT];
const SITES=[{id:'cap',x:500,y:640,ko:'도성',en:'Capital',guilds:['ESTB']},{id:'ne',x:746,y:220,ko:'북동 발리스타',en:'NE Ballista',guilds:['ESTB']},{id:'nw',x:254,y:220,ko:'북서 발리스타',en:'NW Ballista',guilds:['Loxo','PDA','RDK']},{id:'se',x:746,y:1060,ko:'남동 발리스타',en:'SE Ballista',guilds:['MAF7','VKGS']},{id:'sw',x:254,y:1060,ko:'남서 발리스타',en:'SW Ballista',guilds:SUPPORT}];
let state={lang:params.get('lang')==='en'?'en':'ko',guild:'ESTB',level:27,rank:0,arrival:'normal',time:-420,speed:15,playing:false,threat:'none',site:'ne',zoom:1,layer:'all',watchRank:1,overview:!window.matchMedia('(max-width:600px)').matches};
try{const saved=JSON.parse(localStorage.getItem('s29-operation-profile')||'null');if(saved){if(GUILDS.includes(saved.guild))state.guild=saved.guild;if(Number.isInteger(saved.level)&&saved.level>=1&&saved.level<=40)state.level=saved.level;if(Number.isInteger(saved.rank)&&saved.rank>=0&&saved.rank<=10)state.rank=saved.rank}}catch{}
if(params.get('embed')==='1')document.body.classList.add('embed');
const L=(ko,en)=>state.lang==='ko'?ko:en;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const siteName=s=>s[state.lang];
const startTime=()=>state.arrival==='early'?-360:-300;
const phase=()=>state.time<startTime()?0:state.time<0?1:state.time<60?2:3;
const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const assigned=()=>state.guild==='ESTB'?'ne':['MAF7','VKGS'].includes(state.guild)?'se':['Loxo','PDA','RDK'].includes(state.guild)?'nw':'sw';
state.site=assigned();
const myRole=()=>state.rank?'rank':state.level<27?'capture':'perimeter';
const save=()=>{try{localStorage.setItem('s29-operation-profile',JSON.stringify({guild:state.guild,level:state.level,rank:state.rank}))}catch{}};
const outline='#15324b';
function defs(){return `<defs>
<linearGradient id="ice" x2="1" y2="1"><stop stop-color="#b7e8f7"/><stop offset=".5" stop-color="#8ac9e6"/><stop offset="1" stop-color="#bfeefa"/></linearGradient>
<radialGradient id="wash"><stop stop-color="#f9feff" stop-opacity=".8"/><stop offset="1" stop-color="#91cae5" stop-opacity="0"/></radialGradient>
<linearGradient id="steel" x2=".8" y2="1"><stop stop-color="#f9ffff"/><stop offset=".5" stop-color="#75b7dc"/><stop offset="1" stop-color="#25658f"/></linearGradient>
<linearGradient id="gold" x2=".6" y2="1"><stop stop-color="#fff6b8"/><stop offset=".45" stop-color="#ffd146"/><stop offset="1" stop-color="#e39626"/></linearGradient>
<linearGradient id="wood" x2="1" y2="1"><stop stop-color="#ecbc73"/><stop offset="1" stop-color="#a56a36"/></linearGradient>
<mask id="nameBandMask" maskUnits="userSpaceOnUse" x="-1000" y="-1000" width="3000" height="3000"><g id="labelMask"></g></mask><pattern id="hex" width="100" height="86.6" patternUnits="userSpaceOnUse"><path d="M0 43.3 25 0H75L100 43.3 75 86.6H25ZM0 43.3H-25M100 43.3H125" fill="none" stroke="#477b9b" stroke-opacity=".19" stroke-width="1.5"/></pattern>
<filter id="shadow" x="-60%" y="-60%" width="220%" height="240%"><feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#163c57" flood-opacity=".24"/></filter>
${[['arrowBlue','#007dc5'],['arrowGold','#b47800'],['arrowTrack','#8a32cf']].map(([id,color])=>`<marker id="${id}" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" refX="22" refY="13" orient="auto"><path d="M2 2 24 13 2 24 7 13Z" fill="${color}" stroke="white" stroke-width="1.5"/></marker>`).join('')}
<symbol id="helmet" viewBox="-25 -32 50 65"><path d="M-17 13Q-24 25-14 29H15Q25 25 16 13" fill="currentColor" stroke="${outline}" stroke-width="2.5"/><path d="M-6-25Q-12-39 1-34Q16-35 8-21" fill="#f6f9ff" stroke="${outline}" stroke-width="2.5"/><path d="M-21 0Q-21-25 0-25Q21-25 21 0L17 15H-17Z" fill="currentColor" stroke="${outline}" stroke-width="3"/><path d="M-11-15Q-4-23 5-18" fill="none" stroke="#ffffff9c" stroke-width="4" stroke-linecap="round"/><path d="M-18-1H18L13 17H-13Z" fill="#173952" stroke="${outline}" stroke-width="2"/><path d="M-9 3V11M0 3V12M9 3V11" stroke="#d8f4ff" stroke-width="2.5"/><path d="M-22-1H22" stroke="${outline}" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ballista" viewBox="-70 -70 140 140"><ellipse cx="0" cy="43" rx="50" ry="17" fill="#214c65" opacity=".2"/><ellipse cy="33" rx="46" ry="19" fill="#677f8a" stroke="${outline}" stroke-width="3"/><ellipse cy="27" rx="45" ry="18" fill="#d5e1dc" stroke="${outline}" stroke-width="3"/><path d="M-23 21-17-22H17L24 21" fill="url(#wood)" stroke="${outline}" stroke-width="4"/><path d="M-29 24 12-31M-12 29 30-28" stroke="${outline}" stroke-width="12" stroke-linecap="round"/><path d="M-29 24 12-31M-12 29 30-28" stroke="#ce9859" stroke-width="7" stroke-linecap="round"/><path d="M-51-25Q-8-75 48-28Q40-22 38-14Q-8-57-44-13Z" fill="url(#wood)" stroke="${outline}" stroke-width="4" stroke-linejoin="round"/><path d="M-47-22 0 22 44-23" fill="none" stroke="${outline}" stroke-width="3"/><path d="M19-40-25 23" stroke="${outline}" stroke-width="10"/><path d="M19-40-25 23" stroke="#f2c27f" stroke-width="5"/><path d="M-20 9-40 37-16 25Z" fill="url(#steel)" stroke="${outline}" stroke-width="3"/><circle cx="1" cy="2" r="7" fill="#ffda65" stroke="${outline}" stroke-width="3"/></symbol>
<symbol id="capital" viewBox="-80 -70 160 140"><ellipse cy="42" rx="66" ry="21" fill="#265778" opacity=".22"/><ellipse cy="27" rx="63" ry="21" fill="#ae842c" stroke="${outline}" stroke-width="4"/><ellipse cy="20" rx="62" ry="20" fill="url(#gold)" stroke="${outline}" stroke-width="4"/><path d="M-48 8-56-42-21-19 0-56 21-19 56-42 48 8Q0 32-48 8Z" fill="url(#gold)" stroke="${outline}" stroke-width="5" stroke-linejoin="round"/><path d="M-35 3Q0 16 35 3" fill="none" stroke="#fff3a5" stroke-width="5"/><path d="M0-16 10-4 0 9-10-4Z" fill="#2dafff" stroke="${outline}" stroke-width="3"/><circle cx="-56" cy="-43" r="6" fill="#ffe686" stroke="${outline}" stroke-width="3"/><circle cy="-57" r="6" fill="#ffe686" stroke="${outline}" stroke-width="3"/><circle cx="56" cy="-43" r="6" fill="#ffe686" stroke="${outline}" stroke-width="3"/></symbol></defs>`}
function pill(x,y,text,bg='#12324b',fg='#fff',size=22){const w=Math.max(65,[...text].reduce((n,c)=>n+(/[\u3131-\uD79D]/.test(c)?size:size*.59),0)+28),h=Math.max(34,size+16);return `<g transform="translate(${x},${y})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="10" fill="${bg}" stroke="#ffffff8c" stroke-width="1.5"/><text text-anchor="middle" dominant-baseline="middle" y="1" fill="${fg}" font-size="${size}" font-weight="850">${escape(text)}</text></g>`}
function routePath(d,kind,width=7,extra=''){
 const colors={capture:'#007dc5',defense:'#b47800',track:'#8a32cf'},heads={capture:'arrowBlue',defense:'arrowGold',track:'arrowTrack'};
 const active=state.layer==='all'||state.layer===kind;
 return `<g class="${active?'':'inactive-route'}" data-route="${kind}" ${extra}><path d="${d}" fill="none" stroke="#ffffffdf" stroke-width="${width+4}" stroke-linecap="round"/><path class="${active?'route-arrow':''} ${kind==='track'?'track-arrow':''}" d="${d}" fill="none" stroke="${colors[kind]}" stroke-width="${width}" stroke-linecap="round" marker-end="url(#${heads[kind]})"/></g>`
}
function pursuitPosition(rank,time){
 const left=rank<=5,lane=(rank-1)%5,drift=Math.sin(Math.max(0,time)*.025+rank)*18;
 const ey=40+lane*300+drift,ay=ey-12;
 return {ex:left?-155:1155,ey,ax:left?-100:1100,ay};
}
function viewBox(){
 const pair=pursuitPosition(state.watchRank,state.time);
 const focus=state.layer==='track'?{x:(pair.ex+pair.ax)/2,y:(pair.ey+pair.ay)/2}:SITES.find(s=>s.id===state.site);
 if(state.overview&&state.zoom===1)return [-200,-70,1400,1400];
 const z=state.overview?state.zoom:Math.max(1.9,state.zoom),w=Math.max(460,1000/z),h=Math.max(460,800/z);
 return [focus.x-w/2,focus.y-(state.layer==='track'?0:25)-h/2,w,h];
}
// Hide whole offscreen items rather than leaving cropped names or arrowheads at the edge.
function fitMapItems(){
 const svg=$('map'),v=svg.viewBox.baseVal,margin=18;
 const inside=(b,pad=0)=>b.x-pad>=v.x+margin&&b.y-pad>=v.y+margin&&b.x+b.width+pad<=v.x+v.width-margin&&b.y+b.height+pad<=v.y+v.height-margin;
 for(const el of svg.querySelectorAll('#routes>g,#units>g,.compass')){
  const b=el.getBBox();if(el.parentNode.id==='units'){const m=el.transform.baseVal.consolidate()?.matrix;if(m){b.x+=m.e;b.y+=m.f}}
  el.style.display=inside(b,el.parentNode.id==='routes'?26:4)?'':'none';
 }
}
function mapLabels(){
 const svg=$('map'),v=svg.viewBox.baseVal,m=svg.getScreenCTM(),scale=Math.abs(m?.a)||1;
 const font=Math.max(20,Math.min(state.overview&&state.zoom===1?56:72,12/scale)),guildFont=font+2,h=font*2+60,gap=10;
 const used=[],labels=[];const track=state.layer==='track';
 const paths=[...svg.querySelectorAll('#routes>g')].filter(g=>g.style.display!=='none'&&!g.classList.contains('inactive-route')).map(g=>g.querySelector('path')).filter(Boolean);
 const samples=paths.flatMap(p=>{const n=Math.max(4,Math.ceil(p.getTotalLength()/14));return Array.from({length:n+1},(_,i)=>p.getPointAtLength(p.getTotalLength()*i/n))});
 const visible=s=>s.x-64>v.x&&s.x+64<v.x+v.width&&s.y-64>v.y&&s.y+64<v.y+v.height;
 const list=SITES.filter(visible).sort((a,b)=>(a.id===state.site?-1:0)-(b.id===state.site?-1:0));
 for(const s of list){
  const name=siteName(s),guilds=s.id==='sw'?L('지원 연합','Support allies'):s.guilds.join(' · ');
  const measured=(text,size)=>[...text].reduce((n,c)=>n+(/[\u3131-\uD79D]/.test(c)?size:size*.62),0);
  const w=Math.min(v.width-28,Math.max(132,measured(name,font)+24,measured(guilds,guildFont)+24));
  // Labels remain below the objective. A reserved opaque band protects them from routes and troops.
  const candidates=[86,110,62,138].flatMap(dy=>[0,-.04,.04,-.08,.08,-.12,.12,-.16,.16,-.25,.25,-.55,.55].map(dx=>[s.x+w*dx,s.y+dy+h/2]));
  let best=null;
  for(const [cx,cy] of candidates){const b={x:Math.max(v.x+14,Math.min(v.x+v.width-w-14,cx-w/2)),y:cy-h/2,width:w,height:h};
   if(b.y<v.y+14||b.y+h>v.y+v.height-14)continue;
   if(used.some(r=>b.x<r.x+r.width+gap&&b.x+w+gap>r.x&&b.y<r.y+r.height+gap&&b.y+h+gap>r.y))continue;
   const heads=paths.map(p=>p.getPointAtLength(p.getTotalLength()));const covered=heads.filter(p=>p.x>b.x-26&&p.x<b.x+w+26&&p.y>b.y-26&&p.y<b.y+h+26).length;const hits=covered*100000+samples.filter(p=>p.x>b.x-8&&p.x<b.x+w+8&&p.y>b.y-8&&p.y<b.y+h+8).length;
   if(!best||hits<best.hits)best={...b,hits};
  }
  if(!best)continue;used.push(best);
  const {x,y,width}=best;
  labels.push(`<g class="map-label" data-map-label="${s.id}" data-guilds="${escape(guilds)}" transform="translate(${x},${y})"><rect width="${width}" height="${h}" rx="12" fill="#102d45" stroke="#f1fbff" stroke-width="2"/><text x="${width/2}" y="${font+14}" text-anchor="middle" fill="white" font-size="${font}" font-weight="750">${escape(name)}</text><text x="${width/2}" y="${font*2+34}" text-anchor="middle" fill="#ffe588" font-size="${guildFont}" font-weight="850">${escape(guilds)}</text></g>`);
 }
 $('mapLabels').innerHTML=labels.join('');
 // Reserve label bands: routes are masked behind them and unrelated troops in a band are hidden.
 $('labelMask').innerHTML=`<rect x="-1000" y="-1000" width="3000" height="3000" fill="white"/>`+used.map(b=>`<rect x="${b.x-5}" y="${b.y-5}" width="${b.width+10}" height="${b.height+10}" rx="12" fill="black"/>`).join('');
 for(const el of svg.querySelectorAll('#units>g')){if(el.style.display==='none')continue;const b=el.getBBox(),t=el.transform.baseVal.consolidate()?.matrix;if(!t)continue;const r={x:b.x+t.e,y:b.y+t.f,width:b.width,height:b.height};if(used.some(a=>r.x<a.x+a.width+4&&r.x+r.width>a.x-4&&r.y<a.y+a.height+4&&r.y+r.height>a.y-4))el.style.display='none'}
}
function staticMap(){
const svg=$('map');svg.innerHTML=`<title id="svgTitle">${L('29서버 KvK 작전 지도','Server 29 KvK operation map')}</title><desc id="svgDesc">${L('중앙 도성과 네 방향 발리스타. ESTB만 도성과 북동 위쪽에 배치. 파란 투구는 점령대, 금색은 외곽 보호대, 빨강은 상대.','Capital at center, four ballistas. Only ESTB stages north of Capital and NE. Blue captures, gold protects, red is enemy.')}</desc>${defs()}<g id="zoomLayer"><rect x="-600" y="-600" width="2200" height="2200" fill="url(#ice)"/><rect x="-600" y="-600" width="2200" height="2200" fill="url(#hex)"/><ellipse cx="500" cy="400" rx="480" ry="380" fill="url(#wash)"/>
<path d="M105 80Q500-90 895 80L968 640Q890 1200 500 1260Q110 1200 32 640Z" fill="#bcecf53b" stroke="#f8ffffbc" stroke-width="5"/>
<path d="M150 120Q500-30 850 120L916 640Q830 1160 500 1210Q170 1160 84 640Z" fill="none" stroke="#2378a3" stroke-opacity=".6" stroke-dasharray="12 12" stroke-width="3"/>
<path d="m80 675 75-25 42 46 42-7M810 80 28 32 63-9M46 278 29 20-9 34M871 733l-45-17-30 14" fill="none" stroke="#effcff" stroke-width="4" opacity=".7"/>
<path d="M500 640 746 220M500 640 254 220M500 640 746 1060M500 640 254 1060" stroke="#568eb1" stroke-width="2" stroke-dasharray="5 7" opacity=".35"/>
<g class="compass" transform="translate(930,60)"><path d="M0-25 12 10 0 3-12 10Z" fill="#163952" stroke="white" stroke-width="2"/><text text-anchor="middle" y="32" fill="#12344c" font-size="16" font-weight="900">N</text></g>

<g id="sites">${SITES.map(s=>`<g class="site" tabindex="0" role="button" aria-label="${escape(siteName(s))}" data-site="${s.id}"><circle class="focusring" cx="${s.x}" cy="${s.y}" r="80" fill="#efffff4a" stroke="#ffffffad" stroke-width="2"/><circle cx="${s.x}" cy="${s.y}" r="68" fill="${s.id==='cap'?'#ffd14a33':'#258edc1c'}"/><use href="#${s.id==='cap'?'capital':'ballista'}" x="${s.x-65}" y="${s.y-65}" width="130" height="130" filter="url(#shadow)"/></g>`).join('')}</g>
<g id="routes" mask="url(#nameBandMask)"></g><g id="units"></g><g id="alerts"></g><g id="mapLabels"></g></g>`;
svg.querySelectorAll('[data-site]').forEach(el=>{const select=()=>{state.site=el.dataset.site;renderBrief();draw()};el.onclick=select;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select()}}});
}
function helmet(x,y,color,scale=1,txt='',selected=false){return `<g transform="translate(${x},${y})">${selected?'<circle cy="-3" r="30" fill="#ffffff55" stroke="#fff" stroke-width="4"/>':''}<use href="#helmet" x="${-25*scale}" y="${-32*scale}" width="${50*scale}" height="${65*scale}" style="color:${color}" filter="url(#shadow)"/>${txt?`<text text-anchor="middle" y="${35*scale}" class="label" font-size="19">${escape(txt)}</text>`:''}</g>`}
const lowSpots=(s)=>s.id==='cap'?[[s.x-30,s.y-99],[s.x+30,s.y-99]]:s.id==='ne'?[[s.x-35,s.y-100],[s.x+25,s.y-100]]:[[s.x-82,s.y-42],[s.x+80,s.y-40]];
const goldSpots=(s)=>s.id==='cap'?[[s.x-87,s.y-154],[s.x+84,s.y-154]]:s.id==='ne'?[[s.x-98,s.y-151],[s.x+80,s.y-148]]:s.id==='nw'?[[s.x-110,s.y+35],[s.x+102,s.y-100]]:s.id==='se'?[[s.x+110,s.y+15],[s.x-104,s.y-90]]:[[s.x-113,s.y+20],[s.x+104,s.y-96]];
function draw(){
const time=state.time,ph=phase(),progress=smooth((time-startTime())/45),capture=smooth(time/20),units=[],routes=[],alerts=[];
$('map').setAttribute('viewBox',viewBox().join(' '));
const chosen=SITES.find(s=>s.id===state.site);const mySite=assigned();
for(const [i,s] of SITES.entries()){
 const my=s.id===mySite||state.guild==='ESTB'&&s.id==='cap';
 const low=lowSpots(s),gold=goldSpots(s);
 low.forEach((p,j)=>{const dest=[lerp(p[0],s.x+(j?20:-20),capture),lerp(p[1],s.y-20,capture)];const origin=[p[0],i<3?-140:1460];const x=lerp(origin[0],dest[0],progress),y=lerp(origin[1],dest[1],progress);units.push(helmet(x,y,'#2fb5f5',.92,j===0?'<27':'',my&&state.level<27&&!state.rank&&j===0));if(ph>=1)routes.push(routePath(`M${p[0]},${p[1]+20} Q${p[0]},${s.y-50} ${s.x+(j?22:-22)},${s.y-12}`,'capture',8))});
 if(ph>=1)routes.push(routePath(`M${s.x-132},${s.y+6} C${s.x-156},${s.y-188} ${s.x+156},${s.y-188} ${s.x+132},${s.y+6}`,'defense',8));

 gold.forEach((p,j)=>{let x=lerp(p[0],p[0]+(ph===3?Math.sin(time*.04+i+j)*10:0),progress),y=lerp(i<3?-140:1460,p[1],progress);if(state.threat!=='none'&&ph>=2){const r=s.id===state.site?smooth((time-5)/25):state.threat==='retake'&&j===0?smooth((time-20)/45):0;x=lerp(x,chosen.x+(i%2?110:-110),r);y=lerp(y,chosen.y-70+(j?75:0),r)}if(ph>=2&&state.threat!=='none'&&(s.id===state.site||state.threat==='retake'&&j===0))routes.push(routePath(`M${p[0]},${p[1]} Q${(p[0]+x)/2},${Math.min(p[1],y)-40} ${x},${y}`,'defense',7));units.push(helmet(x,y,'#ffcf50',.98,j===0?'27+':'',my&&state.level>=27&&!state.rank&&j===0))});
 if(s.id===state.site)alerts.push(`<circle cx="${s.x}" cy="${s.y}" r="85" fill="none" stroke="#ffcf4b" stroke-width="4" stroke-dasharray="7 6"/>`);
}
// Matching rank pairs follow the same curved perimeter lane; arrows point ally → enemy.
if(ph>=1)for(let r=1;r<=10;r++){
 const {ex,ey,ax,ay}=pursuitPosition(r,time);
 const cx=(ax+ex)/2,cy=(ay+ey)/2-20,tx=lerp(ex,ax,.3),ty=lerp(ey,ay,.3);
 routes.push(routePath(`M${ax},${ay} Q${cx},${cy} ${tx},${ty}`,'track',state.rank===r||state.layer==='track'&&state.watchRank===r?10:7,`data-rank="${r}"`));
 units.push(helmet(ex,ey,'#ff6373',.66,String(r)));
 units.push(helmet(ax,ay,'#ffcf50',.72,String(r),state.rank===r||state.layer==='track'&&state.watchRank===r));
}
if(state.threat!=='none'&&ph>=2){const a=chosen;const tx=state.threat==='retake'?a.x:a.x+105;const ty=state.threat==='retake'?a.y-18:a.y-70;units.push(helmet(tx,ty,'#ff6373',.95));}

$('routes').innerHTML=routes.join('');$('units').innerHTML=units.join('');$('alerts').innerHTML=alerts.join('');fitMapItems();mapLabels();
const seconds=Math.round(Math.abs(time)),sign=time<0?'−':'+';$('clock').textContent=`${sign}${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
$('timeline').value=Math.round(time);
 document.querySelectorAll('[data-objective]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.objective===state.site)));
 $('focusTitle').textContent=state.layer==='track'?L(`상위 10명 · ${state.watchRank}위 추적`,`Top 10 · Pursuit #${state.watchRank}`):siteName(chosen);$('focusGuilds').textContent=state.layer==='track'?L(`아군 ${state.watchRank}위 → 상대 ${state.watchRank}위`,`Ally #${state.watchRank} → Enemy #${state.watchRank}`):chosen.id==='sw'?L('지원 연합 · 도성 지원','Support allies · Capital relief'):chosen.guilds.join(' · ')+(chosen.guilds.length===1&&chosen.guilds[0]==='ESTB'?L(' · 위쪽 배치',' · stage north'):'');
 $('viewMode').textContent=state.overview?L('거점 확대','Focus view'):L('전체 지도','Overview');
document.querySelectorAll('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===ph)));
}
function renderBrief(){
 const ph=phase(),rank=state.rank,low=state.level<27,s=SITES.find(s=>s.id===state.site),a=SITES.find(s=>s.id===assigned());
 $('myTag').textContent=state.guild+' / Lv.'+state.level+(rank?' / #'+rank:'');
 $('myTitle').textContent=rank?L(`상대 ${rank}위 전담`,`Track enemy #${rank}`):low?L('거점 선점·점령','Capture & hold'):L('외곽 견제·아군 보호','Protect the perimeter');
 $('myOrder').textContent=rank?L(`상대 서버 ${rank}위의 이동을 추적·견제합니다. 단독 추격으로 거점 보호에 공백이 생기면 단체방에 즉시 공유하세요.`,`Track and pressure enemy rank #${rank}. Report movements in server chat and avoid leaving objectives exposed.`):low?L('발리스타 바로 옆에 먼저 자리 잡고 개전 즉시 점령합니다. 이후 점령 유지와 방어 지원에 집중하세요.','Stage beside your ballista. Capture at battle start, then hold and reinforce.'):L('저레벨 진형 바깥에 자리 잡고 접근하는 상대를 견제합니다. 아군을 보호하고 위기 거점에 즉시 지원하세요.','Stage outside lower-level allies. Pressure approaching enemies, protect teammates and reinforce threatened objectives.');
 $('myLocation').textContent=state.guild==='ESTB'?L('배치: 도성과 북동 발리스타 위쪽. 상위 10명은 전담 견제 임무 우선.','Position: north of Capital and NE Ballista. Top-10 tracking takes priority.'):L(`담당: ${siteName(a)}${a.id==='sw'?' 및 도성 지원':''}. 상위 10명은 전담 견제 임무 우선.`,`Assignment: ${siteName(a)}${a.id==='sw'?' + Capital relief':''}. Top-10 tracking takes priority.`);
 const titles=L(['이동 대기 · 상대 배치 감시','이동·선점 · 저레벨 안쪽, 보호대 바깥쪽','개전 · 발리스타 즉시 점령','점령 유지 · 외곽 견제·지원'],['Watch enemy deployment','Stage: capture inside, protect outside','Battle starts: capture ballistas','Hold objectives and support allies']);
 const orders=L(['개전 5분 전 이동합니다. 상대가 먼저 배치하면 시간과 무관하게 즉시 이동합니다.','본인보다 2~3레벨 낮은 적 옆에 이동해 공격하고 강제 텔레포트를 유도합니다. ESTB만 도성과 북동 위쪽에 배치합니다.','27레벨 미만은 담당 발리스타 점령, 27레벨 이상은 외곽 방어. 상위 10명은 상대 동일 순위 랭커를 추적·견제합니다.','개인 포인트보다 서버 승리를 우선합니다. 저레벨 동료가 얼음 위에서 점령과 포인트 획득에 참여하도록 보호합니다.'],['Move 5 minutes before battle, or immediately if enemies begin deploying early.','Land beside enemies 2–3 levels below you and attack to force relocation. Only ESTB stages north of Capital and NE.','Below Lv27 captures ballistas. Lv27+ holds the perimeter. Each top-10 player tracks the enemy of the same rank.','Server victory before personal points. Protect lower-level allies so they can capture objectives and earn points on the ice.']);
 $('orderTitle').textContent=titles[ph];$('orderText').textContent=orders[ph];
 if(state.threat!=='none'&&ph>=2){$('orderTitle').textContent=L(`${siteName(s)} · ${state.threat==='retake'?'집결 탈환':'방어 보강'}`,`${siteName(s)} · ${state.threat==='retake'?'Rally to retake':'Reinforce'}`);$('orderText').textContent=state.threat==='retake'?L('29서버 단체방으로 집결장·목표를 공유합니다. 모든 길드는 담당 구역을 넘어 탈환을 지원하되, 기존 거점의 방어 공백을 확인합니다.','Share the rally lead and target in Server 29 chat. All guilds support the retake while maintaining defense at existing objectives.'):L('외곽 보호대가 위기 거점에 합류하고 저레벨 점령대를 보호합니다. 다른 길드도 단체방 요청에 따라 지원합니다.','Perimeter players reinforce the threatened objective and protect its capture team. Other guilds assist through server chat.')}
 $('notice').textContent=state.arrival==='early'&&state.time>=-360&&state.time<-300?L('상대 조기 배치 감지 → 5분 전까지 기다리지 않고 이동','Early enemy deployment → move now, before T−05:00'):state.time>=180?L('훈련 종료 · 실제 결과를 예측하는 시뮬레이션이 아닙니다.','Rehearsal complete · this does not predict battle results.') :'';
 document.querySelectorAll('[data-sector]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sector===state.site)));
 document.querySelectorAll('[data-threat]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.threat===state.threat)));
 $('play').textContent=state.playing?L('일시정지','Pause'):L('작전 재생','Play operation');
}
function render(){
 document.documentElement.lang=state.lang;$('lang').textContent=state.lang==='ko'?'EN':'한국어';$('back').textContent=L('통합 본부로','Guild Hall');
 $('title').textContent=L('연합 거점 선점 작전','Allied Objective Control');$('subtitle').textContent=L('거점은 함께 지키고, 상대 랭커는 전담 견제합니다.','Capture together. Protect teammates. Track enemy ranks.');$('badge').textContent=L('서버 승리 우선','SERVER VICTORY FIRST');
 $('guildLabel').textContent=L('내 길드','My guild');$('levelLabel').textContent=L('내 본성 레벨','My Castle level');$('rankLabel').textContent=L('서버 내 전투력 순위','Server power rank');$('arrivalLabel').textContent=L('상대 배치 상황','Enemy deployment');
 $('guild').innerHTML=GUILDS.map(g=>`<option${g===state.guild?' selected':''}>${g}</option>`).join('');$('level').value=state.level;
 $('rank').innerHTML=`<option value="0">${L('상위 10명 외','Outside top 10')}</option>`+Array.from({length:10},(_,i)=>`<option value="${i+1}">${L(`${i+1}위 → ${i+1}위`,`#${i+1} → #${i+1}`)}</option>`).join('');$('rank').value=state.rank;
 $('arrival').innerHTML=`<option value="normal">${L('개전 5분 전','T−05:00')}</option><option value="early">${L('선배치 시 즉시','Early → now')}</option>`;$('arrival').value=state.arrival;
 $('mapTitle').textContent=L('작전 지도 · 선택 거점을 중심으로 확대','Tactical map · zoom into selected objective');$('reset').textContent=L('처음으로','Reset');$('timelineLabel').textContent=L('작전 시간','Operation timeline');
 $('legend').innerHTML=[['#72dcff',L('파랑 화살표 · 27 미만 점령','Blue arrows · Below Lv27 captures')],['#ffdb66',L('금색 화살표 · 27 이상 외곽 방어','Gold arrows · Lv27+ perimeter defense')],['#dfb1ff',L('보라 화살표 · 상위 10명 추적','Purple arrows · Top-10 pursuit')]].map(([c,t])=>`<span><b class="arrowGlyph" style="color:${c}">→</b>${t}</span>`).join('');
 $('objectiveNav').innerHTML=SITES.map(s=>`<button data-objective="${s.id}" aria-pressed="false"><span>${siteName(s)}</span><b>${s.id==='sw'?L('지원 연합','Support allies'):s.guilds.join(' · ')}</b></button>`).join('');
 $('routeModes').innerHTML=[['all','↗',L('모두','All routes')],['capture','→',L('점령','Capture')],['defense','↻',L('외곽 방어','Defense')],['track','➜',L('랭커 추적','Pursuit')]].map(([id,icon,t])=>`<button class="${id}" data-layer="${id}" aria-pressed="${state.layer===id}"><b class="arrowGlyph">${icon}</b>${t}</button>`).join('');
 $('trackingPairs').innerHTML=Array.from({length:10},(_,i)=>`<button data-watch-rank="${i+1}" aria-label="${L(`아군 ${i+1}위가 상대 ${i+1}위 추적`,`Ally ${i+1} pursues enemy ${i+1}`)}" aria-pressed="${state.watchRank===i+1}">${i+1}<i>→</i>${i+1}</button>`).join('');
 updateRouteSummary();
 $('myTag').textContent='';$('sectorsTitle').textContent=L('길드별 담당','Guild assignments');
 $('sectors').innerHTML=[['cap',L('도성·북동','Capital + NE'),'ESTB'],['se',L('남동','SE'),'MAF7 · VKGS'],['nw',L('북서','NW'),'Loxo · PDA · RDK'],['sw',L('남서·도성 지원','SW + Capital'),L('지원 연합','Support allies')]].map(([id,n,g])=>`<button class="sector" data-sector="${id}" aria-pressed="false"><span>${n}</span><b>${g}</b></button>`).join('');
 $('support').innerHTML=SUPPORT.map(g=>`<span>${g}</span>`).join('');
 $('situationTitle').textContent=L('상황 훈련 · 선택 거점 적용','Scenario · selected objective');
 $('situations').innerHTML=[['none',L('기본 작전','Standard operation')],['breach',L('상대 접근 → 방어 보강','Enemy approaches → reinforce')],['retake',L('거점 상실 → 집결 탈환','Objective lost → rally to retake')]].map(([id,t])=>`<button data-threat="${id}" aria-pressed="false">${t}</button>`).join('');
 $('steps').innerHTML=L(['대기','이동·선점','개전·점령','유지·지원'],['Watch','Stage','Capture','Hold']).map((t,i)=>`<button data-step="${i}" aria-pressed="false"><b>0${i+1}</b>${t}</button>`).join('');
 $('teamTitle').textContent=L('협력 원칙','Teamwork');$('teamText').textContent=L('29서버 단체채팅방에서 소통합니다. 모든 길드는 필요시 도성·발리스타 집결 탈환에 협력합니다. 개인 점수 달성 후에도 거점 방어를 유지합니다.','Coordinate in Server 29 group chat. All guilds support rallies to retake objectives when needed. Maintain defense after reaching personal point goals.');
 $('ranksTitle').textContent=L('상위 10명 · 1:1 전담','Top 10 · matching rank targets');$('ranksText').innerHTML='<span class="rankLegend">'+Array.from({length:10},(_,i)=>`<span>${L('아군','Ally')} ${i+1} <b>→</b> ${L('적','Enemy')} ${i+1}</span>`).join('')+'</span>';
 $('method').textContent=L('배치·이동 훈련용 전술도입니다. 거리·이동 시간·점령 전환은 설명용이며 실제 좌표·전투·점수·강제 텔레포트 성공을 계산하지 않습니다. 상대 조기 배치 훈련은 개전 6분 전 발견을 가정합니다.','Tactical rehearsal only. Distances, movement and control transitions are illustrative; no live coordinates, combat, scoring or forced-teleport success is calculated. Early-deployment mode assumes detection at T−06:00.');
 staticMap();renderBrief();draw();
 document.querySelectorAll('[data-objective]').forEach(b=>b.onclick=()=>{state.site=b.dataset.objective;refresh()});
 document.querySelectorAll('[data-layer]').forEach(b=>b.onclick=()=>{state.layer=b.dataset.layer;document.querySelectorAll('[data-layer]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.layer===state.layer)));if(state.layer==='track'&&state.time<0)state.time=65;else if(phase()===0)state.time=startTime()+46;updateRouteSummary();refresh()});
 document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{pause();state.time=[-420,startTime()+46,0,65][+b.dataset.step];refresh()});
 document.querySelectorAll('[data-sector]').forEach(b=>b.onclick=()=>{state.site=b.dataset.sector;refresh()});
 document.querySelectorAll('[data-threat]').forEach(b=>b.onclick=()=>{state.threat=b.dataset.threat;if(state.threat!=='none'&&state.time<0)state.time=25;refresh()});
 document.querySelectorAll('[data-watch-rank]').forEach(b=>b.onclick=()=>{state.watchRank=Number(b.dataset.watchRank);state.overview=false;state.zoom=1;document.querySelectorAll('[data-watch-rank]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.watchRank)===state.watchRank)));refresh()});
 notifyHeight();
}
function updateRouteSummary(){const text={all:L('파랑은 거점 안으로, 금색은 바깥을 지키고, 보라는 같은 순위의 적을 추적합니다.','Blue enters objectives. Gold guards outside. Purple pursues matching enemy ranks.'),capture:L('27 미만: 파란 화살표를 따라 발리스타로 진입 → 개전 즉시 점령.','Below Lv27: follow blue arrows into ballistas → capture at battle start.'),defense:L('27 이상: 금색 곡선 화살표를 따라 외곽 방어 → 위기 거점에 지원.','Lv27+: follow gold curves around objectives → reinforce when threatened.'),track:L('상위 10명: 아군 번호 → 같은 빨간 번호. 보라 화살표가 추적 방향입니다.','Top 10: your number → matching red number. Purple arrows show pursuit direction.')};$('roleSummary').textContent=text[state.layer];$('trackingPairs').hidden=state.layer!=='track'}
$('viewMode').onclick=()=>{state.overview=!state.overview;state.zoom=1;draw();notifyHeight()};
function refresh(){renderBrief();draw();notifyHeight()}
let previous=0,frame=0,lastPhase=-1;
function pause(){state.playing=false;cancelAnimationFrame(frame);previous=0;renderBrief()}
function tick(now){if(!state.playing)return;if(previous)state.time=Math.min(180,state.time+Math.min((now-previous)/1000,.1)*state.speed);previous=now;draw();const ph=phase();if(lastPhase!==ph||Math.floor(state.time)%2===0){lastPhase=ph;renderBrief()}if(state.time>=180){pause();renderBrief();return}frame=requestAnimationFrame(tick)}
$('play').onclick=()=>{if(state.playing)pause();else{if(state.time>=180)state.time=-420;state.playing=true;previous=0;renderBrief();frame=requestAnimationFrame(tick)}};
$('reset').onclick=()=>{pause();state.time=-420;state.threat='none';state.zoom=1;refresh()};
$('timeline').oninput=e=>{pause();state.time=Number(e.target.value);refresh()};
$('speed').onchange=e=>state.speed=Number(e.target.value);
$('guild').onchange=e=>{state.guild=e.target.value;state.site=assigned();save();refresh()};
$('level').onchange=e=>{state.level=Math.max(1,Math.min(40,Math.round(Number(e.target.value)||27)));e.target.value=state.level;save();refresh()};
$('rank').onchange=e=>{state.rank=Number(e.target.value);save();refresh()};
$('arrival').onchange=e=>{state.arrival=e.target.value;refresh()};
$('lang').onclick=()=>{state.lang=state.lang==='ko'?'en':'ko';render()};
$('zoomIn').onclick=()=>{state.zoom=Math.min(3,(state.overview?state.zoom:Math.max(1.9,state.zoom))+.35);draw()};$('zoomOut').onclick=()=>{state.zoom=Math.max(1,(state.overview?state.zoom:Math.max(1.9,state.zoom))-.35);if(state.zoom<1.9)state.overview=true;draw()};
$('full').onclick=async()=>{const el=$('mapCard');try{if(document.fullscreenElement)await document.exitFullscreen();else if(el.requestFullscreen)await el.requestFullscreen();else if(params.has('embed'))window.open('kvk-operation.html?lang='+state.lang,'_blank');else{$('notice').textContent=L('이 브라우저는 전체 화면을 지원하지 않습니다. 지도를 확대해 주세요.','Fullscreen is unavailable. Use map zoom.')}}catch{$('notice').textContent=L('전체 화면 대신 확대 버튼을 사용하세요.','Use zoom instead of fullscreen.')}};
function notifyHeight(){if(window.parent!==window)window.parent.postMessage({type:'kvk-height',height:document.documentElement.scrollHeight},location.origin)}
new ResizeObserver(()=>notifyHeight()).observe(document.body);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state.playing)pause()});
window.addEventListener('pagehide',pause);render();
let mapWidth=0,mapHeight=0;new ResizeObserver(([entry])=>{const {width,height}=entry.contentRect;if(Math.abs(width-mapWidth)>.5||Math.abs(height-mapHeight)>.5){mapWidth=width;mapHeight=height;draw()}}).observe($('map').parentElement);
})();
