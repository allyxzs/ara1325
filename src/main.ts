// main.ts — CLI: demo | curate <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]
import { readFileSync, writeFileSync } from "node:fs";
import { curate, demo, chartSvg } from "./core.ts";
import { serve, PORTA, VERSAO } from "./servidor.ts";
const args=process.argv.slice(2).filter((x,i,arr)=>!(x==="--lang"||arr[i-1]==="--lang"));
const cmd=args[0];
try{
  if(cmd==="--version"||cmd==="version") console.log("ara1325 "+VERSAO);
  else if(cmd==="demo") console.log(JSON.stringify(demo(),null,2));
  else if(cmd==="curate"){ if(!args[1]) throw new Error("usage: curate <file.json>");
    console.log(JSON.stringify(curate(JSON.parse(readFileSync(args[1],"utf-8"))),null,2)); }
  else if(cmd==="grafico"){ const svg=chartSvg(); if(args[1]) writeFileSync(args[1],svg); else process.stdout.write(svg); }
  else if(cmd==="serve") serve(PORTA);
  else { console.log("ARA 1325 · Traditional Music Curator "+VERSAO+"\nUsage: demo | curate exemplo/tracks.json | grafico [out.svg] | serve | --version"); if(cmd&&cmd!=="help") process.exitCode=2; }
}catch(e){ console.error("error: "+String((e as Error).message||e)); process.exitCode=1; }
