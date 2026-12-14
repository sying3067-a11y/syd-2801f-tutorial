'use strict';
const $=id=>document.getElementById(id);
const lessons=[
['仪器认知','针入度测的是什么','在规定温度、荷重和时间下，测量标准针垂直贯入沥青的深度。相同条件下，针入度越大，通常说明沥青越软。6.70 毫米的贯入深度，报告为 67，单位是 0.1 毫米。','principle'],
['仪器认知','认识 SYD-2801F','上面是数显标尺，中间是升降机构和标准针，下方玻璃皿中放置试样。底面水平泡用来调平。底座面板上可以控制照明、时间、升降和启动。','device'],
['试样与恒温','冷却、恒温与试验条件','按规程选盛样皿并做好制样、冷却与保温。常规练习工况为 25 摄氏度、总荷重 100 克、5 秒。这里的 100 克是针、针连杆和配重的总质量，不是再额外加 100 克。','bath'],
['试样与恒温','调平、验针与放样','调平仪器，检查针杆能自由滑动，装上洁净标准针。将已恒温的盛样皿放到平底玻璃皿支架上，试样应浸在试验温度的水中。','bath'],
['对针与置零','照明、粗调与微调','打开冷光源，先粗调让针接近试样，再微调。观察针尖与试样表面倒影刚好相遇。针尖不能悬空，也不要预先压入试样。','contact'],
['对针与置零','设定零位','让位移计测杆轻触针连杆，按数显标尺 ZERO 键置零。归零后移开或关闭冷光源，确认时间设为 5 秒。','zero'],
['贯入与读数','按启动并等待 5 秒','按启动键，标准针自由贯入，同时计时。手离开设备，不碰针杆、玻璃皿和工作台。时间到后针杆锁止。','run'],
['贯入与读数','读取数显并换算','到时后轻放位移计测杆接触针连杆，读取位移。例如 6.60 毫米对应针入度 66。不要把 6.60 直接填进以 0.1 毫米为单位的记录栏。','read'],
['换点与复测','完成三次平行测定','至少选三个点，点与点之间、点与皿边之间都不少于 10 毫米。常规试样每次换洁净针或按规程清洁后再测。换点之后重新对针并置零。','points'],
['换点与复测','识别不合格数据','三次值例如 66、68、67，其极差是 2，小于此范围允许差 4，可以平均得 67。若三次为 66、68、74，则极差为 8，应重新试验，不能直接挑两个值平均。','report'],
['记录与维护','记录条件和结果','报告应记录试样、试验日期、仪器信息、温度和结果。实训例中记录常规条件 25 摄氏度、100 克和 5 秒，针入度 67，单位 0.1 毫米。','report'],
['记录与维护','关机、清洁与收纳','先确认记录完整，再按实验室流程关机。安全拆取和收纳标准针，清洁台面，按设备要求管理水浴。移步真机仿真，独立完成一组三次测定。','device']
];
const titles=[...new Set(lessons.map(s=>s[0]))];
function scene(mode,depth=0,on=true,lamp=false,label='结构示意 · 非实测',suffix='t'){
 const d=Math.max(-38,Math.min(40,depth)); const water=mode==='bath'||mode==='contact'||mode==='zero'||mode==='run'||mode==='read';
 let points=mode==='points'?'<circle cx="131" cy="126" r="48" fill="#a97749" stroke="#d6b686" stroke-width="4"/><circle cx="131" cy="126" r="39" fill="#513b2f"/><g fill="#ffd181" font-weight="bold" font-size="16"><text x="110" y="114">A</text><text x="145" y="128">B</text><text x="108" y="151">C</text></g><text x="22" y="199" fill="white" font-size="14">点间、距皿边均 ≥ 10 mm</text>':'';
 let report=mode==='report'?'<rect x="24" y="47" width="160" height="137" rx="12" fill="#e5f1fa"/><text x="39" y="73" fill="#18334a" font-size="15">平行试验 · 示值</text><text x="39" y="101" fill="#18334a" font-size="18" font-weight="bold">66 / 68 / 67</text><path d="M39 115h130" stroke="#9db7c9"/><text x="39" y="141" fill="#18334a" font-size="15">极差 2 ≤ 4</text><text x="39" y="164" fill="#205838" font-size="15">结果 67（0.1 mm）</text>':'';
 return '<span class="sceneBadge">'+label+'</span><svg viewBox="0 0 460 232" role="img" aria-label="针入度试验器示意：针杆向下贯入水中试样"><defs><linearGradient id="m'+suffix+'" x2="1" y2="0"><stop stop-color="#546e7e"/><stop offset=".48" stop-color="#e0e8eb"/><stop offset="1" stop-color="#8096a4"/></linearGradient></defs><path d="M20 210H438M20 193H438" stroke="#345365"/><path d="M224 208V36h118v172" fill="#899fac" stroke="#c2d0da" stroke-width="2"/><rect x="302" y="33" width="27" height="151" rx="3" fill="url(#m'+suffix+')"/><path d="M315 51h10m-10 12h10m-10 12h10m-10 12h10m-10 12h10m-10 12h10m-10 12h10" stroke="#435967"/><rect x="305" y="20" width="82" height="36" rx="6" fill="#415b6c" stroke="#7e9bac"/><rect x="313" y="27" width="66" height="22" rx="3" fill="'+(on?'#beccae':'#6e7f75')+'"/><text x="346" y="43" text-anchor="middle" fill="#253927" font-size="13" font-family="monospace">'+(on?(mode==='read'?'6.60':mode==='zero'?'0.00':'SYD'):'OFF')+'</text><rect x="247" y="52" width="30" height="68" rx="4" fill="url(#m'+suffix+')"/><path d="M200 178h123l-11 23H211z" fill="#9bc1ca44" stroke="#90b6c7"/><path d="M199 156Q263 149 325 156l-9 41H207z" fill="'+(water?'#4ec4ea66':'#6a9aad22')+'" stroke="#77a9bd"/><path d="M222 174h77l-7 23h-63z" fill="#7d6a57" stroke="#e0b478"/><path d="M226 174Q260 167 295 174Q260 180 226 174" fill="#453429" stroke="#956947"/>'+(lamp?'<path d="M206 111l65 59-57 0z" fill="#ffd27f55"/><circle cx="206" cy="111" r="6" fill="#ffe2a3"/>':'')+'<g transform="translate(0 '+d+')" style="transition:transform .16s linear"><path d="M262 83v47" stroke="#eef3ef" stroke-width="6"/><path d="M262 124v48" stroke="#edf4f2" stroke-width="2"/><path d="M260 164l2 8 2-8" fill="#ffcd82"/></g>'+(mode==='principle'||mode==='run'||mode==='read'?'<path d="M284 173v22m-5-22h10m-10 22h10" stroke="#ffcc83" stroke-width="1.5"/><text x="288" y="186" fill="#ffdfa5" font-size="13">深度</text>':'')+'<rect x="185" y="200" width="221" height="22" rx="4" fill="#0c1c2b" stroke="#7191a6"/><circle cx="213" cy="211" r="4" fill="'+(on?'#9ee7ad':'#77848c')+'"/><circle cx="227" cy="211" r="4" fill="#ced7d6"/><text x="260" y="215" fill="#e6edf1" font-size="12">SYD-2801F</text>'+points+report+(!points&&!report?'<text x="23" y="129" fill="#c1d8e7" font-size="16">数显标尺</text><path d="M109 123h117" stroke="#7fa3bb" stroke-dasharray="4 4"/><text x="23" y="172" fill="#c1d8e7" font-size="16">恒温水浴</text><path d="M109 166h86" stroke="#7fa3bb" stroke-dasharray="4 4"/>':'')+'</svg>';
}
let step=0,playing=false,frame=0,elapsed=0,last=0,token=0,recorded=false;
const player=$('narration');
const voiceFile=i=>'syd-lesson-'+String(i+1).padStart(2,'0')+'.mp3';
function initAudio(){
 const path=voiceFile(step);
 player.src=path;
 $('directAudio').href=path;
 $('directAudio').hidden=true;
 $('voiceNote').textContent='配音已内置，点「开始播放」即可收听。';
}
function narrationIssue(){
 if(!playing||!recorded)return;
 stopLesson();
 $('voiceNote').textContent='手机没有开始播放音频。可点下方链接直接收听，或取消配音后继续看动画。';
 $('directAudio').hidden=false;
}
function showLesson(){
 const [category,title,copy,mode]=lessons[step];
 $('lessonCat').textContent=category;$('counter').textContent=(step+1)+' / '+lessons.length;$('lessonTitle').textContent=title;$('script').textContent=copy;
 $('lessonScene').innerHTML=scene(mode,({contact:0,zero:0,read:15,run:-20})[mode]??-26,true,mode==='contact','分镜动画 · 教学示意');
 $('prev').disabled=step===0;$('next').disabled=step>=lessons.length-1;
 $('progress').value=0;elapsed=0;initAudio();
 $('chapters').innerHTML=titles.map((t,i)=>'<button class="'+(t===category?'selected':'')+'" data-chapter="'+i+'">'+(i+1)+'　'+t+'</button>').join('');
}
function stopLesson(){playing=false;token++;cancelAnimationFrame(frame);player.pause();$('play').textContent=elapsed>0?'继续播放':'开始播放';}
function changeLesson(i){stopLesson();step=Math.min(lessons.length-1,Math.max(0,i));showLesson();$('play').textContent='开始播放';}
function finishLesson(){
 let nx=lessons[step+1],end=$('stopChapter').checked&&(!nx||nx[0]!==lessons[step][0]);
 stopLesson();elapsed=0;
 if(nx&&!end){step++;showLesson();playLesson();}
 else {$('play').textContent='重播本节';if(nx)$('voiceNote').textContent='本章已播完，点「下一节」继续。';}
}
function playLesson(){
 if(playing){stopLesson();return;}
 playing=true;const ticket=++token;last=performance.now();$('play').textContent='暂停播放';
 recorded=$('voice').checked;
 if(recorded){
  player.playbackRate=Number($('speed').value);
  if(player.ended)player.currentTime=0;
  $('voiceNote').textContent='正在播放内置普通话配音。';
  $('directAudio').hidden=true;
  player.play().catch(()=>{if(playing&&ticket===token)narrationIssue();});
 }
 const tick=now=>{
  if(!playing||ticket!==token)return;
  let p;
  if(recorded){elapsed=player.currentTime*1000;p=Number.isFinite(player.duration)&&player.duration>0?player.currentTime/player.duration:0;}
  else{elapsed+=(now-last)*Number($('speed').value);p=elapsed/Math.max(6500,lessons[step][2].length*275);}
  last=now;p=Math.min(1,p);$('progress').value=p*100;
  let mode=lessons[step][3],d=mode==='contact'?-30*(1-Math.min(1,p*2)):mode==='run'?15*Math.min(1,p*2):mode==='principle'?-22+37*Math.min(1,p*1.4):null;
  if(d!==null)$('lessonScene').querySelector('svg g[transform]').setAttribute('transform','translate(0 '+d+')');
  if(p>=1||recorded&&player.ended){finishLesson();return;}
  frame=requestAnimationFrame(tick);
 };frame=requestAnimationFrame(tick);
}
player.addEventListener('error',narrationIssue);
$('play').onclick=playLesson;$('next').onclick=()=>changeLesson(step+1);$('prev').onclick=()=>changeLesson(step-1);
$('chapters').onclick=e=>{const b=e.target.closest('[data-chapter]');if(b)changeLesson(lessons.findIndex(s=>s[0]===titles[+b.dataset.chapter]));};
$('speed').onchange=()=>{if(playing&&recorded)player.playbackRate=Number($('speed').value);};
$('voice').onchange=()=>{let resume=playing;stopLesson();elapsed=0;initAudio();$('play').textContent='开始播放';if(resume)playLesson();};
const pointLabels=['A','B','C'], values=[6.60,6.80,6.70];
const checks=['调平、洁针和装针','25 ℃ 恒温及 100 g 总荷重','灯下对针、置零与校核 5 s','无干扰完成三个不同测点','完成平行差复核、记录和关机'];
const questionSet=[
 ['常规条件是哪一组？',['25 ℃、100 g、5 s','25 ℃、50 g、8 s','15 ℃、100 g、5 s'],0,'这里 100 g 指总荷重。'],
 ['针尖怎样才算对准？',['预先压入一点','刚触试样表面，针尖与倒影相遇','离表面 2 mm 就置零'],1,'悬空或预压都会改变起始位置。'],
 ['数显 6.70 mm，应记录多少（0.1 mm）？',['6.7','670','67'],2,'mm 位移乘 10。'],
 ['点间和距皿边分别至少多少？',['5 mm、10 mm','10 mm、10 mm','10 mm、5 mm'],1,'两种距离都至少 10 mm。'],
 ['三次为 66、68、74，应怎么办？',['直接报平均 69','只保留 66 和 68','极差 8 超限，重新试验'],2,'50～149 范围的平行差允许值为 4。']
];
const model=()=>({flat:false,bath:false,power:false,lamp:false,time:5,mode:false,gap:4,zero:false,down:false,timer:null,remaining:0,read:false,point:0,vals:[null,null,null],msg:'从准备试验开始。',bad:false,err:0,verified:false,done:false});
let sim=model(),exam=null,examStart=0,examEnd=0,panel='lesson';
function csv(file,rows){
 const u=URL.createObjectURL(new Blob(['\ufeff'+rows.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=u;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);
}
const fields=['类型','试样','温度(℃)','总荷重(g)','时间(s)','测点A(0.1mm)','测点B(0.1mm)','测点C(0.1mm)','极差(0.1mm)','结果(0.1mm)','备注'];
$('print').onclick=()=>window.print();
$('blank').onclick=()=>csv('沥青针入度试验记录表.csv',[fields,['正式记录','','','','','','','','','','']]);
function calc(nums){const avg=nums.reduce((a,b)=>a+b,0)/3, spread=Math.max(...nums)-Math.min(...nums),v=Math.round(avg);return {avg:v,spread,limit:v<50?2:v<150?4:v<250?6:v<350?8:v<=500?20:null};}
function nextHint(s){
 if(s.remaining)return '倒计时中，请不要触碰。';
 if(s.done)return '试验完成，可下载记录或重练。';
 if(!s.flat)return '核对水平泡与标准针，完成开机前检查。';
 if(!s.bath)return '按 25 ℃、100 g 常规工况准备试样。';
 if(!s.power)return '打开底座电源。';
 if(s.vals.every(v=>v!==null))return s.verified?'将底座电源关闭，完成练习。':'核查三次极差并生成结果。';
 if(s.down)return s.read?'记录当前点，然后选另一个未测点。':'落针已锁止，轻放测杆并读取位移。';
 if(s.vals[s.point]!==null)return '选择另一个未测点。';
 if(!s.lamp&&!s.zero)return '开照明，观察针尖倒影。';
 if(s.gap!==0)return '先粗调下降，再切换微调，针尖刚好接触试样。';
 if(!s.zero)return '轻放测杆接触针连杆后置零。';
 if(s.lamp)return '移开或关闭冷光源。';
 if(s.time!==5)return '用时间键将时长设回 5 s。';
 return '按启动，等待针入完成。';
}
function machine(s,quiz){
 const p=quiz?'e':'s',finished=s.vals.every(v=>v!==null);
 const checklist=[s.flat,s.bath,s.vals.some(v=>v!==null),finished,s.done];
 let report='';
 if(s.verified){const r=calc(s.vals);report='<p class="ok"><strong>模拟结果：'+r.avg+'（0.1 mm）</strong> · 极差 '+r.spread+'，允许差 '+r.limit+'。<br>25 ℃ / 100 g / 5 s · 不能用于正式检测报告。</p><button data-act="download">下载练习记录 CSV</button>';}
 return '<article class="card"><div class="line"><span class="tag">'+(quiz?'实操评分':'逐步练习')+'</span><strong>'+s.vals.filter(v=>v!==null).length+' / 3 点</strong></div><p class="task">'+(quiz?'任务：对指定试样完成 25 ℃ / 100 g / 5 s 的三点试验、结果核查与关机。':nextHint(s))+'</p><div class="row"><button data-act="flat" '+(s.flat?'disabled':'')+'>检查调平 / 装针</button><button data-act="bath" '+(s.bath?'disabled':'')+'>恒温 / 荷重确认</button></div></article><article class="card machine"><h2>SYD-2801F <span class="tag">交互面板</span></h2><div class="scene">'+scene(s.read?'read':s.remaining?'run':s.zero?'zero':s.lamp?'contact':'device',s.down?19: -5*s.gap,s.power,s.lamp,'当前测点 '+pointLabels[s.point],p)+'</div><div class="lcdrow"><div class="lcd">计时器 / s<b>'+(s.power?(s.remaining||s.time).toFixed(1):'OFF')+'</b></div><div class="lcd">数显标尺 / mm<b>'+(s.power?(s.read?values[s.point].toFixed(2):s.zero?'0.00':'—'):'OFF')+'</b></div></div><div class="panel"><button data-act="power" class="'+(s.power?'on':'')+'">电源</button><button data-act="lamp" class="'+(s.lamp?'on':'')+'">照明</button><button data-act="time">时间</button><button data-act="up">上升</button><button data-act="down">下降</button><button data-act="fine" class="'+(s.mode?'on':'')+'" aria-pressed="'+s.mode+'">微调</button><button data-act="zero">测杆 / ZERO</button><button data-act="start" class="go">启动</button><button data-act="read">读数</button></div><p id="'+p+'-feedback" class="msg '+(s.bad?'bad':'')+'" role="status">'+s.msg+'</p></article><article class="card"><h2>测点与记录</h2><p class="muted">A、B、C 是仿真合规点位。开始新点时自动模拟复位和更换洁净标准针。</p><div class="points">'+pointLabels.map((l,i)=>'<button data-act="p'+i+'" aria-pressed="'+(s.point===i)+'">测点 '+l+'</button>').join('')+'</div><table><thead><tr><th>测点</th><th>数显 / mm</th><th>针入度 / 0.1 mm</th></tr></thead><tbody>'+pointLabels.map((l,i)=>'<tr><td>'+l+'</td><td>'+(s.vals[i]===null?'—':values[i].toFixed(2))+'</td><td>'+(s.vals[i]??'—')+'</td></tr>').join('')+'</tbody></table><div class="row"><button data-act="record">记录当前点</button><button data-act="verify">检查极差</button></div>'+report+'<p><button data-act="reset">'+(quiz?'清空并重新考核':'重置练习')+'</button></p></article>'+(quiz?'<article class="card"><h2>实操评分</h2><ul class="checks">'+checks.map((c,i)=>'<li class="'+(checklist[i]?'ok':'muted')+'">'+(checklist[i]?'已完成：':'待完成：')+c+'</li>').join('')+'</ul><p>步骤 '+(checklist.filter(Boolean).length*20)+' / 100 分 · 无效操作 '+s.err+' 次'+(s.done?' · 完成用时 '+Math.max(1,Math.round((examEnd-examStart)/1000))+' 秒':'')+'</p></article>':'');
}
function showMachine(which,focus=null){
 const s=which==='exam'?exam:sim,elem=which==='exam'?$('examWork'):$('sim');if(!s||!elem)return;elem.innerHTML=machine(s,which==='exam');if(focus&&panel===which)elem.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true});
}
function machineAct(which,act){
 let q=which==='exam',s=q?exam:sim;if(!s)return;
 let say=(message,bad=false)=>{s.msg=message;s.bad=bad;if(bad)s.err++;showMachine(which,act);};
 if(act==='reset'){if(s.timer)clearInterval(s.timer);if(q){exam=model();examStart=Date.now();examEnd=0;}else sim=model();showMachine(which,act);return;}
 if(act==='download'&&s.verified){let r=calc(s.vals);csv('SYD-2801F_仿真试验记录.csv',[fields,['仿真示例','课堂样品',25,100,5,...s.vals,r.spread,r.avg,'非正式检测数据']]);return;}
 if(s.remaining){s.remaining=0;s.down=false;s.read=false;s.zero=false;s.gap=4;clearInterval(s.timer);s.timer=null;return say('计时中发生触碰，本点作废。重新对针并置零。',true);}
 if(s.done)return say('已完成。可下载记录或重置练习。');
 if(act==='flat'){s.flat=true;return say('水平泡居中，针杆与洁净针已检查。');}
 if(act==='bath'){s.bath=true;return say('试样已恒温至 25 ℃，总荷重 100 g。');}
 if(act==='power'){
  if(s.power&&!s.verified)return say('尚未完成三点记录及核查，不能结束。',true);
  if(!s.power&&(!s.flat||!s.bath))return say('先完成调平、装针、恒温和荷重检查。',true);
  s.power=!s.power;if(!s.power){s.done=true;if(q)examEnd=Date.now();}
  return say(s.power?'底座已开机。':'电源已关闭。针已安全收纳，试验完成。');
 }
 if(!s.power)return say('先打开底座电源。',true);
 if(act==='lamp'){s.lamp=!s.lamp;return say(s.lamp?'照明开，使用倒影对针。':'照明关。');}
 if(act==='time'){let a=[5,8,10,12,30,60];s.time=a[(a.indexOf(s.time)+1)%a.length];return say('时长设为 '+s.time+' s。');}
 if(act==='fine'){s.mode=!s.mode;return say('当前：'+(s.mode?'微调':'粗调')+'。');}
 if(act==='up'||act==='down'){
  if(s.down)return say('本点已落针。先读数并记录，或重置重试。',true);
  if(s.gap<0)return say('本点试样已受扰。请重新准备点位。',true);
  const delta=(s.mode?1:3)*(act==='down'?-1:1);s.gap=Math.max(-2,Math.min(6,s.gap+delta));s.zero=false;
  if(s.gap<0)return say('针尖压入试样了！该点须重新准备。仿真中请重选点位，换针并重新对针。',true);
  return say(s.gap===0?'针尖恰好接触表面。':'针尖仍在试样上方。');
 }
 if(act==='zero'){
  if(s.down||!s.lamp||s.gap!==0||s.vals[s.point]!==null)return say('应在未测点上照明对针，针尖刚触表面后再置零。',true);
  s.zero=true;return say('测杆已轻触针连杆，数显归零。');
 }
 if(act==='start'){
  if(!s.zero||s.lamp||s.time!==5||s.down||s.vals[s.point]!==null)return say('请确认未测点已置零、照明已移开或关闭、时长是 5 s。',true);
  s.remaining=5;s.down=false;say('正在自由贯入。不要触碰控制或试样。');
  const start=performance.now();
  const id=setInterval(()=>{s.remaining=Math.max(0,5-(performance.now()-start)/1000);if(!s.remaining){clearInterval(id);s.timer=null;s.down=true;say('5 秒到，针杆已锁止。轻放测杆读数。');}else {let E=document.getElementById(q?'examWork':'sim');let b=E?.querySelector('.lcd b');if(b)b.textContent=s.remaining.toFixed(1);let g=E?.querySelector('svg g[transform]');if(g)g.setAttribute('transform','translate(0 '+(19*(1-s.remaining/5))+')');}},100);
  s.timer=id;return;
 }
 if(act==='read'){
  if(!s.down)return say('请在标准针贯入结束后读数。',true);
  s.read=true;return say('读得 '+values[s.point].toFixed(2)+' mm。请登记当前点。');
 }
 if(act==='record'){
  if(!s.read||s.vals[s.point]!==null)return say('当前点未读数，或已经记录过。',true);
  s.vals[s.point]=Math.round(values[s.point]*10);return say('测点 '+pointLabels[s.point]+' 已记录。'+(s.vals.every(v=>v!==null)?'现在检查极差。':'请选择下一个未测点。'));
 }
 if(/^p[0-2]$/.test(act)){
  let point=+act[1];if(s.down&&s.vals[s.point]===null)return say('先读数并记录当前点再换点。',true);
  if(s.vals[point]!==null)return say('该点已测，不能重复扎同一位置。',true);
  if(point===s.point&&s.gap>=0)return say('测点已经选中。');
  s.point=point;s.zero=false;s.down=false;s.read=false;s.gap=4;s.mode=false;return say('已选 '+pointLabels[point]+' 点。洁净针已准备，请重新对针。');
 }
 if(act==='verify'){
  if(s.vals.includes(null))return say('记录完三个测点后才能检查极差。',true);
  const r=calc(s.vals);if(r.limit===null||r.spread>r.limit)return say('平行结果不满足允许差，不能报告平均值。',true);
  s.verified=true;return say('平行差合格。已完成结果记录，可关机。');
 }
}
function showExam(){
 $('exam').innerHTML='<article class="card"><span class="tag">实操 + 理论</span><h2>独立完成针入度试验</h2><p>实操按五个工作节点计分，错误操作单列次数；理论题单独评分。仿真仅存于当前页面。</p><button class="primary" id="beginExam">开始实操考核</button></article><div id="examWork"></div><form class="card quiz" id="quiz"><h2>理论自测 · 5 题</h2>'+questionSet.map(([t,os],i)=>'<fieldset><legend>'+(i+1)+'. '+t+'</legend>'+os.map((o,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'" required> '+o+'</label>').join('')+'</fieldset>').join('')+'<button type="submit" class="primary">交卷并查看答案</button><div id="quizResult" aria-live="polite"></div></form>';
 $('beginExam').onclick=()=>{if(!exam){exam=model();examStart=Date.now();}showMachine('exam');$('examWork').scrollIntoView({block:'start'});$('beginExam').textContent='返回当前实操';};
 $('quiz').onsubmit=e=>{e.preventDefault();let data=new FormData(e.target),score=0;let out=questionSet.map(([t,os,answer,why],i)=>{let pass=+data.get('q'+i)===answer;if(pass)score++;return '<li class="'+(pass?'ok':'badText')+'">'+(pass?'答对：':'正确答案：')+os[answer]+'。'+why+'</li>';}).join('');$('quizResult').innerHTML='<p><strong>得分 '+(score*20)+' / 100</strong></p><ol>'+out+'</ol>';};
}
function go(p){
 if(!['lesson','sim','exam','manual'].includes(p))p='lesson';
 if(panel==='lesson'&&p!=='lesson')stopLesson();
 panel=p;for(const id of ['lesson','sim','exam','manual'])$(id).hidden=id!==p;
 document.querySelectorAll('nav [data-goto]').forEach(el=>{if(el.dataset.goto===p)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
 if(location.hash!=='#'+p)history.replaceState(null,'','#'+p);
 window.scrollTo(0,0);
}
document.body.addEventListener('click',e=>{const nav=e.target.closest('[data-goto]');if(nav){go(nav.dataset.goto);return;}const b=e.target.closest('[data-act]');if(b)machineAct(b.closest('#exam')?'exam':'sim',b.dataset.act);});
window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
showLesson();showMachine('sim');showExam();go(location.hash.slice(1));
