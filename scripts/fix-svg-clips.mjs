// Restore translated clipPath rectangles exactly as authored in approved R02.
import fs from "node:fs";
const file="public/design-data/homepage-desktop.json";
const d=JSON.parse(fs.readFileSync(file,"utf8"));
const entries=[
 [[0,25],1042,1292,159,44],
 [[0,26],1217,1292,143,44],
 [[0,38],80,1860,139,40],
 [[0,50],528,1860,139,40],
 [[0,62],976,1860,139,40],
 [[0,65],1204,3208,156,44],
 [[0,92,5],628,2932,184,44],
 [[0,102],692,2404,40,40],
 [[0,103],748,2404,40,40],
];
for(const [indices,x,y,w,h] of entries){
 let nodes=d.nodes,n;
 for(const i of indices){n=nodes[i];nodes=n.c;}
 if(n?.t!=="group"||!n.s?.clipPath)throw Error("Unexpected R02 clip at "+indices);
 n.s.clipPath=`inset(${y}px ${d.width-x-w}px ${d.height-y-h}px ${x}px round 0px)`;
}
fs.writeFileSync(file,JSON.stringify(d));
console.log("Restored "+entries.length+" original translated clip masks.");
