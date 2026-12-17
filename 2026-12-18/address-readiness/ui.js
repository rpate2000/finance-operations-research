const el=id=>document.getElementById(id), fmt=new Intl.NumberFormat('en-US'), usd=x=>'$'+fmt.format(x);
let previous;
function controls(){const b=el('budget');return {budget:b.value!==''&&b.validity.valid?+b.value:180,cohort:el('cohort').value,policy:el('policy').value,evidence:el('evidence').checked};}
function render(label='Baseline',kind='all segments, 180 minutes, verified evidence only'){
 const s=controls(), r=AddressStudy.plan(s);
 const metric=(curr,prev,show)=>prev===undefined?show(curr):show(prev)+' → '+show(curr)+(prev===curr?' (unchanged)':' ('+(curr>prev?'+':'−')+show(Math.abs(curr-prev))+')');
 el('change').textContent=label+' · '+kind+'. Scheduled value '+metric(r.usd,previous?.usd,usd)+', payments '+metric(r.payments,previous?.payments,fmt.format.bind(fmt))+'.'+(!r.picked.length?' No eligible cases scheduled.':'');
 el('metrics').innerHTML=[['Scheduled value',usd(r.usd)],['Payments in scheduled cases',fmt.format(r.payments)],['Minutes used',r.used+'/'+s.budget],['Evidence holds',r.pending]].map(([k,v])=>'<div><b>'+v+'</b>'+k+'</div>').join('');
 el('compare').innerHTML=['exposure','volume'].map((p,i)=>{let a=AddressStudy.plan({...s,policy:p}), total=a.usd+a.uncovered;return '<div><strong>'+['Value-first','Volume-first'][i]+': '+usd(a.usd)+'</strong> · '+a.payments+' payments<div class="track" aria-hidden="true"><div class="bar '+(i?'v':'')+'" style="width:'+(total?100*a.usd/total:0)+'%"></div></div></div>';}).join('');
 el('rows').innerHTML=r.picked.map(j=>'<tr><th scope="row">'+j.id+'</th><td>'+j.cohort+'</td><td>'+j.minutes+'</td><td>'+j.payments+'</td><td>'+usd(j.usd)+'</td></tr>').join('')||'<tr><td colspan="5">No cases scheduled under these assumptions.</td></tr>';
 previous=r;
 if(typeof AddressReplay!=='undefined') AddressReplay.scenario(s);
}
const labels={budget:'Analyst minutes',cohort:'Segment',policy:'Queue rule',evidence:'Missing evidence received'};
for(const [id,label] of Object.entries(labels))el(id).addEventListener(id==='budget'?'input':'change',()=>render(label,id==='cohort'?'Scope change; populations can differ':'Scenario assumption'));
el('scenario').addEventListener('reset', event=>{
 event.preventDefault();
 el('budget').value='180'; el('cohort').value='all'; el('policy').value='exposure'; el('evidence').checked=false;
 render('Reset baseline','Default scope and assumptions restored');
});
render();
