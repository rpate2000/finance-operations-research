import {solve} from './model.mjs';
const form=document.querySelector('form'),find=id=>document.getElementById(id),keys=['minutes','rate','capacity','threshold','cutover'];
const base=Object.fromEntries(keys.map(id=>[id,+find(id).defaultValue]));
const oldA=solve(base,true), oldB=solve(base,false);
function render(){
 if(!form.checkValidity()){find('delta').textContent='Enter whole numbers in the allowed ranges. Results still show the last valid scenario.';return}
 const now=Object.fromEntries(keys.map(id=>[id,+find(id).value]));
 const a=solve(now,true),b=solve(now,false),max=Math.max(1,a.cases,b.cases);
 for(const [id,x] of [['a',a],['b',b]]){find(id+'-count').textContent=x.cases.toLocaleString('en')+' items';const m=find(id+'-bar');m.max=max;m.value=x.cases;find(id+'-clear').textContent=x.clear===null?'The queue does not clear at this capacity.':x.clear+' minutes to clear; '+(x.passes?'within':'outside')+' tolerance.'}
 find('change').textContent=(a.cases-b.cases).toLocaleString('en')+' fewer items with the independent alternate at restoration. '+(a.clear!==null&&b.clear!==null?a.clear===b.clear?'Both queues clear at the same time.':'It clears '+(a.clear-b.clear)+' minutes sooner.':b.clear===null?'Its queue does not clear at the selected capacity.':'Only the independent queue clears at the selected capacity.');
 find('delta').textContent=keys.every(k=>now[k]===base[k])?'Scenario inputs are at baseline.':'Baseline → current backlog: shared '+oldA.cases+' → '+a.cases+'; independent '+oldB.cases+' → '+b.cases+' items.';
}
form.addEventListener('input',render);form.addEventListener('reset',()=>setTimeout(render,0));render();
