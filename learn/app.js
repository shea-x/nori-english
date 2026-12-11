"use strict";
const app=document.querySelector("#app");
const labels=["词汇","句型","语法","阅读","消消乐","开口说"];
const kidImages=[0,1,2,3,4,5];
const userId=localStorage.getItem("nori_english_cur_uid_v2")||"main";
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}}
const member=read("nori_english_users_v2",[]).find(x=>x.id===userId);
const childMember=member?.ageMode==="kids"||userId==="nori_kid";
const isKid=(new URLSearchParams(location.search).get("mode")|| (childMember?"kids":"adult"))==="kids";
const portrait=childMember?"baby":member?.theme==="mom"||userId==="nori_mom"?"mom":"dad";
const memberName=member?.name||({baby:"海苔宝宝",mom:"海苔妈妈",dad:"海苔爸爸"}[portrait]);
const memberBox=document.querySelector("#member");memberBox.textContent=memberName;
const icon=new Image();icon.src="media/"+portrait+".webp";icon.alt="";memberBox.prepend(icon);
if(location.protocol==="file:")document.querySelector("#home").href="index.html";
const prefix="nori-learn-2:"+encodeURIComponent(userId)+":"+(isKid?"kid":"adult")+":";
const vo=new Audio(), index=new Map(clips.map((s,i)=>[s,i]));
let rec=null, micPending=false, epoch=0, clipURL="",toastTimer;
let unit=0,stage=0,item=0,side=0,turn=0,chosen=null,matched=new Set(),shuffleEn=[],shuffleZh=[];
function notice(message){const n=document.querySelector("#notice");n.textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.textContent="",3200);}
function play(s){
 if(rec||micPending)return notice("请先停止录音。");
 if(!index.has(s))return notice("这句话暂时没有示范音频。");
 document.querySelector("#take")?.pause();vo.pause();vo.src="voice/"+index.get(s)+".wav";
 vo.play().catch(e=>{if(e.name!=="AbortError")notice("音频未能播放，请重试。");});
}
function el(tag,text,cls){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;}
function div(cls){return el("div",undefined,cls);}
function button(label,fn,cls="btn"){const b=el("button",label,cls);b.type="button";b.onclick=fn;return b;}
function row(...nodes){const d=div("row");d.append(...nodes);return d;}
function para(text,cls){return el("p",text,cls);}
function eng(text,extra=""){const p=para(text,"english "+extra);p.lang="en";return p;}
function link(label,url){const a=el("a",label);a.href=url;return a;}
function details(label,body){const d=el("details");d.append(el("summary",label),body);return d;}
function select(values,at,fn){const s=el("select");values.forEach((v,i)=>{const o=el("option",v);o.value=i;s.append(o);});s.value=at;s.onchange=()=>fn(Number(s.value));return s;}
function getState(i=unit){return read(prefix+i,{});}
function setState(obj,i=unit){try{localStorage.setItem(prefix+i,JSON.stringify({...getState(i),...obj}));}catch{notice("本机未能保存进度。");}}
function mark(key){setState({marks:{...getState().marks,[key]:true}});}
function randomOrder(size){const a=Array.from({length:size},(_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function resetMatch(){chosen=null;matched=new Set();shuffleEn=randomOrder(8);shuffleZh=randomOrder(8);}
function cleanup(){epoch++;micPending=false;vo.pause();if(rec?.state==="recording")rec.stop();rec=null;if(clipURL)URL.revokeObjectURL(clipURL);clipURL="";}
function refs(){
 const box=el("div",undefined,"refs");
 const arr=isKid?[["Greenman 教师样章","https://assets.cambridge.org/97810092/19419/excerpt/9781009219419_excerpt.pdf"],["Pre A1 图解词汇书","https://www.cambridgeenglish.org/images/351849-pre-a1-starters-wordlist-picture-book.pdf"]]:[
 ["Empower A2 官方目录","https://assets.cambridge.org/97811089/65262/toc/9781108965262_toc.pdf"],
 ["BC Reads 分级读本","https://opentextbc.ca/abealfreader1/"],["British Council A2 开口练习","https://learnenglish.britishcouncil.org/free-resources/speaking/a2"]];
 for(const [title,url] of arr){const a=link(title,url);a.target="_blank";a.rel="noopener";box.append(a);}
 return details("教材参考与延伸练习",box);
}
function shelf(){
 cleanup();app.replaceChildren(el("h1",isKid?"宝宝开口说":"成人生活英语"),para(isKid?"听家人问一句，录下自己的回答。":"八个生活场景，练到能够自己把事情说清楚。","muted"));
 const grid=div("shelf");(isKid?kids:adults).forEach((u,i)=>{
  const a=link("","#unit-"+(i+1));a.className="card "+(isKid?"":"adult");
  if(isKid){const im=new Image();im.src="media/k"+kidImages[i]+".webp";im.alt="";im.className="cover";a.append(im);}
  const m=getState(i).marks||{},count=isKid?Array.from({length:4},(_,k)=>m["kid"+k]).filter(Boolean).length:labels.filter((_,k)=>m["stage"+k]).length;
  a.append(el("h2",isKid?u[0]:u.title),para(isKid?u[1]:u.en),el("small",isKid?count+"/4 句已评价":count+"/6 项已练习"));grid.append(a);
 });app.append(grid,refs());
}
function openRoute(){
 cleanup();const m=/^#unit-(\d+)$/.exec(location.hash);
 if(!m||Number(m[1])<1||Number(m[1])>(isKid?kids:adults).length){shelf();return;}
 unit=Number(m[1])-1;const s=getState();stage=Math.min(5,s.stage||0);item=isKid?Math.min(3,s.item||0):0;
 side=0;turn=0;resetMatch();draw();
}
function draw(){
 cleanup();app.replaceChildren();
 const u=isKid?kids[unit]:adults[unit];
 app.append(button("‹ "+(isKid?"宝宝主题":"成人单元"),()=>{location.hash="";},"btn crumb"),el("h1",isKid?u[0]:u.title),para(isKid?u[1]:u.goal,"muted"));
 if(!isKid){const tabs=div("tabs");labels.forEach((t,i)=>{const b=button(t,()=>{stage=i;item=0;turn=0;side=0;resetMatch();setState({stage});draw();},"tab");if(stage===i)b.setAttribute("aria-current","page");tabs.append(b);});app.append(tabs);}
 const body=div("sheet");app.append(body);
 if(isKid) child(body);else [words,phrases,grammar,reading,game,speaking][stage](body,u);
 window.scrollTo(0,0);
}
function pager(body,total,action){
 const d=row();if(item>0)d.append(button("上一项",()=>{item--;if(isKid)setState({item});draw();}));
 if(item<total-1)d.append(button("下一项",()=>{item++;if(isKid)setState({item});draw();},"btn primary"));
 else d.append(button(isKid?"返回主题":"完成这一项",action,"btn primary"));body.append(d);
}
function stageDone(){mark("stage"+stage);if(stage<5){stage++;item=0;setState({stage});draw();}else{notice("已完成本单元口语练习。");location.hash="";}}
function child(b){
 const [q,a,cn,tip]=kids[unit][2][item],saved=getState().ratings?.[item];
 const im=new Image();im.src="media/k"+kidImages[unit]+".webp";im.className="art";im.alt=kids[unit][0];
 b.append(im,para("亲子问答 · "+(item+1)+" / 4","chip"),eng(q),button("听家人提问",()=>play(q)),eng(a),para(cn),button("听宝宝示范",()=>play(a)));
 const key=prefix+unit+":sentence:"+item;
 const rating=div("sheet"),selected=para(saved?"上次评价："+saved:"请先录一句，回听后由家长评价。","muted");
 rating.append(el("h3","家长听一听"),para(tip),selected);
 const choices=row();let hasTake=false;
 ["我听懂了","一起再说一次"].forEach(v=>{const btn=button(v,()=>{
   if(!hasTake)return notice("请先录下这一句。");
   setState({ratings:{...getState().ratings,[item]:v}});mark("kid"+item);selected.textContent="本次评价："+v;
 });btn.disabled=true;choices.append(btn);});rating.append(choices);
 recorder(b,key,available=>{hasTake=available;choices.querySelectorAll("button").forEach(x=>x.disabled=!available);});
 b.append(rating);pager(b,4,()=>location.hash="");
}
function words(b,u){
 const list=u.vocab.split(";").map(x=>x.split("|"));const [en,cn]=list[item];
 b.append(para("词卡 · "+(item+1)+" / 8","chip"),eng(en),button("听发音",()=>play(en)));
 const d=details("翻开看词义",para(cn));b.append(d);
 pager(b,8,stageDone);
}
function phrases(b,u){
 const [s,cn,pattern]=u.phrases[item];b.append(para("句型 · "+(item+1)+" / 4","chip"),eng(s),para(cn),row(button("听示范",()=>play(s))),details("看可替换的部分",para(pattern)));
 recorder(b,prefix+unit+":phrase:"+item);pager(b,4,stageDone);
}
function grammar(b,u){
 const q=u.quiz[item];b.append(el("h2","语法练习 · "+(item+1)+" / 4"),para(u.grammar,"muted"),eng(q[0]));
 const opts=div("choices"),feedback=para("","feedback");feedback.setAttribute("role","status");
 let solved=false;
 for(let i=0;i<3;i++){opts.append(button(q[i+1],()=>{solved=i===q[4];feedback.textContent=(solved?"答对了。":"再试一下。")+q[5];}));}
 b.append(opts,feedback,button(item===3?"完成语法":"下一题",()=>{
  if(!solved){feedback.textContent="先选出正确答案。";return;}
  if(item===3)stageDone();else{item++;draw();}
 },"btn primary"));
}
function reading(b,u){
 const [title,en,cn,q,right,wrong,why]=u.reading;
 b.append(el("h2",title),eng(en,"passage"),row(button("听文章",()=>play(en))),details("看中文",para(cn)),el("h3",q));
 const f=para("","feedback");f.setAttribute("role","status");let ok=false;
 const options=div("choices");for(const v of (unit%2?[wrong,right]:[right,wrong]))options.append(button(v,()=>{ok=v===right;f.textContent=(ok?"读懂了。":"再回到原文找线索。")+why;}));
 b.append(options,f,button("完成阅读",()=>{if(ok)stageDone();else f.textContent="先回答上面的阅读问题。";},"btn primary"));
}
function game(b,u){
 const pairs=u.vocab.split(";").map(v=>v.split("|"));b.append(el("h2","词义消消乐"),para("选一个英文词，再点它的中文意思。","muted"));
 const grid=div("match"),left=div(),right=div(),f=para("","feedback");f.setAttribute("role","status");
 function redraw(){left.replaceChildren();right.replaceChildren();
  for(const idx of shuffleEn){const t=button(pairs[idx][0],()=>{chosen=idx;f.textContent="给 "+pairs[idx][0]+" 找中文。";redraw();});t.disabled=matched.has(idx);if(chosen===idx)t.classList.add("selected");left.append(t);}
  for(const idx of shuffleZh){const t=button(pairs[idx][1],()=>{
   if(chosen===null){f.textContent="先选左侧的英文词。";return;}
   if(idx!==chosen){f.textContent="再试试，这个中文和 "+pairs[chosen][0]+" 的意思不同。";return;}
   matched.add(idx);chosen=null;f.textContent="配对成功 · "+matched.size+" / 8";redraw();
   if(matched.size===8){mark("stage4");b.append(button("进入开口说",stageDone,"btn primary"));}
  });t.disabled=matched.has(idx);right.append(t);}
 }
 grid.append(left,right);redraw();b.append(grid,f);
}
function speaking(b,u){
 const scenario=select(u.talks.map(t=>t[0]),item,i=>{item=i;side=0;turn=0;draw();});
 const t=u.talks[item];const actor=select(t.slice(1,3),side,i=>{side=i;turn=0;draw();});
 const field=(label,control)=>{const l=el("label",label+" ");l.append(control);return l;};
 b.append(row(field("情境",scenario),field("我来演",actor)),para("第 "+(turn+1)+" / 2 轮","chip"));
 const k=turn*2+side;const partner=k===0?null:t[k+2];const answer=t[k+3];
 if(partner)b.append(para("搭档说","muted"),eng(partner),button("听搭档",()=>play(partner)));
 else b.append(para("你先发起对话。","muted"));
 const show=div();show.append(eng(answer),button("听示范",()=>play(answer)));b.append(details("看我的参考说法",show));
 recorder(b,prefix+unit+":talk:"+item+":"+side+":"+turn);
 b.append(button(turn===0?"我说完了 · 下一轮":"完成这段对话",()=>{
  if(turn===0){turn++;draw();return;}
  mark("talk"+item);
  if(getState().marks?.talk0&&getState().marks?.talk1)stageDone();
  else{item=1-item;turn=0;draw();notice("继续第二段情境对话。");}
 },"btn primary"));
}
let dbPromise;
function database(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open("nori-local-voice-v1",1);
  req.onupgradeneeded=()=>req.result.createObjectStore("clips");req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 }).catch(e=>{dbPromise=null;throw e;});return dbPromise;
}
async function audioStore(key,method,blob){
 const db=await database();return new Promise((resolve,reject)=>{
  const tx=db.transaction("clips",method==="get"?"readonly":"readwrite"),store=tx.objectStore("clips");
  const req=method==="put"?store.put(blob,key):method==="delete"?store.delete(key):store.get(key);
  tx.oncomplete=()=>resolve(req.result);tx.onabort=tx.onerror=()=>reject(tx.error);
 });
}
async function signalHint(blob){
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return "";
 const ctx=new C();try{const buffer=await ctx.decodeAudioData(await blob.arrayBuffer()),data=buffer.getChannelData(0);
  let peak=0;for(let i=0;i<data.length;i+=4)peak=Math.max(peak,Math.abs(data[i]));
  return peak<.015?"声音很轻，靠近麦克风再试试。":"已录下约 "+Math.max(1,Math.round(buffer.duration))+" 秒，可以回听。";
 }catch{return "";}finally{await ctx.close().catch(()=>{});}
}
function recorder(container,key,onAvailable=()=>{}){
 const ticket=epoch, box=div("recorder"),status=para("录音保存在此浏览器，可回听或删除。","muted");status.setAttribute("role","status");
 const take=el("audio");take.controls=true;take.hidden=true;take.id="take";take.setAttribute("aria-label","我的录音");
 const record=button("开始录音",async()=>{
  if(rec?.state==="recording"){rec.stop();record.disabled=true;return;}
  if(micPending)return;
  micPending=true;record.disabled=true;vo.pause();take.pause();let stream;
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:true});
   if(epoch!==ticket){stream.getTracks().forEach(x=>x.stop());return;}
   const capture=new MediaRecorder(stream),parts=[];rec=capture;
   capture.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
   capture.onstop=async()=>{
    stream.getTracks().forEach(x=>x.stop());if(rec===capture)rec=null;
    const blob=new Blob(parts,{type:capture.mimeType});
    if(!blob.size){if(epoch===ticket){record.disabled=false;record.textContent="重新录音";status.textContent="没有录到声音，请再试一次。";}return;}
    let saved=true;try{await audioStore(key,"put",blob);}catch{saved=false;}
    if(epoch!==ticket)return;display(blob);record.disabled=false;
    status.textContent=saved?"录音已保存在此浏览器。":"本次可回听，浏览器未能保存。";
    const hint=await signalHint(blob).catch(()=>"");if(epoch===ticket&&hint&&saved)status.textContent=hint;
   };
   capture.start();record.disabled=false;record.textContent="停止录音";del.disabled=true;status.textContent="正在录音，说完点停止。";
  }catch{stream?.getTracks().forEach(x=>x.stop());if(epoch===ticket){record.disabled=false;status.textContent="无法打开麦克风。请检查权限，或先听示范跟读。";}}
  finally{if(epoch===ticket)micPending=false;}
 });
 const del=button("删除这条录音",async()=>{try{await audioStore(key,"delete");if(epoch!==ticket)return;take.pause();take.removeAttribute("src");take.load();take.hidden=true;del.hidden=true;record.textContent="开始录音";if(clipURL)URL.revokeObjectURL(clipURL);clipURL="";onAvailable(false);status.textContent="这条录音已删除。";}catch{status.textContent="未能删除录音，请重试。";}});
 del.hidden=true;
 function display(blob){
  if(clipURL)URL.revokeObjectURL(clipURL);clipURL=URL.createObjectURL(blob);take.src=clipURL;take.hidden=false;del.hidden=false;del.disabled=false;record.textContent="重新录音";onAvailable(true);
 }
 take.onplay=()=>vo.pause();box.append(row(record,del),take,status);container.append(box);
 audioStore(key,"get").then(blob=>{if(epoch===ticket&&blob&&!rec&&!micPending)display(blob);}).catch(()=>{if(epoch===ticket)status.textContent="录音可在本轮回听，本机存储当前不可用。";});
}
window.addEventListener("hashchange",openRoute);window.addEventListener("pagehide",cleanup);openRoute();
