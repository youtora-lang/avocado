#!/usr/bin/env node
// src/ の問題から questions2.js を作る。使い方: node build.js
const fs=require('fs'),path=require('path');
const D=[];
global.U=(subject,unit,m,qs)=>D.push({subject,unit,m,questions:qs.map(q=>{
  if(q.length!==6)throw new Error(subject+' / '+unit+' の1問の項目数が6ではありません: '+q[0]);
  return {question:q[0],choices:q.slice(1,5),explanation:q[5]};})});
const order=['kokugo','sugaku','eigo','rika','chiri','rekishi'];
for(const f of order)require('./src/'+f+'.js');
require('./src/later.js');
// 後から枠に問題を入れるときは src/add/ にファイルを足す（同じ単元名なら枠を埋める）
const add=path.join(__dirname,'src','add');
if(fs.existsSync(add)){
  const base=D.splice(0);
  // M('教科','単元名の一部',[問題…])：今ある単元の末尾に足す。名前の一部は1つの単元だけに当たること
  global.M=(s,part,qs)=>{const h=base.filter(b=>b.subject===s&&b.unit.includes(part));
    if(h.length!==1)throw new Error('単元が1つに決まりません: '+s+' / '+part+'（'+h.length+'件）');U(s,h[0].unit,h[0].m,qs);};
  for(const f of fs.readdirSync(add).filter(f=>f.endsWith('.js')).sort())require(path.join(add,f));
  for(const x of D){const t=base.find(b=>b.subject===x.subject&&b.unit===x.unit);
    if(!t)throw new Error('枠にない単元名です: '+x.subject+' / '+x.unit);
    if(t.m!==x.m)throw new Error('月が枠とちがいます: '+x.unit);
    t.questions.push(...x.questions);}
  D.splice(0,D.length,...base);
}
const sm=m=>(m+8)%12;
D.sort((a,b)=>order.indexOf(a.subject)-order.indexOf(b.subject)||sm(a.m)-sm(b.m));
fs.writeFileSync(path.join(__dirname,'questions2.js'),'// avocado 中2の問題。src/ から build.js で作る。直接編集しない。\nvar G2='+JSON.stringify(D)+';\n');
console.log('単元 '+D.length+' / 問題あり '+D.filter(d=>d.questions.length).length+' / 問題 '+D.reduce((s,d)=>s+d.questions.length,0));

// 中1の追加問題（src/g1/extra.js）から questions1b.js を作る。questions1.js（dango の写し）は変えない
const G1=new Function(fs.readFileSync(path.join(__dirname,'questions1.js'),'utf8')+';return G1')(),B=[];
const T={};[...G1,...D].forEach(x=>x.questions.forEach(q=>T[x.subject+q.question]=1));
global.A=(s,part,qs)=>{const h=G1.filter(x=>x.subject===s&&x.unit.includes(part));
  if(h.length!==1)throw new Error('中1の単元が1つに決まりません: '+s+' / '+part+'（'+h.length+'件）');
  B.push({subject:s,unit:h[0].unit,questions:qs.map(q=>{
    if(q.length!==6||new Set(q.slice(1,5)).size!==4)throw new Error('項目数か選択肢の重複: '+q[0]);
    if(T[s+q[0]])throw new Error('問題文の重複: '+q[0]);T[s+q[0]]=1;
    return {question:q[0],choices:q.slice(1,5),explanation:q[5]};})});};
require('./src/g1/extra.js');
fs.writeFileSync(path.join(__dirname,'questions1b.js'),'// avocado 中1の追加問題。src/g1/ から build.js で作る。直接編集しない。\nvar G1B='+JSON.stringify(B)+';\n');
console.log('中1の追加 '+B.reduce((s,x)=>s+x.questions.length,0)+'問');

// まとめノート（src/notes/*.txt）から notes2.js を作る。書き方は CLAUDE.md
const NB=[],G1L={},G2L={};
for(const s of order){G1L[s]=G1.filter(x=>x.subject===s);G2L[s]=D.filter(x=>x.subject===s)}
const mk=t=>t.replace(/\[([^\[\]]+)\]/g,'[[$1]]');
for(const f of ['g1','g2a','g2b','g2c']){
  let s='',n=null,c={};
  const bad=(l,w)=>{throw new Error(f+'.txt: '+w+': '+l)};
  for(const l of fs.readFileSync(path.join(__dirname,'src','notes',f+'.txt'),'utf8').split('\n')){
    if(!l.trim())continue;
    if((l.match(/\[/g)||[]).length!==(l.match(/\]/g)||[]).length)bad(l,'[ ] の数が合いません');
    const h=l[0],r=l.slice(1).trim(),last=()=>n.b[n.b.length-1],sp=x=>x.split(' / ').map(y=>mk(y.trim()));
    if(h==='%'){s=r;c[s]=0;continue}
    if(h==='@'){
      let [t,m]=r.split('|'),u;
      if(f==='g1'){const k=t.match(/^(\d+) (.*)$/);u=G1L[s][+k[1]];t=k[2]}else u=G2L[s][c[s]++];
      if(!u||!m)bad(l,'単元かめあてがありません');
      n={s,g:f==='g1'?1:2,u:u.unit,m2:u.m||0,t,m,b:[]};NB.push(n);continue}
    if(h==='#')n.b.push(['h',mk(r)]);
    else if(h==='.'){if(last()&&last()[0]==='p')last().push(mk(l.slice(2)));else n.b.push(['p',mk(l.slice(2))])}
    else if(h==='*')n.b.push(['pt',mk(r)]);
    else if(h==='!')n.b.push(['wn',...sp(r)]);
    else if(h==='~')n.b.push(['mm',...sp(r)]);
    else if(h==='|'){const x=l.slice(1).replace(/\|\s*$/,'').split('|').map(y=>mk(y.trim()));
      if(last()[0]==='tb'){if(last()[1].length!==x.length)bad(l,'表の列の数が合いません');last().push(x)}else n.b.push(['tb',x])}
    else if(h==='>'){const i=r.indexOf(': ');if(i<0)bad(l,'「: 」がありません');const x=[mk(r.slice(0,i)),mk(r.slice(i+2))];if(last()[0]==='st')last().push(x);else n.b.push(['st',x])}
    else if(h==='='){const x=r.split(' || ').map(y=>{const i=y.indexOf(': ');return [mk(y.slice(0,i)),'',...sp(y.slice(i+2))]});if(x.length!==2)bad(l,'左右が2つではありません');n.b.push(['vs',...x])}
    else bad(l,'行の種類がわかりません');
  }
  if(f!=='g1')for(const k in c)if(c[k]!==G2L[k].length)throw new Error(f+' '+k+' のノートが '+c[k]+'枚。単元は '+G2L[k].length);
}
// 今日のひとこと（src/notes/hitokoto.txt）。1行がノート1枚分で、ノートと同じ並び順。%pages は jigaku.js の PAGES の分
const HK={};{let k='';for(const l of fs.readFileSync(path.join(__dirname,'src','notes','hitokoto.txt'),'utf8').split('\n')){
  if(!l.trim())continue;if(l[0]==='%'){k=l.slice(1).trim();HK[k]=[];continue}
  const x=l.split(' / ').map(y=>y.trim());if(x.length<2||x.some(y=>!y))throw new Error('ひとことは2つ以上: '+l);HK[k].push(x)}}
{const a=[...HK.g1,...HK.g2a,...HK.g2b,...HK.g2c];if(a.length!==NB.length)throw new Error('ひとことの数 '+a.length+' とノートの数 '+NB.length+' が合いません');
 NB.forEach((n,i)=>n.one=a[i]);const all=[...a.flat(),...HK.pages.flat()],d=all.filter((x,i)=>all.indexOf(x)!==i);if(d.length)throw new Error('同じひとことがあります: '+d.join('、'))}
fs.writeFileSync(path.join(__dirname,'notes2.js'),'// avocado まとめノート。src/notes/ から build.js で作る。直接編集しない。\nvar NB='+JSON.stringify(NB)+';\nvar HK='+JSON.stringify(HK.pages)+';\n');
console.log('まとめノート '+NB.length+'枚（中1 '+NB.filter(n=>n.g===1).length+'・中2 '+NB.filter(n=>n.g===2).length+'）');
