import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";

export type VectorNode={t:string;a:Record<string,string>;c:VectorNode[]};
export type DesignNode={t:string;s?:CSSProperties;c?:DesignNode[];text?:string;anchor?:string;x?:number;y?:number;id?:string;src?:string;fit?:CSSProperties["objectFit"];v?:VectorNode};
export type Screen={width:number;height:number;nodes:DesignNode[];source:string};
export type Manifest=Record<string,{desktop?:string;mobile?:string}>;
const root=path.join(process.cwd(),"public","design-data");
export function manifest():Manifest{
  try{return JSON.parse(fs.readFileSync(path.join(root,"manifest.json"),"utf8"));}
  catch{return {};}
}
function read(name?:string):Screen|null{
  if(!name||!/^[a-z0-9-]+$/.test(name))return null;
  return JSON.parse(fs.readFileSync(path.join(root,name+".json"),"utf8"));
}
export function getScreen(route:string){
  const m=manifest(), entry=m[route];
  if(!entry)return null;
  return {desktop:read(entry.desktop),mobile:read(entry.mobile),routes:Object.keys(m)};
}
