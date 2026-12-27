'use strict';
const $=i=>document.getElementById(i);
const SUBJ={kokugo:'国語',sugaku:'数学',eigo:'英語',rika:'理科',chiri:'地理',rekishi:'歴史'},SK=Object.keys(SUBJ);
const KEY='avocado_state',G2_START='2027-04-01',SECONDS=60,IV=[1,3,7,14,30];

/* ── 保存 ── hist は「問題文から作ったキー」ごとに [回数, 正解数, 間隔, 次に出す日]。
   位置ではなく問題文がキーなので、問題を足しても並べ替えても記録は残る */
const fresh=()=>({v:1,hist:{},days:{},best:0,plays:0,remind:0,time:'19:00',test:'',shift:{},part:0,cut:{},slow:false});
let S=fresh();
try{S=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const day=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return day(d)};
const hash=s=>{let a=5381,b=52711;for(const c of s){const k=c.codePointAt(0);a=(a*33^k)>>>0;b=(b*31^k)>>>0}return a.toString(36)+b.toString(36)};
const rnd=a=>a[Math.random()*a.length|0];
const shuf=a=>{a=a.slice();for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ── 出す範囲 ──
   2027年3月までは中1、4月からは中2。「今習っているあたり」を月から決め、設定でずらせる */
const sm=m=>(m+8)%12;                                  // 4月=0 … 3月=11
// window.AVOCADO_SIM はお試しページ用（1〜12＝中2の4月〜3月として表示する）
const mon=()=>window.AVOCADO_SIM?window.AVOCADO_SIM-1:sm(new Date().getMonth()+1);
const isG2=()=>!!window.AVOCADO_SIM||day()>=G2_START;
const wrap=(set,g)=>({s:set.subject,unit:set.unit,m:set.m,g,qs:set.questions.map(q=>({q,s:set.subject,unit:set.unit,g,k:hash(set.subject+q.question)}))});
G1B.forEach(b=>G1.find(x=>x.subject===b.subject&&x.unit===b.unit).questions.push(...b.questions));  // 1〜3月分の追加問題
// 啓林館の令和7年度の学習項目に合わせる：近似値・誤差は中1で習わない。「度数折れ線」の問題は、教科書の用語（度数分布多角形）が誤答に入っているので出さない
G1.forEach(x=>{if(x.subject==='sugaku'&&/^7章/.test(x.unit)){x.unit=x.unit.replace('資料の活用','データの活用').replace('・近似値','');x.questions=x.questions.filter(q=>!/近似値|度数折れ線/.test(q.question+q.choices[0]))}});
const U1={},U2={};
SK.forEach(s=>{
  // 中1の地理は世界の諸地域まで。日本の地理は、指導計画では中2で習う
  U1[s]=G1.filter(x=>x.subject===s&&x.questions.length&&!(s==='chiri'&&/^第[34]部/.test(x.unit))).map(x=>wrap(x,1));
  U2[s]=G2.filter(x=>x.subject===s).map(x=>wrap(x,2));
});
/* 中1のあいだは「2学期まで・1月・2月・3月」に分ける。CUT は各月に習い始める単元の目安で、設定（S.cut＝単元名3つ）で直せる */
const CUT={kokugo:[/^漢字に親しもう5/,/^構成や描写/,/^漢字3/],sugaku:[/^6章/,/投影図/,/^7章/],eigo:[/^Unit 9 /,/^Unit 10 /,/^Real Life English 6/],rika:[/^力/,/^大地/,/^地層/],chiri:[/北アメリカ州/,/南アメリカ州/,/オセアニア州/],rekishi:[/^第２章 第２節：１/,/^第２章 第２節：５/,/^第３章/]};
const cuts=s=>{const n=U1[s].length,v=Array.isArray(S.cut[s])?S.cut[s]:[];let p=0;   // どの月にも1単元は残るよう、順番をそろえる
  return CUT[s].map((r,k)=>{let i=U1[s].findIndex(x=>x.unit===v[k]);if(i<0)i=U1[s].findIndex(x=>r.test(x.unit));return p=Math.min(n-3+k,Math.max(p+1,i))})};
const PART=['2学期まで','1月','2月','3月'];             // S.part は 1〜4、0 は月に合わせて自動
const autoPart=()=>mon()>=9?mon()-7:1,part=()=>S.part>=1&&S.part<=4?S.part:autoPart();
const units=s=>{if(isG2())return U2[s];const c=[0,...cuts(s),U1[s].length],p=part();return U1[s].slice(c[p-1],c[p])};
function here(s){                                       // 今習っている単元の位置（中1は、選んだ範囲の終わり）
  const u=units(s),mo=mon();if(!isG2())return u.length-1;
  let i=0;u.forEach((x,n)=>{if(day()>='2028-04-01'||sm(x.m)<=mo)i=n});
  return Math.max(0,Math.min(u.length-1,i+(S.shift['2'+s]||0)));
}
const testLeft=()=>{if(!S.test)return -1;return Math.round((new Date(S.test+'T00:00')-new Date(day()+'T00:00'))/864e5)};
function pool(s){
  const u=units(s),h=here(s),t=testLeft();
  if(!isG2())return{now:u.flatMap(x=>x.qs),old:[]};
  let from=Math.max(0,h-3);
  if(t>=0&&t<=14){                                      // テスト前は、その学期に習った範囲
    const mo=mon(),st=mo>=9?9:mo>=5?5:0;
    from=Math.min(h,Math.max(0,u.findIndex(x=>sm(x.m)>=st)));
  }
  return{now:u.slice(from,h+1).flatMap(x=>x.qs),old:u.slice(0,from).flatMap(x=>x.qs)};
}
/* dango（中1）でまちがえたままの問題。同じ場所に公開しているので読める。読むだけで書き換えない */
let WEAK=[];
try{
  const r=JSON.parse(localStorage.getItem('remon_state')||'null'),t=new Set();
  if(r&&r.questions)for(const s in r.questions)r.questions[s].forEach((q,i)=>{const h=r.history&&r.history[s]&&r.history[s][i];if(h&&h.attempts>h.correct&&h.interval<=1)t.add(hash(s+q.question))});
  WEAK=SK.flatMap(s=>U1[s].flatMap(u=>u.qs)).filter(x=>t.has(x.k));
}catch(e){}
/* 1分ジャンプ向き：短くて、長さから正解がわからない問題 */
const quick=x=>{const c=x.q.choices.map(t=>t.length),o=Math.max(...c.slice(1));return x.q.question.length<=52&&Math.max(...c)<=34&&!(c[0]>o*1.4&&c[0]-o>3)};
const unseen=x=>!S.hist[x.k],due=x=>S.hist[x.k]&&S.hist[x.k][3]<=day();
let used,lastS;
function draw(only,jump){
  const s=only||rnd(SK.filter(k=>k!==lastS)),p=pool(s),f=x=>!used.has(x.k)&&(!jump||quick(x));
  const all=(isG2()?[...U1[s],...U2[s]]:units(s)).flatMap(x=>x.qs),inP=x=>isG2()||units(s).some(u=>u.unit===x.unit);
  const D=all.filter(x=>f(x)&&due(x)),W=WEAK.filter(x=>x.s===s&&inP(x)&&f(x)&&unseen(x)),N=p.now.filter(x=>f(x)&&unseen(x)),O=[...p.old,...(isG2()?U1[s].flatMap(x=>x.qs):[])].filter(x=>f(x)&&unseen(x));
  const r=Math.random(),ord=r<.3?[D,W,N,O]:r<.42?[W,O,N,D]:N.length?[N]:r<.7?[D,O,W]:[O,D,W];  // 今の範囲を解き終えたら、復習と、まだ解いていない前の範囲（中1もふくむ）を半分ずつ
  const c=ord.find(a=>a.length)||[...p.now,...p.old].filter(f);
  if(!c.length)return only?null:(lastS=s,draw(null,false));
  const x=rnd(c);used.add(x.k);lastS=s;return x;
}

/* ── アボカドの木 ── あそんだ日の数（S.days）から計算するだけ。7日で実が1つとれる。減ることはない */
const STAGE=['たね','芽が出た','葉が2まい','葉が4まい','葉が6まい','花がさいた','小さな実','実がとれた'];
const played=()=>Object.keys(S.days).length,fruits=()=>Math.floor(played()/7);
const stageNow=()=>S.days[day()]?(played()%7||7):played()%7;
const PIC=n=>`pic/${n}.webp`,img=(n,alt)=>`<img src="${PIC(n)}" alt="${alt}" draggable="false">`;
const avo=()=>img('avo','アボカド'),tree=n=>img('t'+n,'アボカドの木 '+STAGE[n]);
/* ── アボカド料理 ── 実が1つとれるごとに、影が1つ開く。並び順＝開く順（pic/f1〜）。足すときは末尾に。保存データはない */
const DISH=['アボカドトースト','アボカドバーガー','アボカドサンド','タコス','ピザ','ワカモレとチップス','アボカド丼','びん入りサラダ','アボカドパスタ','アボカドエッグ','カリフォルニアロール','手巻きずし','生春巻き','スムージー','アボカドアイス'];
const opened=()=>Math.min(DISH.length,fruits()),dish=i=>img('f'+(i+1),DISH[i]);
const shade=i=>`<i class="sh" role="img" aria-label="まだ開いていない料理" style="-webkit-mask-image:url(${PIC('f'+(i+1))});mask-image:url(${PIC('f'+(i+1))})"></i>`;

/* ── 画面 ── */
const left=()=>stageNow()===7?'':'　あと'+(7-stageNow())+(opened()<DISH.length?'回で次の料理が開きます':'回で実がとれます');
let at='home';
function show(id){document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id===id));if(at==='home'&&id!=='home')try{history.pushState({},'')}catch(e){}at=id;if(id!=='jg'&&typeof unlock==='function')unlock();if(id==='home')home()}
addEventListener('popstate',()=>{if(at==='rc'){try{history.pushState({},'')}catch(e){}rcBack();return}stop();show('home')});
document.querySelectorAll('.bk').forEach(b=>b.onclick=()=>show('home'));
function home(){
  const done=S.days[day()],t=testLeft(),tl=t===0?'今日はテストの日':t>0&&t<=14?`テストまで あと${t}日`:'';
  $('hero').className='hero'+(done?' done':'');
  $('hero').innerHTML=`<div class="stage">${tree(stageNow())}</div>`+
   (done?`<h2>今日はもうOK</h2><p class="sub">${STAGE[stageNow()]}${left()}</p><button class="btn p" id="jump">もう1回とぶ（最高 ${S.best}m）</button>`
    :`<h2>${tl||(played()%7?'木が 待っています':'たねを まきました')}</h2><p class="sub">${S.slow?'8問':'1分'}あそぶと、木が育ちます</p><button class="btn p" id="jump">${S.slow?'8問ジャンプ':'1分ジャンプ'}<svg class="ic"><use href="#i-next"/></svg></button>`);
  $('jump').onclick=()=>start(null);
  $('part').hidden=isG2();$('part').querySelectorAll('button').forEach(b=>{const p=+b.dataset.p,on=p===part();b.className=on?'on':'';b.setAttribute('aria-pressed',on);b.onclick=()=>{S.part=p===autoPart()?0:p;save();home()}});
  const n=new Date(),o=(n.getDay()+6)%7;let c=0,h='';
  '月火水木金土日'.split('').forEach((w,i)=>{const k=plus(i-o),y=S.days[k];if(y)c++;h+=`<span class="${y?'y ':''}${i===o?'t':''}"><i></i>${w}</span>`});
  $('days').innerHTML=h;$('wk').textContent='今週 '+c+'日';
  const k=opened();$('frn').textContent='料理 '+k+'/'+DISH.length;
  $('mini').innerHTML=DISH.map((x,i)=>i<k?dish(i):shade(i)).slice(Math.max(0,Math.min(k-2,DISH.length-5))).slice(0,5).join('');
  $('tiles').innerHTML=SK.map(s=>`<button class="tile" data-s="${s}">${SUBJ[s]}</button>`).join('');
  $('tiles').querySelectorAll('button').forEach(b=>b.onclick=()=>start(b.dataset.s));
}
$('go-fr').onclick=()=>{
  const n=stageNow(),k=opened();
  $('dn').textContent=k<DISH.length?`${k}/${DISH.length} 開きました${n===7?'':left()}`:'ぜんぶ開きました';
  $('ds').innerHTML=DISH.map((x,i)=>i<k?`<button data-r="${i}">${dish(i)}${x}</button>`:`<div${i===k?' class="nx"':''}>${shade(i)}${i===k?'つぎ':'？'}</div>`).join('');
  $('fg').innerHTML=STAGE.map((x,i)=>`<div class="${i===n?'cur':''}">${tree(i)}${x}</div>`).join('');
  $('ds').querySelectorAll('button').forEach(b=>b.onclick=()=>recipe(+b.dataset.r));
  $('gotn').textContent='とれた実 '+fruits()+'こ';show('tree');document.querySelector('#tree .scroll').scrollTop=0;
};

/* ── レシピ ── 中身は recipes.js。もどると、開いた元の画面（料理の一覧か、結果）に帰る */
let rcFrom='tree',rcTop=0;
function recipe(i){
  const x=RECIPE[i],li=a=>a.map(t=>`<li>${t}</li>`).join('');rcFrom=at;rcTop=document.querySelector('#'+at+' .scroll').scrollTop;
  $('rct').textContent=DISH[i];
  $('rcb').innerHTML=`<div class="rch">${dish(i)}<p><b>2人前</b><br>${x.t}<br>使うもの：${x.u}</p></div>
   <div class="card"><h2>材料（2人前）</h2><ul class="zai">${x.z.map(t=>{const[a,b]=t.split('　');return `<li><span>${a}</span><span>${b}</span></li>`}).join('')}</ul></div>
   <div class="card"><h2>作り方</h2><ol>${li(x.s)}</ol></div>
   <div class="card"><h2>コツ</h2><p>${x.k}</p></div>
   <div class="card at"><h2>気をつけること</h2><p>${x.c}</p><p>包丁や火を使うときは、おとなの人に声をかけます。食物アレルギーのある人が食べるときは、材料を確かめます。</p></div>`;
  show('rc');document.querySelector('#rc .scroll').scrollTop=0;
}
function rcBack(){show(rcFrom);document.querySelector('#'+rcFrom+' .scroll').scrollTop=rcTop}
$('rcx').onclick=rcBack;

/* ── あそぶ ── */
let G=null,tick=0,wait=0;
const stop=()=>{clearInterval(tick);clearTimeout(wait);G=null};
function start(only){
  stop();used=new Set();lastS=null;
  G={only,jump:!only,left:SECONDS*1000,n:0,ok:0,m:0,cmb:0,max:only?5:S.slow?8:0,run:false,wrong:[]};
  $('sky').style.display=only?'none':'';
  $('sky').innerHTML=[0,1,2,3].map(i=>`<i class="pf"></i>`).join('')+`<div class="me">${avo()}</div><div class="cmb" hidden></div>`;
  show('play');plat();hud();next();
  let p=performance.now();
  tick=setInterval(()=>{const n=performance.now(),d=Math.min(n-p,300);p=n;if(!G||!G.run||G.max||document.hidden)return;G.left=Math.max(0,G.left-d);hud()},100);
}
function plat(){
  const e=$('sky').querySelectorAll('.pf');
  e.forEach((x,i)=>{const lv=(i-G.ok%4+4)%4,row=lv,odd=(G.ok+row);x.style.left=row===0?`calc(50% - ${x.offsetWidth/2||46}px)`:(odd*47%70)+'%';x.style.bottom='8px';x.style.transform=`translateY(${-row*46}px)`});
  $('sky').style.background=G.m<60?'#6EC2EE':G.m<150?'#76BBFF':'#53A6EC';
}
function hud(){
  $('tm').firstChild.style.width=(G.max?Math.min(100,G.n/G.max*100):G.left/SECONDS/10)+'%';
  $('hm').textContent=G.jump?G.m+'m':Math.min(G.n+1,G.max)+'/'+G.max;
}
function next(){
  if(!G)return;
  if(G.max?G.n>=G.max:G.left<=0)return finish();
  const x=draw(G.only,G.jump);if(!x)return finish();
  G.x=x;hud();$('un').textContent=(x.g===1&&isG2()?'中1の復習　':'')+SUBJ[x.s]+'　'+x.unit;$('q').textContent=x.q.question;$('ex').innerHTML='';$('qz').scrollTop=0;
  $('ch').replaceChildren(...shuf(x.q.choices).map(c=>{const b=document.createElement('button'),s=document.createElement('span');s.textContent=c;b.append(s);b.onclick=()=>pick(b,c);b.dataset.c=c;return b}));
  G.run=true;
}
function mark(b,ok){b.className=ok?'ok':'ng';b.insertAdjacentHTML('beforeend',`<small><svg class="ic"><use href="#i-${ok?'ok':'x'}"/></svg>${ok?'正解':'まちがい'}</small>`)}
function rec(x,ok){
  const h=S.hist[x.k]||[0,0,1,day()];h[0]++;if(ok){h[1]++;h[2]=IV[Math.min(h[1]-1,4)]}else h[2]=1;
  h[3]=plus(h[2]);S.hist[x.k]=h;save();
}
function pick(b,c){
  if(!G||!G.run)return;G.run=false;
  const ok=c===G.x.q.choices[0],m=$('sky').querySelector('.me'),cb=$('sky').querySelector('.cmb');
  $('ch').querySelectorAll('button').forEach(e=>e.onclick=null);mark(b,ok);rec(G.x,ok);G.n++;
  if(ok){
    G.ok++;G.cmb++;G.m+=10+Math.min(G.cmb-1,5)*2;m.classList.remove('up','no');void m.offsetWidth;m.classList.add('up');plat();
    cb.hidden=G.cmb<2;cb.textContent=G.cmb+'れんぞく';hud();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
    wait=setTimeout(next,600);return; // 正解は自動で次へ（chiilingo と同じ0.6秒）
  }else{
    G.cmb=0;cb.hidden=true;m.classList.remove('up','no');void m.offsetWidth;m.classList.add('no');
    $('ch').querySelectorAll('button').forEach(e=>{if(e.dataset.c===G.x.q.choices[0])mark(e,true)});
  }
  const d=document.createElement('div');d.className='card ex';d.textContent=G.x.q.explanation;
  const n=document.createElement('button');n.className='btn p';n.textContent='つぎへ';n.onclick=next;
  $('ex').replaceChildren(d,n);n.scrollIntoView({block:'nearest'});
}
$('quit').onclick=()=>{if(G&&G.n)finish();else{stop();show('home')}};
function finish(){
  const g=G;stop();if(!g.n){show('home');return}
  const first=!S.days[day()],best=g.jump&&g.m>S.best;
  S.days[day()]=(S.days[day()]||0)+g.ok;S.plays++;if(best)S.best=g.m;
  save();
  $('resb').innerHTML=(g.jump?`<div><p class="sub">今日のジャンプ</p><div class="big">${g.m}m</div><p>${best&&S.plays>1?'最高記録です':'最高 '+S.best+'m'}　${g.ok}/${g.n}問 正解</p></div>`
     :`<div><p class="sub">${SUBJ[g.only]}</p><div class="big">${g.ok}/${g.n}</div><p>問 正解</p></div>`)+
   (first?(stageNow()===7&&fruits()<=DISH.length?`<div class="card new"><div class="opn">${dish(fruits()-1)}${shade(fruits()-1)}</div><h2 style="font-size:1.125rem">${DISH[fruits()-1]}</h2><p class="sub">実がとれて、料理が1つ開きました。今日はここまででOK</p><button class="btn" id="rcp">レシピを見る</button></div>`
     :`<div class="card new">${tree(stageNow())}<h2 style="font-size:1.125rem">${STAGE[stageNow()]}</h2><p class="sub">${stageNow()===7?'実が1つとれました':left().slice(1)}。今日はここまででOK</p></div>`):'')+
   (first&&!S.remind?`<div class="card rm" id="rm2"></div>`:'')+
   `<button class="btn p" id="again">もう1回</button>${g.jump?'<button class="btn" id="shr">家族に見せる</button>':''}<button class="btn" id="end">おわる</button><p class="sub" id="shm" role="status"></p>`;
  show('res');if($('rm2'))remind($('rm2'));
  if($('rcp'))$('rcp').onclick=()=>recipe(fruits()-1);
  $('again').onclick=()=>start(g.only);$('end').onclick=()=>show('home');
  if($('shr'))$('shr').onclick=async()=>{
    const t=`avocadoで${g.m}mとんだよ（${g.ok}問正解）。こえられる？`,u=location.protocol==='https:'&&/github\.io$/.test(location.hostname)?location.href.split(/[?#]/)[0]:'';
    try{if(navigator.share){await navigator.share({text:t,url:u||undefined});return}}catch(e){if(e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(t+' '+u);$('shm').textContent='コピーしました。LINEなどに貼ってください'}catch(e){$('shm').textContent=t}
  };
}

/* ── 忘れないしくみ ── サーバーがないのでアプリからは通知できない。スマホのカレンダーに毎日の予定を入れて知らせてもらう */
function remind(el){
  el.innerHTML=`<h2 style="font-size:1rem">明日も思い出せるように</h2><p class="sub">決まった時間に、カレンダーが知らせてくれます。1回入れるだけです。</p><div class="row" style="display:flex;gap:8px;margin-top:10px"><input class="fld" type="time" aria-label="お知らせの時間" style="flex:1;min-width:132px"><a class="btn g" style="flex:2;color:inherit;text-decoration:none;font-size:.9375rem" target="_blank" rel="noopener">Googleカレンダー</a></div><button class="btn ics" style="margin-top:8px;background:var(--base);font-size:.9375rem">iPhoneのカレンダーに入れる</button>`;
  // Android では iPhone 用のボタンを出さず、Googleカレンダーだけにする
  if(/Android/.test(navigator.userAgent)){el.querySelector('.ics').remove();el.querySelector('.sub').textContent='決まった時間に、Googleカレンダーが知らせてくれます。開いた画面で「毎日」を確かめて保存してください。'}
  const t=el.querySelector('input'),a=el.querySelector('a');t.value=S.time;
  const st=()=>{const d=plus(1).replace(/-/g,''),[h,m]=S.time.split(':');const e=+m+5>59?h+'59':h+String(+m+5).padStart(2,'0');return[d+'T'+h+m+'00',d+'T'+e+'00']};
  const url=()=>/github\.io$/.test(location.hostname)?location.href.split(/[?#]/)[0]:'https://youtora-lang.github.io/avocado/';
  const set=()=>{const[x,y]=st();a.href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('avocado 1分ジャンプ')+'&dates='+x+'/'+y+'&ctz=Asia/Tokyo&recur='+encodeURIComponent('RRULE:FREQ=DAILY')+'&details='+encodeURIComponent(url())};
  t.onchange=()=>{if(t.value){S.time=t.value;save();set()}};a.onclick=()=>{S.remind=1;save()};set();
  const ics=el.querySelector('.ics');if(ics)ics.onclick=()=>{const[x,y]=st();S.remind=1;save();
    dl('avocado.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//avocado//JA','BEGIN:VEVENT','UID:avocado-daily','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+x,'DTEND:'+y,'RRULE:FREQ=DAILY','SUMMARY:avocado 1分ジャンプ','URL:'+url(),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:avocado','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'),'text/calendar')};
}
function dl(n,t,ty){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:ty}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}

/* ── 設定 ── */
$('go-set').onclick=()=>{
  remind($('remind'));$('test').value=S.test;slowT();
  $('testp').textContent=isG2()?'2週間前から、その学期に習った範囲が出ます。':'2週間前から、ホームに残りの日数が出ます。範囲はホームで選んでください。';
  if(isG2()){
    $('here').innerHTML='<h2>今習っているところ</h2><p class="sub">月に合わせて自動で進みます。学校とずれているときだけ直してください。</p>'+SK.map(s=>`<label>${SUBJ[s]}<select class="fld" data-s="${s}">${U2[s].map((u,i)=>`<option value="${i}">${u.unit}</option>`).join('')}</select></label>`).join('');
    $('here').querySelectorAll('select').forEach(e=>{const s=e.dataset.s;e.value=here(s);e.onchange=()=>{S.shift['2'+s]=0;S.shift['2'+s]=+e.value-here(s);save()}});
  }else hereG1(Math.max(0,part()-2));
  show('set');
};
function hereG1(k){                                     // k=0〜2：1月・2月・3月に習い始める単元
  $('here').innerHTML=`<h2>月ごとの始まり</h2><p class="sub">選んだ月に習い始めるところです。学校とずれているときだけ直してください。</p><div class="seg in" role="group" aria-label="月">${PART.slice(1).map((m,i)=>`<button class="${i===k?'on':''}" aria-pressed="${i===k}">${m}</button>`).join('')}</div>`+
    SK.map(s=>`<label>${SUBJ[s]}<select class="fld" data-s="${s}">${U1[s].map((u,i)=>i<=k||i>U1[s].length-3+k?'':`<option value="${i}">${u.unit}</option>`).join('')}</select></label>`).join('');
  $('here').querySelectorAll('.seg button').forEach((b,i)=>b.onclick=()=>hereG1(i));
  $('here').querySelectorAll('select').forEach(e=>{const s=e.dataset.s;e.value=cuts(s)[k];e.onchange=()=>{
    const c=cuts(s),v=+e.value;c[k]=v;for(let i=k-1;i>=0;i--)c[i]=Math.min(c[i],c[i+1]-1);for(let i=k+1;i<3;i++)c[i]=Math.max(c[i],c[i-1]+1);
    S.cut[s]=c.map(i=>U1[s][i].unit);save()}});
}
$('test').onchange=e=>{S.test=e.target.value;save()};
const slowT=()=>{$('slow').textContent=S.slow?'計らない（8問）':'計る（1分）';$('slow').setAttribute('aria-pressed',S.slow)};
$('slow').onclick=()=>{S.slow=!S.slow;save();slowT()};
$('save').onclick=()=>{dl('avocado-'+day()+'.json',JSON.stringify(S),'application/json');$('iomsg').textContent='保存しました'};
$('load').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const d=JSON.parse(await f.text());if(d.v!==1||typeof d.hist!=='object'||typeof d.days!=='object'||!d.days)throw 0;
    try{localStorage.setItem(KEY+'_before',JSON.stringify(S))}catch(x){}
    S=Object.assign(fresh(),d);S.best=+S.best||0;save();$('iomsg').textContent='読み込みました'}
  catch(x){$('iomsg').textContent='avocado で保存したファイルではないようです'}
};
home();
if('serviceWorker'in navigator&&/^http/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
