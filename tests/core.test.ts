import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { curate, demo, chartSvg, scoreTrack, validateTrack } from "../src/core.ts";
import { PAGINA } from "../src/pagina.ts";
import { handler, PORTA } from "../src/servidor.ts";
test("demo is deterministic and selects tracks",()=>{assert.deepEqual(demo(),demo());assert.ok(demo().summary.selected>=3);});
test("target minutes respected",()=>{assert.ok(demo().summary.totalMinutes<=14.1);});
test("clear rights score above restricted",()=>{const base={title:"A",region:"R",genre:"g",year:1970,durationSec:100,contextScore:80};
  assert.ok(scoreTrack(validateTrack({...base,rights:"clear"},0),1)>scoreTrack(validateTrack({...base,rights:"restricted"},0),1));});
test("invalid track rejected",()=>assert.throws(()=>curate({tracks:[{title:"x"}]})));
test("empty input rejected",()=>assert.throws(()=>curate({tracks:[]})));
test("gaps and warnings are arrays",()=>{assert.ok(Array.isArray(demo().gaps));assert.ok(Array.isArray(demo().warnings));});
test("chart is deterministic svg",()=>{assert.equal(chartSvg(),chartSvg());assert.match(chartSvg(),/<svg/);});
test("port is 13250",()=>assert.equal(PORTA,13250));
test("health handler",async()=>{let body="";const res={writeHead(){},end(b:string){body=b;}};
  handler({method:"GET",url:"/api/health"},res);assert.deepEqual(JSON.parse(body),{ok:true,agente:"ara1325",porta:13250});});
test("page is trilingual with selector and localStorage",()=>{
  for(const s of ['data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage","ara1325-lang"]) assert.ok(PAGINA.includes(s),s);});
test("i18n dictionaries have equal keys",()=>{
  const m=PAGINA.match(/const I18N=(\{.*?\});let lang/);assert.ok(m);const d=JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d.pt).sort(),Object.keys(d.en).sort());
  assert.deepEqual(Object.keys(d.es).sort(),Object.keys(d.en).sort());});
test("three READMEs exist and link each other",()=>{
  for(const f of ["README.md","README.pt-BR.md","README.es.md"]){const t=readFileSync(f,"utf-8");
    assert.ok(t.includes("README.pt-BR.md")&&t.includes("README.es.md")&&t.includes("assets/demo.gif"),f);}});
