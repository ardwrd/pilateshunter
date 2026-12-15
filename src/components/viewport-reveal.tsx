"use client";
import {useLayoutEffect} from "react";
import {usePathname} from "next/navigation";

// Soft Staggered Reveal — Reptilezoy V1.4 parameters.
// Select content units, not nested text inside cards, sticky tools or overlays.
const content=[
 "main .center-title","main .section-heading","main .why .three-grid>article",
 "main .class-card","main .studio-card","main .instructor-card",
 "main .testimonial-copy","main .testimonial-photo","main .booking-banner",
 "main .featured-post","main .post-list>article",
 "main .directory-intro>.container","main .directory-help",
 "main .fd-heading>.container","main .fd-class .detail-grid>div>section",
 "main .fd-studio .studio-gallery>.directory-photo","main .fd-studio .detail-grid>div>section",
 "main .fd-studio-classes>article","main .fd-studio-instructors","main .fd-map-grid",
 "main .fd-profile .instructor-hero img","main .fd-profile .instructor-hero>div",
 "main .fd-profile .detail-grid>div>section",
 "main .ac-page-intro>.container","main .ac-split-copy","main .ac-split figure",
 "main .ac-section-title","main .ac-card","main .ac-feature","main .ac-mini-card",
 "main .ac-timeline>article","main .ac-steps>li","main .ac-figure",
 "main .ac-two>div>.ac-copy","main .ac-next",
 "main .ws-upcoming","main .ws-detail-head .ws-detail-grid>div",
 "main .ws-detail-head .ac-booking","main .ws-trainer","main .wf-gallery-hero>div",
 "main .ws-gallery-photo","main .ed-featured","main .ed-article-head",
 "main .ed-cover","main .ed-prose>p","main .ed-prose>section","main .ed-related",
 "main .ed-contact-grid>div>.ac-copy","main .ed-draft",
 "main .bk-header>h1","main .bk-header>.ac-lead","main .bk-wide",
 "main .ed-missing>h1","main .ed-missing>p",
 "main .sf-missing>h1","main .sf-missing>p",
 "footer .footer-grid>div","footer .footer-bottom",
 "[data-ph-entrance]"
].join(",");
const mobileContent="main .m04-student-card,main .m03-class-lead,main .m03-ready";
const excluded="header,nav,dialog,form,.hero,.cal-board,.cal-side,.cal-toolbar,.cal-class-filter,.ed-faq-list,.ed-faq-cats,.ed-toc,.ws-result-state,.bk-modal,[inert],[aria-hidden=true],[data-ph-motion=off]";
export function ViewportReveal(){
 const pathname=usePathname();
 useLayoutEffect(()=>{
  // Keep the commercial proposal and printed/static review documents unchanged.
  if(pathname?.startsWith("/penawaran")||pathname?.startsWith("/proposal")||pathname?.startsWith("/admin"))return;
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  if(!("IntersectionObserver" in window)||media.matches)return;
  const seen=new WeakSet<HTMLElement>(),pending=new Set<HTMLElement>(),tracked=new Set<HTMLElement>();
  let disposed=false,frame=0;
  const stagger=Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ph-motion-stagger"))||85;
  const settle=(el:HTMLElement)=>{
   pending.delete(el);observer.unobserve(el);
   el.dataset.phReveal="settled";el.style.removeProperty("--ph-reveal-delay");
  };
  const reveal=(el:HTMLElement,delay:number)=>{
   if(!pending.delete(el))return;
   observer.unobserve(el);
   if(document.hidden||media.matches||el.contains(document.activeElement)){settle(el);return}
   el.style.setProperty("--ph-reveal-delay",delay+"ms");el.dataset.phReveal="revealed";
  };
  const groupReveal=(elements:HTMLElement[])=>{
   const counts=new Map<Element,number>();
   elements.sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top||a.getBoundingClientRect().left-b.getBoundingClientRect().left);
   for(const el of elements){const group=el.parentElement||el,i=counts.get(group)||0;counts.set(group,i+1);reveal(el,Math.min(i,3)*stagger)}
  };
  const observer=new IntersectionObserver(entries=>{
   groupReveal(entries.filter(e=>e.isIntersecting).map(e=>e.target as HTMLElement));
  },{rootMargin:"0px 0px 16px 0px",threshold:0});
  function register(){
   if(disposed||media.matches)return;
   const candidates=Array.from(document.querySelectorAll<HTMLElement>(content+(window.matchMedia("(max-width:960px)").matches?","+mobileContent:""))),candidateSet=new Set(candidates);
   const initial:HTMLElement[]=[];
   for(const el of candidates){
    if(seen.has(el)||el.closest(excluded))continue;
    // Avoid compounded motion on ancestor + descendant.
    let nested=false;for(let p=el.parentElement;p;p=p.parentElement){if(candidateSet.has(p)&&!p.closest(excluded)){nested=true;break}}
    if(nested)continue;
    const r=el.getBoundingClientRect();
    if(!r.width||!r.height||getComputedStyle(el).visibility==="hidden")continue;
    seen.add(el);tracked.add(el);
    if(r.bottom<=0||el.contains(document.activeElement)||document.hidden){settle(el);continue}
    pending.add(el);
    if(r.top<window.innerHeight&&r.bottom>0)initial.push(el);
    else{el.dataset.phReveal="pending";observer.observe(el)}
   }
   groupReveal(initial);
   for(const el of tracked)if(!el.isConnected){pending.delete(el);tracked.delete(el);observer.unobserve(el)}
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;register()})}
  function focus(event:FocusEvent){
   if(!(event.target instanceof HTMLElement))return;
   for(let el:HTMLElement|null=event.target;el;el=el.parentElement)if(el.dataset.phReveal)settle(el)
  }
  function end(event:AnimationEvent){if((event.animationName==="ph-soft-reveal"||event.animationName==="ph-footer-reveal")&&event.target instanceof HTMLElement&&event.target.dataset.phReveal==="revealed")settle(event.target)}
  function clearMotion(){for(const el of tracked)settle(el)}
  function motionChange(){if(media.matches)clearMotion();else schedule()}
  function visibilityChange(){if(document.hidden)clearMotion()}
  function hashReveal(){const hash=window.location.hash.slice(1);if(!hash)return;let target:HTMLElement|null=null;try{target=document.getElementById(decodeURIComponent(hash))}catch{}for(let el=target;el;el=el.parentElement)if(el.dataset.phReveal)settle(el)}
  const mutations=new MutationObserver(schedule);
  mutations.observe(document.body,{childList:true,subtree:true});
  document.addEventListener("focusin",focus);
  document.addEventListener("animationend",end);
  document.addEventListener("visibilitychange",visibilityChange);
  window.addEventListener("resize",schedule,{passive:true});
  window.addEventListener("hashchange",hashReveal);
  window.addEventListener("beforeprint",clearMotion);
  media.addEventListener("change",motionChange);
  register();hashReveal();
  return ()=>{disposed=true;if(frame)cancelAnimationFrame(frame);observer.disconnect();mutations.disconnect();
   document.removeEventListener("focusin",focus);document.removeEventListener("animationend",end);document.removeEventListener("visibilitychange",visibilityChange);
   window.removeEventListener("resize",schedule);window.removeEventListener("hashchange",hashReveal);
   window.removeEventListener("beforeprint",clearMotion);media.removeEventListener("change",motionChange);
   for(const el of tracked){delete el.dataset.phReveal;el.style.removeProperty("--ph-reveal-delay")}
  }
 },[pathname]);
 return null;
}
