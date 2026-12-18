const fs=require("fs"),assert=require("assert/strict"),vm=require('vm');
const elems={},stub=()=>({style:{},showModal(){this.open=true},close(){this.open=false},querySelector(q){return elems[q]??=stub()},querySelectorAll(){return[]},addEventListener(){}});
const sandbox={document:stub(),window:{...stub(),scrollTo(){}},localStorage:{getItem(){return null},setItem(){}},location:{},setInterval(){},setTimeout(){},clearTimeout(){},crypto,console,assert,FormData:class{constructor(o){this.o=o}* [Symbol.iterator](){yield*Object.entries(this.o)} getAll(k){return this.o[k]||[]}}};
vm.runInNewContext(fs.readFileSync('dist/app.js','utf8')+'\n'+`
function submit(o){$('#err').textContent='';dlg.querySelector('form').onsubmit({preventDefault(){},target:o});return $('#err').textContent}
for(let i=0;i<8;i++){go(i);assert(!$('main').innerHTML.includes('undefined'))}
sample();
for(let i=0;i<8;i++){go(i);assert(!$('main').innerHTML.includes('undefined'))}
let h=s.habits[0];
assert.equal(streak(h).count,5);delete h.log[today()];delete h.log[add(today(),-1)];assert.equal(streak(h).count,3);
delete h.log[add(today(),-2)];assert.equal(streak(h).count,0);assert.equal(marks(h,'',today()).length,2);
log(h);assert.equal(submit({n:'1',date:today()}),'');assert.equal(streak(h).count,1);
assert.equal(marks(h,'',today()).length,3);assert.equal(h.log[today()].level,2);
assert.deepEqual([0,1,2,3].map(x=>level(h,x)),[1,2,3,4]);
for(let i=1;i<16;i++){let a=range(4).filter(j=>i&(1<<j));if(a.length<=2)habit({...h,types:a})}
identity();ai(s.ids[0].id);project();anchor(0);anchor(NaN);cycle();task();task(s.tasks[0].id);choose();
assert(ics().includes('✓ 整理'));assert.equal(evaluate('刷抖音','工作拆解')[0],'良性');assert.equal(evaluate('阅读导致延误')[0],'负面');
let a=s.tasks[1],b=s.tasks[2];b.time='12:00';b.end='13:00';delay(a);assert.equal(submit({m:'30'}),'');assert.equal(b.time,'12:00');submit({});assert.equal(b.time,'12:30');assert.equal(b.end,'13:30');
finish(a);assert(ics().includes('✓ 修改'));finish(a);assert(!ics().includes('✓ 修改'));
sample();cycle();let plan={newgoal:'test',start:today(),ids:[],newhabits:'one\\ntwo\\nthree\\nfour'};assert(submit(plan).includes('1–3'));assert.equal(s.cycles.length,0);assert.equal(submit({...plan,newhabits:'a'}),'');assert.equal(active(today()).ids.length,1);assert(!active(add(today(),10)));
cycle();assert(submit({...plan,newhabits:'a'}).includes('重叠'));
console.log("8 views empty & sample, 10 habit paths, 4 levels, gap recovery, cycle limits, reschedule, ICS and evaluation OK");
`,sandbox)
