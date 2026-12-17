(function(root){
const cohorts=['Commercial','Retail','Institutional'];
const jobs=Array.from({length:30},(_,i)=>({
 id:'A-'+String(i+1).padStart(2,'0'),cohort:cohorts[i%3],
 minutes:8+(i*11)%27, payments:1+(i*17)%38,
 usd:(7+(i*19)%45)*(i%3===2?75000:i%3===0?19000:5000),
 needsEvidence:i%5===0||i%7===0,
}));
const scores={exposure:j=>j.usd/j.minutes,volume:j=>j.payments/j.minutes};
function plan({budget=180,cohort='all',policy='exposure',evidence=false}={}){
 if(!(policy in scores)||!Number.isFinite(budget)||budget<0)throw Error('Invalid scenario');
 const scoped=jobs.filter(j=>cohort==='all'||cohort===j.cohort);
 const ordered=scoped.filter(j=>evidence||!j.needsEvidence).slice().sort((a,b)=>scores[policy](b)-scores[policy](a)||a.id.localeCompare(b.id));
 let used=0;const picked=ordered.filter(j=>{if(used+j.minutes>budget)return false;used+=j.minutes;return true});
 const sum=(rows,k)=>rows.reduce((a,j)=>a+j[k],0);
 return {scoped,picked,used,usd:sum(picked,'usd'),payments:sum(picked,'payments'),uncovered:sum(scoped,'usd')-sum(picked,'usd'),pending:scoped.filter(j=>j.needsEvidence&&!evidence).length};
}
const api={jobs,plan};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AddressStudy=api;
})(typeof globalThis==='undefined'?this:globalThis);
