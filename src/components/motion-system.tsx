"use client";
import {useEffect,useRef,useState} from "react";
import type {CSSProperties,ReactNode} from "react";

export const motionTokens={press:120,hover:220,icon:260,panel:360,exit:200,slide:520,easeUI:"cubic-bezier(.25,.7,.25,1)",easePanel:"cubic-bezier(.22,.75,.25,1)"} as const;
export type MotionKind="nav"|"primary"|"secondary"|"text"|"icon"|"tab"|"selection";
export function motionKind(label:string,header:boolean,box?:CSSProperties):MotionKind{
 const k=label.toLowerCase().trim();
 if(header&&!box)return "nav";
 if(/^(?:[+−-]|next|previous|close|retry|copy number)$/.test(k))return "icon";
 if(/^(day|week|month|list|today|\d{1,2})$/.test(k))return "tab";
 if(/^(qris|virtual account|credit \/ debit card)$/.test(k))return "selection";
 if(box){
   const bg=String(box.background||"").toLowerCase();
   if(bg==="#8d1825")return "primary";
   return "secondary";
 }
 return "text";
}
export function Presence({open,children,className="",duration=motionTokens.exit}:{open:boolean;children:ReactNode;className?:string;duration?:number}){
 const [mounted,setMounted]=useState(open);
 useEffect(()=>{
  if(open){setMounted(true);return;}
  if(!mounted)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t=setTimeout(()=>setMounted(false),reduced?0:duration);
  return()=>clearTimeout(t);
 },[open,mounted,duration]);
 if(!mounted&&!open)return null;
 return <div className={className} data-presence={open?"open":"closed"} inert={!open}>{children}</div>;
}
export function useTransientFeedback(){
 const [active,setActive]=useState<string|null>(null);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 return {active,acknowledge:(id:string)=>{if(timer.current)clearTimeout(timer.current);setActive(id);timer.current=setTimeout(()=>setActive(null),motionTokens.icon);}};
}
