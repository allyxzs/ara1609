import { test } from "node:test";
import assert from "node:assert/strict";
import { servidor } from "../src/servidor.ts";
test("health, demo, post, index",async()=>{
  const srv=servidor(); await new Promise<void>(r=>srv.listen(0,"127.0.0.1",r));
  const port=(srv.address() as {port:number}).port; const base=`http://127.0.0.1:${port}`;
  try{
    const h=await (await fetch(base+"/api/health")).json() as any;
    assert.equal(h.ok,true); assert.equal(h.agente,"ara1609"); assert.equal(h.porta,16090);
    const dm=await (await fetch(base+"/api/demo")).json() as any;
    assert.ok(dm.result.solenoid_field_mt>0);
    const p=await (await fetch(base+"/api/explore",{method:"POST",body:JSON.stringify(dm.input)})).json() as any;
    assert.ok(p.result.wire_field_ut>0);
    const idx=await (await fetch(base+"/")).text(); assert.ok(idx.includes("I18N"));
  } finally { srv.close(); }
});
