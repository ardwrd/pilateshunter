"use client";
import React,{useState,useEffect,useLayoutEffect,useRef,useCallback,createElement} from "react";
import type {CSSProperties,FormEvent,ReactNode} from "react";
import type {Screen,DesignNode,VectorNode} from "@/lib/design";
import {assetPath} from "@/lib/asset-path";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {motionKind, motionTokens, Presence, useTransientFeedback} from "@/components/motion-system";
import {FaqAccordion,FaqCategories} from "@/components/faq-accordion";
const links:Record<string,string>={
  "home":"homepage","about us":"our-background","our background":"our-background","our approach":"our-approach",
  "classes":"class-list","our classes":"class-list","all classes":"class-list","explore classes":"class-list","see all classes":"class-list","view all classes":"class-list",
  "locations":"studio-locations","studio locations":"studio-locations","find a studio":"studio-locations","view all locations":"studio-locations","view studio":"studio-location-details",
  "instructors":"instructors-page-01","our instructors":"instructors-page-01","view profile":"instructor-details","see more":"class-details",
  "academy":"academy-landing-page","explore academy":"academy-landing-page","instructor training":"instructor-training-list","explore training":"instructor-training-list","view all courses":"instructor-training-list","view training details":"instructor-training-details",
  "certification":"certification-programs","view certification":"certification-programs","certification programs":"certification-programs",
  "workshops":"workshop-event-landing-page","workshops & events":"workshop-event-landing-page","view workshops":"workshop-list","explore workshops":"workshop-list","all workshops":"workshop-list","upcoming events":"workshop-list","upcoming":"workshop-list","view workshop details":"workshop-details","back to workshop":"workshop-details","register now":"workshop-registration","register for this workshop":"workshop-registration",
  "past events":"past-workshops-events","all past events":"past-workshops-events","back to past events":"past-workshops-events","view event gallery":"event-gallery","event gallery":"event-gallery",
  "schedule":"unified-schedule-day-view","view schedule":"unified-schedule-day-view","view class schedule":"unified-schedule-day-view","class schedule":"unified-schedule-class-filter","training schedule":"unified-schedule-day-view","view event calendar":"unified-schedule-month-view","book a class":"unified-schedule-day-view","book a class now":"unified-schedule-day-view",
  "our students":"student-directory","student directory":"student-directory","student activities":"student-activities","articles":"article-list","see more posts":"article-list","read more":"article-details","contact":"contact-us","contact us":"contact-us","contact academy":"contact-us","contact support":"contact-us","faq":"faq","studio policy":"studio-policy","privacy policy":"privacy-policy","terms & conditions":"terms-conditions",
  "back to home":"homepage","go to homepage":"homepage","back to homepage":"homepage","day":"unified-schedule-day-view","week":"unified-schedule-week-view","month":"unified-schedule-month-view","list":"unified-schedule-list-view"
};
Object.assign(links,{
 "explore our classes":"class-list","view class":"class-details","check availability":"unified-schedule-day-view",
 "view studio locations":"studio-locations","view all studios":"studio-locations","view instructors":"instructors-page-01","explore our instructors":"instructors-page-01","meet our instructors":"instructors-page-01","view instructor":"instructor-details","meet the academy team":"instructors-page-01",
 "explore our academy":"academy-landing-page","explore past events":"past-workshops-events","past workshops & events":"past-workshops-events","explore more workshops":"workshop-list","view student activities":"student-activities","explore student directory":"student-directory","view activity gallery":"event-gallery",
 "read article":"article-details","view program":"instructor-training-details","enrol in training":"contact-us","contact academy for assistance":"contact-us","questions? contact academy":"contact-us","need assistance? contact academy":"contact-us","contact studio":"contact-us","back to registration":"workshop-registration",
 "explore learning pathway":"instructor-training-list","upcoming workshops":"workshop-list"
});
const menus:Record<string,[string,string][]>={
 "about us":[["Our Background","our-background"],["Our Approach","our-approach"],["Articles","article-list"],["FAQ","faq"]],
 "classes":[["All Classes","class-list"],["Private Class","class-details"],["Semi Private Class","class-details?type=semi-private"],["Group Class","class-details?type=group"],["Class Schedule","unified-schedule-day-view?category=classes"],["Studio Policy","studio-policy"]],
 "academy":[["About Academy","academy-landing-page"],["Instructor Training","instructor-training-list"],["Certification Programs","certification-programs"],["Workshops & Events","workshop-event-landing-page"],["Training Schedule","unified-schedule-day-view?category=academy"],["Student Activities","student-activities"],["Student Directory","student-directory"]],
};
const menuTitles:Record<string,string>={"about us":"EXPLORE ABOUT US","classes":"EXPLORE CLASSES","academy":"EXPLORE ACADEMY"};
const menuHeight:Record<string,number>={"about us":196,"classes":268,"academy":304};
const menuLeft:Record<string,number>={"about us":372,"classes":486,"academy":586};
Object.assign(links,{"about academy":"academy-landing-page","all activities":"unified-schedule-day-view","studio classes":"unified-schedule-day-view","academy & certification":"unified-schedule-day-view","special events":"unified-schedule-day-view","private class":"class-details","semi private class":"class-details","group class":"class-details","meet more instructors":"instructors-page-01","meet your instructors":"instructors-page-01","view student directory":"student-directory","back to contact":"contact-us","back to payment":"workshop-payment-qris","register again":"workshop-registration","retry payment":"workshop-payment-qris","find us":"studio-location-details","check what to prepare":"studio-policy","check what to prepare.":"studio-policy"});
function localPath(route:string){const [p,q]=route.split("?");return (p==="homepage"?"/":"/"+p+"/")+(q?"?"+q:"");}
function url(route:string){return assetPath(route==="homepage"?"":route+"/");}
const key=(v:string)=>v.toLowerCase().trim().replace(/\s*→$/,"").trim();
function vector(v:VectorNode,i:number):ReactNode {
  const attr:Record<string,string>={};
  const names:Record<string,string>={"stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","fill-rule":"fillRule","clip-rule":"clipRule"};
  for(const [k,val] of Object.entries(v.a))attr[names[k]??k]=val;
  return createElement(v.t,{...attr,key:i},v.c.map(vector));
}
function controlLabel(t:string,route:string):string|undefined{
  const k=key(t);
  if(k==="search workshops"||k==="search by name"||k==="search studio or area"||k==="search training programs"||k==="search name or certificate id"||k==="search articles"||k==="search past events"||k==="search activities"||k==="search frequently asked questions")return "search";
  if(k==="you@example.com")return "email";
  if(k.startsWith("tell us more about your enquiry"))return "textarea";
  if(/^e\.g\.|^enter |^\+62|^your (email|name|message)|^write your message|^type your message/.test(k)){
    if(k.includes("email")||k.includes("@"))return "email";
    if(k.startsWith("+62"))return "tel";
    return "text";
  }
  return undefined;
}
export function DesignPage({route,desktop,mobile,routes}:{route:string;desktop:Screen|null;mobile:Screen|null;routes:string[]}){
  const host=useRef<HTMLDivElement>(null);
  const router=useRouter();
  const [review,setReview]=useState(false);
  const [participant,setParticipant]=useState(true);
  const [heroBusy,setHeroBusy]=useState(false);
  const feedback=useTransientFeedback();
  useEffect(()=>{setReview(new URLSearchParams(window.location.search).has("review"));},[]);
  const [width,setWidth]=useState(0);
  const [menu,setMenu]=useState<string|null>(null);
  const [drawerSection,setDrawerSection]=useState<string|null>(null);
  const [menuExit,setMenuExit]=useState(false);
  const opener=useRef<HTMLElement|null>(null);
  const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const hoverTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const hoverMode=useRef(false);
  function cancelHover(){if(hoverTimer.current)clearTimeout(hoverTimer.current);hoverTimer.current=null;}
  function hoverMenu(name:string){cancelHover();if(closeTimer.current)clearTimeout(closeTimer.current);hoverMode.current=true;setMenuExit(false);setMenu(name);}
  function leaveMenu(){cancelHover();if(hoverMode.current)hoverTimer.current=setTimeout(()=>closeMenu(false),180);}
  function openMenu(name:string){
    cancelHover();if(closeTimer.current)clearTimeout(closeTimer.current);
    if(menu===name&&!menuExit&&!hoverMode.current){closeMenu();return;}
    hoverMode.current=false;
    opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setMenuExit(false);setDrawerSection(null);setMenu(name);
  }
  function closeMenu(restore=true){
    cancelHover();hoverMode.current=false;
    if(closeTimer.current)clearTimeout(closeTimer.current);
    setMenuExit(true);
    closeTimer.current=setTimeout(()=>{setMenu(null);setMenuExit(false);setDrawerSection(null);if(restore)opener.current?.focus({preventScroll:true});},window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:motionTokens.exit);
  }
  useEffect(()=>()=>{if(closeTimer.current)clearTimeout(closeTimer.current);if(hoverTimer.current)clearTimeout(hoverTimer.current);},[]);
  useEffect(()=>{if(menu!=="mobile")return;const saved=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=saved;};},[menu]);
  useEffect(()=>{if(!menu)return;const handler=(e:KeyboardEvent)=>{if(e.key==="Escape"){e.preventDefault();closeMenu();}};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler);},[menu]);
  useEffect(()=>{
    if(!menu||menu==="mobile")return;
    const dismiss=()=>{cancelHover();hoverMode.current=false;if(closeTimer.current)clearTimeout(closeTimer.current);setMenu(null);setMenuExit(false);setDrawerSection(null);};
    const outside=(e:PointerEvent)=>{const target=e.target;if(target instanceof Element&&!target.closest(".approved-dropdown")&&!target.closest("[aria-haspopup=menu]"))dismiss();};
    window.addEventListener("scroll",dismiss,{passive:true});
    window.addEventListener("wheel",dismiss,{passive:true});
    window.addEventListener("resize",dismiss,{passive:true});
    document.addEventListener("pointerdown",outside);
    return()=>{window.removeEventListener("scroll",dismiss);window.removeEventListener("wheel",dismiss);window.removeEventListener("resize",dismiss);document.removeEventListener("pointerdown",outside);};
  },[menu]);
  const [message,setMessage]=useState("");
  const [photo,setPhoto]=useState<string|null>(null);
  const [qty,setQty]=useState(route==="registration-two-participants"?2:1);
  const [bookingName,setBookingName]=useState("");
  const [bookingReady,setBookingReady]=useState(false);
  const [payment,setPayment]=useState("qris");
  const [consent,setConsent]=useState(false);
  const [query,setQuery]=useState("");
  const [day,setDay]=useState(23);
  const [fieldValues,setFieldValues]=useState<Record<string,string>>({});
  const [choice,setChoice]=useState<Record<string,string>>({});
  // Keep demo booking details in memory for this browser tab, not in a backend.
  // Do not persist personal contact data. Only a name and order selection are carried.
  useEffect(()=>{
    try{const saved=JSON.parse(sessionStorage.getItem("ph-demo-booking")||"null");
      if(saved){setQty(Math.max(1,Math.min(8,Number(saved.qty)||1)));setPayment(saved.payment||"qris");setBookingName(String(saved.name||""));}
    }catch{}
    setBookingReady(true);
  },[]);
  function saveBooking(method=payment,name=bookingName){
    try{sessionStorage.setItem("ph-demo-booking",JSON.stringify({qty,payment:method,name}));}catch{}
  }
  useEffect(()=>{if(bookingReady&&(route.startsWith("workshop-registration")||route.startsWith("registration-")||route==="payment-change-method"))saveBooking();},[qty,payment,bookingReady,bookingName,route]);
  useEffect(()=>{if(route.includes("schedule")){const n=Number(new URLSearchParams(location.search).get("day"));if(n>=1&&n<=31)setDay(n);}},[route]);
  const [hero,setHero]=useState(0);
  const [faqOpen,setFaqOpen]=useState<string|null>(null);
  const [faqCategory,setFaqCategory]=useState(0);
  const [faqDelta,setFaqDelta]=useState(0);
  const [expanded,setExpanded]=useState<string|null>(null);
  const [heroSlides,setHeroSlides]=useState<Screen[]>([]);
  const [heroPaused,setHeroPaused]=useState(false);
  const [heroVisible,setHeroVisible]=useState(true);
  const heroRegion=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const el=host.current;if(!el)return;
    const measure=()=>{const next=el.clientWidth;if(next>0)setWidth(old=>old===next?old:next);};
    measure();
    const obs=new ResizeObserver(measure);obs.observe(el);
    return()=>obs.disconnect();
  },[]);
  useEffect(()=>{const fn=(e:KeyboardEvent)=>{if(e.key==="Escape"){setPhoto(null);setExpanded(null);setMessage("");}};document.addEventListener("keydown",fn);return()=>document.removeEventListener("keydown",fn);},[]);
  const isMobile=width>0&&width<768;
  const design=(isMobile?mobile||desktop:desktop||mobile)!;
  const scale=Math.min((width||design.width)/design.width,design.width<700?1.25:1);
  const stageWidth=design.width*scale;
  const go=useCallback((r:string)=>{if(routes.includes(r.split("?")[0])){setMenu(null);router.push(localPath(r));}else setMessage("This preview uses the supplied sample content.");},[routes,router]);
  const goHero=(i:number)=>{if(i===0||heroSlides[(i+3)%3])setHero((i+3)%3);};
  // Keep the navigation and all following sections mounted. Only the hero
  // viewport changes. Preload approved alternate screens and decode their photos.
  const heroBase=route==="homepage"?(isMobile?design.nodes.slice(8,28):design.nodes[0]?.c?.find(n=>n.id==="header-and-hero")?.c?.find(n=>n.id==="hero-slide-1")?.c||[]):[];
  useEffect(()=>{
    if(route!=="homepage"||width===0)return;
    const controller=new AbortController();
    setHero(0);setHeroSlides([]);setHeroBusy(true);
    const load=async(name:string)=>{const r=await fetch(assetPath("design-data/"+name+".json"),{signal:controller.signal});if(!r.ok)throw Error("Slide asset unavailable");return await r.json() as Screen};
    const images=(nodes:DesignNode[]):string[]=>nodes.flatMap(n=>[...(n.t==="image"&&n.src?[n.src]:[]),...images(n.c||[])]);
    (async()=>{
      try{
        let slides:Screen[];
        if(isMobile)slides=await Promise.all([load("hero-slide-02-mobile"),load("hero-slide-03-mobile")]);
        else{
          const d=await load("hero-slideshow-desktop");
          slides=[2,3].map(i=>({...d,nodes:d.nodes[i]?.c?.[0]?.c||[],height:720}));
        }
        const normalized=slides.map(d=>({...d,nodes:isMobile?d.nodes.slice(8,28):d.nodes}));
        await Promise.all([...new Set(normalized.flatMap(d=>images(d.nodes)))].map(src=>{const img=new Image();img.src=assetPath(src);return img.decode().catch(()=>{});}));
        if(!controller.signal.aborted){setHeroSlides([{...design,nodes:heroBase},...normalized]);setHeroBusy(false);}
      }catch{if(!controller.signal.aborted)setHeroBusy(false);}
    })();
    return()=>controller.abort();
  },[route,isMobile,width>0]);
  useEffect(()=>{
    if(route!=="homepage"||!heroRegion.current)return;
    const observer=new IntersectionObserver(([e])=>setHeroVisible(e.isIntersecting),{threshold:.3});
    observer.observe(heroRegion.current);
    return()=>observer.disconnect();
  },[route,width>0]);
  useEffect(()=>{
    if(route!=="homepage"||heroSlides.length!==3||heroPaused||!heroVisible||menu||window.matchMedia("(prefers-reduced-motion: reduce)").matches||document.hidden)return;
    const timer=window.setTimeout(()=>setHero(v=>(v+1)%3),6500);
    return()=>clearTimeout(timer);
  },[route,hero,heroPaused,heroVisible,menu,heroSlides.length]);
  const registration=route.startsWith("workshop-registration")||route.startsWith("registration-")&&!route.includes("confirmation");
  const isContact=route==="contact-us";
  const isSchedule=route.includes("schedule");
  const orderSummary=registration||route.includes("payment")||route==="registration-confirmation";
  function submit(e:FormEvent){e.preventDefault();
    if(registration){
      if(!consent){setMessage("Please accept the Terms & Conditions and Privacy Policy.");return;}
      saveBooking();
      go(payment==="virtual account"?"workshop-payment-virtual-account":payment==="credit / debit card"?"payment-card-handoff":"workshop-payment-qris");
    }else if(isContact){if(!consent){setMessage("Please accept the Privacy Policy.");return;}go("contact-success");}
  }
  function action(t:string,n:DesignNode):{run:()=>void;href?:string;submit?:boolean}|null{
    const k=key(t),y=n.y??0;
    if((y<90&&design.width>700)&&menus[k])return {run:()=>openMenu(k)};
    if(route.startsWith("navigation-drawer")&&menus[k]&&(n.x??0)<45)return {run:()=>openMenu("mobile")};
    if(k==="copy number"&&route.includes("virtual-account"))return {run:()=>setMessage("This virtual account is masked for the demo; no real payment number is available.")};
    if(k==="continue to secure payment")return {run:()=>setExpanded("payment")};
    if(k==="clear all")return {run:()=>{setChoice({});setQuery("");go("unified-schedule-day-view");}};
    if(k==="view details"&&isSchedule)return {run:()=>go(isMobile?"unified-schedule-activity-details":"calendar-activity-details-modal")};
    if(k==="past events / gallery")return {run:()=>go("past-workshops-events")};
    if(k==="all workshops")return {run:()=>go("workshop-list")};
    if(k==="all activities (4)"&&route==="unified-schedule-filter-open")return {run:()=>go("unified-schedule-day-view")};
    if(k==="continue to payment"&&registration)return {run:()=>{},submit:true};
    if((k==="send message"||k==="send enquiry"||k==="submit message")&&isContact)return {run:()=>{},submit:true};
    if((registration||route==="payment-change-method")&&["qris","virtual account","credit / debit card"].includes(k))return {run:()=>setPayment(k)};
    if(registration&&["−","-","+"].includes(k))return {run:()=>setQty(q=>Math.max(1,Math.min(8,q+(k==="+"?1:-1))))};
    if(k==="confirm payment method")return {run:()=>{saveBooking();go(payment==="virtual account"?"workshop-payment-virtual-account":payment==="credit / debit card"?"payment-card-handoff":"workshop-payment-qris");}};
    if((k==="apply voucher"||k==="apply")&&registration)return {run:()=>setMessage("This demo has no valid voucher. Please continue without a voucher.")};
    if(k.includes("check payment")||k==="i have paid"||k==="refresh status")return {run:()=>setExpanded("payment")};
    if(k==="change payment method"||k==="change method")return {run:()=>go("payment-change-method")};
    if(k==="try again"||k==="retry")return {run:()=>go(route.includes("contact")?"contact-us":route.includes("payment")?"workshop-payment-qris":"workshop-list")};
    if(k==="close"||k==="done"||k==="back"||k==="cancel"){return {run:()=>go(route.includes("contact")?"contact-us":route.includes("payment")?"workshop-payment-qris":route.includes("gallery")?"event-gallery":isSchedule||route.includes("calendar-activity")?"unified-schedule-day-view":route.includes("workshop-filter")?"workshop-list":"homepage")};}
    if(k==="filter"&&route==="class-list")return {run:()=>setExpanded("class-filter")};
    if(k==="filter"||k==="filters"||k==="all activities (4)")return {run:()=>go(isSchedule?"unified-schedule-filter-open":"workshop-filter-open")};
    if(k==="reset filters"||k==="clear filters"){return {run:()=>{setQuery("");setChoice({});setMessage("");if(route.includes("filter")||route.includes("results"))go(isSchedule?"unified-schedule-day-view":"workshop-list");}};}
    if(k==="search"&&route.includes("workshop"))return {run:()=>runSearch()};
    if(k==="apply filters")return {run:()=>go(isSchedule?(isMobile?"unified-schedule-class-filter":"unified-schedule-day-view"):"workshop-list")};
    if(k==="today"&&isSchedule)return {run:()=>{setDay(23);if(route.includes("month"))go("unified-schedule-day-view?day=23");}};
    if(isSchedule&&/^\d{1,2}$/.test(k)&&Number(k)>=1&&Number(k)<=31)return {run:()=>{setDay(Number(k));if(route.includes("month"))go("unified-schedule-day-view?day="+k);}};
    if(isSchedule&&["group reformer class","semi private class","corrective exercise for scoliosis"].includes(k))return {run:()=>go(isMobile?"unified-schedule-activity-details":"calendar-activity-details-modal")};
    if(route.startsWith("instructors-page")&&["1","2","3","next","previous"].includes(k)){
      const cur=Number(route.slice(-2));const n=k==="next"?Math.min(3,cur+1):k==="previous"?Math.max(1,cur-1):Number(k);
      return {run:()=>go("instructors-page-0"+n)};
    }
    if(route==="homepage"&&/^0[1-3] \/ 03$/.test(k))return null;
    if(route.includes("faq")&&k.endsWith("?"))return {run:()=>setFaqOpen(faqOpen===t?null:t)};
    if(k==="download e-ticket"||k==="download ticket"){return {run:()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["PILATES HUNTER — DEMO TICKET\nNot valid for admission\nPH-DEMO-270123-001"],{type:"text/plain"}));a.download="pilates-hunter-demo-ticket.txt";a.click();URL.revokeObjectURL(a.href);}};}
    if(k==="add to calendar"){return {run:()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Pilates Hunter//Demo//EN\r\nBEGIN:VEVENT\r\nUID:PH-DEMO-270123-001\r\nDTSTAMP:20261213T000000Z\r\nDTSTART:20270123T020000Z\r\nDTEND:20270123T090000Z\r\nSUMMARY:DEMO - Corrective Exercise for Scoliosis\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n"],{type:"text/calendar"}));a.download="pilates-hunter-demo.ics";a.click();URL.revokeObjectURL(a.href);}};}
    if(k==="get directions"||k==="open in google maps")return {run:()=>window.open("https://www.google.com/maps/search/?api=1&query=Pilates+Hunter","_blank","noopener,noreferrer")};
    const r=links[k];if(r&&routes.includes(r))return {run:()=>{},href:url(r)+(isSchedule&&["day","week","month","list"].includes(k)?"?day="+day:"")};
    return null;
  }
  function runSearch(){
    if(route.includes("workshop")&&query&&!["scoliosis","foam roller","pilates for runner","pilates","corrective exercise"].some(x=>x.includes(query.toLowerCase().trim()))){go("workshop-results-empty");return;}
    setMessage(query?"Showing sample records for "+query:"All sample records");
  }
  // Use sibling geometry to make the complete approved button/input clickable.
  // Assign full rectangle only to a single label. Never claim a whole filter row,
  // status card, form panel or another control's hit area.
  function boxFor(n:DesignNode,siblings:DesignNode[],maxHeight=96){
    const x=n.x??Number(n.s?.left),y=n.y??Number(n.s?.top);
    const inside=(q:DesignNode,b:CSSProperties)=>{
      const qx=q.x??Number(q.s?.left),qy=q.y??Number(q.s?.top);
      return qx>=Number(b.left)+2&&qx<=Number(b.left)+Number(b.width)-2&&qy>=Number(b.top)+4&&qy<=Number(b.top)+Number(b.height)-3;
    };
    return siblings.filter(q=>q.t==="rect"&&q.s&&!q.s.transform&&Number(q.s.width)>=36&&Number(q.s.height)>=26&&Number(q.s.height)<=maxHeight&&inside(n,q.s)&&siblings.filter(z=>z.t==="text"&&inside(z,q.s!)).length===1)
      .map(q=>q.s!).sort((a,b)=>Number(a.width)*Number(a.height)-Number(b.width)*Number(b.height))[0];
  }
  function render(n:DesignNode,i:number,prefix:string,siblings:DesignNode[]=design.nodes,canvas:Screen=design,passive=false):ReactNode{
    const id=prefix+"-"+i, s=n.s||{};
    if(n.t==="group"&&route==="homepage"&&prefix.startsWith("main")&&n.id==="hero-slide-1")return null;
    if(n.t==="group"&&route==="faq"&&n.id==="frequently-asked-questions")return <div key={id} className="design-group" style={s}>{n.c?.map((x,j)=>j>=13&&j<=22||j>=24&&j<=49?null:j===2||j>=50?<div key={j} className="design-group" style={{transform:`translateY(${faqDelta}px)`}}>{render(x,j,id,n.c||[],canvas,passive)}</div>:render(x,j,id,n.c||[],canvas,passive))}</div>;
    if(n.t==="group")return <div key={id} className="design-group" style={s}>{n.c?.map((x,j)=>render(x,j,id,n.c||[],canvas,passive))}</div>;
    if(n.t==="vector"&&n.v){
      // Header Schedule is a direct link; remove its original adjacent chevron only.
      const prev=siblings[i-1];
      const tr=n.v.a?.transform||"";
      const match=tr.match(/translate\(\s*([\d.]+)[ ,]+([\d.]+)/);
      if(prev?.t==="text"&&key(prev.text||"")==="schedule"&&(prev.y??100)<90&&match&&Number(match[2])<72&&Number(match[1])>=Number(prev.x??0)&&Number(match[1])-Number(prev.x??0)<120)return null;
      return <svg key={id} aria-hidden="true" className="design-vector" viewBox={`0 0 ${canvas.width} ${canvas.height}`}><g fill="none">{vector(n.v,0)}</g></svg>;}
    if(n.t==="rect")return <div key={id} className="design-element decoration" style={s}/>;
    if(n.t==="image"&&n.src){
      const src=assetPath(n.src);
      if(!passive&&n.src==="images/e5b9a573aa4313dd838d.webp"&&Number(s.top)<72&&Number(s.left)>0)return <Link key={id} href="/" aria-label="Pilates Hunter home" className="design-element brand-link" style={s}><img src={src} alt="Pilates Hunter" style={{width:"100%",height:"100%",objectFit:n.fit||"contain"}}/></Link>;
      const gallery=!passive&&route==="event-gallery"&&(Number(s.top)>350)&&Number(s.width)>100;
      const img=<img draggable={false} alt="" src={src} style={{width:"100%",height:"100%",objectFit:n.fit||"cover",borderRadius:"inherit"}}/>;
      return gallery?<button key={id} className="design-element design-photo" style={s} aria-label="Open gallery photo" onClick={()=>setPhoto(src)} type="button">{img}</button>:<div key={id} className="design-element decoration" style={s}>{img}</div>;
    }
    if(n.t!=="text")return null;
    const t=n.text||"", k=key(t), f=controlLabel(t,route);
    if(passive)return <span key={id} className="design-element design-text" style={s}>{t}</span>;
    const box=boxFor(n,siblings,f==="textarea"?150:72);
    const inputStyle:CSSProperties=box?{...s,left:box.left,top:box.top,width:box.width,height:box.height,paddingLeft:Math.max(8,Number(s.left)-Number(box.left)),paddingRight:8,borderRadius:box.borderRadius,transform:"none"}:{...s,width:Math.max(40,Math.min(160,canvas.width-Number(s.left)-16)),minHeight:20};
    if(f==="search"){
      return <input key={id} className="design-element design-input" style={{...inputStyle,color:"#201C1D"}} aria-label={t} placeholder={t} value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();if(route.includes("workshop")&&query&&!["scoliosis","foam roller","pilates for runner","pilates"].some(x=>x.includes(query.toLowerCase())))go("workshop-results-empty");else setMessage(query?"Showing sample records for "+query:"All sample records");}}}/>;
    }
    if(f&&(registration||isContact)){
      const required=f==="email"||(registration&&f==="tel")||/nadia|wijaya|first name|last name|full name/i.test(t)||f==="textarea";
      const isName=registration&&k==="e.g. nadia putri";
      if(f==="textarea")return <textarea key={id} className="design-element design-input" style={{...inputStyle,paddingBlock:12,resize:"none"}} aria-label="Message" placeholder={t} required value={fieldValues[id]||""} onChange={e=>setFieldValues(v=>({...v,[id]:e.target.value}))}/>;
      return <input key={id} type={f} className="design-element design-input" style={{...inputStyle,color:"#201C1D"}} placeholder={t} aria-label={t} required={required} value={isName?bookingName:fieldValues[id]||""} onChange={e=>{if(isName)setBookingName(e.target.value);else setFieldValues(v=>({...v,[id]:e.target.value}));}}/>;
    }
    if((registration||isContact)&&k.startsWith("i agree to")||registration&&k==="i am the participant"){
      const isParticipant=k==="i am the participant";
      return <label key={id} className="design-element design-check-label" style={s}><input type="checkbox" checked={isParticipant?participant:consent} onChange={e=>isParticipant?setParticipant(e.target.checked):setConsent(e.target.checked)} required={!isParticipant}/><span>{t}</span></label>;
    }
    if(isContact&&k==="select an enquiry type")return <select key={id} className="design-element design-input design-select" style={inputStyle} aria-label={t} required value={choice[id]||""} onChange={e=>setChoice(v=>({...v,[id]:e.target.value}))}><option value="">{t}</option>{["Studio enquiries","Academy & workshops","Existing bookings","Other"].map(x=><option key={x}>{x}</option>)}</select>;
    if(k.startsWith("all categories")||k==="all locations"||k==="all studio locations"||k==="all statuses"||k==="all instructors"||k==="all programs"||k==="all years"||k==="all levels"||k==="select your experience"){
      const choices=k.includes("location")?["Kelapa Gading","BSD","Kemang","Menteng","Pakubuwono"]:k.includes("categor")?["Corrective Exercise","Movement & Props","Sports & Fitness"]:k.includes("status")?["Registration open","Early bird","Limited seats"]:k.includes("experience")||k.includes("level")?["Beginner","Intermediate","Advanced"]:k.includes("year")?["2026","2027"]:k.includes("instructor")?["Venven","Nesia","Dina"]:["All Population Mat","All Population Reformer"];
      return <select key={id} className="design-element design-input design-select" style={inputStyle} aria-label={t} value={choice[id]||t} onChange={e=>{setChoice(v=>({...v,[id]:e.target.value}));if(!registration)setMessage("Filter selected: "+e.target.value+" (sample preview)");}}><option>{t}</option>{choices.map(c=><option key={c}>{c}</option>)}</select>;
    }
    const a=action(t,n);
    let display=t;
    if(orderSummary&&/^registration fee × \d$/.test(k))display="Registration fee × "+qty;
    if(orderSummary&&/^for \d participant/.test(k))display="For "+qty+" participant"+(qty===1?"":"s");
    if(orderSummary&&/^idr (1,850,000|3,700,000)$/.test(k))display="IDR "+(1850000*qty).toLocaleString("en-US");
    if(orderSummary&&!registration&&k==="nadia putri"&&bookingName)display=bookingName;
    if(orderSummary&&/^\d participant · paid in full$/.test(k))display=qty+" participant"+(qty===1?"":"s")+" · Paid in full";
    if(registration&&/^\d$/.test(k)&&Number(s.fontSize)>=15&&((canvas.width>700&&Math.abs((n.y??0)-914)<3)||(canvas.width<700&&Math.abs((n.y??0)-852)<3)))display=String(qty);
    if(isSchedule&&k==="saturday, 23 january 2027")display=new Intl.DateTimeFormat("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(2027,0,day)));
    if(isSchedule&&k==="3 activities · all times in wib"&&day!==23)display="Sample activities · All times in WIB";
    const active=(registration||route==="payment-change-method")&&k===payment||isSchedule&&/^\d+$/.test(k)&&Number(k)===day;
    if(a){
      const style:CSSProperties=box?{left:box.left,top:box.top,width:box.width,height:box.height,borderRadius:box.borderRadius}:s;
      const content=box?<span className="target-label" style={{...s,left:Number(s.left)-Number(box.left),top:Number(s.top)-Number(box.top)}}>{display}</span>:display;
      const headerNav=canvas.width>700&&(n.y??100)<90&&!!menus[k];
      const cls="design-element design-link "+(box?"design-target ":"")+(active?"active-control ":"")+(headerNav?"header-menu-trigger ":"")+(headerNav&&menu===k?"menu-open":"");
      const kind=motionKind(t,canvas.width>700&&(n.y??100)<90,box);
      if(a.href)return <Link key={id} className={cls} data-motion={kind} style={style} href={a.href.slice((process.env.NEXT_PUBLIC_BASE_PATH??"").length)||"/"} prefetch={false}>{content}</Link>;
      return <button key={id} type={a.submit?"submit":"button"} className={cls} data-motion={kind} data-ack={feedback.active===id?"true":undefined} style={style} aria-expanded={headerNav?menu===k&&!menuExit:undefined} aria-haspopup={headerNav?"menu":undefined} onPointerEnter={headerNav?e=>{if(e.pointerType==="mouse"&&window.matchMedia("(hover:hover) and (pointer:fine)").matches)hoverMenu(k);}:undefined} onPointerLeave={headerNav?e=>{if(e.pointerType==="mouse")leaveMenu();}:undefined} onKeyDown={headerNav?e=>{if(e.key==="ArrowDown"){e.preventDefault();openMenu(k);requestAnimationFrame(()=>document.querySelector<HTMLElement>(".approved-dropdown a")?.focus());}}:undefined} onClick={()=>{feedback.acknowledge(id);a.run();}}>{content}{headerNav&&<span className="ph-header-arrow-target" aria-hidden="true"/>}</button>;
    }
    return <span key={id} className="design-element design-text" style={s}>{display}</span>;
  }
  // State screens contain intentionally dimmed base artwork. Do not expose
  // background controls while a dialog or filter sheet owns the interaction.
  const overlayIndex=design.nodes.findIndex(n=>n.t==="rect"&&Number(n.s?.width)>=design.width*.95&&Number(n.s?.height)>=design.height*.95&&Number(n.s?.opacity)>0&&Number(n.s?.opacity)<1&&["#201C1D","#000000","#000"].includes(String(n.s?.background)));
  const interactionIndex=design.nodes.findIndex(n=>n.t==="group"&&n.id==="interaction-state");
  const filterIndex=design.nodes.findIndex(n=>n.t==="group"&&n.id==="activity-filter-open");
  const modalIndex=overlayIndex>=0?overlayIndex:interactionIndex>=0?interactionIndex:filterIndex;
  const modalPreview=modalIndex>=0;
  const pageHeight=design.height+(route==="faq"?faqDelta:0);
  return <main ref={host} className="design-host" data-layout-ready={width>0?"true":"false"}>
    <div className="design-frame" style={{width:stageWidth,height:pageHeight*scale,visibility:width>0?"visible":"hidden"}}>
      <form onSubmit={submit} className="design-stage" style={{width:design.width,height:pageHeight,transform:`scale(${scale})`}}>
        {design.nodes.map((n,i)=>route==="homepage"&&isMobile&&i>=8&&i<28?null:route==="faq"&&isMobile&&(i>=16&&i<=18||i>=20&&i<=52)?null:route==="faq"&&isMobile&&i>=53?<div key={i} className="design-group" style={{transform:`translateY(${faqDelta}px)`}}>{render(n,i,"main",design.nodes,design)}</div>:render(n,i,"main",design.nodes,design,modalPreview&&i<modalIndex))}
        {route==="faq"&&<><FaqCategories mobile={isMobile} value={faqCategory} onChange={setFaqCategory}/><FaqAccordion mobile={isMobile} query={query} category={faqCategory} onDelta={setFaqDelta}/></>}
        {route==="homepage"&&<div className="ph-hero-region" ref={heroRegion} role="region" aria-roledescription="carousel" aria-label="Explore Pilates Hunter" style={{height:isMobile?682:720,clipPath:`inset(${isMobile?72:88}px 0 0 0)`}} onMouseEnter={()=>setHeroPaused(true)} onMouseLeave={()=>setHeroPaused(false)} onFocusCapture={()=>setHeroPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setHeroPaused(false);}}>
          {(heroSlides.length===3?heroSlides:[{...design,nodes:heroBase}]).map((slide,index)=><div key={index} className={"ph-hero-slide"+(index===hero?" is-active":"")+(index===hero&&index>0?" hero-replacement":"")} aria-hidden={index!==hero} inert={index!==hero} style={{width:slide.width,height:isMobile?682:720}}>
            {slide.nodes.map((n,i)=>render(n,i,"slide-"+index,slide.nodes,{...slide,height:isMobile?682:720},index!==hero))}
          </div>)}
          <div className="ph-hero-controls">
            <button type="button" className="hero-hit-target" data-motion="icon" style={isMobile?{left:274,top:618,width:44,height:44}:{left:1254,top:641,width:50,height:50}} aria-label="Previous hero" disabled={heroBusy} onClick={()=>goHero(hero-1)}/>
            <button type="button" className="hero-hit-target" data-motion="icon" style={isMobile?{left:326,top:618,width:44,height:44}:{left:1310,top:641,width:50,height:50}} aria-label="Next hero" disabled={heroBusy} onClick={()=>goHero(hero+1)}/>
            {[0,1,2].map(i=><button type="button" key={i} aria-label={"Slide "+(i+1)} aria-current={hero===i?"true":undefined} className="hero-hit-target" data-motion="indicator" style={isMobile?{left:17+i*24,top:620,width:24,height:32}:{left:74+i*36,top:648,width:36,height:32}} disabled={heroBusy&&i!==0} onClick={()=>goHero(i)}/>)}
          </div>
        </div>}
        {!modalPreview&&isMobile&&mobile&&mobile.width<700&&!route.includes("drawer")&&<button type="button" aria-label="Open navigation" className="hero-hit-target" data-motion="icon" style={{left:326,top:14,width:44,height:44,borderRadius:10}} onClick={()=>openMenu("mobile")}/>}

      </form>
    </div>
    {menu&&menu!=="mobile"&&<div className={"nav-popover-layer"+(menuExit?" closing":"")} onClick={()=>closeMenu()}>
      <nav className="approved-dropdown" aria-label={menuTitles[menu]} style={{left:"calc(50% - "+(720*scale)+"px + "+((menuLeft[menu]||372)*scale)+"px)",top:72*scale,width:290,height:menuHeight[menu]||196,transform:`scale(${scale})`,transformOrigin:"top left"}} onPointerEnter={cancelHover} onPointerLeave={leaveMenu} onClick={e=>e.stopPropagation()}>
        <div className="dropdown-heading">{menuTitles[menu]}</div>
        {menus[menu]?.map(([label,r],i)=><Link key={label} className={i===0?"selected":""} href={localPath(r)} onClick={()=>closeMenu(false)}>{label}</Link>)}
      </nav>
    </div>}
    {menu==="mobile"&&<div className={"approved-drawer-layer"+(menuExit?" closing":"")} onClick={()=>closeMenu()}>
      <nav className="approved-drawer" aria-label="Main navigation" onClick={e=>e.stopPropagation()}>
        <header className="drawer-header"><Link href="/" onClick={()=>closeMenu(false)}><img src={assetPath("images/e5b9a573aa4313dd838d.webp")} alt="Pilates Hunter"/></Link><Link className="drawer-book" href={localPath("unified-schedule-day-view")} onClick={()=>closeMenu(false)}>Book a Class</Link><button className="drawer-close" type="button" aria-label="Close navigation" onClick={()=>closeMenu()}>×</button></header>
        <div className={"drawer-body"+(drawerSection?" section-open":"")}>
          {[["Home","homepage"],["About Us","our-background"],["Classes","class-list"],["Academy","academy-landing-page"],["Schedule","unified-schedule-day-view"],["Instructors","instructors-page-01"],["Locations","studio-locations"],["Contact","contact-us"]].map(([label,r])=>{
            const k=key(label),items=menus[k],sub=k==="academy"&&items?[...items.slice(0,5),items[6],items[5]]:items,isOpen=drawerSection===k;
            return <div key={label} className="drawer-section">{sub?<><button type="button" className={"drawer-row"+(isOpen?" selected":"")} aria-expanded={isOpen} onClick={()=>setDrawerSection(isOpen?null:k)}>{label}<span className={"nav-chevron"+(isOpen?" open":"")}/></button><div className={"drawer-subgrid"+(isOpen?" open":"")} inert={!isOpen}><div>{sub.map(([l,x])=><Link key={l} href={localPath(x)} onClick={()=>closeMenu(false)}>{l}</Link>)}</div></div></>:<Link className="drawer-row" href={localPath(r)} onClick={()=>closeMenu(false)}>{label}</Link>}</div>;
          })}
          <Link className="drawer-bottom-cta" href={localPath("unified-schedule-day-view")} onClick={()=>closeMenu(false)}>Book a Class</Link>
          <div className="drawer-app-caption">Download Our App</div>
        </div>
      </nav>
    </div>}
    {message&&<aside className="demo-toast" role="status">{message}<button type="button" aria-label="Dismiss" onClick={()=>setMessage("")}>×</button></aside>}
    {photo&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery photo" onClick={()=>setPhoto(null)}><button type="button" className="close" onClick={()=>setPhoto(null)} aria-label="Close gallery">×</button><img src={photo} alt="Illustrative event gallery photo" onClick={e=>e.stopPropagation()}/></div>}
    {expanded==="class-filter"&&<div className="menu-backdrop" onClick={()=>setExpanded(null)}><section className="native-menu payment-dialog" role="dialog" aria-modal="true" aria-label="Class filters" onClick={e=>e.stopPropagation()}><h2>Class types</h2>{["All Classes","Private Classes","Semi Private Classes","Group Classes"].map(c=><button key={c} onClick={()=>{setChoice(v=>({...v,classType:c}));setExpanded(null);}}>{c}</button>)}<button onClick={()=>setExpanded(null)}>Close</button></section></div>}
    {expanded==="payment"&&<div className="menu-backdrop" onClick={()=>setExpanded(null)}><section className="native-menu payment-dialog" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><h2>Demo payment status</h2><p>No real payment has been processed. Choose a sample outcome.</p><button onClick={()=>go("registration-confirmation")}>Simulate success</button><button onClick={()=>go("payment-failed")}>Simulate failure</button><button onClick={()=>go("payment-expired")}>Simulate expiry</button><button onClick={()=>setExpanded(null)}>Cancel</button></section></div>}
    {faqOpen&&<aside className="demo-toast" role="status">{faqOpen}<button onClick={()=>{setFaqOpen(null);go("faq-booking-expanded");}}>View sample answer</button><button onClick={()=>setFaqOpen(null)} aria-label="Close">×</button></aside>}
    {review&&<details className="review-index"><summary>Preview screens</summary><div>{routes.map(r=><a href={url(r)} key={r}>{r.replaceAll("-"," ")}</a>)}</div></details>}
  </main>;
}
