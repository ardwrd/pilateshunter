"use client";
import Link from "next/link";
import {useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBars,faXmark,faArrowRight} from "@fortawesome/free-solid-svg-icons";
import {ASSETS,EVENT_PATH,event} from "./data";
export function EventHeader({transaction=false}:{transaction?:boolean}){
 const [open,setOpen]=useState(false);
 return <header className="pai-header"><div className="pai-header-inner">
 <Link href={EVENT_PATH} className="pai-logos" aria-label="Pilates Hunter × PAI — Beranda event"><img src={ASSETS+"logo-ph.svg"} width="150" height="62" alt="Pilates Hunter"/><img src={ASSETS+"logo-pai.svg"} width="61" height="66" alt="Pilates Academy International"/></Link>
 {transaction?<Link className="pai-help" href={EVENT_PATH+"#faq"}>Bantuan &amp; FAQ</Link>:<>
 <button type="button" className="pai-menu-toggle" aria-label={open?"Tutup menu":"Buka menu"} aria-expanded={open} aria-controls="pai-nav" onClick={()=>setOpen(v=>!v)}><FontAwesomeIcon icon={open?faXmark:faBars}/></button>
 <nav className={"pai-nav"+(open?" is-open":"")} id="pai-nav" aria-label="Navigasi event" onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);document.querySelector<HTMLButtonElement>(".pai-menu-toggle")?.focus();}}}>{[["Tentang","#tentang"],["Workshop","#workshop"],["Harga","#harga"],["FAQ","#faq"]].map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</nav></>}
 </div></header>;
}
export function EventFooter({transaction=false,onRegister,label="Gabung Daftar Prioritas"}:{transaction?:boolean;onRegister?:()=>void;label?:string}){
 return <footer className="pai-footer"><div className="pai-wrap"><div className="pai-footer-top"><div><h2>{transaction?"Pilates Hunter × PAI":event.name}</h2><p>{event.date} · {event.location}</p></div>{!transaction&&onRegister&&<button className="pai-btn pai-btn-light" onClick={onRegister}>{label}</button>}</div><div className="pai-footer-bottom">{!transaction&&<span>Pilates Hunter × Pilates Academy International</span>}<span>© 2027 Pilates Hunter</span>{transaction&&<Link href={EVENT_PATH+"#faq"}>Bantuan &amp; FAQ</Link>}</div></div></footer>;
}
export function Price({cents}:{cents:number}){return <span className="pai-money">{(cents/100).toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:cents%100?2:0,maximumFractionDigits:2})} <small>USD</small></span>}
export function Forward(){return <FontAwesomeIcon icon={faArrowRight} aria-hidden="true"/>}
