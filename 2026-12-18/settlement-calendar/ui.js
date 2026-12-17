const f=document.querySelector('#form'), els=f.elements, fn=(x)=>new Intl.NumberFormat('en',{minimumFractionDigits:2,maximumFractionDigits:2}).format(x);
let prev;
function update(e){
 if(!f.checkValidity()){document.querySelector('#change').textContent='Invalid assumptions. Enter a notional above zero and policy values within the field limits. Previous valid results remain visible.';return}
 const i=+els.fixture.value,v=els.venue.value,a=+els.amount.value,r=+els.rate.value,b=+els.fee.value;
 const m=CalendarStudy.study(i,v,a,r,b), curr={...m,v};
 document.querySelector('#change').textContent=!prev?'Baseline: security D'+m.value+', joint FX D'+m.joint+', '+m.gapDays+' funding-gap day(s).':e?.type==='reset'?'Baseline restored: security D'+m.value+', joint FX D'+m.joint+'.':(e.target.name==='fixture'||e.target.name==='venue'?'Scope':'Scenario')+' · Security D'+prev.value+' → D'+m.value+'; joint FX D'+prev.joint+' → D'+m.joint+'; funding gap '+prev.gapDays+' → '+m.gapDays+' day(s)'+(prev.v===v?'; unfunded amount '+fn(prev.unfunded)+' → '+fn(m.unfunded)+' '+(v==='CA'?'CAD':'USD'):'; currency changed, amounts are not comparable')+'.';
 prev=curr;
 globalThis.CalendarReplay?.sync({m,amount:a,v,days:CalendarStudy.fixtures[i].day},e?.type==='reset');
 const drawRail=(id,day)=>{const mark=document.getElementById(id);mark.style.setProperty('--at',(day*50)+'%');mark.firstElementChild.textContent='D'+day;};
 drawRail('rail-security',m.value);drawRail('rail-fx',m.joint);
 document.getElementById('rail-gap').textContent=m.gapDays+' day'+(m.gapDays===1?'':'s');
 document.querySelector('#clock').innerHTML=['<div class="lane"><strong>D0 · Trade</strong><span>Both currencies open</span></div>',...CalendarStudy.fixtures[i].day.map((x,j)=>{const d=j+1;return '<div class="lane '+(d===m.value?'settle ':'')+(d===m.joint?'joint':'')+'"><strong>D'+d+' · '+((x&1)?'CAD open':'CAD closed')+' / '+((x&2)?'USD open':'USD closed')+'</strong><span>'+(d===m.value?'Security settlement. ':'')+(d===m.joint?'FX value date.':'')+'</span></div>'})].join('');
 const u=v==='CA'?' CAD':' USD';
 document.querySelector('#metrics').innerHTML='<article><strong class="num">'+fn(m.unfunded)+u+'</strong><span>Uncovered if waiting for FX</span><p class="flag">'+(m.gapDays?'Needs an approved funding action':'No modeled calendar gap')+'</p></article><article><strong class="num">'+fn(m.prefundCost)+u+'</strong><span>Pre-position before closure</span><p>Consumes earlier liquidity.</p></article><article><strong class="num">'+fn(m.bridgeCost)+u+'</strong><span>Bridge against approved credit</span><p>Consumes borrowing capacity.</p></article>';
}
f.addEventListener('input',update);
f.addEventListener('reset',e=>setTimeout(()=>update(e),0));
update();
