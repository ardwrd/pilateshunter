"use client";
import {useState,useLayoutEffect,useRef} from "react";
import Link from "next/link";
const categories=["All questions","Studio & classes","Academy & certification","Workshops & events","Booking & payments"];
const items=[
 {q:"Do I need previous Pilates experience?",lines:["Do I need previous Pilates","experience?"],category:1,answer:"You can start with a class that suits your experience. Talk to the studio team about the available options and tell your instructor if you need modifications.",desktop:["You can start with a class that suits your experience. Talk to the studio team","about the available options and tell your instructor if you need modifications."],mobile:["You can start with a class that suits your","experience. Talk to the studio team about the","available options and tell your instructor if","you need modifications."]},
 {q:"What should I bring to a class?",category:1,answer:"For preparation and studio-specific requirements, please review the studio policy or ask the studio team.",link:["Studio Policy","/studio-policy/"]},
 {q:"How do I book a Pilates class?",category:4,answer:"Explore the available classes and studio locations. Use Book a Class to continue through the Pilates Hunter app or contact the studio for assistance."},
 {q:"Can I choose my instructor?",category:1,answer:"Explore the instructor profiles and contact your preferred studio to ask about instructor availability.",link:["Our Instructors","/instructors-page-01/"]},
 {q:"How do I register for Academy training?",lines:["How do I register for Academy","training?"],category:2,answer:"Explore the available instructor training programs and contact the Academy team for registration information.",link:["Instructor Training","/instructor-training-list/"]},
 {q:"Where can I find upcoming workshops?",lines:["Where can I find upcoming","workshops?"],category:3,answer:"The Workshops & Events page lists the upcoming workshop examples and their registration details.",link:["Workshops & Events","/workshop-list/"]},
 {q:"How do I check my workshop registration?",lines:["How do I check my workshop","registration?"],category:4,answer:"Keep your registration confirmation and contact the Academy team if you need help checking a booking.",link:["Contact Academy","/contact-us/"]},
 {q:"What if I need to change my booking?",lines:["What if I need to change my","booking?"],category:4,answer:"Contact the studio or Academy team to discuss the available options for your booking.",link:["Contact Us","/contact-us/"]}
] as const;
export function FaqCategories({mobile,value,onChange}:{mobile:boolean;value:number;onChange:(v:number)=>void}){
 if(mobile)return <select className="ph-faq-category-select" aria-label="FAQ category" value={value} onChange={e=>onChange(Number(e.target.value))}>{categories.map((c,i)=><option key={c} value={i}>{c}</option>)}</select>;
 return <div className="ph-faq-categories" aria-label="FAQ categories">{categories.map((c,i)=><button type="button" key={c} aria-pressed={i===value} className={i===value?"selected":""} onClick={()=>onChange(i)}>{c}</button>)}</div>;
}
export function FaqAccordion({mobile,query,category,onDelta}:{mobile:boolean;query:string;category:number;onDelta:(delta:number)=>void}){
 const [open,setOpen]=useState<number|null>(0);
 const list=useRef<HTMLDivElement>(null);
 const baseline=mobile?722:742;
 useLayoutEffect(()=>{
  const el=list.current;if(!el)return;
  const update=()=>onDelta(el.offsetHeight-baseline);
  update();const ro=new ResizeObserver(update);ro.observe(el);return()=>ro.disconnect();
 },[mobile,onDelta,baseline]);
 const q=query.trim().toLowerCase();
 return <div ref={list} className={"ph-faq-list"+(mobile?" mobile":"")} style={{left:mobile?20:416,top:mobile?462:562,width:mobile?350:944}}>
 {items.map((item,i)=>{
   if(category&&item.category!==category||q&&!((item.q+" "+item.answer).toLowerCase().includes(q)))return null;
   const expanded=open===i,lines="lines" in item?item.lines:null;
   const answerLines=i===0&&"desktop" in item?(mobile?item.mobile:item.desktop):null;
   return <section key={i} className={"ph-faq-item"+(expanded?" is-open":"")} style={{"--row-height":(mobile?(lines?72:48):72)+"px"} as React.CSSProperties}>
    <button type="button" className="ph-faq-trigger" aria-expanded={expanded} aria-controls={"faq-answer-"+i} onClick={()=>setOpen(v=>v===i?null:i)}>
     <span>{mobile&&lines?lines.map((line,j)=><span key={j} className="ph-faq-line">{line}</span>):item.q}</span><span className="ph-faq-chevron" aria-hidden="true"/>
    </button>
    <div id={"faq-answer-"+i} className={"ph-faq-answer"+(expanded?" open":"")} inert={!expanded}><div className="ph-faq-answer-inner">
     <div className={"ph-faq-answer-copy"+(i===0?" approved":"")} >{answerLines?answerLines.map((line,j)=><span key={j} className="ph-faq-line">{line}</span>):item.answer}
     {"link" in item&&<Link className="ph-faq-link" href={item.link[1]}>{item.link[0]} →</Link>}</div>
    </div></div>
   </section>
 })}
 {!items.some(item=>(!category||category===item.category)&&(!q||(item.q+" "+item.answer).toLowerCase().includes(q)))&&<div className="ph-faq-empty">No questions match your search. Try a different keyword or category.</div>}
 </div>;
}
