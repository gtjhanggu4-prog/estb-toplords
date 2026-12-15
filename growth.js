/* ESTB growth tools. The battle model remains independent from the reference stats. */
const updateLab=(()=>{
 const heroData=[["Alexander Nevsky","UR · Ranger · Tank",[14065,7914,10602],["Bladestrike","Sacred Rite","Unstoppable","Ultimate Potential"],"https://toplordstips.com/heroes/alexander-nevsky"],["Attila","UR · Tribe · DPS",[5451,15706,8932],["Lash Strike","Army Breaker","Conqueror’s Might","Ultimate Potential"],"https://toplordstips.com/heroes/attila"],["Boudica","UR · Legion · DPS",[5933,14705,9080],["Cold Pierce","Iceni’s Fang","Unyielding Fury","Ultimate Potential"],"https://toplordstips.com/heroes/boudica"],["Charles Martel","UR · Tribe · Support",[7004,12958,9372],["Hammerfall","Holy Wrath","Bulwark","Ultimate Potential"],"https://toplordstips.com/heroes/charles-martel"],["Cleopatra","UR · Ranger · Tank",[14281,7834,10629],["Sands of Judgment","Royal Bulwark","Absolute Domain","Ultimate Potential"],"https://toplordstips.com/heroes/cleopatra"],["Edward","UR · Ranger · DPS",[6543,13642,9252],["Gust Thrust","Gale Barrage","Total Concentration","Ultimate Potential"],"https://toplordstips.com/heroes/edward"],["Frederick I","UR · Legion · Tank",[10495,9665,10085],["Hammer of Victory","Sacred Guard","Iron Resolve","Ultimate Potential"],"https://toplordstips.com/heroes/frederick-i"],["Hannibal Barca","UR · Legion · DPS",[6049,14487,9114],["Heroic Strike","Trample","Warlord’s Edge","Ultimate Potential"],"https://toplordstips.com/heroes/hannibal-barca"],["Harald III","UR · Legion · Tank",[12672,8488,10418],["Wavebreaker","Tidal Roar","Ironwall","Ultimate Potential"],"https://toplordstips.com/heroes/harald-iii"],["Joan of Arc","UR · Tribe · DPS",[5836,14893,9052],["Judgment","Divine Bliss","Power of Faith","Ultimate Potential"],"https://toplordstips.com/heroes/joan-of-arc"],["Mulan","UR · Legion · DPS",[5689,15191,9007],["Freefire Arrow","Volley Storm","Master Archer","Ultimate Potential"],"https://toplordstips.com/heroes/mulan"],["Ragnar","UR · Tribe · Tank",[13442,8157,10522],["Shield Bash","Shieldwall","Battle Barrier","Ultimate Potential"],"https://toplordstips.com/heroes/ragnar"],["Saladin","UR · Ranger · DPS",[6030,14521,9109],["Hawkstrike","Crescent Gale","Sirocco","Ultimate Potential"],"https://toplordstips.com/heroes/saladin"],["Sanada Yukimura","UR · Tribe · Tank",[13648,8075,10549],["Braves’ Spears","Undying Blade","Unbroken Spirit","Ultimate Potential"],"https://toplordstips.com/heroes/sanada-yukimura"],["Yi Sun-sin","UR · Ranger · DPS",[6030,14522,9109],["Cloudpiercer","Stormtide","Wavebreaker","Ultimate Potential"],"https://toplordstips.com/heroes/yi-sun-sin"],["Amina","SSR · Legion · DPS",[4059,9609,6084],["Cyclone","Maelstrom","Tempest Strike","Enduring Spirit"],"https://toplordstips.com/heroes/amina"],["Aquilus","SSR · Ranger · Support",[5183,7994,6370],["Striking Stab","Shadow Vortex","Ars Umbrarum","Enduring Spirit"],"https://toplordstips.com/heroes/aquilus"],["Batu","SSR · Ranger · DPS",[4220,9326,6129],["Raptor Assault","Ironblood Oath","Battle Soul Aegis","Enduring Spirit"],"https://toplordstips.com/heroes/batu"],["Bjorn","SSR · Tribe · Tank",[8961,5438,7014],["Sundering Blow","Ursine Fury","Iron Hide","Enduring Spirit"],"https://toplordstips.com/heroes/bjorn"],["Blossom","SSR · Tribe · DPS",[4138,9469,6106],["Bloom Arrow","Whisper of Blossoms","Aura of the Wilds","Enduring Spirit"],"https://toplordstips.com/heroes/blossom"],["Kay","SSR · Legion · DPS",[4006,9707,6068],["Whirl Slash","Cross Combo","Bladeheart","Enduring Spirit"],"https://toplordstips.com/heroes/kay"],["Lancelot","SSR · Legion · DPS",[3454,10898,5895],["Crippling Blow","Thundering Blade","Holy Light of Honor","Enduring Spirit"],"https://toplordstips.com/heroes/lancelot"],["Leonidas","SSR · Legion · Tank",[7880,5933,6863],["Intimidation","Sweeping Onslaught","Monster Defense","Enduring Spirit"],"https://toplordstips.com/heroes/leonidas"],["Robin Hood","SSR · Ranger · DPS",[4277,9232,6145],["Piercing Arrow","Gust Scattershot","Monster Butcher","Enduring Spirit"],"https://toplordstips.com/heroes/robin-hood"],["Wade","SSR · Ranger · Tank",[8480,5644,6949],["Heavy Blow","Steel Fortress","Monster Defense","Enduring Spirit"],"https://toplordstips.com/heroes/wade"],["William","SSR · Tribe · Tank",[8828,5493,6997],["Lance Thrust","Inferno Spears","Monster Defense","Enduring Spirit"],"https://toplordstips.com/heroes/william"],["Berserker","SR · Tribe · DPS",[3406,7616,4974],["Raging Slash","Whirlwind Slash","True Mastery"],"https://toplordstips.com/heroes/berserker"],["Leon","SR · Legion · Tank",[7070,4507,5671],["Downward Strike","Shield Slam","True Mastery"],"https://toplordstips.com/heroes/leon"],["Rowan","SR · Ranger · DPS",[3498,7464,4999],["Power Shot","Power Arrow","True Mastery"],"https://toplordstips.com/heroes/rowan"]];
 const ko='아미나 아퀼루스 바투 비욘 블로섬 케이 랜슬롯 레오니다스 로빈후드 웨이드 윌리엄 버서커 레온 로완'.split(' ');
 const heroName=i=>i<15?N(i):language==='ko'?ko[i-15]:heroData[i][0];
 const fmt=n=>Math.round(n).toLocaleString('ko-KR');
 const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
 const steps=[0,10,20,30,...range(40,65)];
 const label=n=>n<=40?'Lv.'+n:n===65?'5★ MR':Math.floor((n-40)/5)+'★ '+(n-40)%5+'/5';
 const cost=[[2016000,21000,0,0,0],[3744000,39000,0,0,0],[5616000,58500,0,0,0],[7344000,76500,0,0,0]];
 for(let i=0;i<25;i++){
  const k=Math.floor(i/5),finish=i%5===4;
  cost.push([finish?0:[21,24,27,30,36][k]*1e6, [17500,20000,22500,25000,30000][k],
   [5000,5000,7500,7500,10000][k]*(finish?2:1),finish&&k<4?(k+1)*5:0,i===24?10:0]);
 }
 const html=document.createElement('div');html.id='growth';
 document.querySelector('header').after(html);
 html.innerHTML=`<style>
 #growth{--g:#ffd375;--m:#a9bfd0;--s:#1a3141;color:#ecf4ff;font:14px/1.55 system-ui;text-align:start;margin:12px 0;overflow-wrap:anywhere}
 #growth *{box-sizing:border-box;min-width:0}
 #growth .gn{display:flex;flex-wrap:wrap;gap:6px}
 #growth button,#growth select,#growth input{margin:0;min-height:39px;padding:8px 10px;line-height:1.35;border:1px solid #456072;border-radius:9px;background:#112532;color:white;font:inherit;max-width:100%;cursor:pointer}
 #growth input,#growth select{width:100%;font-size:16px}
 #growth button:hover,#growth .on{background:var(--g);color:#172538;font-weight:750}
 #growth .gn button{flex:1;padding:7px 3px;white-space:nowrap;font-size:13px}
 #growth .box{background:#102331;padding:16px;border:1px solid #365365;border-radius:16px;margin-top:9px}
 #growth .gr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(135px,46%),1fr));gap:9px;margin:10px 0}
 #growth .tile{padding:11px;border-radius:10px;background:var(--s);font-variant-numeric:tabular-nums}
 #growth b,#growth h2{color:var(--g)} #growth .tile b{display:block;font-size:18px}
 #growth h2{font-size:19px;margin:0 0 9px}#growth h3{margin:15px 0 4px;font-size:15px}
 #growth label,#growth small{display:block;color:var(--m);font-size:13px;margin:3px 0}
 #growth .line{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid #294357;padding:8px 0;flex-wrap:wrap}
 #growth summary,#growth a{color:#8ed8ff;cursor:pointer}#growth details{margin:10px 0}
 #growth .meter{height:5px;background:#345368;border-radius:6px;margin:6px 0}
 #growth .meter i{display:block;height:100%;background:#56d6b5;border-radius:6px}
 #growth .call{border-inline-start:3px solid var(--g);padding:7px 10px;background:#233848;margin:10px 0}
 #growth .action{background:var(--g);color:#112532;font-weight:bold}
 #growth .sub{color:#8ed8ff;letter-spacing:2px;font-size:11px;font-weight:800}
 #growth [hidden]{display:none}
 @media(max-width:520px){#growth .box{padding:11px}#growth .gn button{flex:1 1 28%}#growth .tile b{font-size:16px}}
 </style><div class="gn"></div><div class="box" hidden></div>`;
 const nav=html.querySelector('.gn'),box=html.querySelector('.box');
 const K=(a,b)=>language==='ko'?a:b;
 const defaults={start:40,end:65,count:1,coins:0,ore:0,iron:0,ur:0,mrd:0,honor:0,limit:2,stock:2,
  price:74500,qty:25000,orePts:30,ironPts:50,side:0,slot:0,first:14,second:12,from:30,to:35,speed:0,cut:0,fast:0,
  shard:0,want:500,week:0,rs:0,days:0,medal:0,owned:0,rate:0,grain:0,heart:0,meat:0,hearts:0,train:0,timer:0,units:0,goal:0};
 const key='estb-growth-v2',p={...defaults};
 try{const old=JSON.parse(localStorage.getItem(key));for(const k in p)if(Number.isFinite(old?.[k])&&old[k]>=0)p[k]=old[k];lab.mr=old?.damage===10?10:0}catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify({...p,damage:lab.mr}))}catch{}};
 let page=-1;
 const grid=(...a)=>'<div class="gr">'+a.join('')+'</div>';
 const tile=(a,b,c='')=>'<div class="tile">'+a+'<b>'+b+'</b><small>'+c+'</small></div>';
 const line=(a,b)=>'<div class="line"><span>'+a+'</span><b>'+b+'</b></div>';
 const button=(id,name,c='')=>'<button class="'+c+'" data-do="'+id+'">'+name+'</button>';
 const field=(id,name,max=1e12)=>'<label>'+name+'<input type="number" inputmode="decimal" min="0" max="'+max+'" data-id="'+id+'" value="'+p[id]+'"></label>';
 const sel=(id,name,list,fn=String)=>'<label>'+name+'<select data-id="'+id+'">'+list.map(v=>'<option value="'+v+'" '+(p[id]===v?'selected':'')+'>'+fn(v)+'</option>').join('')+'</select></label>';
 const link=(a,b)=>'<a target="_blank" rel="noopener" href="'+a+'">'+b+' ↗</a>';
 const note=t=>'<div class="call">'+t+'</div>';
 const detail=(a,b)=>'<details><summary>'+a+'</summary>'+b+'</details>';
 const squad=()=>grid(sel('side',K('부대','Team'),[0,1],v=>T(v+1)),sel('slot',K('영웅','Hero'),range(0,4),v=>rows[p.side][v]===-1?'—':N(rows[p.side][v])));
 const res=()=>K('코인 강화석 선철 UR설계도 MR설계도','Coins Ore Iron UR MR').split(' ');
 const amounts=['coins','ore','iron','ur','mrd'];
 const total=()=>cost.slice(steps.indexOf(p.start),steps.indexOf(p.end)).reduce((a,r)=>a.map((n,j)=>n+r[j]*p.count),[0,0,0,0,0]);
 const shortage=()=>total().map((v,j)=>Math.max(0,v-p[amounts[j]]));
 function budget(){
  const sum=total(),missing=shortage(),pts=missing[3]*12000+missing[4]*30000;
  const repeat=missing[4]<=p.stock?0:p.limit?Math.ceil((missing[4]-p.stock)/p.limit):'—';
  const packs=p.qty?Math.ceil(missing[1]/p.qty):null;
  return grid(...sum.map((n,j)=>tile(res()[j],fmt(n),'<div class="meter"><i style="width:'+(n?Math.min(100,100*p[amounts[j]]/n):100)+'%"></i></div>'+K('부족 ','Need ')+fmt(missing[j]))),tile(K('대전 5일차','Duel D5'),fmt(sum[1]*p.orePts+sum[2]*p.ironPts),K('배점 가정','Assumed points')))+
   line(K('설계도 교환 명예','Drafts · Honor'),fmt(pts))+line(K('부족한 명예','Missing Honor'),fmt(Math.max(0,pts-p.honor)))+
   line(K('MR 재입고 필요 횟수','MR restocks'),repeat)+line(K('강화석만 구매 시','Ore packs only'),packs===null?'—':packs+' × ₩'+fmt(p.price)+' = ₩'+fmt(packs*p.price))+
   '<small>'+K('명예 상점 기준 UR 12,000 · MR 30,000점. MR 기본 한도 2장, 갱신 주기 미확인. 도성전 개인 보상 10만 점 달성 시 명예 합계 1만 점. 가격은 기존 교환소 사례이며 구매 한도와 다른 재료 비용 제외.','Honor Shop · UR 12,000 / MR 30,000. MR limit 2, reset unknown. Pack cost excludes other materials and limits.')+'</small>'+
   detail(K('선택 구간별 비용','Step costs'),cost.map((r,i)=>i>=steps.indexOf(p.start)&&i<steps.indexOf(p.end)?line(steps[i+1]<=40?steps[i]+'→'+steps[i+1]:'#'+(i-3)+' · '+label(steps[i+1]),r.map((n,j)=>n?res()[j]+' '+fmt(n*p.count):'').filter(Boolean).join(' · ')):'').join(''));
 }
 function forge(){
  if(p.end<=p.start)p.end=p.start+1>40?p.start+1:p.start+10;
  return squad()+button('read',K('현재 무기 불러오기','Read equipped sword'))+
  grid(sel('start',K('시작','Start'),steps.slice(0,-1),label),sel('end',K('목표','Target'),steps.filter(n=>n>p.start),label),sel('count',K('동일 장비 수','Pieces'),range(1,20)))+
  '<small>'+K('왕의 검 제작비 제외 · 40강 이전은 10레벨 단위, 이후는 1단계 단위. 표준 모드에서 적용 시 양 팀의 표준 장비와 스킬을 개별 설정으로 복사합니다. 기존 개별 설정은 덮어쓰므로 먼저 편성을 저장하세요.','Crafting excluded. 10-level blocks to 40, then single steps. Applying in standard mode copies both teams to individual settings. Save first.')+'</small>'+
  '<h3>'+K('보유 재료','Inventory')+'</h3>'+grid(...amounts.map((k,i)=>field(k,res()[i])),field('honor',K('명예','Honor')))+
  detail(K('상점 · 패키지 · 대전 배점 조정','Shop & scoring'),grid(...['stock','limit','qty','price','orePts','ironPts'].map((k,i)=>field(k,K(['MR 현재 재고','MR 재입고량','팩당 강화석','팩 가격 ₩','강화석 점수','선철 점수'][i],['MR stock','MR refill','Ore per pack','Pack ₩','Ore points','Iron points'][i])))))+
  '<div id="bill">'+budget()+'</div>'+note(K('투자 전후 모의전은 실측 합계를 제외하고 현재 모드에서 다른 장비를 유지하고 시작·목표 검을 각각 장착합니다. 동일 난수로 100회씩 비교합니다.','Compare 100 paired trials with other gear fixed and the selected start/target sword.'))+
  button('mr',K('MR 피해 가정 ','MR damage ')+(lab.mr?'+10%':'OFF'))+' '+button('compare',K('승률 비교','Compare'))+' '+button('apply',K('목표 검 적용','Equip target'),'action')+
  '<div id="delta" role="status"></div><small>'+K('15단계부터 무기 수치 추정. 10%는 유저 제보 기반이며 기본 꺼짐. 실제 승률과 다를 수 있습니다.','Estimated weapon stats from step 15. Optional 10% from player reports. Model only.')+'</small>';
 }
 function codex(){
  const card=i=>{
   const [name,tag,stats,skills,url]=heroData[i],role=tag.split(' · ')[2];
   return '<div class="tile">'+(i<15?'<img style="width:58px;height:58px;object-fit:cover;border-radius:15px" src="'+DATA[i].img+'" alt="">':'')+
   '<b>'+heroName(i)+'</b>'+tag.replace('Ranger',K('레인저','Ranger')).replace('Tribe',K('부족','Tribe')).replace('Legion',K('군단','Legion')).replace('Tank',K('탱커','Tank')).replace('Support',K('지원','Support')).replace('DPS',K('딜러','DPS'))+
   stats.map((v,j)=>line(['HP','ATK','DEF'][j],fmt(v))).join('')+
   note(role==='DPS'?K('후열 · 검 → 팔 보호구','Rear · Sword → Bracers'):K((role==='Tank'?'전열':'후열')+' · 갑옷 → 다리 보호구','Armor → Greaves'))+
   skills.map((t,j)=>'<small>'+(j+1)+' · '+t+'</small>').join('')+link(url,K('스킬 원문','Profile'))+'</div>';
  };
  return grid(...['first','second'].map((k,j)=>sel(k,j?'B':'A',range(0,28),i=>heroData[i][1].split(' ')[0]+' '+heroName(i))))+grid(card(p.first),card(p.second))+
  '<small>'+K('도감 기본값은 장비·성급 적용 전입니다. 전투실은 기존 UR 15명과 영주만 지원하며 별도의 모의 계수를 사용합니다.','Base stats only. The simulator uses its own model for 15 UR heroes and Lord.')+'</small>'+
  '<h3>'+K('추천 편성 → 아군 적용','Set allied team')+'</h3>'+[3,1,2,4].map(i=>button('team'+i,T(28+i))).join(' ')+
  detail(K('일반 모집 합류 시점 · 출시일과 다름','Tavern availability · not release dates'),[['61–90',[9,7,10,14,0]],['91+',[13,12]],['S1',[]],['S2',[8]],['S3',[1,4]],['S4',[2,5,6]],['S5',[]]].map(([n,l])=>line(n,l.map(heroName).join(' · ')||'—')).join(''))+
  '<h3>'+K('만능 조각 계획','Shard plan')+'</h3>'+grid(field('want',K('목표 수량','Goal')),field('shard',K('보유','Owned')),field('week',K('주당 수급','Per week')))+
  '<div id="bill">'+shards()+'</div>';
 }
 function shards(){const n=Math.max(0,p.want-p.shard);return line(K('부족 조각 / 필요 주','Missing / weeks'),fmt(n)+' / '+(!n?0:p.week?Math.ceil(n/p.week):'—'))+line(K('명예 환산 · 한도 30','Honor · cap 30'),fmt(n*2000))}
 // Target levels 2–35. Wood and food each use the listed value.
 const wood=[270,610,1200,3000,11000,44000,110000,290000,870000,...[1.7,2.6,3.9,5.9,8.9,12,16,21,27,38,53,69,90,120,150,200,260,340,440,570,620,690,750,790,830].map(x=>x*1e6)];
 const times='2 4 1:46 9:57 42:8 3:7:12 4:40:48 5:27:36 6:33:8 9:10:23 12:50:31 17:58:44 1:2:58:5 1:11:3:31 1:21:34:34 2:11:14:56 3:5:1:25 4:4:7:50 5:10:10:11 7:1:13:14 9:3:59:12 11:21:58:57 15:11:46:38 20:3:18:38 26:4:18:13 34:0:47:41 47:15:30:45 66:16:55:3 93:9:17:4 102:17:24:46 112:23:57:15 124:7:8:58 136:17:27:52 143:13:32:16'.split(' ').map(x=>x.split(':').reverse().reduce((a,n,i)=>a+n*[1,60,3600,86400][i],0));
 const clock=t=>[86400,3600,60,1].map((x,i)=>{const n=Math.floor(t/x);t%=x;return n?n+K(['일','시간','분','초'][i],'dhms'[i]):''}).join(' ').trim()||'0';
 function req(n){
  const b=K('주택 훈련장 건설소 치료소 길드요새 부족대장간 병영 연구소Ⅰ 성벽','Townhouse Drill Builders Ward Alliance Forge Barracks Scholar Wall').split(' ');
  if(n<9)return ['','','0.1','1.1','2.3','3.4 4.1','4.5','5.6','6.7'][n].split(' ').map(s=>b[s[0]]+' '+s[2]).join(' + ');
  const list=n<31?n%2?[7,4]:[6,5]:[7,6,5,...(n===34?[8,4]:n%2&&n>31?[3,1]:[8])];
  return list.map(i=>b[i]).join(' + ')+' Lv.'+(n===9?7:n===31?31:n-1)+(n===31?' ⚠':'');
 }
 function castleCost(){
  let w=0,g=0,t=0;
  const lines=range(p.from+1,p.to).map(n=>{const j=n-2;w+=wood[j];g+=[600,1200,2400,3600,6000][j]??wood[j]/5;t+=times[j];return line('Lv.'+n+' · '+clock(times[j]),req(n))});
  return grid(tile(K('목재 · 식량 각각','Wood & food each'),fmt(w*(1-p.cut/100))),tile(K('코인','Coins'),fmt(g*(1-p.cut/100))),tile(K('남은 시간','Time'),clock(Math.max(0,Math.ceil(t/(1+p.speed/100)-3600*p.fast)))),tile(K('영웅 상한','Hero cap'),p.to*5))+
  note(K('선행 건물 비용 제외. Lv.31 선행 조건은 원문에 같은 레벨로 표기되어 게임 확인이 필요합니다.','Prerequisite costs excluded. Verify unusual Lv.31 requirements.'))+lines.join('');
 }
 function city(){
  if(p.from>=p.to)p.to=p.from+1;
  return grid(sel('from',K('현재 본성','Current'),range(1,34)),sel('to',K('목표 본성','Target'),range(p.from+1,35)),field('speed',K('건설 속도 %','Speed %')),field('cut',K('자원 절감 %','Saving %'),100),field('fast',K('가속 시간','Skip hours')))+
  '<div id="bill">'+castleCost()+'</div>'+note(K('적용하면 해당 부대 영웅의 레벨 상한과 현재 편성 5명의 레벨을 목표치로 설정합니다. 151 이상은 추정입니다.','Sets team cap and active levels. Above 150 is extrapolated.'))+[0,1].map(i=>button('cap'+i,T(i+1)+' Lv.'+lab.castles[i]*5+' → '+p.to*5)).join(' ');
 }
 function supportCost(){
  return line(K('연구 시간','Research'),clock(Math.round(p.days*86400/(1+p.rs/100))))+line(K('부족 연구 메달','Missing medals'),fmt(Math.max(0,p.medal-p.owned)))+line(K('부족 생고기 / 심장','Missing meat / hearts'),fmt(Math.max(0,p.grain-p.meat))+' / '+fmt(Math.max(0,p.heart-p.hearts)))+
   line(K('훈련 횟수 / 시간','Batches / time'),p.units?fmt(Math.ceil(p.goal/p.units))+' · '+clock(Math.round(Math.ceil(p.goal/p.units)*p.timer*60/(1+p.train/100))):'—');
 }
 function plans(){return note(K('게임에 표시된 기본 비용과 시간을 입력하세요. 아래 계산은 전투력에 자동 가산되지 않습니다.','Enter base costs and durations. These totals do not modify combat.'))+
  grid(...['days','rs','medal','owned','grain','meat','heart','hearts','goal','units','timer','train'].map((k,i)=>field(k,K(['연구 일수','연구 속도 %','필요 메달','보유 메달','필요 생고기','보유 생고기','필요 심장','보유 심장','목표 병사 수','한 번에 훈련','기본 소요 분/회','훈련 속도 %'][i],['Research days','Speed %','Medals','Owned medals','Meat','Owned meat','Hearts','Owned hearts','Troops','Batch size','Min / batch','Training %'][i]))))+'<div id="bill">'+supportCost()+'</div>'}
 function refs(){return [
 ['Top Lords Tips','https://toplordstips.com/'],['Castle · 1–35','https://toplordstips.com/buildings/castle'],['Heroes','https://toplordstips.com/heroes/'],['Squads','https://toplordstips.com/guides/squads'],['Research','https://toplordstips.com/research/'],['Events','https://toplordstips.com/events/'],['Gear · 0–40','https://toplordsguide.com/infographics/gear-crafting-upgrades/'],['MR · 25','https://toplordshq.com/en/guides/king-gear-promotion/'],['Honor','https://toplordsguide.com/shops/honor/'],['Tavern','https://toplordsguide.com/heroes/recruitment/'],['ESTB · Shop','shop.html'],['ESTB · Events','atlas.html']].map(([n,u])=>line(n,link(u,K('보기','Open')))).join('')+note(K('2026.12.15 기준 커뮤니티 자료. 자동 갱신되지 않으며 서버별 게임 화면이 우선입니다. 계산기 입력과 저장한 편성은 이 브라우저에 남습니다.','Community snapshot 2026-12-15. Check your server. Calculator inputs saved locally.'))}
 function squads(){
  return note(K('아군과 상대 편성, 개별 장비, 스킬, 본성, 전투 조건을 이 브라우저에 저장합니다.','Saves both squads, gear, skills, castle and battle settings on this device.'))+range(1,4).map(i=>{
   let rec;
   try{rec=JSON.parse(localStorage.getItem(key+'-slot'+i))}catch{}
   return '<div class="tile" style="margin-bottom:9px"><b>0'+i+'</b>'+(rec?rec.rows.map(r=>'<small>'+r.map(k=>k<0?'—':N(k)).join(' · ')+'</small>').join('')+button('load'+i,K('열기','Load'))+' ':'')+button('save'+i,rec?K('덮어쓰기','Replace'):K('저장','Save'))+'</div>';
  }).join('')
 }
 function update(){
  const tabs=K(['무기 승급','영웅 비교','본성','연구·훈련','자료실','편성 저장'],['Gear','Heroes','Castle','Training','Sources','Squads']);
  nav.innerHTML=tabs.map((t,i)=>button('tab'+i,t+(i===page?' −':''),page===i?'on':'')).join('');
  box.hidden=page<0;box.innerHTML=page<0?'':'<div class="sub">ESTB &nbsp; / &nbsp; GROWTH LAB &nbsp; 0'+(page+1)+'</div><h2>'+tabs[page]+'</h2>'+[forge,codex,city,plans,refs,squads][page]()+button('close',K('접기 ↑','Close ↑'));
 }
 html.oninput=e=>{
  const x=e.target,k=x.dataset.id;if(!k||x.tagName!=='INPUT')return;
  p[k]=Math.max(0,Math.min(+x.max,+x.value||0));if(!['days','speed','cut','fast','train','rs','timer'].includes(k))p[k]=Math.floor(p[k]);
  $('bill').innerHTML=[budget,shards,castleCost,supportCost][page]();save()
 };
 html.onchange=e=>{
  const x=e.target,k=x.dataset.id;if(!k)return;
  if(x.tagName==='SELECT'){p[k]=+x.value;update()}else x.value=p[k];save();
 };
 function equip(c,n){c.gear[0]=3;c.rank=Math.min(n,40);c.goldSteps=Math.max(0,Math.min(20,n-40));c.redSteps=Math.max(0,n-60)}
 html.onclick=e=>{
  const id=e.target.dataset.do;if(!id||working)return;
  const v=Number(id.slice(-1));
  if(id==='close'||id.startsWith('tab')){page=id==='close'||page===v?-1:v;update();return}
  if(/^(save|load)/.test(id)){
   const slotKey=key+'-slot'+v;
   try{
    if(id.startsWith('save')){
     if(localStorage.getItem(slotKey)&&!confirm(K('저장한 편성을 덮어쓸까요?','Replace saved squads?')))return;
     localStorage.setItem(slotKey,JSON.stringify({rows,configs,standard,lab,seconds,decisive,randomSeed}));
     update();return
    }
    const rec=JSON.parse(localStorage.getItem(slotKey));
    rows=rec.rows;standard=rec.standard;seconds=rec.seconds;decisive=rec.decisive;randomSeed=rec.randomSeed;
    configs[0]=rec.configs[0];configs[1]=rec.configs[1];Object.assign(lab,{strict:false},rec.lab);page=-1
   }catch{alert(K('브라우저 저장 공간을 확인하세요.','Check browser storage.'));return}
  }
  if(id.startsWith('team')){rows[0]=presets[v].slice();page=-1}
  if(id.startsWith('cap')){lab.castles[v]=p.to;for(const k in configs[v])configs[v][k].level=Math.min(configs[v][k].level,p.to*5);for(const i of rows[v])if(i>=0)config(v,i).level=p.to*5}
  if(lab.strict&&['mr','compare'].includes(id)){alert(K('실측 모드에서는 추정 비교를 사용할 수 없습니다. 장비별 실측값 입력 후 각각 전투를 실행하세요.','No simulated gear comparison in panel mode. Run each loadout separately.'));return}
  if(id==='mr')lab.mr=lab.mr?0:10;
  if(['read','apply','compare'].includes(id)){
   const s=p.side,i=rows[s][p.slot],msg=t=>$('delta').textContent=t;
   if(i<0)return msg(K('영웅을 선택하세요.','Select a hero.'));
   const c=config(s,i);
   if(id==='read'){
    const x=battleConfig(s,i,p.slot),n=(x.rank||0)+stage(x);
    if(x.gear[0]!==3||!steps.includes(n)||n===65)return msg(K('UR 검의 10레벨 단위 또는 미완성 승급만 불러올 수 있습니다.','Use a UR sword at a 10-level checkpoint or unfinished promotion.'));
    p.start=n;p.end=65;update();save();return msg(N(i)+' · '+label(n))
   }
   if(id==='apply'){
    if(standard){
     if(rows.some((team,side)=>team.some(id=>id>=0&&(config(side,id).gear.some(Boolean)||config(side,id).skill.some(n=>n!==30))))&&!confirm(K('양 팀의 현재 개별 장비와 스킬 설정을 표준값으로 바꿀까요?','Replace individual gear and skills with current standard settings?')))return;
     rows.forEach((team,side)=>team.forEach((hero,pos)=>{
      if(hero<0)return;
      const original=config(side,hero),eff=battleConfig(side,hero,pos);
      Object.assign(original,{gear:eff.gear,rank:eff.rank,skill:eff.skill,goldSteps:0,redSteps:0,armourLevels:loadout[Number(pos>=2)].slice()});
     }));
    }
    standard=false;equip(c,p.end)
   }
   if(id==='compare'){
    if(rows.some(r=>r.includes(-1)||new Set(r).size!==5))return msg(K('양쪽에 영웅 5명씩 배치하세요.','Complete both teams.'));
    const base=battleConfig(s,i,p.slot);
    try{
     const reports=[p.start,p.end].map(n=>{
      const temp=structuredClone(base);temp.actual=null;temp.weaponRanks=c.weaponRanks;equip(temp,n);previewBlade={side:s,id:i,value:temp};
      let wins=0,damage=0,draws=0;
      for(let k=0;k<100;k++){
       const z=simulate(rows,battleSeed(k),false,false,duration());wins+=+(z.w===s);draws+=+(z.w===2);damage+=z.all.find(x=>x.i===i&&x.s===s).dmg*10;
      }
      return [wins,damage,draws];
     });
     $('delta').innerHTML=note(N(i)+' · '+K('선택 부대 승률 / 영웅 평균 피해 / 무승부','Team wins / mean damage / draws'))+reports.map(([w,d,r],j)=>line(label(j?p.end:p.start),w+'% / '+fmt(d)+' / '+r)).join('')+line('Δ', (reports[1][0]-reports[0][0])+'%p');
    }catch(err){msg(err.message)}finally{previewBlade=null}
    return
   }
  }
  result=null;shortlist=[];save();render();
  if(id==='apply')$('delta').textContent=N(rows[p.side][p.slot])+' · '+label(p.end)+' ✓ '+K('개별 장비 모드 적용','Individual gear applied');
 };
 return update;
})();
