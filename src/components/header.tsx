"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {Action,Icon,Photo} from "./ui";
const nav=[
 {label:"Home",href:"/"},
 {label:"About Us",href:"/our-background/",items:[["Our Background","/our-background/"],["Our Approach","/our-approach/"],["Articles","/articles/"],["FAQ","/faq/"]]},
 {label:"Classes",href:"/classes/",items:[["All Classes","/classes/"],["Private Class","/classes/private/"],["Semi Private Class","/classes/semi-private/"],["Group Class","/classes/group/"],["Class Schedule","/class-schedule/"],["Studio Policy","/studio-policy/"]]},
 {label:"Academy",href:"/academy/",items:[["About Academy","/academy/"],["Instructor Training","/instructor-training/"],["Certification Programs","/certification/"],["Training Schedule","/schedule/?type=Academy%20%26%20Certification"],["Student Activities","/student-activities/"],["Student Directory","/student-directory/"]]},
 {label:"Workshops & Events",href:"/workshops/"},
 {label:"Schedule",href:"/schedule/"},
 {label:"Instructors",href:"/instructors/"},
 {label:"Locations",href:"/locations/"},
 {label:"Contact",href:"/contact/"}
];
export function Header(){
 const [open,setOpen]=useState<string|null>(null),[drawer,setDrawer]=useState(false);
 const path=usePathname(),ref=useRef<HTMLElement>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null),hoverOpened=useRef(false);
 function cancel(){if(timer.current)clearTimeout(timer.current)}
 function show(label:string){cancel();hoverOpened.current=true;setOpen(label)}
 function isActive(item:(typeof nav)[number]){
  const groups:Record<string,string[]>={"About Us":["/our-background/","/our-approach/","/articles/","/faq/"],"Classes":["/classes/","/class-schedule/","/studio-policy/"],"Academy":["/academy/","/instructor-training/","/certification/","/student-activities/","/student-directory/"],"Workshops & Events":["/workshops/","/past-events/"]};
  if(item.href==="/")return path==="/";
  return (groups[item.label]||[item.href]).some(h=>path===h||path.startsWith(h));
 }
 function leave(){cancel();timer.current=setTimeout(()=>setOpen(null),150)}
 useEffect(()=>{setOpen(null);setDrawer(false)},[path]);
 useEffect(()=>{function close(){cancel();setOpen(null)}function outside(e:PointerEvent){if(!ref.current?.contains(e.target as Node))close()}function key(e:KeyboardEvent){if(e.key==="Escape"){close();setDrawer(false)}}window.addEventListener("scroll",close,{passive:true});document.addEventListener("pointerdown",outside);document.addEventListener("keydown",key);return()=>{cancel();window.removeEventListener("scroll",close);document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",key)}},[]);
 return <header className="site-header" ref={ref}><div className="container header-inner"><Link href="/" aria-label="Pilates Hunter home" className="brand"><Photo id="e5b9a573aa4313dd838d" alt="Pilates Hunter"/></Link><button className="small-nav" aria-expanded={drawer} onClick={()=>setDrawer(v=>!v)}>Menu</button><nav aria-label="Main navigation" className={drawer?"main-nav expanded":"main-nav"}>{nav.map(item=><div className="nav-item" key={item.label} onPointerEnter={e=>{if(item.items&&e.pointerType==="mouse"&&window.matchMedia("(hover:hover)").matches)show(item.label)}} onPointerLeave={e=>{if(e.pointerType==="mouse")leave()}}>{item.items?<><button className={"nav-link "+(open===item.label?"active ":"")+(isActive(item)?"current":"")} aria-expanded={open===item.label} aria-current={isActive(item)?"page":undefined} aria-controls={"menu-"+item.label.replaceAll(" ","-")} onClick={()=>{cancel();const fromHover=hoverOpened.current;hoverOpened.current=false;setOpen(v=>v===item.label&&!fromHover?null:item.label)}} onKeyDown={e=>{if(e.key==="ArrowDown"){e.preventDefault();show(item.label);requestAnimationFrame(()=>document.getElementById("menu-"+item.label.replaceAll(" ","-"))?.querySelector("a")?.focus())}}}><span>{item.label}</span><Icon name="down"/></button><div id={"menu-"+item.label.replaceAll(" ","-")} className={"dropdown "+(open===item.label?"is-open":"")} inert={open!==item.label} onPointerEnter={cancel}><p>EXPLORE {item.label.toUpperCase()}</p>{item.items.map(([label,href])=><Link key={label} href={href} onClick={()=>setOpen(null)}><span>{label}</span></Link>)}</div></>:<Link className={"nav-link "+(isActive(item)?"current":"")} aria-current={isActive(item)?"page":undefined} href={item.href}><span>{item.label}</span></Link>}</div>)}</nav><Action href="/schedule/" className="header-book">Book a Class</Action></div></header>
}
