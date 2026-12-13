"use client";
import React,{useState,useEffect,useRef,useCallback,createElement} from "react";
import type {CSSProperties,FormEvent,ReactNode} from "react";
import type {Screen,DesignNode,VectorNode} from "@/lib/design";
import {assetPath} from "@/lib/asset-path";
import Link from "next/link";
import {useRouter} from "next/navigation";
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
 "about us":[["Our Background","our-background"],["Our Approach","our-approach"],["Articles","article-list"]],
 "classes":[["All Classes","class-list"],["Class Schedule","unified-schedule-class-filter"]],
 "academy":[["Academy","academy-landing-page"],["Instructor Training","instructor-training-list"],["Certification","certification-programs"],["Workshops & Events","workshop-event-landing-page"],["Student Directory","student-directory"],["Student Activities","student-activities"]],
 "schedule":[["All Activities","unified-schedule-day-view"],["Studio Classes","unified-schedule-class-filter"],["Monthly Calendar","unified-schedule-month-view"]]
};
function localPath(route:string){return route==="homepage"?"/":"/"+route+"/";}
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
  useEffect(()=>{setReview(new URLSearchParams(window.location.search).has("review"));},[]);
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
  const go=useCallback((r:string)=>{if(routes.includes(r)){setMenu(null);router.push(localPath(r));}else setMessage("This preview uses the supplied sample content.");},[routes,router]);
  const goHero=(i:number)=>setHero((i+3)%3);
  useEffect(()=>{
    if(route!=="homepage"||hero===0){setHeroData(null);setHeroBusy(false);return;}
    const controller=new AbortController();
    setHeroBusy(true);
    const name=isMobile?"hero-slide-0"+(hero+1)+"-mobile":"hero-slideshow-desktop";
    fetch(assetPath("design-data/"+name+".json"),{signal:controller.signal}).then(r=>{if(!r.ok)throw Error();return r.json() as Promise<Screen>;}).then(data=>{
      if(controller.signal.aborted)return;
      if(!isMobile){const group=data.nodes[hero+1];if(!group?.c)throw Error();data={...data,nodes:group.c};}
      setHeroData(data);setHeroBusy(false);
    }).catch(()=>{if(!controller.signal.aborted){setHeroData(null);setHeroBusy(false);setMessage("Unable to load this slide.");}});
    return()=>controller.abort();
  },[hero,isMobile,route]);
  const registration=route.startsWith("workshop-registration")||route.startsWith("registration-")&&!route.includes("confirmation");
  const isContact=route==="contact-us";
  const isSchedule=route.includes("schedule");
  function submit(e:FormEvent){e.preventDefault();
    if(registration){
      if(!consent){setMessage("Please accept the Terms & Conditions and Privacy Policy.");return;}
      go(payment==="virtual account"?"workshop-payment-virtual-account":payment==="credit / debit card"?"payment-card-handoff":"workshop-payment-qris");
    }else if(isContact){if(!consent){setMessage("Please accept the Privacy Policy.");return;}go("contact-success");}
  }
  function action(t:string,n:DesignNode):{run:()=>void;href?:string;submit?:boolean}|null{
    const k=key(t),y=n.y??0;
    if((y<90&&design.width>700)&&menus[k])return {run:()=>setMenu(menu===k?null:k)};
    if(k==="continue to payment"&&registration)return {run:()=>{},submit:true};
    if((k==="send message"||k==="send enquiry"||k==="submit message")&&isContact)return {run:()=>{},submit:true};
    if((registration||route==="payment-change-method")&&["qris","virtual account","credit / debit card"].includes(k))return {run:()=>setPayment(k)};
    if(registration&&["−","-","+"].includes(k))return {run:()=>setQty(q=>Math.max(1,Math.min(8,q+(k==="+"?1:-1))))};
    if(k==="confirm payment method")return {run:()=>go(payment==="virtual account"?"workshop-payment-virtual-account":payment==="credit / debit card"?"payment-card-handoff":"workshop-payment-qris")};
    if((k==="apply voucher"||k==="apply")&&registration)return {run:()=>setMessage("This demo has no valid voucher. Please continue without a voucher.")};
    if(k.includes("check payment")||k==="i have paid"||k==="refresh status")return {run:()=>setExpanded("payment")};
    if(k==="change payment method"||k==="change method")return {run:()=>go("payment-change-method")};
    if(k==="try again"||k==="retry")return {run:()=>go(route.includes("contact")?"contact-us":route.includes("payment")?"workshop-payment-qris":"workshop-list")};
    if(k==="close"||k==="done"||k==="back"||k==="cancel"){return {run:()=>go(route.includes("contact")?"contact-us":route.includes("payment")?"workshop-payment-qris":route.includes("gallery")?"event-gallery":"homepage")};}
    if(k==="filter"&&route==="class-list")return {run:()=>setExpanded("class-filter")};
    if(k==="filter"||k==="filters"||k==="all activities (4)")return {run:()=>go(isSchedule?"unified-schedule-filter-open":"workshop-filter-open")};
    if(k==="reset filters"||k==="clear filters"){return {run:()=>{setQuery("");setChoice({});setMessage("");if(route.includes("filter")||route.includes("results"))go(isSchedule?"unified-schedule-day-view":"workshop-list");}};}
    if(k==="search"&&route.includes("workshop"))return {run:()=>runSearch()};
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
    if(k==="get directions"||k==="open in google maps")return {run:()=>window.open("https://www.google.com/maps/search/?api=1&query=Pilates+Hunter","_blank","noopener,noreferrer")};
    const r=links[k];if(r&&routes.includes(r))return {run:()=>{},href:url(r)};
    return null;
  }
  function runSearch(){
    if(route.includes("workshop")&&query&&!["scoliosis","foam roller","pilates for runner","pilates","corrective exercise"].some(x=>x.includes(query.toLowerCase().trim()))){go("workshop-results-empty");return;}
    setMessage(query?"Showing sample records for "+query:"All sample records");
  }
  // Use sibling geometry to make the complete approved button/input clickable.
  function boxFor(n:DesignNode,siblings:DesignNode[],maxHeight=96){
    const x=n.x??Number(n.s?.left), y=n.y??Number(n.s?.top);
    return siblings.filter(q=>q.t==="rect"&&q.s&&!q.s.transform&&Number(q.s.width)>=40&&Number(q.s.height)>=26&&Number(q.s.height)<=maxHeight&&x>=Number(q.s.left)&&x<=Number(q.s.left)+Number(q.s.width)&&y>=Number(q.s.top)+4&&y<=Number(q.s.top)+Number(q.s.height)-3)
      .map(q=>q.s!).sort((a,b)=>Number(a.width)*Number(a.height)-Number(b.width)*Number(b.height))[0];
  }
  function render(n:DesignNode,i:number,prefix:string,siblings:DesignNode[]=design.nodes,canvas:Screen=design):ReactNode{
    const id=prefix+"-"+i, s=n.s||{};
    if(n.t==="group")return <div key={id} className="design-group" style={s}>{n.c?.map((x,j)=>render(x,j,id,n.c||[],canvas))}</div>;
    if(n.t==="vector"&&n.v)return <svg key={id} aria-hidden="true" className="design-vector" viewBox={`0 0 ${canvas.width} ${canvas.height}`}><g fill="none">{vector(n.v,0)}</g></svg>;
    if(n.t==="rect")return <div key={id} className="design-element decoration" style={s}/>;
    if(n.t==="image"&&n.src){
      const src=assetPath(n.src);
      const gallery=route==="event-gallery"&&(Number(s.top)>350)&&Number(s.width)>100;
      const img=<img draggable={false} alt="" src={src} style={{width:"100%",height:"100%",objectFit:n.fit||"cover",borderRadius:"inherit"}}/>;
      return gallery?<button key={id} className="design-element design-photo" style={s} aria-label="Open gallery photo" onClick={()=>setPhoto(src)} type="button">{img}</button>:<div key={id} className="design-element decoration" style={s}>{img}</div>;
    }
    if(n.t!=="text")return null;
    const t=n.text||"", k=key(t), f=controlLabel(t,route);
    const box=boxFor(n,siblings,f==="textarea"?150:96);
    const inputStyle:CSSProperties=box?{...s,left:box.left,top:box.top,width:box.width,height:box.height,paddingInline:Math.max(10,Number(s.left)-Number(box.left)),borderRadius:box.borderRadius,transform:"none"}:{...s,width:Math.min(260,canvas.width-Number(s.left)-16),minHeight:22};
    if(f==="search"){
      return <input key={id} className="design-element design-input" style={{...inputStyle,color:"#201C1D"}} aria-label={t} placeholder={t} value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();if(route.includes("workshop")&&query&&!["scoliosis","foam roller","pilates for runner","pilates"].some(x=>x.includes(query.toLowerCase())))go("workshop-results-empty");else setMessage(query?"Showing sample records for "+query:"All sample records");}}}/>;
    }
    if(f&&(registration||isContact)){
      const required=f==="email"||(registration&&f==="tel")||/nadia|wijaya|first name|last name|full name/i.test(t)||f==="textarea";
      if(f==="textarea")return <textarea key={id} className="design-element design-input" style={{...inputStyle,paddingBlock:12,resize:"none"}} aria-label="Message" placeholder={t} required value={fieldValues[id]||""} onChange={e=>setFieldValues(v=>({...v,[id]:e.target.value}))}/>;
      return <input key={id} type={f} className="design-element design-input" style={{...inputStyle,color:"#201C1D"}} placeholder={t} aria-label={t} required={required} value={fieldValues[id]||""} onChange={e=>setFieldValues(v=>({...v,[id]:e.target.value}))}/>;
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
    if(registration&&/^registration fee × \d$/.test(k))display="Registration fee × "+qty;
    if(registration&&/^for \d participant/.test(k))display="For "+qty+" participant"+(qty===1?"":"s");
    if(registration&&k==="idr 1,850,000")display="IDR "+(1850000*qty).toLocaleString("en-US");
    const active=registration&&k===payment||isSchedule&&/^\d+$/.test(k)&&Number(k)===day;
    if(a){
      const style:CSSProperties=box?{left:box.left,top:box.top,width:box.width,height:box.height,borderRadius:box.borderRadius}:s;
      const content=box?<span className="target-label" style={{...s,left:Number(s.left)-Number(box.left),top:Number(s.top)-Number(box.top)}}>{display}</span>:display;
      const cls="design-element design-link "+(box?"design-target ":"")+(active?"active-control":"");
      if(a.href)return <Link key={id} className={cls} style={style} href={a.href.slice((process.env.NEXT_PUBLIC_BASE_PATH??"").length)||"/"} prefetch={false}>{content}</Link>;
      return <button key={id} type={a.submit?"submit":"button"} className={cls} style={style} onClick={a.run}>{content}</button>;
    }
    return <span key={id} className="design-element design-text" style={s}>{display}</span>;
  }
  return <main ref={host} className="design-host">
    <div className="design-frame" style={{width:stageWidth,height:design.height*scale}}>
      <form onSubmit={submit} className="design-stage" style={{width:design.width,height:design.height,transform:`scale(${scale})`}}>
        {design.nodes.map((n,i)=>render(n,i,"main",design.nodes,design))}
        {heroData&&route==="homepage"&&<div key={hero+"-"+isMobile} className="hero-replacement" style={{width:heroData.width,height:isMobile?682:720}}><div className="hero-canvas" style={{width:heroData.width,height:heroData.height}}>{heroData.nodes.map((n,i)=>render(n,i,"hero",heroData.nodes,heroData))}</div></div>}
        {isMobile&&mobile&&mobile.width<700&&!route.includes("drawer")&&<button type="button" aria-label="Open navigation" className="hero-hit-target" style={{left:326,top:14,width:44,height:44,borderRadius:10}} onClick={()=>setMenu("mobile")}/>}
        {route==="homepage"&&<><button type="button" className="hero-hit-target" style={isMobile?{left:274,top:618,width:44,height:44}:{left:1254,top:641,width:50,height:50}} aria-label="Previous hero" disabled={heroBusy} onClick={()=>goHero(hero-1)}/><button type="button" className="hero-hit-target" style={isMobile?{left:326,top:618,width:44,height:44}:{left:1310,top:641,width:50,height:50}} aria-label="Next hero" disabled={heroBusy} onClick={()=>goHero(hero+1)}/>{[0,1,2].map(i=><button type="button" key={i} aria-label={"Slide "+(i+1)} className="hero-hit-target" style={isMobile?{left:15+i*24,top:620,width:24,height:32}:{left:74+i*36,top:648,width:36,height:32}} onClick={()=>goHero(i)}/>)}</>}

      </form>
    </div>
    {menu&&<div className="menu-backdrop" onClick={()=>setMenu(null)}><nav className={"native-menu"+(menu==="mobile"?" drawer":"")} aria-label="Main navigation" onClick={e=>e.stopPropagation()}><button className="close" type="button" aria-label="Close navigation" onClick={()=>setMenu(null)}>×</button>
      {menu==="mobile"?<>{[["Home","homepage"],["About Us","our-background"],["Classes","class-list"],["Academy","academy-landing-page"],["Schedule","unified-schedule-day-view"],["Instructors","instructors-page-01"],["Locations","studio-locations"],["Contact","contact-us"]].map(([label,r])=><div key={r}>{menus[key(label)]?<details><summary>{label}</summary>{menus[key(label)].map(([l,x])=><Link key={x} href={localPath(x)}>{l}</Link>)}</details>:<Link href={localPath(r)}>{label}</Link>}</div>)}<Link href={localPath("unified-schedule-day-view")} className="menu-cta">Book a Class</Link></>:menus[menu]?.map(([label,r])=><Link key={r} href={localPath(r)}>{label}</Link>)}
    </nav></div>}
    {message&&<aside className="demo-toast" role="status">{message}<button type="button" aria-label="Dismiss" onClick={()=>setMessage("")}>×</button></aside>}
    {photo&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery photo" onClick={()=>setPhoto(null)}><button type="button" className="close" onClick={()=>setPhoto(null)} aria-label="Close gallery">×</button><img src={photo} alt="Illustrative event gallery photo" onClick={e=>e.stopPropagation()}/></div>}
    {expanded==="class-filter"&&<div className="menu-backdrop" onClick={()=>setExpanded(null)}><section className="native-menu payment-dialog" role="dialog" aria-modal="true" aria-label="Class filters" onClick={e=>e.stopPropagation()}><h2>Class types</h2>{["All Classes","Private Classes","Semi Private Classes","Group Classes"].map(c=><button key={c} onClick={()=>{setChoice(v=>({...v,classType:c}));setExpanded(null);}}>{c}</button>)}<button onClick={()=>setExpanded(null)}>Close</button></section></div>}
    {expanded==="payment"&&<div className="menu-backdrop" onClick={()=>setExpanded(null)}><section className="native-menu payment-dialog" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><h2>Demo payment status</h2><p>No real payment has been processed. Choose a sample outcome.</p><button onClick={()=>go("registration-confirmation")}>Simulate success</button><button onClick={()=>go("payment-failed")}>Simulate failure</button><button onClick={()=>go("payment-expired")}>Simulate expiry</button><button onClick={()=>setExpanded(null)}>Cancel</button></section></div>}
    {faqOpen&&<aside className="demo-toast" role="status">{faqOpen}<button onClick={()=>{setFaqOpen(null);go("faq-booking-expanded");}}>View sample answer</button><button onClick={()=>setFaqOpen(null)} aria-label="Close">×</button></aside>}
    {review&&<details className="review-index"><summary>Preview screens</summary><div>{routes.map(r=><a href={url(r)} key={r}>{r.replaceAll("-"," ")}</a>)}</div></details>}
  </main>;
}
