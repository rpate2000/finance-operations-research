(function(root){
const fixtures=[
 {name:'U.S.-only closure',day:[1,3],note:'Synthetic D1: CAD open; USD closed.'},
 {name:'Canada-only closure',day:[2,3],note:'Synthetic D1: USD open; CAD closed.'},
 {name:'Aligned calendars',day:[3,3],note:'Synthetic D1: both markets open.'}
];
function study(i,venue,notional,apr,bps){
 const f=fixtures[i], bit=venue==='CA'?1:2;
 const value=1+f.day.findIndex(x=>x&bit), joint=1+f.day.indexOf(3);
 const gapDays=Math.max(0,joint-value), fee=notional*bps/10000;
 const carry=notional*apr/100*value/365;
 return {value,joint,gapDays,unfunded:gapDays?notional:0,prefundCost:gapDays?carry+fee:0,bridgeCost:gapDays?notional*apr/100*gapDays/365+fee:0};
}
const api={fixtures,study};
if(typeof module==='object')module.exports=api;else root.CalendarStudy=api;
})(globalThis);
