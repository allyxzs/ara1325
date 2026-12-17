// servidor.ts — local-only HTTP server (127.0.0.1:13250), stdlib only.
import { createServer } from "node:http";
import { curate, demo, CurationError } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export const PORTA=13250; export const VERSAO="1.0.0";
function send(res:any,code:number,type:string,body:string){res.writeHead(code,{"Content-Type":type});res.end(body);}
export function handler(req:any,res:any){
  const url=new URL(req.url||"/","http://127.0.0.1");
  if(req.method==="GET"&&url.pathname==="/") return send(res,200,"text/html; charset=utf-8",PAGINA);
  if(req.method==="GET"&&url.pathname==="/api/health") return send(res,200,"application/json",JSON.stringify({ok:true,agente:"ara1325",porta:PORTA}));
  if(req.method==="GET"&&url.pathname==="/api/demo") return send(res,200,"application/json",JSON.stringify(demo()));
  if(req.method==="POST"&&url.pathname==="/api/curate"){
    let body=""; req.on("data",(c:any)=>body+=c); req.on("end",()=>{
      try{send(res,200,"application/json",JSON.stringify(curate(JSON.parse(body||"{}"))));}
      catch(e){send(res,400,"application/json",JSON.stringify({error:String((e as Error).message||e)}));}});
    return;
  }
  return send(res,404,"application/json",JSON.stringify({error:"not found"}));
}
export function serve(port=PORTA){const s=createServer(handler);s.listen(port,"127.0.0.1",()=>console.log("ARA 1325 at http://127.0.0.1:"+port+"/"));return s;}
