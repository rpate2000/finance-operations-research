const assert=require('node:assert/strict'),{jobs,plan}=require('./model.js');
assert.equal(new Set(jobs.map(j=>j.id)).size,30);
for(const [policy,used,payments,usd] of [['exposure',177,190,17457000],['volume',179,240,10985000]]){
 const r=plan({policy});
 assert.deepEqual([r.used,r.payments,r.usd,r.pending,r.picked.length],[used,payments,usd,10,9]);
 assert.equal(plan({policy,budget:0}).picked.length,0);
}
for(const budget of [0,30,90,180,300,600]) for(const cohort of ['all','Commercial','Retail','Institutional']) for(const evidence of [false,true])for(const policy of ['volume','exposure']){
 const x=plan({budget,cohort,evidence,policy});
 assert.ok(x.used<=budget);
 assert.ok(x.picked.every(j=>(cohort==='all'||j.cohort===cohort)&&(evidence||!j.needsEvidence)));
 assert.equal(x.picked.reduce((a,j)=>a+j.usd,0),x.usd);
 assert.equal(x.scoped.reduce((a,j)=>a+j.usd,0),x.usd+x.uncovered);
}
console.log('96 policy/scope/budget/evidence cases passed; exact baseline parity verified.');
const vm=require('node:vm'),fs=require('node:fs');
const config={budget:{value:'180',validity:{valid:true}},cohort:{value:'all'},policy:{value:'exposure'},evidence:{checked:false}};
const ids=['scenario','change','metrics','compare','rows','budget','cohort','policy','evidence'];
const dom=Object.fromEntries(ids.map(id=>[id,{...config[id],textContent:'',innerHTML:'',on:{},addEventListener(name,fn){this.on[name]=fn;}}]));
vm.runInNewContext(fs.readFileSync(__dirname+'/ui.js','utf8'),{AddressStudy:require('./model.js'),Intl,document:{getElementById:id=>dom[id]},queueMicrotask:fn=>fn()});
assert.match(dom.change.textContent,/\$17,457,000/);
dom.policy.value='volume';dom.policy.on.change();
assert.match(dom.change.textContent,/\$17,457,000 → \$10,985,000/);
dom.cohort.value='Retail';dom.cohort.on.change();
assert.match(dom.change.textContent,/Scope change/);
dom.budget.value='0';dom.budget.on.input();
assert.match(dom.rows.innerHTML,/No cases scheduled/);
let prevented=false;dom.scenario.on.reset({preventDefault(){prevented=true}});assert.equal(prevented,true);assert.equal(dom.budget.value,'180');assert.equal(dom.cohort.value,'all');assert.equal(dom.policy.value,'exposure');
assert.match(dom.change.textContent,/Reset baseline/);
assert.match(dom.metrics.innerHTML,/\$17,457,000/);
console.log('UI fixture confirms combined changes, empty evidence view, and reset.');
const {frame}=require('./replay.js');
for(const policy of ['exposure','volume'])for(const cohort of ['all','Retail','Institutional','Commercial'])for(const budget of [0,55,180,600])for(const evidence of [false,true]){
 const p=plan({policy,cohort,budget,evidence}); let prev=frame(p,0);
 assert.deepEqual(prev,{count:0,minutes:0,usd:0,payments:0,case:null});
 p.picked.forEach((job,i)=>{let next=frame(p,i+1);assert.deepEqual([next.minutes-prev.minutes,next.usd-prev.usd,next.payments-prev.payments,next.case.id],[job.minutes,job.usd,job.payments,job.id]);prev=next});
 assert.deepEqual([prev.minutes,prev.usd,prev.payments],[p.used,p.usd,p.payments]);
}
console.log('64 replay configurations agree with every selected case, exact endpoints and zero states.');
