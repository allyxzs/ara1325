// core.ts — curation core of ARA 1325 (pure, testable, zero dependencies).
export interface Track { title: string; region: string; genre: string; year: number; durationSec: number; contextScore: number; rights: string; }
export class CurationError extends Error {}
const clamp=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v));
const r1=(v:number)=>Math.round(v*10)/10;
export function validateTrack(t:any,i:number):Track{
  if(!t||typeof t!=="object") throw new CurationError("track "+i+" must be an object");
  for(const k of ["title","region","genre"]) if(typeof t[k]!=="string"||!t[k].trim()) throw new CurationError("track "+i+" needs "+k);
  if(!Number.isFinite(t.durationSec)||t.durationSec<=0) throw new CurationError("track "+i+" needs durationSec > 0");
  if(!Number.isFinite(t.year)||t.year<1800||t.year>2100) throw new CurationError("track "+i+" year out of range");
  const rights=["clear","unknown","restricted"].includes(t.rights)?t.rights:"unknown";
  return {title:t.title,region:t.region,genre:t.genre,year:t.year,durationSec:t.durationSec,contextScore:clamp(Number(t.contextScore)||0,0,100),rights};
}
export function scoreTrack(t:Track,genreCount:number):number{
  const rarity=genreCount<=1?12:genreCount===2?6:0;
  const age=clamp((2026-t.year)/10,0,9);
  const rights=t.rights==="clear"?10:t.rights==="restricted"?-20:-8;
  return r1(clamp(t.contextScore*0.72+rarity+age+rights,0,100));
}
export function curate(input:any){
  const raw=Array.isArray(input)?input:input?.tracks;
  if(!Array.isArray(raw)||raw.length===0) throw new CurationError("provide a non-empty tracks array");
  const target=clamp(Number(input?.targetMinutes)||45,1,600);
  const tracks=raw.map(validateTrack);
  const counts=new Map<string,number>(); tracks.forEach(t=>counts.set(t.genre,(counts.get(t.genre)||0)+1));
  const scored=tracks.map(t=>({...t,score:scoreTrack(t,counts.get(t.genre)||1)})).sort((x,y)=>y.score-x.score||x.title.localeCompare(y.title));
  const selected:any[]=[]; const perGenre=new Map<string,number>(); let seconds=0;
  for(const pass of [3,99]) for(const t of scored){
    if(selected.includes(t)||(perGenre.get(t.genre)||0)>=pass) continue;
    if(seconds+t.durationSec>target*60&&selected.length>0) continue;
    selected.push(t); perGenre.set(t.genre,(perGenre.get(t.genre)||0)+1); seconds+=t.durationSec;
  }
  const genres=[...new Set(selected.map(t=>t.genre))].sort();
  const regions=[...new Set(selected.map(t=>t.region))].sort();
  const gaps=[...new Set(tracks.map(t=>t.genre))].filter(g=>!genres.includes(g)).sort();
  const warnings=selected.filter(t=>t.rights!=="clear").map(t=>t.title+": rights "+t.rights);
  return {agente:"ara1325",referenceDate:"2026-12-17",targetMinutes:target,
    summary:{selected:selected.length,totalMinutes:r1(seconds/60),genres:genres.length,regions:regions.length,
      avgContext:selected.length?r1(selected.reduce((s,t)=>s+t.contextScore,0)/selected.length):0,warnings:warnings.length},
    items:selected.map(t=>({name:t.title,detail:t.genre+" · "+t.region+" · "+t.year+" · rights "+t.rights,score:t.score})),
    selected,genres,regions,gaps,warnings,input:{tracks,targetMinutes:target}};
}
export const DEMO_INPUT={"tracks": [{"title": "Roda de Viola do Sertão", "region": "Sertão", "genre": "moda de viola", "year": 1962, "durationSec": 214, "contextScore": 92, "rights": "clear"}, {"title": "Maracatu da Aurora", "region": "Recife", "genre": "maracatu", "year": 1978, "durationSec": 186, "contextScore": 88, "rights": "clear"}, {"title": "Congada do Rosário", "region": "Minas Gerais", "genre": "congada", "year": 1955, "durationSec": 243, "contextScore": 95, "rights": "unknown"}, {"title": "Fandango Caiçara", "region": "Litoral do Paraná", "genre": "fandango", "year": 1984, "durationSec": 172, "contextScore": 81, "rights": "clear"}, {"title": "Carimbó do Rio", "region": "Pará", "genre": "carimbó", "year": 1971, "durationSec": 198, "contextScore": 86, "rights": "clear"}, {"title": "Coco de Roda Antigo", "region": "Paraíba", "genre": "coco", "year": 1949, "durationSec": 154, "contextScore": 90, "rights": "restricted"}, {"title": "Xote da Feira", "region": "Caruaru", "genre": "xote", "year": 1990, "durationSec": 167, "contextScore": 74, "rights": "clear"}, {"title": "Modinha da Varanda", "region": "Goiás", "genre": "modinha", "year": 1938, "durationSec": 201, "contextScore": 84, "rights": "unknown"}], "targetMinutes": 14};
export function demo(){return curate(DEMO_INPUT);}
export function chartSvg(result:any=demo()):string{
  const items=result.items.slice(0,8); const rows=items.map((it:any,i:number)=>{
    const y=56+i*44,w=Math.round(it.score*5.4);
    return '<text x="24" y="'+(y+16)+'" fill="#f5f0e8" font-family="sans-serif" font-size="14">'+it.name+'</text>'
      +'<rect x="24" y="'+(y+22)+'" width="540" height="12" rx="6" fill="#ffffff22"/>'
      +'<rect x="24" y="'+(y+22)+'" width="'+w+'" height="12" rx="6" fill="#e8a33d"/>'
      +'<text x="580" y="'+(y+34)+'" fill="#e8a33d" font-family="sans-serif" font-size="14">'+it.score+'</text>';}).join("\n");
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 '+(80+items.length*44)+'"><rect width="640" height="'+(80+items.length*44)+'" fill="#171006"/>'
    +'<text x="24" y="36" fill="#e8a33d" font-family="sans-serif" font-size="20" font-weight="bold">ARA 1325 · curation scores</text>\n'+rows+'\n</svg>\n';
}
