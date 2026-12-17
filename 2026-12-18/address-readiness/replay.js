(function(root){
function frame(plan,step){
 const n=Math.max(0,Math.min(plan.picked.length,step));
 return plan.picked.slice(0,n).reduce((r,j)=>({count:r.count+1,minutes:r.minutes+j.minutes,usd:r.usd+j.usd,payments:r.payments+j.payments,case:j}),{count:0,minutes:0,usd:0,payments:0,case:null})
}
if(typeof module!=='undefined'&&module.exports){module.exports={frame};return}
if(!document.getElementById('queue-replay'))return;
const el=id=>document.getElementById(id), fmt=new Intl.NumberFormat('en-US'), usd=v=>'$'+fmt.format(v);
let k=0,max=0,config,plans=[],timer=null;
function halt(){clearInterval(timer);timer=null}
function draw(announce=false){
 const play=el('queue-play'), next=el('queue-step'), back=el('queue-back');
 play.textContent=timer===null?'Play':'Pause';
 play.setAttribute('aria-label',timer===null?'Play queue replay':'Pause queue replay')
 play.disabled=max===0; next.disabled=k>=max; back.disabled=k===0;
 el('queue-position').textContent=max===0?'No eligible cases fit this scenario.':`Decision ${k} of ${max} · one accepted case per lane per step`;
 const frames=plans.map(p=>frame(p,k));
 for(let i=0;i<2;i++){
  const p=plans[i],f=frames[i],slot=el('queue-lane-'+i),last=f.case;
  const add=(k>0&&k<=p.picked.length&&last);
  const head=config.budget===0?'No budget':p.picked.length===0?'No case selected':add?`${last.id} · ${last.cohort} · +${last.minutes} min · +${usd(last.usd)} · +${last.payments} payments`:k===0?'Ready to begin':'This lane has finished';
  slot.querySelector('.queue-current').textContent=head;
  slot.querySelector('.queue-minutes').textContent=`${f.minutes} / ${config.budget} min`;
  slot.querySelector('.queue-value').textContent=usd(f.usd);
  slot.querySelector('.queue-payments').textContent=fmt.format(f.payments);
  slot.querySelector('.queue-meter').style.width=(config.budget?100*f.minutes/config.budget:0)+'%';
  slot.querySelectorAll('.queue-chip').forEach((chip,j)=>{chip.dataset.state=j<f.count?(j===f.count-1&&add?'latest':'used'):'pending'});
 }
 const v=frames[0],w=frames[1]; const delta=(n,unit)=>n===0?`same ${unit}`:`${n>0?'+':'−'}${fmt.format(Math.abs(n))} ${unit}`;
 el('queue-gap').textContent=plans.length? `Value-first minus volume-first: ${v.usd===w.usd?'same face value':(v.usd>w.usd?'+':'−')+usd(Math.abs(v.usd-w.usd))+' face value'} · ${delta(v.payments-w.payments,'payments')}.`:'';
 if(announce)el('queue-status').textContent=`${el('queue-position').textContent} ${el('queue-gap').textContent}`;
}
function go(by,manual){k=Math.max(0,Math.min(max,k+by));if(k===max)halt();draw(manual)}
el('queue-play').addEventListener('click',()=>{
 if(timer!==null){halt();draw(true);return}
 if(k===max)k=0;
 if(max>0){timer=setInterval(()=>go(1,false),760);draw(true)}
});
el('queue-step').addEventListener('click',()=>{halt();go(1,true)});
el('queue-back').addEventListener('click',()=>{halt();go(-1,true)});
el('queue-rewind').addEventListener('click',()=>{halt();k=0;draw(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer!==null){halt();draw()}});
root.AddressReplay={scenario(s){
 halt();config=s;k=0;plans=['exposure','volume'].map(policy=>root.AddressStudy.plan({...s,policy}));max=Math.max(...plans.map(p=>p.picked.length));
 plans.forEach((p,i)=>{
 const slot=el('queue-lane-'+i).querySelector('.queue-chips');slot.textContent='';
 for(const j of p.picked){const n=document.createElement('li');n.className='queue-chip';n.textContent=j.id;slot.appendChild(n)}
 });draw()
}};
})(typeof globalThis==='undefined'?this:globalThis);
