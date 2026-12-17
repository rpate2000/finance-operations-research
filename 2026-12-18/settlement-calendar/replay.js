(function(root){
const names=['Wait for FX','Pre-position local cash','Bridge approved credit'];
const statuses=(day,m,amount,policy,mask)=>{
 const secured=day>=m.value, fx=day>=m.joint, reserve=!!(m.gapDays&&policy===1&&day<m.value), borrowed=!!(m.gapDays&&policy===2&&secured&&!fx);
 const deficit=secured&&!fx&&policy===0?amount:0;
 const point=day===0?'Trade entered':day===m.value?'Security value date':day===m.joint?'Joint FX value date':'Calendar checkpoint';
 let next=!secured?(reserve?'Local cash reserved ahead of settlement.':'Compare both dates before releasing the trade.'):deficit?'Cash is missing at the security value date. Route for Treasury coverage; this replay does not assume settlement succeeded.':borrowed?'Bridge funds the modeled cash need until joint FX is available.':!fx?'Pre-positioned cash covers the modeled settlement need.':(m.gapDays&&policy===2?'FX is available. Repay the modeled bridge.':m.gapDays&&policy===0?'FX is now available; the earlier funding gap is not erased.':'FX is available; no pre-FX cash gap remains.');
 return {secured,fx,reserve,borrowed,deficit,point,next,cad:!!(mask&1),usd:!!(mask&2),cost:policy===1?m.prefundCost:policy===2?m.bridgeCost:null};
};
if(typeof module==='object'){module.exports={statuses};return}
const el=id=>document.getElementById(id), box=el('funding-replay');
if(!box)return;
const reduce=root.matchMedia('(prefers-reduced-motion: reduce)'), dayBtns=[...box.querySelectorAll('[data-replay-day]')], lanes=[...box.querySelectorAll('[data-lane]')];
let day=0, policy=0, timer=null, scope;const currency=(n,v)=>new Intl.NumberFormat('en',{style:'currency',currency:v==='CA'?'CAD':'USD',currencyDisplay:'code',maximumFractionDigits:2}).format(n);
function draw(){
 if(!scope)return;
 const {m,amount,v,days}=scope,x=statuses(day,m,amount,policy,day===0?3:days[day-1]);
 box.style.setProperty('--replay-progress',(day/2*87.5)+'%');
 dayBtns.forEach((b,n)=>{if(day===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 el('replay-back').disabled=day===0;el('replay-next').disabled=day===2;
 el('replay-stage').textContent='D'+day+' · '+x.point;el('replay-next-action').textContent=x.next;
 el('replay-markets').textContent='CAD '+(x.cad?'open':'closed')+' / USD '+(x.usd?'open':'closed');
 el('replay-deficit').textContent=currency(x.deficit,v);
 el('replay-cost').textContent=x.cost===null?(m.gapDays?'Not estimated':'No modeled gap'):currency(x.cost,v);
 const sr=x.secured?(x.deficit?'Due · funding missing':'Due date reached'):'Due on D'+m.value;
 const fx=x.fx?'Available':'Not available until D'+m.joint;
 const cash=x.deficit?'Uncovered ':x.reserve?'Reserved ':x.borrowed?'Bridge outstanding ':null;
 const cashState=cash?cash+currency(x.deficit||amount,v):x.secured?'No active shortfall':'Not due yet';
 const states=[[sr,x.secured?(x.deficit?'warn':'done'):'wait'],[fx,x.fx?'done':'wait'],[cashState,x.deficit?'warn':cash?'done':'wait']];
 lanes.forEach((node,i)=>{node.dataset.signal=states[i][1];node.lastElementChild.textContent=states[i][0]});
}
function pause(){if(timer!==null)root.clearInterval(timer);timer=null;el('replay-play').textContent='Play replay';el('replay-play').setAttribute('aria-pressed','false');}
function seek(next){pause();day=next;draw();}
el('replay-play').addEventListener('click',()=>{if(timer!==null){pause();return}if(reduce.matches){day=(day+1)%3;draw();return}day=0;draw();el('replay-play').textContent='Pause replay';el('replay-play').setAttribute('aria-pressed','true');timer=root.setInterval(()=>{day+=1;draw();if(day===2)pause()},1450);});
el('replay-back').addEventListener('click',()=>seek(Math.max(0,day-1)));el('replay-next').addEventListener('click',()=>seek(Math.min(2,day+1)));
dayBtns.forEach((b,i)=>b.addEventListener('click',()=>seek(i)));
el('replay-policy').addEventListener('change',e=>{pause();policy=+e.currentTarget.value;draw()});
root.CalendarReplay={sync(next,reset=false){scope=next;pause();if(reset){day=0;policy=0;el('replay-policy').value='0'}draw();},names};
})(globalThis);
