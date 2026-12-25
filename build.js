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
