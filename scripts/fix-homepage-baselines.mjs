// Restore cumulative SVG tspan dy offsets from approved R02 homepage source.
import fs from "node:fs";
const path="public/design-data/homepage-desktop.json";
const fixes=[["Every Body",1000,29],["provide a personalized approach that adapts to",1076,24],["your unique body type, fitness level, and goals.",1076,48],["Lifts You Up",1000,29],["growth, making each class not just a workout",1076,24],["but a chance to be part of a supportive family.",1076,48],["Well-Being",1000,29],["to help you build strength, balance and",1076,24],["confidence in your movement.",1076,48],["tailored to your individual goals,",1748,24],["schedule and movement needs.",1748,48],["group of up to six people, with a shared",1748,24],["goal and an arranged schedule.",1748,48],["participants and enjoy Pilates together",1748,24],["in a supportive studio environment.",1748,48],["flexibility, and overall well-being both in and out of the studio.",3768,23],["From reducing stress to boosting core stability, discover more.",3768,46],["even on the toughest days. Get practical tips to keep you moving.",3388,20],["Learn how guided movement can help build body awareness.",3588,20],["guide to choosing the right class, whether you are a beginner",3788,20],["or an experienced practitioner.",3788,40],["Discover a Pilates session that fits your goals.",2855,27],["different, but now it’s my favorite part of the week.",2240,29],["It’s the perfect way to de-stress and find time for",2240,58],["myself.”",2240,87]];
const screen=JSON.parse(fs.readFileSync(path,"utf8"));
let changed=0,already=0;
function walk(nodes){for(const n of nodes){
 if(n.t==="text"){const p=fixes.find(([text,y,d])=>n.text===text&&(n.y===y||n.y===y+d));if(p){
 if(n.y===p[1]){n.y+=p[2];n.s.top+=p[2];changed++;}else already++;
 }}
 if(n.c)walk(n.c);
}}
walk(screen.nodes);
if(changed+already!==fixes.length)throw Error("Homepage baseline correction mismatch: "+(changed+already));
fs.writeFileSync(path,JSON.stringify(screen));
console.log("Homepage SVG baseline corrections verified: "+changed+" applied, "+already+" already correct.");
