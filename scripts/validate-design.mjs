import fs from "node:fs";
import path from "node:path";
const root = "public/design-data";
const manifestPath = path.join(root,"manifest.json");
if (!fs.existsSync(manifestPath)) {
  console.error("::error::Missing frontend-data.zip. Upload the approved R02 deployment package at the repository root.");
  process.exit(1);
}
const m=JSON.parse(fs.readFileSync(manifestPath,"utf8"));
const errors=[];
const names=new Set();
const imageRefs=new Set();
let placements=0;
if(Object.keys(m).length!==71)errors.push("Expected 71 route/state keys");
if(!m.homepage?.desktop||!m.homepage?.mobile)errors.push("Missing homepage compositions");
for(const [route,entry] of Object.entries(m)){
  for(const name of [entry.desktop,entry.mobile].filter(Boolean)){
    names.add(name);
    const file=path.join(root,name+".json");
    if(!fs.existsSync(file)){errors.push("Missing "+file);continue;}
    const screen=JSON.parse(fs.readFileSync(file,"utf8"));
    if(!screen.width||!screen.height||!Array.isArray(screen.nodes))errors.push("Invalid screen "+name);
    function inspect(n){
      if(n.t==="image"){placements++;imageRefs.add(n.src);if(!n.src||!fs.existsSync(path.join("public",n.src)))errors.push("Missing asset "+n.src);}
      for(const c of n.c??[])inspect(c);
    }
    for(const node of screen.nodes??[])inspect(node);
  }
  if(process.argv.includes("--export")){
    const file=route==="homepage"?"out/index.html":path.join("out",route,"index.html");
    if(!fs.existsSync(file))errors.push("Missing exported route "+route);
  }
}
if(placements!==508||imageRefs.size!==87)errors.push("Incomplete R02 image coverage: "+placements+"/508 placements, "+imageRefs.size+"/87 unique assets. Import frontend-data-R02-image-fix.zip.");
if(names.size!==125)errors.push("Expected 125 unique screen files; found "+names.size);
if(errors.length){console.error(errors.join("\n"));process.exit(1);}
console.log("Validated "+Object.keys(m).length+" routes and "+names.size+" screen compositions.");
