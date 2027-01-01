/* S29 briefing rehearsal. No damage, scoring or teleport-success model. */
(()=>{'use strict';
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
const SUPPORT=['REST','NEX1','ITFr','Kil','OCE','FTW','KWA','FAm2','Art','LOX2','mnZl','nnn','BDH','PDA2'];
const GUILDS=['ESTB','MAF7','VKGS','Loxo','PDA','RDK',...SUPPORT];
const SITES=[{id:'cap',x:500,y:399,ko:'도성',en:'Capital',guilds:['ESTB']},{id:'ne',x:746,y:220,ko:'북동 발리스타',en:'NE Ballista',guilds:['ESTB']},{id:'nw',x:254,y:220,ko:'북서 발리스타',en:'NW Ballista',guilds:['Loxo','PDA','RDK']},{id:'se',x:746,y:578,ko:'남동 발리스타',en:'SE Ballista',guilds:['MAF7','VKGS']},{id:'sw',x:254,y:578,ko:'남서 발리스타',en:'SW Ballista',guilds:SUPPORT}];
let state={lang:params.get('lang')==='en'?'en':'ko',guild:'ESTB',level:27,rank:0,arrival:'normal',time:-420,speed:15,playing:false,threat:'none',site:'ne',zoom:1};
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
const myRole=()=>state.rank?'rank':state.level<27?'capture':'perimeter';
const save=()=>{try{localStorage.setItem('s29-operation-profile',JSON.stringify({guild:state.guild,level:state.level,rank:state.rank}))}catch{}};
const outline='#15324b';
function defs(){return `<defs>
<linearGradient id="ice" x2="1" y2="1"><stop stop-color="#b7e8f7"/><stop offset=".5" stop-color="#8ac9e6"/><stop offset="1" stop-color="#bfeefa"/></linearGradient>
<radialGradient id="wash"><stop stop-color="#f9feff" stop-opacity=".8"/><stop offset="1" stop-color="#91cae5" stop-opacity="0"/></radialGradient>
<linearGradient id="steel" x2=".8" y2="1"><stop stop-color="#f9ffff"/><stop offset=".5" stop-color="#75b7dc"/><stop offset="1" stop-color="#25658f"/></linearGradient>
<linearGradient id="gold" x2=".6" y2="1"><stop stop-color="#fff6b8"/><stop offset=".45" stop-color="#ffd146"/><stop offset="1" stop-color="#e39626"/></linearGradient>
<linearGradient id="wood" x2="1" y2="1"><stop stop-color="#ecbc73"/><stop offset="1" stop-color="#a56a36"/></linearGradient>
<pattern id="hex" width="100" height="86.6" patternUnits="userSpaceOnUse"><path d="M0 43.3 25 0H75L100 43.3 75 86.6H25ZM0 43.3H-25M100 43.3H125" fill="none" stroke="#477b9b" stroke-opacity=".19" stroke-width="1.5"/></pattern>
<filter id="shadow" x="-60%" y="-60%" width="220%" height="240%"><feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#163c57" flood-opacity=".24"/></filter>
<marker id="arrowBlue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 8 4.5 0 9Z" fill="#0785d2"/></marker>
<marker id="arrowGold" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 8 4.5 0 9Z" fill="#cf8e00"/></marker>
<symbol id="helmet" viewBox="-25 -32 50 65"><path d="M-17 13Q-24 25-14 29H15Q25 25 16 13" fill="currentColor" stroke="${outline}" stroke-width="2.5"/><path d="M-6-25Q-12-39 1-34Q16-35 8-21" fill="#f6f9ff" stroke="${outline}" stroke-width="2.5"/><path d="M-21 0Q-21-25 0-25Q21-25 21 0L17 15H-17Z" fill="currentColor" stroke="${outline}" stroke-width="3"/><path d="M-11-15Q-4-23 5-18" fill="none" stroke="#ffffff9c" stroke-width="4" stroke-linecap="round"/><path d="M-18-1H18L13 17H-13Z" fill="#173952" stroke="${outline}" stroke-width="2"/><path d="M-9 3V11M0 3V12M9 3V11" stroke="#d8f4ff" stroke-width="2.5"/><path d="M-22-1H22" stroke="${outline}" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ballista" viewBox="-70 -70 140 140"><ellipse cx="0" cy="43" rx="50" ry="17" fill="#214c65" opacity=".2"/><ellipse cy="33" rx="46" ry="19" fill="#677f8a" stroke="${outline}" stroke-width="3"/><ellipse cy="27" rx="45" ry="18" fill="#d5e1dc" stroke="${outline}" stroke-width="3"/><path d="M-23 21-17-22H17L24 21" fill="url(#wood)" stroke="${outline}" stroke-width="4"/><path d="M-29 24 12-31M-12 29 30-28" stroke="${outline}" stroke-width="12" stroke-linecap="round"/><path d="M-29 24 12-31M-12 29 30-28" stroke="#ce9859" stroke-width="7" stroke-linecap="round"/><path d="M-51-25Q-8-75 48-28Q40-22 38-14Q-8-57-44-13Z" fill="url(#wood)" stroke="${outline}" stroke-width="4" stroke-linejoin="round"/><path d="M-47-22 0 22 44-23" fill="none" stroke="${outline}" stroke-width="3"/><path d="M19-40-25 23" stroke="${outline}" stroke-width="10"/><path d="M19-40-25 23" stroke="#f2c27f" stroke-width="5"/><path d="M-20 9-40 37-16 25Z" fill="url(#steel)" stroke="${outline}" stroke-width="3"/><circle cx="1" cy="2" r="7" fill="#ffda65" stroke="${outline}" stroke-width="3"/></symbol>
<symbol id="capital" viewBox="-80 -70 160 140"><ellipse cy="42" rx="66" ry="21" fill="#265778" opacity=".22"/><ellipse cy="27" rx="63" ry="21" fill="#ae842c" stroke="${outline}" stroke-width="4"/><ellipse cy="20" rx="62" ry="20" fill="url(#gold)" stroke="${outline}" stroke-width="4"/><path d="M-48 8-56-42-21-19 0-56 21-19 56-42 48 8Q0 32-48 8Z" fill="url(#gold)" stroke="${outline}" stroke-width="5" stroke-linejoin="round"/><path d="M-35 3Q0 16 35 3" fill="none" stroke="#fff3a5" stroke-width="5"/><path d="M0-16 10-4 0 9-10-4Z" fill="#2dafff" stroke="${outline}" stroke-width="3"/><circle cx="-56" cy="-43" r="6" fill="#ffe686" stroke="${outline}" stroke-width="3"/><circle cy="-57" r="6" fill="#ffe686" stroke="${outline}" stroke-width="3"/><circle cx="56" cy="-43" r="6" fill="#ffe686" stroke="${outline}" stroke-width="3"/></symbol></defs>`}
function pill(x,y,text,bg='#12324b',fg='#fff',size=16){const w=Math.max(60,[...text].reduce((n,c)=>n+(/[\u3131-\uD79D]/.test(c)?size:size*.59),0)+25);return `<g transform="translate(${x},${y})"><rect x="${-w/2}" y="-16" width="${w}" height="30" rx="9" fill="${bg}" stroke="#ffffff52" stroke-width="1.5"/><text text-anchor="middle" y="5" fill="${fg}" font-size="${size}" font-weight="800">${escape(text)}</text></g>`}
function staticMap(){
const svg=$('map');svg.innerHTML=`<title id="svgTitle">${L('29서버 KvK 작전 지도','Server 29 KvK operation map')}</title><desc id="svgDesc">${L('중앙 도성과 네 방향 발리스타. ESTB만 도성과 북동 위쪽에 배치. 파란 투구는 점령대, 금색은 외곽 보호대, 빨강은 상대.','Capital at center, four ballistas. Only ESTB stages north of Capital and NE. Blue captures, gold protects, red is enemy.')}</desc>${defs()}<g id="zoomLayer"><rect width="1000" height="800" fill="url(#ice)"/><rect width="1000" height="800" fill="url(#hex)"/><ellipse cx="500" cy="400" rx="480" ry="380" fill="url(#wash)"/>
<path d="M105 150Q500-115 892 151L968 410Q883 706 500 756Q123 706 32 410Z" fill="#bcecf53b" stroke="#f8ffffbc" stroke-width="5"/>
<path d="M150 172Q500-48 850 172L916 410Q828 660 500 710Q172 660 84 410Z" fill="none" stroke="#2378a3" stroke-opacity=".6" stroke-dasharray="12 12" stroke-width="3"/>
<path d="m80 675 75-25 42 46 42-7M810 80 28 32 63-9M46 278 29 20-9 34M871 733l-45-17-30 14" fill="none" stroke="#effcff" stroke-width="4" opacity=".7"/>
<path d="M500 400 746 220M500 400 254 220M500 400 746 578M500 400 254 578" stroke="#568eb1" stroke-width="2" stroke-dasharray="5 7" opacity=".35"/>
<g transform="translate(930,60)"><path d="M0-25 12 10 0 3-12 10Z" fill="#163952" stroke="white" stroke-width="2"/><text text-anchor="middle" y="32" fill="#12344c" font-size="16" font-weight="900">N</text></g>
${pill(500,70,L('도성 영역','CAPITAL ZONE'),'#daeff5','#245273',14)}
<g id="sites">${SITES.map(s=>`<g class="site" tabindex="0" role="button" aria-label="${escape(siteName(s))}" data-site="${s.id}"><circle class="focusring" cx="${s.x}" cy="${s.y}" r="80" fill="#efffff4a" stroke="#ffffffad" stroke-width="2"/><circle cx="${s.x}" cy="${s.y}" r="68" fill="${s.id==='cap'?'#ffd14a33':'#258edc1c'}"/><use href="#${s.id==='cap'?'capital':'ballista'}" x="${s.x-65}" y="${s.y-65}" width="130" height="130" filter="url(#shadow)"/>${pill(s.x,s.y+76,siteName(s))}${pill(s.x,s.y+111,s.id==='sw'?L('지원 연합','SUPPORT'):s.guilds.join(' · '),'#e8f7ff','#15324b',14)}</g>`).join('')}</g>
<g id="routes"></g><g id="units"></g><g id="alerts"></g></g>`;
svg.querySelectorAll('[data-site]').forEach(el=>{const select=()=>{state.site=el.dataset.site;renderBrief();draw()};el.onclick=select;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select()}}});
}
function helmet(x,y,color,scale=1,txt='',selected=false){return `<g transform="translate(${x},${y})">${selected?'<circle cy="-3" r="30" fill="#ffffff55" stroke="#fff" stroke-width="4"/>':''}<use href="#helmet" x="${-25*scale}" y="${-32*scale}" width="${50*scale}" height="${65*scale}" style="color:${color}" filter="url(#shadow)"/>${txt?`<text text-anchor="middle" y="${35*scale}" class="label" font-size="12">${escape(txt)}</text>`:''}</g>`}
const lowSpots=(s)=>s.id==='cap'?[[s.x-30,s.y-99],[s.x+30,s.y-99]]:s.id==='ne'?[[s.x-35,s.y-100],[s.x+25,s.y-100]]:[[s.x-82,s.y-42],[s.x+80,s.y-40]];
const goldSpots=(s)=>s.id==='cap'?[[s.x-87,s.y-154],[s.x+84,s.y-154]]:s.id==='ne'?[[s.x-98,s.y-151],[s.x+80,s.y-148]]:s.id==='nw'?[[s.x-110,s.y+35],[s.x+102,s.y-100]]:s.id==='se'?[[s.x+110,s.y+15],[s.x-104,s.y-90]]:[[s.x-113,s.y+20],[s.x+104,s.y-96]];
function draw(){
const time=state.time,ph=phase(),progress=smooth((time-startTime())/45),capture=smooth(time/20),units=[],routes=[],alerts=[];
const focus=SITES.find(s=>s.id===state.site);const vw=1000/state.zoom,vh=800/state.zoom;const vx=Math.max(0,Math.min(1000-vw,focus.x-vw/2)),vy=Math.max(0,Math.min(800-vh,focus.y-vh/2));$('map').setAttribute('viewBox',`${vx} ${vy} ${vw} ${vh}`);
const chosen=SITES.find(s=>s.id===state.site);const mySite=assigned();
for(const [i,s] of SITES.entries()){
 const my=s.id===mySite||state.guild==='ESTB'&&s.id==='cap';
 const low=lowSpots(s),gold=goldSpots(s);
 low.forEach((p,j)=>{const dest=[lerp(p[0],s.x+(j?20:-20),capture),lerp(p[1],s.y-20,capture)];const origin=[p[0],i<3?-35:835];const x=lerp(origin[0],dest[0],progress),y=lerp(origin[1],dest[1],progress);units.push(helmet(x,y,'#2fb5f5',.76,j===0?'<27':'',my&&state.level<27&&!state.rank&&j===0));if(ph===1)routes.push(`<path d="M${p[0]},${p[1]+22} L${s.x+(j?18:-18)},${s.y-47}" stroke="#0785d2" stroke-width="4" marker-end="url(#arrowBlue)" opacity=".75"/>`)});
 gold.forEach((p,j)=>{let x=lerp(p[0],p[0]+(ph===3?Math.sin(time*.04+i+j)*10:0),progress),y=lerp(i<3?-70:870,p[1],progress);if(state.threat!=='none'&&ph>=2){const r=s.id===state.site?smooth((time-5)/25):state.threat==='retake'&&j===0?smooth((time-20)/45):0;x=lerp(x,chosen.x+(i%2?110:-110),r);y=lerp(y,chosen.y-70+(j?75:0),r)}units.push(helmet(x,y,'#ffcf50',.83,j===0?'27+':'',my&&state.level>=27&&!state.rank&&j===0))});
 if(ph>=2){const color=state.threat==='retake'&&s.id===state.site&&time<65?'#ff586c':'#168c83';alerts.push(pill(s.x,s.y-64,state.threat==='retake'&&s.id===state.site&&time<65?L('탈환 집결','RALLY TO RETAKE'):L('점령·유지','CAPTURE / HOLD'),color,'white',12))}
 if(s.id===state.site)alerts.push(`<circle cx="${s.x}" cy="${s.y}" r="85" fill="none" stroke="#ffcf4b" stroke-width="4" stroke-dasharray="7 6"/>`);
}
if(ph>=1){alerts.push(pill(501,200,L('ESTB ↓ 도성 위쪽','ESTB ↓ NORTH'),'#087dc5','white',13));alerts.push(pill(749,55,L('ESTB ↓ 북동 위쪽','ESTB ↓ NORTH'),'#087dc5','white',13));routes.push('<path d="M500 213V275" stroke="#0785d2" stroke-width="5" marker-end="url(#arrowBlue)"/>')}
// Ten schematic rank pairs move together; each blue/gold number follows the same red number.
if(ph>=1)for(let r=1;r<=10;r++){
 const angle=(r-1)/10*Math.PI*2+Math.max(0,time)*.003;const x=500+Math.cos(angle)*410,y=399+Math.sin(angle)*320;
 const ex=x+Math.cos(angle)*17,ey=y+Math.sin(angle)*17;
 const ax=x-Math.cos(angle)*25,ay=y-Math.sin(angle)*25;
 routes.push(`<path d="M${ax},${ay}L${ex},${ey}" stroke="#bd922b" stroke-width="2" stroke-dasharray="4 4"/>`);
 units.push(helmet(ex,ey,'#ff6373',.46,String(r)));units.push(helmet(ax,ay,'#ffcf50',.5,String(r),state.rank===r));
}
if(ph>=1&&time<0){const enemyLevel=Math.max(1,state.level-2);alerts.push(pill(500,766,(state.level<3?L('적 이동을 감시하고 거점 선점 준비','Watch enemy movement; prepare to stage'):L(`이동 목표: 적 Lv.${Math.max(1,state.level-3)}~${enemyLevel}`,`Stage near enemy Lv.${Math.max(1,state.level-3)}–${enemyLevel}`)),'#862f45','white',14));units.push(helmet(542,699,'#ff6373',.7));units.push(helmet(493,705,'#ffcf50',.7));routes.push('<path d="M487 706H531" stroke="#cf8e00" stroke-width="3" marker-end="url(#arrowGold)"/>')}
if(state.threat!=='none'&&ph>=2){const a=chosen;const tx=state.threat==='retake'?a.x:a.x+105;const ty=state.threat==='retake'?a.y-18:a.y-70;units.push(helmet(tx,ty,'#ff6373',.95,L('상대','ENEMY')));alerts.push(pill(a.x,a.y-146,state.threat==='retake'?L('전 길드 집결 탈환 지원','ALL GUILDS: RALLY SUPPORT'):L('외곽 보호대 → 거점 보강','PERIMETER → REINFORCE'),'#ac3855','white',13));}
if(ph===0)alerts.push(`<g><rect x="230" y="321" width="540" height="120" rx="22" fill="#102c43ee" stroke="#98d7ee" stroke-width="2"/><text x="500" y="368" text-anchor="middle" fill="#ffd45a" font-weight="850" font-size="26">${L('개전 5분 전 이동','MOVE AT T−05:00')}</text><text x="500" y="405" text-anchor="middle" fill="#fff" font-size="19">${L('상대 선배치 발견 시 즉시 이동','Enemy deploys early? Move immediately.')}</text></g>`);
$('routes').innerHTML=routes.join('');$('units').innerHTML=units.join('');$('alerts').innerHTML=alerts.join('');
const seconds=Math.round(Math.abs(time)),sign=time<0?'−':'+';$('clock').textContent=`${sign}${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
$('timeline').value=Math.round(time);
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
 $('rank').innerHTML=`<option value="0">${L('상위 10명 외','Outside top 10')}</option>`+Array.from({length:10},(_,i)=>`<option value="${i+1}">${L(`${i+1}위 → 상대 ${i+1}위`,`#${i+1} → Enemy #${i+1}`)}</option>`).join('');$('rank').value=state.rank;
 $('arrival').innerHTML=`<option value="normal">${L('정상 · 개전 5분 전 이동','Normal · move at T−05:00')}</option><option value="early">${L('조기 배치 · 6분 전 즉시 이동','Early · move now at T−06:00')}</option>`;$('arrival').value=state.arrival;
 $('mapTitle').textContent=L('작전 지도 · 선택 거점을 중심으로 확대','Tactical map · zoom into selected objective');$('reset').textContent=L('처음으로','Reset');$('timelineLabel').textContent=L('작전 시간','Operation timeline');
 $('legend').innerHTML=[['',L('27 미만 점령대','Below Lv27: capture')],['gold',L('27 이상 보호대','Lv27+: protect')],['red',L('상대','Enemy')]].map(([c,t])=>`<span><i class="dot ${c}"></i>${t}</span>`).join('');
 $('myTag').textContent='';$('sectorsTitle').textContent=L('길드별 담당','Guild assignments');
 $('sectors').innerHTML=[['cap',L('도성·북동','Capital + NE'),'ESTB'],['se',L('남동','SE'),'MAF7 · VKGS'],['nw',L('북서','NW'),'Loxo · PDA · RDK'],['sw',L('남서·도성 지원','SW + Capital'),L('지원 연합','Support allies')]].map(([id,n,g])=>`<button class="sector" data-sector="${id}" aria-pressed="false"><span>${n}</span><b>${g}</b></button>`).join('');
 $('support').textContent=SUPPORT.join(' · ');
 $('situationTitle').textContent=L('상황 훈련 · 선택 거점 적용','Scenario · selected objective');
 $('situations').innerHTML=[['none',L('기본 작전','Standard operation')],['breach',L('상대 접근 → 방어 보강','Enemy approaches → reinforce')],['retake',L('거점 상실 → 집결 탈환','Objective lost → rally to retake')]].map(([id,t])=>`<button data-threat="${id}" aria-pressed="false">${t}</button>`).join('');
 $('steps').innerHTML=L(['대기','이동·선점','개전·점령','유지·지원'],['Watch','Stage','Capture','Hold']).map((t,i)=>`<button data-step="${i}" aria-pressed="false"><b>0${i+1}</b>${t}</button>`).join('');
 $('teamTitle').textContent=L('협력 원칙','Teamwork');$('teamText').textContent=L('29서버 단체채팅방에서 소통합니다. 모든 길드는 필요시 도성·발리스타 집결 탈환에 협력합니다. 개인 점수 달성 후에도 거점 방어를 유지합니다.','Coordinate in Server 29 group chat. All guilds support rallies to retake objectives when needed. Maintain defense after reaching personal point goals.');
 $('ranksTitle').textContent=L('상위 10명 · 1:1 전담','Top 10 · matching rank targets');$('ranksText').textContent=Array.from({length:10},(_,i)=>`${i+1} → ${i+1}`).join('  /  ');
 $('method').textContent=L('배치·이동 훈련용 전술도입니다. 거리·이동 시간·점령 전환은 설명용이며 실제 좌표·전투·점수·강제 텔레포트 성공을 계산하지 않습니다. 상대 조기 배치 훈련은 개전 6분 전 발견을 가정합니다.','Tactical rehearsal only. Distances, movement and control transitions are illustrative; no live coordinates, combat, scoring or forced-teleport success is calculated. Early-deployment mode assumes detection at T−06:00.');
 staticMap();renderBrief();draw();
 document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{pause();state.time=[-420,startTime()+46,0,65][+b.dataset.step];refresh()});
 document.querySelectorAll('[data-sector]').forEach(b=>b.onclick=()=>{state.site=b.dataset.sector;refresh()});
 document.querySelectorAll('[data-threat]').forEach(b=>b.onclick=()=>{state.threat=b.dataset.threat;if(state.threat!=='none'&&state.time<0)state.time=25;refresh()});
 notifyHeight();
}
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
$('zoomIn').onclick=()=>{state.zoom=Math.min(2.4,state.zoom+.35);draw()};$('zoomOut').onclick=()=>{state.zoom=Math.max(1,state.zoom-.35);draw()};
$('full').onclick=async()=>{const el=$('mapCard');try{if(document.fullscreenElement)await document.exitFullscreen();else if(el.requestFullscreen)await el.requestFullscreen();else if(params.has('embed'))window.open('kvk-operation.html?lang='+state.lang,'_blank');else{$('notice').textContent=L('이 브라우저는 전체 화면을 지원하지 않습니다. 지도를 확대해 주세요.','Fullscreen is unavailable. Use map zoom.')}}catch{$('notice').textContent=L('전체 화면 대신 확대 버튼을 사용하세요.','Use zoom instead of fullscreen.')}};
function notifyHeight(){if(window.parent!==window)window.parent.postMessage({type:'kvk-height',height:document.documentElement.scrollHeight},location.origin)}
new ResizeObserver(()=>notifyHeight()).observe(document.body);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state.playing)pause()});
window.addEventListener('pagehide',pause);render();
})();
