// Core computations (zero dependencies, Node 22+ type stripping).
export interface Input { current_a:number; distance_m:number; turns:number; length_m:number; charge_c:number; velocity_ms:number }
export interface Result { wire_field_ut:number; solenoid_field_mt:number; lorentz_force_mn:number; field_ratio:number }
const r4=(x:number):number=>Math.round(x*10000)/10000;
export const DEMO_INPUT:Input={current_a:5,distance_m:0.05,turns:200,length_m:0.2,charge_c:0.001,velocity_ms:100};
export function compute(v:Input):Result{
  if(v.current_a<=0||v.distance_m<=0||v.turns<=0||v.length_m<=0) throw new Error("current, distance, turns and length must be positive");
  const mu0=4*Math.PI*1e-7;
  const bw=mu0*v.current_a/(2*Math.PI*v.distance_m);
  const bs=mu0*v.turns*v.current_a/v.length_m;
  return {wire_field_ut:r4(bw*1e6),solenoid_field_mt:r4(bs*1e3),
    lorentz_force_mn:r4(v.charge_c*v.velocity_ms*bs*1e3),field_ratio:r4(bs/bw)};
}
export function demo():{input:Input;result:Result}{return {input:DEMO_INPUT,result:compute(DEMO_INPUT)}}
