'use strict';
const $=s=>document.querySelector(s), dlg=$('dialog'), esc=x=>String(x??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a])),uid=()=>crypto.randomUUID(),pad=n=>String(n).padStart(2,'0'),date=(t=new Date)=>[t.getFullYear(),pad(t.getMonth()+1),pad(t.getDate())].join('-'),today=()=>date(),dt=d=>new Date(d+'T12:00:00'),add=(d,n)=>{let t=dt(d);t.setDate(t.getDate()+n);return date(t)},delta=(a,b)=>Math.round((dt(b)-dt(a))/86400000),range=n=>Array.from({length:n},(_,i)=>i),wk=d=>'日一二三四五六'[dt(d).getDay()],md=d=>+d.slice(5,7)+'月'+ +d.slice(-2)+'日',clock=t=>pad(t.getHours())+':'+pad(t.getMinutes()),min=t=>+t.slice(0,2)*60+ +t.slice(3),hm=m=>pad(Math.floor(m/60))+':'+pad(m%60),sum=a=>a.reduce((x,y)=>x+Number(y),0);
const icons={home:'M3 11 12 3 21 11V21H15V14H9V21H3Z',cal:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M8 15H9M14 15H15',leaf:'M12 22V12Q2 13 2 4Q12 3 12 12Q12 2 22 2Q22 12 12 12',map:'M4 19Q10 23 13 18T8 12Q2 12 6 6L15 5M16 4a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M2 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',user:'M7 7a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M3 21C3 11 21 11 21 21',chart:'M4 20V11M12 20V4M20 20V8',plus:'M12 4V20M4 12H20',left:'M15 6L9 12L15 18',right:'M9 6L15 12L9 18',ok:'M4 12L10 18L20 6',x:'M6 6L18 18M18 6L6 18',sun:'M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M12 1V3M12 21V23M1 12H3M21 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',pen:'M4 16L17 3L21 7L8 20L3 21ZM15 5L19 9',play:'M7 4L20 12L7 20Z',pause:'M8 5V19M16 5V19',gear:'M3 7H9M15 7H21M3 17H13M19 17H21M9 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M13 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',target:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M12 12h.1',bolt:'M13 2L4 14H11L10 22L20 9H13Z',time:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 6V12L16 14',folder:'M2 20V4H9L12 7H22V20Z',cup:'M3 9H17V15Q17 21 10 21Q3 21 3 15ZM17 10Q25 10 20 15H17M8 2V5M13 2V5'};
const ic=(name,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
function art(){
let trees=(x,y,k,n,color)=>range(n).map(i=>`<use href="#pine" transform="translate(${x+i*9} ${y+Math.sin(i*.44)*5-i*k}) scale(${.24+Math.sin(5*i)*.13+i*.009})" fill="${color}"/>`).join('');
return `<svg viewBox="0 0 1100 235" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#f8c79e"/><stop offset=".7" stop-color="#ffe6bb"/></linearGradient><linearGradient id="fog"><stop stop-color="#fae9d1"/><stop offset=".3" stop-color="#fbe9d2"/><stop offset=".65" stop-color="#fbe6cb" stop-opacity="0"/></linearGradient><path id="pine" d="M0 0V-9L-23 -6L-11 -23L-20 -20L-9 -39L-15 -36L-6 -54L-10 -52L0 -84L10 -52L6 -54L15 -36L9 -39L20 -20L11 -23L23 -6L2 -9V0Z"/><filter id="grain"><feTurbulence baseFrequency=".56" numOctaves="3" stitchTiles="stitch"/></filter></defs>
<rect width="1100" height="235" fill="url(#sky)"/><circle cx="806" cy="88" r="53" fill="#fff4ce"/>
<path fill="#ffedd1" opacity=".65" d="M480 85Q500 77 544 78Q567 45 613 72Q645 73 675 85ZM885 50Q904 45 929 45Q948 24 968 41Q993 38 1010 50Z"/>
<path fill="#e9ac84" d="M300 146L449 102L503 118L620 79L675 108L720 96L786 125L874 89L933 117L1012 79L1100 111V235H300Z"/>
<path fill="#be937a" d="M360 170L505 116L550 139L616 123L730 151L809 135L865 110L912 119L1034 67L1100 100V235H360Z"/>
<path fill="#739087" d="M350 160Q505 100 694 158T1020 108L1100 119V235H350Z"/>
${trees(872,158,2.2,28,'#50766c')}<path fill="#50766c" d="M720 184Q943 130 1100 86V235H720Z"/>
<path fill="#f4ba69" d="M320 176Q555 124 757 167Q930 203 1100 155V235H320Z"/>
<path fill="#d78249" d="M520 235Q692 147 919 172Q1031 175 1100 206V235Z"/>
<path fill="#ffe5ad" d="M876 167Q778 171 841 183C951 204 725 205 746 244H628C651 202 912 201 824 186Q758 167 876 167Z"/>
<g transform="translate(879 125)"><path fill="#fff1ce" d="M0 22L16 3L32 22V45H0Z"/><path fill="#ce663d" d="M32 22H68V45H32Z"/><path fill="#733d2b" d="M-5 24L15 0H55L74 24H31L15 6L0 24Z"/><path fill="#513c31" d="M11 45V29H20V45M45 29H56V38H45ZM40 2V-9H46V2"/></g>
${trees(470,175,-1,16,'#618373')}<path fill="#436755" d="M310 180Q509 127 711 235H310Z"/>${trees(962,204,1.7,18,'#264e47')}<path fill="#254e45" d="M829 235Q935 182 1100 165V235Z"/><use href="#pine" transform="translate(1024 195) scale(1.28)" fill="#254e45"/><use href="#pine" transform="translate(1064 194) scale(1.85)" fill="#1c403a"/><path fill="#1c403a" d="M951 237Q1040 205 1100 131V237Z"/>
<path stroke="#624737" fill="none" stroke-width="2" d="M700 53q7 -1 11 5q2 -8 11 -10M728 37q7 0 10 5q2 -7 10 -8M744 64q6 0 9 4q2 -6 9 -7"/>
<rect width="1100" height="235" fill="url(#fog)"/><rect width="1100" height="235" filter="url(#grain)" opacity=".085"/></svg>`}
const key='shiri.new.1',pages=['今日行动','十日计划','习惯养成','目标与项目','行为地图','理想身份','成长回顾','数据与日历'],nav=['home','cal','leaf','folder','map','user','chart','gear'],types=['培养新习惯','戒除坏习惯','改造已有习惯','建立行为链'],ranks=['未启动','已启动','保底完成','正常完成','超额完成'],ratings=['良性','中性','负面'],states=['待培养','稳定维持','暂停','归档'],empty=()=>({v:1,habits:[],cycles:[],tasks:[],maps:[],ids:[],goals:[],rules:[],calendar:[]});
let s=JSON.parse(localStorage.getItem(key)||'null')||empty(),page=0,day=today(),yr=+today().slice(0,4),filter='全部',demo=false,mac='',noteTimer;
const by=(k,id)=>s[k].find(x=>x.id===id),options=(items,value)=>items.map(i=>{let [v,n]=Array.isArray(i)?i:[i,i];return `<option value="${esc(v)}" ${v==value?'selected':''}>${esc(n)}</option>`}).join(''),pairs=k=>s[k].map(x=>[x.id,x.name]),B=(a,t,c='',id='',tip='')=>`<button type="button" class="${c}" data-a="${a}" data-id="${esc(id)}" ${tip?'title="'+esc(tip)+'" aria-label="'+esc(tip)+'"':''}>${t}</button>`,I=(a,i,id,tip,c='icon')=>B(a,ic(i),c,id,tip),card=(title,body,more='')=>`<section class="card"><div class="between"><h2>${title}</h2>${more}</div>${body}</section>`,pill=(v,c='')=>`<span class="pill ${c}">${esc(v)}</span>`,F=(title,k,v='',type='text',attr='')=>`<label>${title}<input type="${type}" name="${k}" value="${esc(v)}" ${attr}></label>`,S=(title,k,items,v)=>`<label>${title}<select name="${k}">${options(items,v)}</select></label>`,T=(title,k,v='',n=3)=>`<label>${title}<textarea name="${k}" rows="${n}">${esc(v)}</textarea></label>`,C=(label,k,val,on=false,c='')=>`<label class="row ${c}"><input type="checkbox" name="${k}" value="${esc(val)}" ${on?'checked':''}>${esc(label)}</label>`,two=(...a)=>'<div class="two">'+a.join('')+'</div>',join=a=>a.join(''),group=a=>'<div class="stack">'+a+'</div>';
function toast(m){let t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(noteTimer);noteTimer=setTimeout(()=>t.style.display='none',2900)}
function modal(title,html,handler,submit='保存'){
dlg.innerHTML=`<div class="between"><h2>${esc(title)}</h2>${I('close','x','','关闭')}</div><form class="stack">${html}<p class="warn" id="err"></p>${handler?'<button class="primary">'+esc(submit)+'</button>':''}</form>`;
if(!dlg.open)dlg.showModal();dlg.scrollTop=0;dlg.querySelector('form').onsubmit=e=>{e.preventDefault();let data=new FormData(e.target);try{handler?.(Object.fromEntries(data),data)}catch(error){$('#err').textContent=error.message}}}
function check(v,m){if(!v)throw Error(m)}
function put(k,item){let o=by(k,item.id);if(o)Object.assign(o,item);else s[k].push(item)}
function save(m){if(!demo){try{localStorage.setItem(key,JSON.stringify(s))}catch{alert('浏览器没有保存本次更改，请立即导出备份。')}}dlg.close();render();if(m)toast(m);if(mac&&!demo&&localStorage.shiriFeed==='on')syncFeed()}
function go(n){page=+n;day=today();filter='全部';dlg.close();render();window.scrollTo(0,0)}
const active=d=>s.cycles.find(c=>c.start<=d&&delta(c.start,d)<10),focus=d=>active(d)?.ids||[],level=(h,n)=>n==null?0:n>=+h.high?4:n>=+h.normal?3:n>=+h.low?2:1,rank=(h,d)=>h.log[d]?.level||0,hit=(h,d)=>rank(h,d)>=2,planned=(h,d)=>(focus(d).includes(h.id)||h.state==='稳定维持'&&d>=h.since)&&h.week.includes(String(dt(d).getDay())),tasks=d=>s.tasks.filter(t=>t.date===d),marks=(h,start,end)=>Object.keys(h.log).filter(d=>d>=start&&d<=end&&hit(h,d)),dots=(h,start)=>'<div class="dots">'+join(range(10).map(i=>{let d=add(start,i);return `<i title="${d} ${ranks[rank(h,d)]}" class="${hit(h,d)?'hit':rank(h,d)?'lightday':''}"></i>`}))+'</div>';
function streak(h,now=today()){
let count=0,gap=0,back=false;
for(let d=now;d>=h.since;d=add(d,-1)){
if(hit(h,d)){count++;gap=0}
else if(d!==now&&h.week.includes(String(dt(d).getDay()))){if(!count)back=true;if(++gap===2)break}
}
return {count,back}}
function stats(rows){return '<div class="three">'+join(rows.map(([t,v])=>`<div class="stat light"><small>${esc(t)}</small><b>${esc(v)}</b></div>`))+'</div>'}
function hero(c){
let g=by('goals',c?.goal);
return `<section class="hero">${art()}<div class="eyebrow">${ic('sun')} ${c?'十日计划　·　第 '+(delta(c.start,today())+1)+' / 10 天':'十日计划　·　新的起点'}</div><h2>${c?esc(g?.name):'从一个小行动开始'}</h2><p>${c?md(c.start)+' 至 '+md(add(c.start,9))+'　·　'+c.ids.length+' 个重点习惯':'选定 1 个目标和 1–3 个习惯，给改变十天时间。'}</p>${c?B('go','查看本期计划','primary',1):B('cycle',ic('plus',17)+'开启十日计划','primary')}</section>`}
function week(){
let start=add(day,-((dt(day).getDay()+6)%7));
return '<div class="week">'+join(range(7).map(i=>{let d=add(start,i);return B('day','周'+wk(d)+'<strong>'+ +d.slice(8)+'</strong>',day===d?'on':'',d,d)}))+'</div>'}
const tile=(i,n=0)=>'<div class="tile t'+n+'">'+ic(i,21)+'</div>';
function taskRow(t){
let timing=t.time?t.time+(t.end?' – '+t.end:''):'时间灵活', info=t.done?'已完成':t.running?'进行中':t.resume||t.first||'';
return `<div class="line">${B('finish',t.done?ic('ok',16):'','check '+(t.done?'done':''),t.id,t.done?'撤销完成':'完成任务')}<div class="grow">${B('task',esc(t.name),'text '+(t.done?'strike':''),t.id)}<p>${esc(timing)} ${t.fixed?'· 固定':''} ${info?'· '+esc(info):''}</p></div>${!t.done?(t.end&&!t.fixed?I('delay','time',t.id,'延长与顺延'):'')+I('run',t.running?'pause':'play',t.id,t.running?'暂停并留下下一步':'开始行动','soft icon'):''}</div>`}
function habitRow(h,d,edit=false){
let n=rank(h,d),st=streak(h);
return `<div class="line">${tile(/阅读|读书/.test(h.name)?'book':/写|创作/.test(h.name)?'pen':'leaf',s.habits.indexOf(h)%4)}<div class="grow">${B('habit',esc(h.name),'text',h.id)}<p>${esc(n?ranks[n]+' · '+h.log[d].n+h.unit:h.anchor||h.first)} </p><small>${!n&&st.back?'下次先做保底 · ':''}连续 ${st.count} 次 · 累计 ${marks(h,'',today()).length} 天</small>${edit?dots(h,add(today(),-9)):''}</div>${edit?B('log','记录','soft',h.id):B('log',n>=2?ic('ok',16):n?'·':'','check '+(n>=2?'done':''),h.id,'记录 '+h.name)}</div>`}
function monthView(){
let first=day.slice(0,7)+'-01',start=add(first,-((dt(first).getDay()+6)%7));
modal(day.slice(0,4)+' 年 '+Number(day.slice(5,7))+' 月','<div class="between">'+I('backMonth','left','','上月')+B('day','回到今天','soft',today())+I('forwardMonth','right','','下月')+'</div><div class="week">'+Array.from('一二三四五六日',n=>'<center>'+n+'</center>').join('')+range(42).map(i=>{let d=add(start,i),n=tasks(d).length,done=tasks(d).filter(t=>t.done).length+s.habits.filter(h=>hit(h,d)).length;return B('day','<strong>'+Number(d.slice(8))+'</strong>'+(done?'✓ '+done:n?'· '+n:'　'),d===day?'on':d.slice(0,7)===day.slice(0,7)?'':'outside',d)}).join('')+'</div><p>✓ 表示完成数，圆点表示当天有待办。</p>')}
function home(){
let ts=tasks(day).sort((a,b)=>Number(a.done)-Number(b.done)||(a.time||'z').localeCompare(b.time||'z')),hs=s.habits.filter(h=>planned(h,day)||h.log[day]),c=active(today()),running=s.tasks.find(x=>x.running),rest=s.tasks.filter(t=>!t.done&&t.date<today());
let left=card('行动清单<span class="num">'+ts.filter(t=>t.done).length+' / '+ts.length+'</span>',week()+`<form id="quick" class="row quick">${ic('plus')}<input aria-label="快速添加" required placeholder="临时有事？写下要做的事…" maxlength="160"><button title="加入清单">添加</button></form>`+join(ts.map(taskRow))+(!ts.length?'<p>还没有安排，先选一件想推进的事。</p><div class="actions topspace">'+['写一句正文','拆解一条视频','整理桌面'].map(n=>B('quick','＋ '+n,'outline small',n)).join('')+'</div>':'')+(rest.length?'<details><summary>之前未完成 · '+rest.length+'</summary>'+join(rest.map(taskRow))+'</details>':''),'<div class="row">'+I('prev','left','','上一周')+B('month',ic('cal',15)+md(day),'flat small')+I('next','right','','下一周')+'</div>');
let right=card('习惯打卡<span class="num">'+hs.filter(h=>hit(h,day)).length+' / '+hs.length+'</span>',hs.length?join(hs.map(h=>habitRow(h,day))):s.habits.length?'<p>这天没有安排习惯。</p>'+B('go','管理习惯','soft topspace',2):'<p>从一个容易做到的小习惯开始。</p>'+join(['阅读一页书','写作一句话','散步五分钟'].map((n,i)=>'<div class="line">'+tile(['book','pen','leaf'][i],i)+'<div class="grow">'+n+'</div>'+I('template','plus',i,'添加'+n,'square')+'</div>')),B('newHabit',ic('plus',16)+'新习惯','soft'));
return hero(c)+(running?'<div class="light topspace between"><div><small>正在进行 · '+clock(new Date(running.running))+' 开始</small><h3>'+esc(running.name)+'</h3><p>'+esc(running.resume||running.first)+'</p></div>'+B('run','暂停','outline',running.id)+'</div>':'')+'<div class="grid">'+group(left+card('本周行动',stats([['完成任务',s.tasks.filter(t=>t.done&&t.finished>=add(today(),-((dt(today()).getDay()+6)%7))&&t.finished<=today()).length],['习惯达标',sum(s.habits.map(h=>marks(h,add(today(),-((dt(today()).getDay()+6)%7)),today()).length))],['进行中目标',s.goals.filter(g=>!g.done&&g.kind==='目标').length]]),B('go','回顾','soft',6)))+group(right+card('我的身份',s.ids.length?join(s.ids.filter(x=>!x.archive).map(x=>'<p>'+esc(x.name)+'</p>')):'<p>我想成为一个怎样的人？</p>',I('identity','plus','','添加身份','soft icon')))+'</div>'}
const blank=['','不关联'],targetOpts=()=>[blank,...pairs('goals')],identityOpts=()=>[blank,...pairs('ids')];
function project(id){
let g=by('goals',id)||{id:uid(),created:today()};
modal(id?'编辑想法或目标':'创建想法、目标或项目',F('名称','name',g.name,'text','required')+two(S('类型','kind',['想法','目标','项目'],g.kind),S('生活领域','area',['工作','副业','生活','健康','学习','财富','兴趣','人际关系'],g.area))+S('理想身份','identity',identityOpts(),g.identity)+S('上级目标','parent',targetOpts().filter(([v])=>v!==id),g.parent)+T('怎样算完成？','criteria',g.criteria,2)+F('截止日期（可选）','due',g.due,'date')+C('已完成','done','yes',g.done),d=>{check(d.name.trim(),'请填写名称');put('goals',{...g,...d,done:!!d.done});save()})}
function projects(){return group(['目标','项目','想法'].map(k=>card(k,join(s.goals.filter(g=>g.kind===k).map(g=>{let a=s.tasks.filter(t=>t.goal===g.id);return '<div class="line"><div class="grow">'+pill(g.area||'个人')+' '+B('project',esc(g.name),'text '+(g.done?'strike':''),g.id)+'<p>'+esc([by('goals',g.parent)?.name,g.criteria,g.due].filter(Boolean).join(' · '))+'</p></div>'+B('newTask','＋ 行动','soft',g.id)+'</div>'+join(a.map(taskRow))}))||'<p>暂无'+k+'</p>')).join(''))}
function stop(t){if(t.running){t.segments.push([t.running,Date.now()]);t.running=null}}
function finish(t){
let before=!!t.done;stop(t);t.done=!before;t.finished=before?'':t.real||today();t.at=before?0:Date.now();
if(t.habit){let h=by('habits',t.habit);if(!before&&h.since>t.finished)h.since=t.finished;if(!before&&!h.log[t.finished])h.log[t.finished]={level:2,n:+h.low,from:t.id};else if(before)for(let d in h.log)if(h.log[d].from===t.id)delete h.log[d]}
save(before?'已撤销':'✓ 完成了「'+t.name+'」')}
function run(t){if(t.running)return modal('先停在这里',T('回来时，从哪一步继续？（可留空）','resume',t.resume,2),d=>{stop(t);t.resume=d.resume;save('进度已保留')},'暂停行动');
let other=s.tasks.find(x=>x.running);if(other&&!confirm('暂停「'+other.name+'」并开始当前行动？'))return;if(other)stop(other);t.running=Date.now();save(t.resume||t.first||'开始计时')}
function addTask(name,d=day){s.tasks.push({id:uid(),name,date:d,original:{date:d},segments:[],created:today()});save('已加入 '+md(d))}
function task(id,goal){
let t=by('tasks',id)||{id:uid(),date:day,segments:[],created:today(),goal};
let history=t.segments.map(([a,b])=>date(new Date(a))+' '+clock(new Date(a))+'–'+clock(new Date(b))).join(' / ');
modal(id?'行动详情':'新建行动',F('做什么？','name',t.name,'text','required maxlength="160"')+two(F('计划日期','date',t.date,'date','required'),S('时间约束','fixed',[[0,'弹性安排'],[1,'固定事件']],+!!t.fixed))+two(F('计划开始','time',t.time,'time'),F('计划结束','end',t.end,'time'))+F('最容易开始的第一步','first',t.first)+S('关联目标或项目','goal',targetOpts(),t.goal)+S('完成时同步记录该习惯的保底量','habit',[blank,...pairs('habits')],t.habit)+
`<details><summary>实际时间、进度与历史</summary><div class="stack">${F('实际日期（补录）','real',t.real,'date','max="'+today()+'"')}${two(F('实际开始','from',t.from,'time'),F('实际结束','to',t.to,'time'))}${T('下一步','resume',t.resume,2)}<p>原计划　${esc([t.original?.date,t.original?.time,t.original?.end].join(' '))}</p><p>计时记录　${history||'暂无'}</p></div></details>`+C('已完成','done',1,t.done)+(id?B('removeTask','删除这项行动','warn',id):''),d=>{
check(d.name.trim(),'请填写行动');check((!d.end||d.time&&d.end>d.time)&&(!+d.fixed||d.time),'请检查计划时段，固定事件需要开始时间');check(!d.from&&!d.to||d.from&&d.to>d.from&&d.real,'补录需输入实际日期和有效的起止时间');
let done=!!d.done;delete d.done;put('tasks',Object.assign(t,d,{fixed:!!+d.fixed,original:t.original||{date:d.date,time:d.time,end:d.end}}));if(done!==!!t.done)finish(t);else save()
})}
function delay(t){
modal('延长行动',F('延长多少分钟？','m',30,'number','min="1" max="600" required')+'<p>仅移动与新时段冲突的弹性事项，保留固定事件。</p>',d=>{
let cursor=min(t.end)+ +d.m,changes=[[t,min(t.time),cursor]],a=tasks(t.date).filter(x=>x!==t&&!x.done&&x.time).sort((a,b)=>a.time.localeCompare(b.time)),fixed=a.filter(x=>x.fixed),end=x=>x.end?min(x.end):min(x.time)+30;
check(!fixed.some(x=>min(x.time)<cursor&&end(x)>min(t.end)),'延长后会撞上固定事件，请缩短延时或手动改期。');
for(let x of a.filter(x=>!x.fixed&&end(x)>min(t.end))){if(min(x.time)>=cursor)continue;let len=end(x)-min(x.time);for(let f of fixed)if(min(f.time)<cursor+len&&end(f)>cursor)cursor=end(f);changes.push([x,cursor,cursor+len]);cursor+=len}
check(cursor<1440,'当日剩余时间不足，请先手动调整日期。');
modal('确认调整方案',changes.map(([x,b,e])=>'<div class="light">'+esc(x.name)+'<p>'+x.time+' – '+(x.end||'未定')+'　调整为　'+hm(b)+' – '+hm(e)+'</p></div>').join(''),()=>{for(let [x,b,e] of changes){x.time=hm(b);x.end=hm(e)}save('安排已更新')},'确认调整')
},'预览调整')}
const seeds=['我想成为一个持续创作的人','我想成为一个终身学习的人','我想成为一个身体健康的人','我想成为一个自律且有秩序的人','我想成为一个善于管理财富的人','我想成为一个热爱生活的人','我想成为一个重视亲密关系的人','我想成为一个情绪稳定的人'];
function identity(id){
let x=by('ids',id)||{id:uid(),created:today()};
modal('我想成为怎样的人？','<div class="bar">'+seeds.map((n,i)=>B('seed',n.slice(6),'outline',i)).join('')+'</div>'+F('自由填写理想身份','name',x.name||'我想成为一个','text','required')+T('个人情况与限制（可选，生成提示词时会包含）','context',x.context,2)+C('归档这个身份','archive',1,x.archive),d=>{check(d.name.trim()&&d.name.trim()!=='我想成为一个','请写下理想身份');put('ids',{...x,...d,archive:!!d.archive,history:[...x.history||[],...(x.name&&x.name!==d.name?[{date:today(),name:x.name}]:[])]});save();if(!d.archive)ai(x.id)},'保存并生成提示词')}
function ai(id){let x=by('ids',id);let prompt=`我的理想身份是「${x.name}」。个人情况与限制：${x.context||'未提供，请注明假设'}。
请基于《原子习惯》的身份认同、习惯叠加、执行意图、两分钟法则、环境设计及行为改变四大定律，帮我探索 5–8 种行为方向，包括常被忽略的做法。解释每个方向的理由，区分准备和实际产出，避免刻板印象。分析可能的阻碍和替代方式。
用表格列出每项的具体行为、建议频率、触发锚点、两分钟启动动作、保底与正常标准、计量单位、环境准备、即时反馈和中断恢复策略。区分原书方法与推测。
最后给出一个 10 天计划，只推荐 1 个目标和 1–3 个重点习惯，说明理由并给出今天就能开始的第一步和第 10 天的回顾问题。请用可直接复制的清单结尾，每行一个具体行为，不要序号。`;
modal('探索身份对应的行为',T('复制到你常用的 AI，可先修改内容','prompt',prompt,8)+B('copy','复制提示词','soft')+T('粘贴你选中的建议，每行一条，加入待培养','suggest','',3),d=>{for(let name of d.suggest.split('\n').map(x=>x.trim()).filter(Boolean))s.habits.push({...baseHabit(name),identity:id});save('已保存')},'保存选中的建议')}
function identities(){return group(join(s.ids.map(x=>card(esc(x.name)+(x.archive?' · 已归档':''),'<p>'+esc(x.context)+'</p><p>关联习惯　'+esc(s.habits.filter(h=>h.identity===x.id).map(h=>h.name).join('、')||'暂无')+'</p>'+join((x.history||[]).map(a=>'<small>'+a.date+' 前 · '+esc(a.name)+'</small>'))+'<div class="actions topspace">'+B('ai','AI 行为探索','soft',x.id)+B('newHabit','＋ 关联习惯','outline',x.id)+'</div>',I('identity','pen',x.id,'编辑身份'))))||card('从一个身份开始','<p>比如，成为一个即使没有灵感也会坐下来写作的人。</p>'+B('identity','选择或填写身份','primary topspace')))}
const allWeek=range(7).map(String),baseHabit=(name='')=>({id:uid(),name,types:[0],unit:'次',first:'',low:1,normal:2,high:3,week:allWeek,log:{},state:'待培养',since:today()});
let draft;
function choose(h=baseHabit()){
draft=h;modal('你希望改变什么？','<p>选择一到两项，接下来会按你的选择安排问题。</p><div class="two">'+types.map((n,i)=>C(n,'k',i,h.types.includes(i),'choice')).join('')+'</div>',(_,data)=>{let a=data.getAll('k').map(Number);check(a.length&&a.length<=2,'请选择 1–2 项');habit({...h,types:a})},'下一步');
dlg.onchange=e=>{if(e.target.name==='k'&&dlg.querySelectorAll(':checked').length>2){e.target.checked=false;$('#err').textContent='最多选择两种改变'}}}
function habit(h){draft=h;
let has=i=>h.types.includes(i), contextual=(has(1)||has(2)?F('已有行为及诱因','old',h.old)+F(has(1)?'它满足了什么需求？怎样减少诱因？':'希望保留哪些部分？','need',h.need):'')+(has(1)?F('替代行为 / 减少目标','replace',h.replace):'')+(has(2)?F('具体要改变哪一部分？','change',h.change):'')+(has(3)?T('依次写下行为，每行一步，可用 * 标注可选步骤','chain',h.chain):'');
modal('设置习惯','<div class="actions">'+h.types.map(i=>pill(types[i])).join('')+B('chooseAgain','更改方向','small')+'</div>'+F(has(1)?'要坚持的具体行动（如睡前把手机放到客厅）':'习惯名称','name',h.name,'text','required')+contextual+S('关联身份','identity',identityOpts(),h.identity)+F('触发锚点 · 在什么行为之后？','anchor',h.anchor,'text','list="anchors" placeholder="比如晚饭后"')+'<datalist id="anchors">'+anchors().map(x=>'<option value="'+esc(x.name)+'后">').join('')+'</datalist>'+F('两分钟内的第一步','first',h.first)+two(F('计量单位','unit',h.unit,'text','required'),S('日常状态 · 重点培养在十日计划中选', 'state',states,h.state))+'<div class="three">'+['low','normal','high'].map((k,i)=>F(['保底','正常','超额'][i],k,h[k],'number','min="0.01" step="any" required')).join('')+'</div><div class="actions">'+allWeek.map(i=>C('日一二三四五六'[i],'week',i,h.week.includes(i))).join('')+'</div><details><summary>环境、奖励、恢复与日历</summary>'+group(F('环境准备与吸引力','env',h.env)+F('完成后的奖励','reward',h.reward)+F('错过一次后怎样恢复？','recover',h.recover)+C('将完成记录加入日历','sync',1,h.sync))+'</details>',(d,f)=>{let week=f.getAll('week');check(d.name.trim()&&week.length,'请填写名称并选择至少一天');check(+d.low<=+d.normal&&+d.normal<+d.high,'保底不能超过正常，超额需高于正常');put('habits',{...h,...d,week,sync:!!d.sync});save(h.state==='待培养'&&d.state==='待培养'?'已加入待培养，可在十日计划里选用':'习惯已保存')})}
function log(h){
let d=day>today()||day<h.since?today():day,l=h.log[d],past=hit(h,add(d,-1));
modal('记录 · '+h.name,'<div class="light"><b>'+esc(h.first||h.name)+'</b><p>'+esc([h.anchor,h.env,h.reward].filter(Boolean).join(' · '))+'</p>'+(!past?'<p>'+esc(h.recover||'今天先完成保底，用最小的一步恢复。')+'</p>':'')+'</div>'+join((h.chain||'').split('\n').filter(Boolean).map((a,i)=>C(a,'chainStep',i,l?.steps?.includes(String(i)))))+F('真实发生日期','date',d,'date','required min="'+h.since+'" max="'+today()+'"')+F('当天总量（'+esc(h.unit)+'） · 0 表示仅启动','n',l?.n??h.low,'number','min="0" required step="any"')+'<div class="actions">'+['0',h.low,h.normal,h.high].map((v,i)=>B('amount',ranks[i+1]+' '+v,'soft small',v)).join('')+'</div>'+(h.types.includes(1)?S('原有行为是否达到减少目标？','reduced',['未观察','达标','未达标'],l?.reduced):'')+B('erase','撤销所选日期的记录','warn',h.id),(x,f)=>{h.log[x.date]={n:+x.n,level:level(h,+x.n),steps:f.getAll('chainStep'),reduced:x.reduced};save(ranks[level(h,+x.n)]+' · '+x.n+h.unit)},'确认记录');
dlg.querySelector('[name=date]').onchange=e=>{let v=h.log[e.target.value];dlg.querySelector('[name=n]').value=v?.n??h.low;dlg.querySelectorAll('[name=chainStep]').forEach(c=>c.checked=v?.steps?.includes(c.value));if(dlg.querySelector('[name=reduced]'))dlg.querySelector('[name=reduced]').value=v?.reduced||'未观察'}}
function habits(){
let choices=['全部','重点培养',...states],list=s.habits.filter(h=>filter==='全部'||filter===(focus(today()).includes(h.id)?'重点培养':h.state));
return group('<div class="bar">'+choices.map(n=>B('filter',n,filter===n?'selected':'',n)).join('')+'</div>'+card('我的习惯',join(list.map(h=>habitRow(h,today(),true)+'<div class="actions">'+pill(focus(today()).includes(h.id)?'重点培养':h.state)+pill('保底 '+h.low+h.unit)+'<small>'+esc(h.types.map(i=>types[i]).join(' · '))+'</small></div>'))||'<p>这里还没有习惯。可以先收集想法，再选入十日计划。</p>',B('newHabit','＋ 新习惯','soft'))+card('连续记录','<p>达到保底就计 1 天。错过一次保留连续值，连续错过两次后归零。未结束的今天和非计划日不算错过，累计天数始终只数真实达标日。</p>'))}
function cycle(id){
let c=by('cycles',id),eligible=s.habits.filter(h=>!['暂停','归档'].includes(h.state)||c?.ids.includes(h.id));
modal(c?'调整十日计划':'开启十日计划',F('选择第 1 天，连续 10 天','start',c?.start||today(),'date','required')+(s.goals.some(g=>g.kind==='目标')?S('选择 1 个重点目标，或在下方新建','goal',[['','新建目标'],...s.goals.filter(g=>g.kind==='目标').map(g=>[g.id,g.name])],c?.goal):'')+F('新目标','newgoal','','text','placeholder="例如，写完小说的第一章"')+'<b>重点习惯 · 选择 1–3 个</b>'+eligible.map(h=>C(h.name,'ids',h.id,c?.ids.includes(h.id),'choice')).join('')+T('也可以快速新建，每行一个（默认保底 1 次）','newhabits','',2)+'<p>未选中的新习惯留在待培养。阶段结束后可续选，或转为稳定维持。</p>',(d,f)=>{
let ids=f.getAll('ids'),names=d.newhabits.split('\n').map(x=>x.trim()).filter(Boolean);
check(d.goal||d.newgoal.trim(),'请指定一个目标');check(!d.goal||!d.newgoal.trim(),'已有目标和新目标只能选一个');check(ids.length+names.length>=1&&ids.length+names.length<=3,'重点培养仅允许 1–3 个习惯');check(!s.cycles.some(x=>x.id!==id&&Math.abs(delta(x.start,d.start))<10),'日期与其他周期重叠，请换一天');
let goal=d.goal||uid();if(!d.goal)s.goals.push({id:goal,name:d.newgoal.trim(),kind:'目标',created:today()});
for(let n of names){let h=baseHabit(n);h.since=d.start<today()?d.start:today();s.habits.push(h);ids.push(h.id)}
for(let id of ids){let h=by('habits',id);if(h.since>d.start)h.since=d.start}
put('cycles',{...c,id:id||uid(),ids,goal,start:d.start});page=1;save('十日计划已保存')
},c?'确认调整':'保存计划')}
function report(c){
let dates=range(10).map(i=>add(c.start,i)),elapsed=dates.filter(d=>d<today()), ts=s.tasks.filter(t=>dates.includes(t.date)&&t.goal===c.goal);
return stats([['达标次数',sum(c.ids.map(id=>dates.filter(d=>hit(by('habits',id),d)).length))],['目标行动完成',ts.filter(t=>t.done).length+'/'+ts.length],['已过天数',elapsed.length]])+c.ids.map(id=>{let h=by('habits',id),due=elapsed.filter(d=>h.week.includes(String(dt(d).getDay()))),miss=due.filter(d=>!hit(h,d)),late=miss.filter(d=>tasks(d).some(t=>t.end&&t.end>'19:00')),low=due.filter(d=>rank(h,d)===2).length;
return '<div class="line"><div class="grow"><b>'+esc(h.name)+'</b>'+dots(h,c.start)+'<p class="topspace">累计 '+sum(dates.map(d=>h.log[d]?.n||0))+esc(h.unit)+' · 已结束的计划日中 '+miss.length+' 天未达标</p><p>'+esc(miss.length?late.length>=2?late.length+' 次未达标当天安排了晚间事项。可试试换到午饭后。':miss.length>=2?'多次未达标。建议换一个更稳定的锚点，或降低保底量。':'下次先做保底，避免连续错过两次。':low>=3?'多次仅完成保底，可试着调整正常标准。':'继续观察当前节奏。')+'</p></div>'+B('habit','调整','soft',id)+'</div>'}).join('')+'<p>'+esc(c.note||'')+'</p>'}
function cycles(){return group((s.cycles.length?B('cycle','＋ 新周期','primary'):'')+([...s.cycles].sort((a,b)=>b.start.localeCompare(a.start)).map(c=>card(esc(by('goals',c.goal)?.name),'<div class="between"><p>'+c.start+' 至 '+add(c.start,9)+'</p>'+pill(c.start>today()?'未开始':active(today())===c?'进行中':'已结束')+'</div><div class="period">'+range(10).map(i=>{let d=add(c.start,i);return B('selectDay','D'+(i+1)+'<strong>'+d.slice(5).replace('-','/')+'</strong><small style="color:inherit">'+c.ids.filter(id=>hit(by('habits',id),d)).length+' 达标</small>',d===today()?'on':'',d)}).join('')+'</div>'+report(c)+'<div class="actions topspace">'+B('review','补充感受','outline',c.id)+B('newTask','＋ 目标行动','soft',c.goal)+'</div>',I('cycle','pen',c.id,'调整计划'))).join('')||hero()))}
function evaluate(name,ctx=''){
let rule=s.rules.find(r=>r.name===name&&r.ctx===ctx);if(rule)return [rule.value,'个人情境规则'];
let v=name+' '+ctx;
if(/延误|失控|影响睡眠|无意识|过度|超时|耽误|报复性/.test(v))return ['负面','出现时间失控或目标冲突'];
if(/拆解|学习|阅读|创作|锻炼|健身|写作|整理|散步|训练|复盘|陪伴|推进/.test(v))return ['良性','包含明确的学习、产出、运动或照顾行为'];
return ['中性','日常行为或缺乏足够的情境信息']}
function anchors(){
let m=new Map();
function addOne(name,d,ctx='',manual=null){if(!name)return;let k=JSON.stringify([name,ctx]);if(!m.has(k))m.set(k,{name,ctx,dates:new Set});let x=m.get(k);if(d)x.dates.add(d);if(manual)Object.assign(x,manual)}
s.tasks.filter(t=>t.done).forEach(t=>addOne(t.name,t.finished));s.habits.forEach(h=>marks(h,'',today()).forEach(d=>addOne(h.name,d)));s.calendar.forEach(x=>addOne(x.name,x.date,x.ctx));s.maps.forEach(x=>addOne(x.name,x.date,x.ctx,x));
return [...m.values()].sort((a,b)=>b.dates.size-a.dates.size)}
function mapPage(){return group(card('日常行为锚点','<p>从已完成的行动、习惯及确认过的日历记录中提取，按出现天数排序。选择任意一项修正评价。</p>'+anchors().map((x,i)=>{let [v,reason]=evaluate(x.name,x.ctx);return '<div class="line"><div class="grow">'+B('anchor',esc(x.name),'text',i)+'<p>'+esc([x.ctx,x.time,x.dates.size+' 天',x.note||reason].filter(Boolean).join(' · '))+'</p></div>'+B('anchor',esc(x.value||v),'pill '+((x.value||v)==='负面'?'orange':''),i)+I('stack','plus',i,'叠加新习惯')+'</div>'}).join(''),B('anchor','＋ 补充','soft'))+card('候选日历行为','<p>计划不等于实际发生。可在「数据与日历」导入 .ics 文件，确认后再收录。</p>'+(s.pending||[]).map((x,i)=>'<div class="line"><div class="grow">'+esc(x.date+' '+x.name)+'</div>'+B('accept','确认发生','soft',i)+B('reject','忽略','',i)+'</div>').join('') ))}
function anchor(i){
let a=anchors()[+i]||{},x=a.id?by('maps',a.id):{id:uid(),name:a.name,ctx:a.ctx,date:[...a.dates||[]].sort().at(-1)||today()};
modal('记录与评价行为',F('发生了什么？','name',x.name,'text','required')+F('情境和目的','ctx',x.ctx,'text','placeholder="例如，工作日午休，拆解选题"')+two(F('观察日期','date',x.date,'date','required max="'+today()+'"'),F('大致时间','time',x.time,'time'))+'<p class="light" id="judge"></p>'+S('最终评价','value',[['','沿用自动评价'],...ratings],x.value)+F('调整理由（可选）','note',x.note)+C('同名且情境相同时沿用本次评价','rule',1),d=>{let init=evaluate(d.name,d.ctx);put('maps',{...x,...d,initial:x.initial||init});if(d.rule){s.rules=s.rules.filter(r=>r.name!==d.name||r.ctx!==d.ctx);s.rules.push({name:d.name,ctx:d.ctx,value:d.value||init[0]})}save()});
let update=()=>{$('#judge').textContent='自动评价　'+evaluate(dlg.querySelector('[name=name]').value,dlg.querySelector('[name=ctx]').value).join(' · ')+(x.initial?'　首次评价 '+x.initial[0]:'')};dlg.querySelector('form').oninput=update;update()}
function recap(){
let begin=yr+'-01-01',end=yr+'-12-31',inside=d=>d>=begin&&d<=end,done=s.tasks.filter(t=>t.done&&inside(t.finished)),a=s.habits.map(h=>[h,marks(h,begin,end)]),dates=new Set([...done.map(t=>t.finished),...a.flatMap(x=>x[1])]);
return group('<div class="row">'+I('lastYear','left','','上一年')+'<b>'+yr+' 年</b>'+I('nextYear','right','','下一年')+'</div>'+card('行动足迹',stats([['行动天数',dates.size],['任务完成',done.length],['习惯达标',sum(a.map(x=>x[1].length))]])+'<div class="heat">'+range(delta(begin,end)+1).map(i=>{let d=add(begin,i);return '<i title="'+d+'" class="'+(dates.has(d)?'hit':'')+'"></i>'}).join('')+'</div><small>每格一天，绿色代表有完成记录。</small>')+card('我曾经想做什么',s.goals.filter(g=>inside(g.created)).map(g=>'<p>'+esc(g.kind+' · '+g.name)+'</p>').join('')||'暂无记录')+card('我真正做了什么',done.map(t=>'<p>✓ '+esc(t.finished+'　'+t.name)+'</p>').join('')||'暂无任务完成记录')+card('我坚持了什么',a.map(([h,ds])=>'<div class="line"><div class="grow">'+esc(h.name)+'</div>'+ds.length+' 天 · '+sum(Object.keys(h.log).filter(inside).map(d=>h.log[d].n))+esc(h.unit)+'</div>').join('')||'暂无习惯记录')+card('我改变了什么',s.cycles.filter(c=>inside(c.start)).map(c=>'<p>'+c.start+'　'+esc(c.note||'未填写感受')+'</p>').join('')+a.map(([h,ds])=>'<p>'+esc(h.name)+'　上半年 '+ds.filter(d=>+d.slice(5,7)<=6).length+' 天，下半年 '+ds.filter(d=>+d.slice(5,7)>6).length+' 天</p>').join('')||'暂无回顾')+card('我正在成为怎样的人',s.ids.map(x=>'<p>'+esc(x.name)+' · '+sum(a.filter(([h])=>h.identity===x.id).map(r=>r[1].length))+' 次习惯达标</p>').join('')||'还没有理想身份'))}
function ics(){
let rows=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Shiri//Work//ZH','X-WR-CALNAME:拾日'],stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',clean=v=>v.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/([,;])/g,'\\$1'),moment=(d,t)=>d.replaceAll('-','')+'T'+t.replace(':','')+'00';
function event(id,title,d,b,e,last=d){
if(!d)return;
rows.push('BEGIN:VEVENT','UID:'+id+'@shiri','DTSTAMP:'+stamp,'SUMMARY:'+clean(title));
if(b){rows.push('DTSTART:'+moment(d,b));if(!e||e<=b&&d===last){let m=min(b)+(!e?30:1);e=hm(m%1440);if(m>=1440)last=add(d,1)}rows.push('DTEND:'+moment(last,e))}
else rows.push('DTSTART;VALUE=DATE:'+d.replaceAll('-',''),'DTEND;VALUE=DATE:'+add(d,1).replaceAll('-',''));rows.push('END:VEVENT')}
for(let t of s.tasks){
let name=(t.done?'✓ ':'')+t.name;
if(t.from&&t.real)event(t.id,name,t.real,t.from,t.to);
else if(t.done&&t.segments.length)t.segments.forEach(([from,to],i)=>{let a=new Date(from),b=new Date(to);event(t.id+(i?'-'+i:''),name,date(a),clock(a),clock(b),date(b))});
else event(t.id,name,t.done?t.finished:t.date,t.done&&t.finished!==t.date?'':t.time,t.end)}
for(let h of s.habits.filter(h=>h.sync))for(let d of marks(h,'',today()))if(!h.log[d].from)event(h.id+d,'✓ '+h.name,d);
return [...rows,'END:VCALENDAR',''].join('\r\n')}
function download(name,data,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function syncFeed(){try{let r=await fetch('/sync',{method:'POST',headers:{'Content-Type':'application/json','X-Shiri':mac},body:JSON.stringify({ics:ics(),state:s})});if(!r.ok)throw Error()}catch{toast('未更新日历，请检查本地服务')}}
function settings(){
return group(card('本机数据','<p>保存在当前浏览器中，请定期备份。网页版和本地版通过 JSON 手动迁移。</p><div class="actions topspace">'+B('backup','导出 JSON 备份','primary')+B('import','恢复备份','outline')+B('sample',demo?'退出示例':'体验示例数据','soft')+'</div>')+card('Apple 日历','<p>优先显示手动补录或计时的实际时段。仅勾选时沿用当天的计划时段，跨天完成则显示为全天。带 ✓ 表示已完成。</p><div class="actions topspace">'+B('ics','导出日历 .ics','primary')+B('importICS','导入历史日历','outline')+'</div><p class="topspace">导入支持单次事件的标题与日期，需在行为地图确认后才会用于分析。重复规则不会展开。</p>')+card('Mac 本地订阅',mac?'<p>仅限本机。启用后将行动数据备份到本机服务，同时更新只读日历。请保持启动窗口开启，刷新时间由 Apple 日历决定。</p><div class="actions topspace">'+B('feed',localStorage.shiriFeed==='on'?'停止订阅更新':'开启订阅更新','soft')+(localStorage.shiriFeed==='on'?B('subscribe','复制订阅地址','primary'):'')+B('recover','从本地服务恢复数据','outline')+'</div>':'<p>本功能仅在随附的 Mac 本地版中启用。网页导出的 .ics 是当前快照，不会自动更新。</p>'))}
function restore(data){
check(data.v===1&&Object.keys(empty()).slice(1).every(k=>Array.isArray(data[k])),'这不是拾日备份');
check(data.habits.every(h=>h.log&&Array.isArray(h.week)&&Array.isArray(h.types)&&/^\d{4}-\d\d-\d\d$/.test(h.since))&&data.cycles.every(c=>c.ids.every(id=>data.habits.some(h=>h.id===id))),'记录不完整');
if(confirm('确定用这份拾日备份替换当前数据？请先导出原记录。')){s=data;page=0;save('恢复完成')}}
function upload(isCal){
let file=document.createElement('input');file.type='file';file.accept=isCal?'.ics':'.json';file.onchange=async()=>{try{let v=await file.files[0].text();if(!isCal)return restore(JSON.parse(v));
let events=v.replace(/\r?\n[ \t]/g,'').split('BEGIN:VEVENT').slice(1).map(z=>{let name=z.match(/^SUMMARY[^:\r\n]*:(.+)/m)?.[1]?.trim().replace(/^✓ /,''),d=z.match(/^DTSTART[^:\r\n]*:(\d{4})(\d\d)(\d\d)/m);return d&&name?{name,date:d.slice(1).join('-'),ctx:'日历'}:null}).filter(x=>x&&x.date<=today());
s.pending=events;page=4;save('找到 '+events.length+' 个历史事件，请确认')}catch(e){toast(e.message)}};file.click()}
function sample(){demo=!demo;if(!demo){s=JSON.parse(localStorage.getItem(key)||'null')||empty();go(0);return}
s=empty();let g={name:'写完小说的第一章',id:uid(),kind:'目标',created:today(),area:'副业'};s.goals.push(g);
let x={id:uid(),name:'我想成为一个持续创作的人'};s.ids.push(x);
['阅读一页书','写作一句话','晚饭后散步'].forEach((name,i)=>{let h=baseHabit(name);h.since=add(today(),-4);h.anchor=['洗漱后','打开文档后','收好碗筷后'][i];h.identity=i===1?x.id:'';h.unit=['页','句','分钟'][i];for(let j=i?1:0;j<=4;j++)h.log[add(today(),-j)]={n:2,level:3};s.habits.push(h)});
s.cycles.push({id:uid(),start:add(today(),-4),goal:g.id,ids:s.habits.map(h=>h.id)});
['整理本周拍摄素材','修改产品短视频脚本','写出第一章的开场','列出三个选题'].forEach((name,i)=>s.tasks.push({id:uid(),name,goal:i===2?g.id:'',date:today(),done:!i,finished:!i?today():'',time:['09:00','11:00','16:00',''][i],end:['10:00','12:00','17:00',''][i],segments:[]}));go(0)}
function render(){
$('#side').innerHTML='<div class="brand"><svg width="38" height="38" viewBox="0 0 40 40"><rect width="40" height="40" rx="13" fill="#195944"/><circle cx="20" cy="17" r="8" fill="#ffb55e"/><path d="M6 26Q15 19 22 24T34 23M9 31Q17 25 22 29T31 29" fill="none" stroke="#fff5d9" stroke-width="2.4" stroke-linecap="round"/></svg><div>拾日<small>SHIRI</small></div></div>'+pages.map((n,i)=>(i===3?'<div class="caption">探索与成长</div>':i===7?'<div class="spacer"></div>':'')+B('go',ic(nav[i])+'<span class="desktop">'+n+'</span><span class="mobile">'+['今日','十日','习惯','目标','地图','身份','回顾','设置'][i]+'</span>',page===i?'on':'',i)).join('')+'<div class="row profile"><div class="avatar">拾</div><div><b>拾日</b><p class="small">个人工作台</p></div></div>';
let head=[['task','新建行动'],[],['newHabit','新习惯'],['project','新建'],['anchor','补充行为'],['identity','新身份'],[],[]][page];
$('main').innerHTML='<div class="wrap">'+(demo?'<div class="between light"><b>示例体验 · 不会写入个人数据</b>'+B('sample','退出示例','outline')+'</div>':'')+'<header><div><h1>'+(page===0&&day!==today()?md(day)+'的行动':pages[page])+'</h1><p>'+(page===0?day.slice(0,4)+'年'+md(day)+'　星期'+wk(day):['','一个目标，专注十天','从最小行动到稳定习惯','收藏想法，明确下一步','观察日常，发现稳定的触发点','用真实行动积累身份认同','回看每一步改变','备份、迁移与日历同步'][page])+'</p></div><div class="actions">'+(page===0&&!demo&&!s.tasks.length&&!s.habits.length?B('sample','体验示例','outline'):'')+(head.length?B(head[0],ic('plus',18)+head[1],'primary'):'')+'</div></header>'+[home,cycles,habits,projects,mapPage,identities,recap,settings][page]()+'</div>';
if($('#quick'))$('#quick').onsubmit=e=>{e.preventDefault();let n=e.target.querySelector('input').value.trim();if(n)addTask(n)}}
async function copy(t){try{await navigator.clipboard.writeText(t);if(dlg.open)$('#err').textContent='已复制';else toast('已复制')}catch{prompt('请手动复制',t)}}
document.addEventListener('click',async e=>{
let el=e.target.closest('[data-a]');if(!el)return;let {a,id}=el.dataset,t=by('tasks',id),h=by('habits',id);
try{switch(a){
case 'go':go(id);break;case 'close':dlg.close();break;
case 'month':monthView();break;
case 'backMonth':case 'forwardMonth':{let a=dt(day.slice(0,7)+'-01');a.setMonth(a.getMonth()+(el.dataset.a==='backMonth'?-1:1));day=date(a);render();monthView();break}
case 'day':case 'next':case 'prev':dlg.close();day=id||add(day,a==='next'?7:-7);render();break;
case 'selectDay':page=0;day=id;render();break;
case 'quick':addTask(id);break;case 'task':task(id);break;case 'newTask':task('',id);break;
case 'finish':finish(t);break;case 'run':run(t);break;case 'delay':delay(t);break;case 'removeTask':if(confirm('删除这项行动及计时记录？')){for(let h of s.habits)for(let l of Object.values(h.log))if(l.from===t.id)delete l.from;s.tasks=s.tasks.filter(x=>x!==t);save()}break;
case 'cycle':cycle(id);break;case 'review':{let c=by('cycles',id);modal('十日回顾',report(c)+T('有什么变化？下一期想保留什么？','note',c.note),d=>{c.note=d.note;save()});break}
case 'project':project(id);break;case 'newHabit':choose({...baseHabit(),types:[],identity:id});break;
case 'chooseAgain':{let f=new FormData(dlg.querySelector('form'));choose({...draft,...Object.fromEntries(f),week:f.getAll('week')});break}
case 'template':{let [n,unit,low,normal,high,anchor]=[['阅读一页书','页',1,20,40,'洗漱后'],['写作一句话','字',1,500,1000,'打开电脑后'],['散步五分钟','分钟',5,15,30,'晚饭后']][+id];draft={...baseHabit(n),unit,low,normal,high,anchor,first:n,state:'稳定维持'};habit(draft);break}
case 'habit':draft=h;habit(h);break;case 'filter':filter=id;render();break;case 'log':log(h);break;
case 'amount':dlg.querySelector('[name=n]').value=id;break;case 'erase':delete h.log[dlg.querySelector('[name=date]').value];save();break;
case 'identity':identity(id);break;case 'ai':ai(id);break;case 'copy':copy(dlg.querySelector('[name=prompt]').value);break;case 'seed':dlg.querySelector('[name=name]').value=seeds[id];break;
case 'anchor':anchor(id===''?NaN:id);break;case 'stack':choose({...baseHabit(),anchor:anchors()[+id].name+'后'});break;
case 'accept':case 'reject':{let x=s.pending.splice(+id,1)[0];if(a==='accept')s.calendar.push(x);save();break}
case 'lastYear':case 'nextYear':yr+=a==='lastYear'?-1:1;render();break;case 'sample':sample();break;
case 'backup':download('拾日-'+today()+'.json',JSON.stringify(s),'application/json');break;
case 'ics':download('拾日-'+today()+'.ics',ics(),'text/calendar;charset=utf-8');break;
case 'import':case 'importICS':if(!demo)upload(a==='importICS');else toast('请先退出示例');break;
case 'feed':if(demo)break;localStorage.shiriFeed=localStorage.shiriFeed==='on'?'off':'on';if(localStorage.shiriFeed==='on')await syncFeed();render();break;
case 'subscribe':copy(location.origin+'/calendar/'+mac+'.ics');break;
case 'recover':if(!demo)restore(await (await fetch('/data',{headers:{'X-Shiri':mac}})).json());break;
}}catch(err){if(dlg.open)$('#err').textContent=err.message;else toast(err.message)}});
render();
if(location.hostname==='127.0.0.1'&&location.port==='19836')fetch('/key').then(x=>x.json()).then(x=>{mac=x.key;if(page===7)render()}).catch(()=>{});
let last=today();setInterval(()=>{if(today()!==last&&!dlg.open){if(day===last)day=today();last=today();render()}},30000);
window.addEventListener('storage',e=>{if(!demo&&e.key===key&&e.newValue){s=JSON.parse(e.newValue);render()}})
