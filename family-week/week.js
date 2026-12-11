"use strict";
(function preventIOSZoomFW() {
  const blk = (e) => e.preventDefault();
  document.addEventListener("gesturestart", blk, { passive: false });
  document.addEventListener("gesturechange", blk, { passive: false });
  document.addEventListener("gestureend", blk, { passive: false });
  document.addEventListener("touchstart", (e) => { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
  document.addEventListener("touchmove", (e) => { if ((e.touches && e.touches.length > 1) || (typeof e.scale === "number" && e.scale !== 1)) e.preventDefault(); }, { passive: false });
  let lastEnd = 0;
  document.addEventListener("touchend", (e) => {
    const now = Date.now();
    const isCtl = e.target && e.target.closest && e.target.closest("button,a,input,textarea,select,label");
    if (!isCtl && now - lastEnd <= 320) e.preventDefault();
    lastEnd = now;
  }, { passive: false });
})();
const app = document.getElementById("app");
const statusBox = document.getElementById("status");
const roles = ["爸爸", "妈妈", "宝宝"];
const avatars = ["dad", "mom", "baby"];
const params = new URLSearchParams(location.search);
const onSite = location.protocol !== "file:";
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
const uid = localStorage.getItem("nori_english_cur_uid_v2") || "main";
const member = read("nori_english_users_v2", []).find(user => user.id === uid);
const ownRole = member?.ageMode === "kids" || uid === "nori_kid" ? 2 : member?.theme === "mom" || uid === "nori_mom" ? 1 : 0;
document.getElementById("member").textContent = member?.name || "海苔" + roles[ownRole];
const portrait=document.createElement("img");
portrait.src="media/"+avatars[ownRole]+".webp";portrait.alt="";
document.getElementById("member").className="byline";
document.getElementById("member").prepend(portrait);
if (!onSite) document.getElementById("home").href = "index.html";
const storageKey = "nori_family_week_v1:" + uid;
let progress = read(storageKey, {});
let courseId = 0, step = 0, role = ownRole;
let showTranslation = false, guessSolved = false, quizSolved = false, flipped = false, chunks = [];
let recorder, stream, playbackURL, recordingEpoch = 0, noticeTimer, syncReady = false, endpoint;
const voicePlayer = new Audio();
let sendQueue = Promise.resolve();
const endStep = 14;
const rows = block => block.split("\n").map(line => line.split("|"));
const course = () => courses[courseId];
const picture = (scene, id = courseId) => "media/" + (id + 1) + "-" + (scene + 1) + ".webp";
function msg(text) { statusBox.textContent = text; clearTimeout(noticeTimer); noticeTimer = setTimeout(() => statusBox.textContent = "", 3500); }
function say(text, rate = .88) {
  if (recorder?.state === "recording") return msg("请先停止录音，再播放示范。");
  voicePlayer.pause();
  if (Object.hasOwn(audioFiles,text)) {
    voicePlayer.src="voice/"+audioFiles[text]+".wav";
    voicePlayer.playbackRate=rate/.88;
    voicePlayer.play().catch(e=>{if(e.name!=="AbortError")msg("音频未能播放，请重试。");});
    return;
  }
  if (!window.speechSynthesis) return msg("此浏览器不支持朗读，请看原文跟读。");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate;
  u.onerror = e => { if (!["interrupted","canceled"].includes(e.error)) msg("英语朗读不可用，请检查浏览器语音。"); };
  speechSynthesis.speak(u);
}
function cleanup() {
  voicePlayer.pause();
  recordingEpoch++;
  if (recorder?.state === "recording") recorder.stop();
  stream?.getTracks().forEach(t => t.stop());
  stream = null; recorder = null;
  if (playbackURL) URL.revokeObjectURL(playbackURL);
  playbackURL = null;
  window.speechSynthesis?.cancel();
}
function safe(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
}
function btn(id, label, primary = false) {
  return '<button class="btn '+(primary?"primary":"")+'" id="'+id+'">'+safe(label)+'</button>';
}
function bind(id, click) { document.getElementById(id)?.addEventListener("click", click); }
function feedback(text, good) {
  const el = document.getElementById("feedback"); el.textContent = text; el.className = "feedback" + (good ? "" : " warn");
}
function persist(extra = {}) {
  const prev = progress[courseId] || {};
  progress[courseId] = {...prev, step, role, ...extra, stamp:Date.now()};
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
  catch { msg("浏览器未能保存本次进度。"); }
  if (syncReady) push();
}
function push() {
  const body = JSON.stringify({lessons:progress});
  sendQueue = sendQueue.then(async () => {
    const r = await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true});
    if (!r.ok) throw Error();
  }).catch(() => msg("已保存在本机，云端同步暂不可用。"));
}
async function restore() {
  if (!onSite || !window.crypto?.subtle) return;
  try {
    const digest = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(uid));
    const short = Array.from(new Uint8Array(digest).slice(0,12),n=>n.toString(16).padStart(2,"0")).join("");
    endpoint = "/api/state?key=fw1_" + short;
    const res = await fetch(endpoint,{cache:"no-store",signal:AbortSignal.timeout(4000)});
    if (!res.ok) throw Error();
    const response = await res.json();
    if (!response.ok) throw Error();
    const remote = response.data?.lessons || {};
    let newer = false;
    for (const [id,item] of Object.entries(remote)) {
      if (courses[id] && Number.isInteger(item?.step) && item.step>=0 && item.step<=endStep && (item.stamp||0)>(progress[id]?.stamp||0)) progress[id]=item;
    }
    for (const [id,item] of Object.entries(progress)) if (item.stamp > (remote[id]?.stamp||0)) newer=true;
    localStorage.setItem(storageKey,JSON.stringify(progress));
    syncReady=true;
    if (newer) push();
  } catch { msg("本次使用本机学习记录。"); }
}
function library() {
  cleanup();
  app.innerHTML='<h1>海苔一家的一周</h1><p class="intro muted">六个家庭故事，一起听、一起说。</p><div class="shelf">'+courses.map((c,i)=>{
    const p=progress[i];
    return '<button class="cover" data-course="'+i+'"><img src="'+picture(0,i)+'" alt=""><h2>'+safe(c.title)+'</h2><small>'+safe(c.goal)+' · '+(p?.done?"已学完":p?"继续学习":"开始学习")+'</small></button>';
  }).join("")+'</div>';
  app.querySelectorAll("[data-course]").forEach(b=>b.onclick=()=>location.hash="lesson-"+(Number(b.dataset.course)+1));
}
function route() {
  cleanup();
  const match=/^#lesson-([1-6])$/.exec(location.hash);
  if (!match) return library();
  courseId=Number(match[1])-1;
  step=Math.min(endStep,Math.max(0,progress[courseId]?.step || 0));
  role=roles[progress[courseId]?.role] ? progress[courseId].role : ownRole;
  render();
}
function setStep(n) {
  cleanup(); step=n; persist(n===endStep?{done:true}:{});
  render();
}
function render() {
  guessSolved=false; quizSolved=false; flipped=false; chunks=[]; showTranslation=false;
  const c=course();
  const part=step<3?"故事 · "+(step+1)+"/3":step<8?"词卡 · "+(step-2)+"/5":step<12?"练习 · "+(step-7)+"/4":step<14?"开口 · "+(step-11)+"/2":"本课完成";
  app.innerHTML='<div class="toolbar">'+btn("back","‹ 课程目录")+'<div class="toolbar-right"><strong>'+part+'</strong><a class="exit-link" href="../index.html">退出</a></div></div><h1>'+safe(c.title)+'</h1><progress max="14" value="'+step+'" aria-label="课程进度"></progress><div id="body"></div>';
  bind("back",()=>location.hash=""); window.scrollTo(0,0);
  if (step<3) story(); else if(step<8) word(); else if(step<12) quiz(); else if(step<14) speak(); else finish();
}
function layout(scene,content,caption="") {
  document.getElementById("body").innerHTML='<div class="spread"><figure><img class="art" src="'+picture(scene)+'" alt="'+safe(course().scenes[scene])+'"><figcaption>'+safe(caption || course().scenes[scene])+'</figcaption></figure><section class="paper">'+content+'</section></div>';
}
function actions(next,back=true) {
  return '<div class="action-bar'+(back?'':' single')+'">'+(back?btn("prev","‹ 上一步"):"")+btn("next",next,true)+'</div>';
}
function nav(allow=()=>true) {
  bind("prev",()=>setStep(step-1)); bind("next",()=>{if(allow()) setStep(step+1);});
}
// Coordinates are percentages of the second illustration in each lesson.
const hunts = [
  ["Find Dad’s glasses.", "找到爸爸的眼镜", ["眼镜",83,81],["杯子",7,67]],
  ["Touch the blue cup.", "点一点蓝杯子", ["杯子",63,81],["盘子",44,84]],
  ["Find the milk.", "找到牛奶", ["牛奶",86,65],["吐司",73,71]],
  ["Find the apple in Baby’s paws.", "找到宝宝拿着的苹果", ["手里的苹果",54,50],["地上的苹果",14,84]],
  ["Touch the red raincoat.", "点一点红雨衣", ["红雨衣",41,82],["蓝帽子",48,32]],
  ["Find the blue ball.", "找到蓝球", ["蓝球",74,64],["长椅",75,33]]
];
function addPictureGame() {
  const [cue,hint,target,other]=hunts[courseId];
  const fig=app.querySelector("figure"),img=fig.querySelector("img");
  const frame=document.createElement("div");frame.className="hunt-frame";
  img.replaceWith(frame);frame.append(img);
  const controls=document.createElement("div");
  controls.innerHTML='<div class="row">'+btn("hunt","听指令找一找")+'</div><p id="hunt-msg" aria-live="polite"></p>';
  fig.append(controls);
  bind("hunt",()=>{
    say(cue);const result=document.getElementById("hunt-msg");
    result.textContent=cue+" · "+hint;
    frame.querySelectorAll("button").forEach(b=>b.remove());
    for(const point of [target,other]){
      const mark=document.createElement("button");
      mark.className="spot";mark.style.left=point[1]+"%";mark.style.top=point[2]+"%";
      mark.setAttribute("aria-label",point[0]);mark.textContent="◎";
      mark.onclick=()=>{
        result.textContent=point===target?"找对了！"+cue:"这是"+point[0]+"，再听听要找什么。";
        if(point===target)mark.textContent="✓";
      };
      frame.append(mark);
    }
  });
}
function story() {
  const c=course(), lines=rows(c.lines).slice(step*3,step*3+3), g=c.guess;
  layout(step,'<h2>'+c.scenes[step]+'</h2><div class="row">'+btn("tr","显示中文")+'<label>语速 <select id="speed"><option value=".88">原速</option><option value=".68">慢速</option></select></label></div>'+lines.map(([who,en,zh],i)=>
    '<div class="line" '+(step===1&&i===2?'id="reveal" hidden':'')+'><span class="byline"><img alt="" src="media/'+avatars[roles.indexOf(who)]+'.webp">'+who+'</span><p class="en" lang="en">'+safe(en)+'</p><p class="zh" hidden>'+safe(zh)+'</p>'+btn("play"+i,"听这句")+'</div>').join("")+
    (step===1?'<div class="line"><h3>'+g[0]+'</h3><div class="row">'+[0,1].map(i=>btn("guess"+i,g[1+((courseId+i)%2)])).join("")+'</div><span id="feedback" role="status"></span></div>':'')+actions(step===2?"认识故事里的词":"下一幕",step>0));
  bind("tr",()=>{showTranslation=!showTranslation; app.querySelectorAll(".zh").forEach(p=>p.hidden=!showTranslation);document.getElementById("tr").textContent=showTranslation?"收起中文":"显示中文";});
  lines.forEach((line,i)=>bind("play"+i,()=>say(line[1],Number(document.getElementById("speed").value))));
  if(step===1) for(let i=0;i<2;i++) bind("guess"+i,()=>{
    guessSolved=((courseId+i)%2===0); feedback(guessSolved?"猜对了！再听他们怎么说。":g[3],guessSolved);
    document.getElementById("reveal").hidden=!guessSolved;
  });
  if(step===1)addPictureGame();
  nav(()=>{if(step===1&&!guessSolved){feedback("先选出故事线索。",false);return false;} return true;});
}
function word() {
  const w=rows(course().words)[step-3];
  layout(Math.min(2,Math.floor((step-3)*3/5)),'<p class="muted">回想词义</p><h2 class="word en" lang="en">'+safe(w[0])+'</h2><div class="row">'+btn("listen","听发音")+btn("flip","翻开词卡",true)+'</div><div id="answer" hidden><h3>'+safe(w[1])+'</h3><p class="en" lang="en">'+safe(w[2])+'</p><p>'+safe(w[3])+'</p><div class="row">'+btn("sentence","听例句")+'</div><p class="intro">这个词记住了吗？</p><div class="rate-grid-3">'+["忘了","模糊","牢记"].map((v,i)=>btn("rate"+i,v,i===2)).join("")+'</div></div><div class="action-bar single">'+btn("prev","‹ 上一步")+'</div>');
  bind("listen",()=>say(w[0])); bind("sentence",()=>say(w[2]));bind("prev",()=>setStep(step-1));
  bind("flip",()=>{document.getElementById("answer").hidden=false;document.getElementById("flip").hidden=true;});
  for(let i=0;i<3;i++) bind("rate"+i,()=>{
    const ratings={...progress[courseId]?.ratings,[w[0]]:i};
    persist({ratings});setStep(step+1);
  });
}
function quiz() {
  const n=step-8,c=course(),q=n<3?rows(c.quiz)[n]:null;
  const order=c.order[1].split("|");
  const opts=q?q.slice(1,4):order.slice(1).concat(order[0]);
  layout(n===3&&courseId===0?1:Math.min(n,2),'<h2>'+safe(q?q[0]:c.order[0])+'</h2>'+(q?'':'<p class="intro">按顺序点词块，拼出完整句子。</p><p class="en" id="built"></p>')+'<div class="options">'+opts.map((o,i)=>btn("opt"+i,o)).join("")+'</div>'+(!q?'<div class="row">'+btn("reset","重新排列")+'</div>':'')+'<span id="feedback" role="status"></span>'+actions(n===3?"进入角色对话":"下一题"));
  opts.forEach((o,i)=>bind("opt"+i,()=>{
    if(q){quizSolved=i===Number(q[4]); feedback((quizSolved?"答对了！":"再试一次。")+q[5],quizSolved);}
    else{
      chunks.push(o);document.getElementById("opt"+i).disabled=true;document.getElementById("built").textContent=chunks.join(" ");
      if(chunks.length===order.length){quizSolved=chunks.join("|")===c.order[1];feedback(quizSolved?"拼对了！":c.order[2]+" 点「重新排列」再试。",quizSolved);}
    }
  }));
  bind("reset",()=>{chunks=[];quizSolved=false;quiz();});
  nav(()=>{if(!quizSolved)feedback("请先完成这一题，再继续。",false);return quizSolved;});
}
function speak() {
  const n=step-12,turn=rows(course().roles)[2*role+n];
  layout(n+1,'<label>我来演 <select id="role">'+roles.map((r,i)=>'<option '+(i===role?'selected':'')+' value="'+i+'">'+r+'</option>').join("")+'</select></label><p class="intro muted">搭档说</p><p class="en">'+safe(turn[0])+'</p>'+btn("partner","听搭档")+'<p class="intro"><strong>'+safe(turn[1])+'</strong></p><details><summary>看示范回答</summary><p class="en">'+safe(turn[2])+'</p>'+btn("model","听示范")+'</details><div class="row">'+btn("rec","开始录音")+'</div><div id="recording" role="status"></div><div id="player"></div><p class="muted">录音可在本轮回听；也可以直接跟读后自评。</p>'+actions(n===0?"我说出来了 · 下一轮":"我说出来了 · 完成本课"));
  document.getElementById("role").onchange=e=>{cleanup();role=Number(e.target.value);step=12;persist();render();};
  bind("partner",()=>say(turn[0]));bind("model",()=>say(turn[2]));
  bind("rec",recordToggle); nav();
}
async function recordToggle() {
  if(recorder?.state==="recording"){recorder.stop();return;}
  const epoch=++recordingEpoch, b=document.getElementById("rec"), note=document.getElementById("recording");
  b.disabled=true;
  let captured;
  try {
    if(!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw Error();
    captured=await navigator.mediaDevices.getUserMedia({audio:true});
    if(epoch!==recordingEpoch){captured.getTracks().forEach(t=>t.stop());return;}
    voicePlayer.pause();window.speechSynthesis?.cancel();stream=captured;
    const rec=new MediaRecorder(captured),parts=[];recorder=rec;
    rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
    rec.onstop=()=>{
      captured.getTracks().forEach(t=>t.stop());
      if(epoch!==recordingEpoch)return;
      if(playbackURL)URL.revokeObjectURL(playbackURL);
      playbackURL=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}));
      const audio=document.createElement("audio");audio.controls=true;audio.src=playbackURL;audio.setAttribute("aria-label","回听本轮录音");
      document.getElementById("player").replaceChildren(audio);
      note.textContent="已停止，可以回听。";b.textContent="重新录音";recorder=null;stream=null;
    };
    rec.start();note.textContent="正在录音";b.textContent="停止录音";
  } catch {captured?.getTracks().forEach(t=>t.stop());if(epoch===recordingEpoch)note.textContent="麦克风不可用，可以听示范并自行跟读。";}
  finally {b.disabled=false;}
}
function finish() {
  const c=course(), weak=Object.entries(progress[courseId]?.ratings||{}).filter(([,v])=>v<2).map(([w])=>w);
  layout(2,'<h2>这一课学完啦！</h2><p class="intro">'+safe(c.home)+'</p>'+(weak.length?'<p>再练一遍的词：'+safe(weak.join("、"))+'</p>':'')+'<div class="row">'+btn("gif","播放故事动图")+btn("replay","再演一次")+'</div><div class="action-bar"><a class="btn" href="../index.html" style="text-decoration:none;">回主页</a>'+btn("shelf","回课程目录",true)+'</div>');
  bind("gif",()=>{const img=app.querySelector(".art"), b=document.getElementById("gif");const playing=b.dataset.on==="1";img.src=playing?picture(2):"media/"+(courseId+1)+".gif";b.dataset.on=playing?"0":"1";b.textContent=playing?"播放故事动图":"停止动图";});
  bind("replay",()=>setStep(0));bind("shelf",()=>location.hash="");
}
window.addEventListener("pagehide",cleanup);
app.textContent="正在读取学习进度…";
restore().finally(()=>{window.addEventListener("hashchange",route);route();});
