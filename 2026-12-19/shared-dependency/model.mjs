export function solve({minutes,rate,capacity,threshold,cutover},shared){
  if(![minutes,rate,capacity,threshold,cutover].every(Number.isInteger)||minutes<1||rate<1||capacity<1||threshold<0||cutover<0)throw new RangeError('Positive whole-minute scenario required');
  const offline=Math.min(minutes,cutover);
  // Until the primary returns, only the independent alternative can work.
  const cases = shared ? minutes*rate : offline*rate+Math.max(0,rate-capacity)*(minutes-offline);
  const spare = Math.max(0,capacity-rate);
  const drain = cases===0?0:spare===0?null:Math.ceil(cases/spare);
  const clear = drain===null?null:minutes+drain;
  return {cases,clear,passes:clear!==null&&clear<=threshold};
}
