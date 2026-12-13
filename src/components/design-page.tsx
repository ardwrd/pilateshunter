"use client";
import React,{useState,useEffect,useRef,useCallback,createElement} from "react";
import type {CSSProperties,FormEvent,ReactNode} from "react";
import type {Screen,DesignNode,VectorNode} from "@/lib/design";
import {assetPath} from "@/lib/asset-path";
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
const menus:Record<string,[string,string][]>={
 "about us":[["Our Background","our-background"],["Our Approach","our-approach"],["Articles","article-list"]],
 "classes":[["All Classes","class-list"],["Class Schedule","unified-schedule-class-filter"]],
 "academy":[["Academy","academy-landing-page"],["Instructor Training","instructor-training-list"],["Certification","certification-programs"],["Workshops & Events","workshop-event-landing-page"],["Student Directory","student-directory"],["Student Activities","student-activities"]],
 "schedule":[["All Activities","unified-schedule-day-view"],["Studio Classes","unified-schedule-class-filter"],["Monthly Calendar","unified-schedule-month-view"]]
};
function url(route:string){return assetPath(route==="homepage"?"":route+"/");}
const key=(v:string)=>v.toLowerCase().trim().replace(/\s*→$/,"");
function vector(v:VectorNode,i:number):ReactNode {
  const attr:Record<string,string>={};
  const names:Record<string,string>={"stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","fill-rule":"fillRule","clip-rule":"clipRule"};
  for(const [k,val] of Object.entries(v.a))attr[names[k]??k]=val;
  return createElement(v.t,{...attr,key:i},v.c.map(vector));
}
function controlLabel(t:string,route:string):string|undefined{
  const k=key(t);
  if(k==="search workshops"||k==="search by name"||k==="search studio or area"||k==="search training programs"||k==="search name or certificate id"||k==="search articles")return "search";
  if(/^e\.g\.|^enter |^\+62 812|^your (email|name|message)|^write your message|^type your message/.test(k)){
    if(k.includes("email")||k.includes("@"))return "email";
    if(k.startsWith("+62"))return "tel";
    return "text";
  }
  return undefined;
}
export function DesignPage({route,desktop,mobile,routes}:{route:string;desktop:Screen|null;mobile:Screen|null;routes:string[]}){
  const host=useRef<HTMLDivElement>(null);
  const [width,setWidth]=useState(1440);
  const [menu,setMenu]=useState<string|null>(null);
  const [message,setMessage]=useState("");
  const [photo,setPhoto]=useState<string|null>(null);
  const [qty,setQty]=useState(1);
  const [payment,setPayment]=useState("qris");
  const [consent,setConsent]=useState(false);
  const [query,setQuery]=useState("");
  const [day,setDay]=useState(23);
  const [fieldValues,setFieldValues]=useState<Record<string,string>>({});
  const [choice,setChoice]=useState<Record<string,string>>({});
  const [hero,setHero]=useState(0);
  const [faqOpen,setFaqOpen]=useState<string|null>(null);
  const [expanded,setExpanded]=useState<string|null>(null);
  const [heroData,setHeroData]=useState<Screen|null>(null);
  useEffect(()=>{const el=host.current;if(!el)return;const obs=new ResizeObserver(([e])=>setWidth(e.contentRect.width));obs.observe(el);return()=>obs.disconnect();},[]);
  useEffect(()=>{const fn=(e:KeyboardEvent)=>{if(e.key==="Escape"){setMenu(null);setPhoto(null);setExpanded(null);setMessage("");}};document.addEventListener("keydown",fn);return()=>document.removeEventListener("keydown",fn);},[]);
  const isMobile=width<768;
  const design=(isMobile?mobile||desktop:desktop||mobile)!;
  const scale=Math.min(width/design.width,design.width<700?1.25:1);
  const stageWidth=design.width*scale;
  const go=useCallback((r:string)=>{if(routes.includes(r)){window.location.assign(url(r));}else setMessage("This preview uses the supplied sample content.");},[routes]);
  const goHero=async(i:number)=>{
    setHero(i);
    if(i===0){setHeroData(null);return;}
    if(!isMobile){setMessage("The additional approved desktop hero compositions are available in the slideshow preview.");go("hero-slideshow");return;}
    try{const response=await fetch(assetPath("design-data/hero-slide-0"+(i+1)+"-mobile.json"));if(!response.ok)throw Error();setHeroData(await response.json());}catch{setMessage("Unable to load hero preview.");}
  };
  const registration=route.startsWith("workshop-registration")||route.startsWith("registration-")&&!route.includes("confirmation");
  const isContact=route==="contact-us";
  const isSchedule=route.includes("schedule");
  function submit(e:FormEvent){e.preventDefault();
    if(registration){
      if(!consent){setMessage("Please accept the Terms & Conditions and Privacy Policy.");return;}
      go(payment==="virtual account"?"workshop-payment-virtual-account":payment==="credit / debit card"?"payment-card-handoff":"workshop-payment-qris");
    }else if(isContact){go("contact-success");}
  }
  function action(t:string,n:DesignNode):{run:()=>void;href?:string;submit?:boolean}|null{
    const k=key(t),y=n.y??0;
    if((y<90&&design.width>700)&&menus[k])return {run:()=>setMenu(menu===k?null:k)};
    if(k==="continue to payment"&&registration)return {run:()=>{},submit:true};
    if((k==="send message"||k==="send enquiry"||k==="submit message")&&isContact)return {run:()=>{},submit:true};
    if(registration&&["qris","virtual account","credit / debit card"].includes(k))return {run:()=>setPayment(k)};
    if(registration&&["−","-","+"].includes(k))return {run:()=>setQty(q=>Math.max(1,Math.min(8,q+(k==="+"?1:-1))))};
    if(k==="apply voucher")return {run:()=>setMessage("This demo has no valid voucher. Please continue without a voucher.")};
    if(k.includes("check payment")||k==="i have paid"||k==="refresh status")return {run:()=>setExpanded("payment")};
    if(k==="change payment method"||k==="change method")return {run:()=>go("payment-change-method")};
    if(k==="try again"||k==="retry")return {run:()=>go(route.includes("contact")?"contact-us":route.includes("payment")?"workshop-payment-qris":"workshop-list")};
    if(k==="close"||k==="done"||k==="back"){return {run:()=>go(route.includes("contact")?"contact-us":route.includes("payment")?"workshop-payment-qris":route.includes("gallery")?"event-gallery":"homepage")};}
    if(k==="filter"||k==="filters"||k==="all activities (4)")return {run:()=>go(isSchedule?"unified-schedule-filter-open":"workshop-filter-open")};
    if(k==="reset filters"||k==="clear filters"){return {run:()=>{setQuery("");setChoice({});setMessage("");if(route.includes("filter")||route.includes("results"))go(isSchedule?"unified-schedule-day-view":"workshop-list");}};}
    if(k==="apply filters")return {run:()=>go(isSchedule?"unified-schedule-class-filter":"workshop-list")};
    if(k==="today"&&isSchedule)return {run:()=>{setDay(23);if(route.includes("month"))go("unified-schedule-day-view");}};
    if(isSchedule&&/^\d{1,2}$/.test(k)&&Number(k)>=1&&Number(k)<=31)return {run:()=>setDay(Number(k))};
    if(isSchedule&&["group reformer class","semi private class","corrective exercise for scoliosis"].includes(k))return {run:()=>go("calendar-activity-details-modal")};
    if(route.startsWith("instructors-page")&&["1","2","3","next","previous"].includes(k)){
      const cur=Number(route.slice(-2));const n=k==="next"?Math.min(3,cur+1):k==="previous"?Math.max(1,cur-1):Number(k);
      return {run:()=>go("instructors-page-0"+n)};
    }
    if(route==="homepage"&&/^0[1-3] \/ 03$/.test(k))return {run:()=>void goHero((hero+1)%3)};
    if(route.includes("faq")&&k.endsWith("?"))return {run:()=>setFaqOpen(faqOpen===t?null:t)};
    if(k==="download e-ticket"||k==="download ticket"){return {run:()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["PILATES HUNTER — DEMO TICKET\nNot valid for admission\nPH-DEMO-270123-001"],{type:"text/plain"}));a.download="pilates-hunter-demo-ticket.txt";a.click();URL.revokeObjectURL(a.href);}};}
    if(k==="add to calendar"){return {run:()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Pilates Hunter//Demo//EN\r\nBEGIN:VEVENT\r\nUID:PH-DEMO-270123-001\r\nDTSTAMP:20261213T000000Z\r\nDTSTART:20270123T020000Z\r\nDTEND:20270123T090000Z\r\nSUMMARY:DEMO - Corrective Exercise for Scoliosis\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n"],{type:"text/calendar"}));a.download="pilates-hunter-demo.ics";a.click();URL.revokeObjectURL(a.href);}};}
    const r=links[k];if(r&&routes.includes(r))return {run:()=>{},href:url(r)};
    return null;
  }
  function render(n:DesignNode,i:number,prefix:string):ReactNode{
    const id=prefix+"-"+i, s=n.s||{};
    if(n.t==="group")return <div key={id} className="design-group" style={s}>{n.c?.map((x,j)=>render(x,j,id))}</div>;
    if(n.t==="vector"&&n.v)return <svg key={id} aria-hidden="true" className="design-vector" viewBox={`0 0 ${design.width} ${design.height}`}><g fill="none">{vector(n.v,0)}</g></svg>;
    if(n.t==="rect")return <div key={id} className="design-element decoration" style={s}/>;
    if(n.t==="image"&&n.src){
      const src=assetPath(n.src);
      const gallery=route==="event-gallery"&&(Number(s.top)>350)&&Number(s.width)>100;
      const img=<img draggable={false} alt="" src={src} style={{width:"100%",height:"100%",objectFit:n.fit||"cover",borderRadius:"inherit"}}/>;
      return gallery?<button key={id} className="design-element design-photo" style={s} aria-label="Open gallery photo" onClick={()=>setPhoto(src)} type="button">{img}</button>:<div key={id} className="design-element decoration" style={s}>{img}</div>;
    }
    if(n.t!=="text")return null;
    const t=n.text||"", k=key(t), f=controlLabel(t,route);
    if(f==="search"){
      return <input key={id} className="design-element design-input" style={{...s,width:Math.min(250,design.width-Number(s.left)-24),color:"#201C1D"}} aria-label={t} placeholder={t} value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();if(route.includes("workshop")&&query&&!["scoliosis","foam roller","pilates for runner","pilates"].some(x=>x.includes(query.toLowerCase())))go("workshop-results-empty");else setMessage(query?"Showing sample records for "+query:"All sample records");}}}/>;
    }
    if(f&&(registration||isContact)){
      const required=f==="email"||f==="tel"||/nadia putri|first name|last name|full name/i.test(t);
      return <input key={id} type={f} className="design-element design-input" style={{...s,width:Math.min(design.width<700?290:300,design.width-Number(s.left)-20),color:"#201C1D"}} placeholder={t} aria-label={t} required={required} value={fieldValues[id]||""} onChange={e=>setFieldValues(v=>({...v,[id]:e.target.value}))}/>;
    }
    if(registration&&k.startsWith("i agree to the terms")){
      return <label key={id} className="design-element native-consent" style={s}><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} required/>{t}</label>;
    }
    if(k.startsWith("all categories")||k==="all locations"||k==="all studio locations"||k==="all statuses"||k==="all instructors"||k==="all programs"||k==="all years"||k==="all levels"||k==="select your experience"){
      const choices=k.includes("location")?["Kelapa Gading","BSD","Kemang","Menteng","Pakubuwono"]:k.includes("categor")?["Corrective Exercise","Movement & Props","Sports & Fitness"]:k.includes("status")?["Registration open","Early bird","Limited seats"]:k.includes("experience")||k.includes("level")?["Beginner","Intermediate","Advanced"]:k.includes("year")?["2026","2027"]:k.includes("instructor")?["Venven","Nesia","Dina"]:["All Population Mat","All Population Reformer"];
      return <select key={id} className="design-element design-input design-select" style={s} aria-label={t} value={choice[id]||t} onChange={e=>{setChoice(v=>({...v,[id]:e.target.value}));if(!registration)setMessage("Filter selected: "+e.target.value+" (sample preview)");}}><option>{t}</option>{choices.map(c=><option key={c}>{c}</option>)}</select>;
    }
    const a=action(t,n);
    let display=t;
    if(registration&&/^registration fee × \d$/.test(k))display="Registration fee × "+qty;
    if(registration&&/^for \d participant/.test(k))display="For "+qty+" participant"+(qty===1?"":"s");
    if(registration&&k==="idr 1,850,000")display="IDR "+(1850000*qty).toLocaleString("en-US");
    const active=registration&&k===payment||isSchedule&&/^\d+$/.test(k)&&Number(k)===day;
    if(a?.href)return <a key={id} className="design-element design-link" style={s} href={a.href}>{display}</a>;
    if(a)return <button key={id} type={a.submit?"submit":"button"} className={"design-element design-link"+(active?" active-control":"")} style={s} onClick={a.run}>{display}</button>;
    return <span key={id} className="design-element design-text" style={s}>{display}</span>;
  }
  return <main ref={host} className="design-host">
    <div className="design-frame" style={{width:stageWidth,height:design.height*scale}}>
      <form onSubmit={submit} className="design-stage" style={{width:design.width,height:design.height,transform:`scale(${scale})`}}>
        {design.nodes.map((n,i)=>render(n,i,"main"))}
        {heroData&&route==="homepage"&&isMobile&&<div className="hero-replacement" style={{width:heroData.width,height:heroData.height}}>{heroData.nodes.map((n,i)=>render(n,i,"hero"))}</div>}
        {isMobile&&mobile&&mobile.width<700&&!route.includes("drawer")&&<button type="button" aria-label="Open navigation" className="mobile-menu-button" onClick={()=>setMenu("mobile")}>☰</button>}
        {route==="homepage"&&!isMobile&&<><button type="button" className="hero-hit-target" style={{left:1254,top:641,width:50,height:50}} aria-label="Previous hero" onClick={()=>void goHero((hero+2)%3)}/><button type="button" className="hero-hit-target" style={{left:1310,top:641,width:50,height:50}} aria-label="Next hero" onClick={()=>void goHero((hero+1)%3)}/></>}
      </form>
    </div>
    {menu&&<div className="menu-backdrop" onClick={()=>setMenu(null)}><nav className={"native-menu"+(menu==="mobile"?" drawer":"")} aria-label="Main navigation" onClick={e=>e.stopPropagation()}><button className="close" type="button" aria-label="Close navigation" onClick={()=>setMenu(null)}>×</button>
      {menu==="mobile"?<>{[["Home","homepage"],["About Us","our-background"],["Classes","class-list"],["Academy","academy-landing-page"],["Schedule","unified-schedule-day-view"],["Instructors","instructors-page-01"],["Locations","studio-locations"],["Contact","contact-us"]].map(([label,r])=><div key={r}>{menus[key(label)]?<details><summary>{label}</summary>{menus[key(label)].map(([l,x])=><a key={x} href={url(x)}>{l}</a>)}</details>:<a href={url(r)}>{label}</a>}</div>)}<a href={url("unified-schedule-day-view")} className="menu-cta">Book a Class</a></>:menus[menu]?.map(([label,r])=><a key={r} href={url(r)}>{label}</a>)}
    </nav></div>}
    {message&&<aside className="demo-toast" role="status">{message}<button type="button" aria-label="Dismiss" onClick={()=>setMessage("")}>×</button></aside>}
    {photo&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery photo" onClick={()=>setPhoto(null)}><button type="button" className="close" onClick={()=>setPhoto(null)} aria-label="Close gallery">×</button><img src={photo} alt="Illustrative event gallery photo" onClick={e=>e.stopPropagation()}/></div>}
    {expanded==="payment"&&<div className="menu-backdrop" onClick={()=>setExpanded(null)}><section className="native-menu payment-dialog" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><h2>Demo payment status</h2><p>No real payment has been processed. Choose a sample outcome.</p><button onClick={()=>go("registration-confirmation")}>Simulate success</button><button onClick={()=>go("payment-failed")}>Simulate failure</button><button onClick={()=>go("payment-expired")}>Simulate expiry</button><button onClick={()=>setExpanded(null)}>Cancel</button></section></div>}
    {faqOpen&&<aside className="demo-toast" role="status">{faqOpen}<button onClick={()=>{setFaqOpen(null);go("faq-booking-expanded");}}>View sample answer</button><button onClick={()=>setFaqOpen(null)} aria-label="Close">×</button></aside>}
    <details className="review-index"><summary>Preview screens</summary><div>{routes.map(r=><a href={url(r)} key={r}>{r.replaceAll("-"," ")}</a>)}</div></details>
  </main>;
}
