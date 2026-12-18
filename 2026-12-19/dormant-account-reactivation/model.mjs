export const ROUTES=["Home branch","Non-home branch","Non-home → home handoff"];
export const SEED=74145;
export function simulate(repair=2, handoff=2, count=6000){
  if(!Number.isInteger(repair)||repair<0||repair>5||!Number.isInteger(handoff)||handoff<0||handoff>5||!Number.isInteger(count)||count<1)throw new RangeError("Invalid scenario");
  let state=SEED;
  const draw=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
  const cells=ROUTES.map(route=>({route,complete:{n:0,sum:0,over:0},missing:{n:0,sum:0,over:0}}));
  for(let i=0;i<count;i++){
    const r=Math.floor(draw()*3), missing=draw()<0.33, service=1+Math.floor(draw()*3);
    const before=missing?repair+Math.floor(draw()*3):0, after=service+(r===2?handoff:0);
    const row=cells[r][missing?"missing":"complete"];
    row.n++;row.sum+=before+after;row.over+=Number(after>3);
  }
  return cells;
}
