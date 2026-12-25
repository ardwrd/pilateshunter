"use client";
import {useEffect,useRef,type ReactNode} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faXmark} from "@fortawesome/free-solid-svg-icons";
import {roles} from "./data";
export function EventModal({children,open,onClose,labelledBy}:{children:ReactNode;open:boolean;onClose:()=>void;labelledBy:string}){
 const dialog=useRef<HTMLDialogElement>(null), opener=useRef<HTMLElement|null>(null);
 useEffect(()=>{
  const el=dialog.current;if(!el)return;
  if(open&&!el.open){opener.current=document.activeElement as HTMLElement;el.showModal();const old=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=old;if(el.open)el.close();opener.current?.focus();};}
 },[open]);
 return <dialog className="pai-modal" ref={dialog} aria-labelledby={labelledBy} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();}}}>
 <button type="button" className="pai-close" aria-label="Tutup dialog" onClick={onClose}><FontAwesomeIcon icon={faXmark}/></button>{children}
 </dialog>;
}
export function ParticipantFields({prefix,certificate=false}:{prefix:string;certificate?:boolean}){
 return <div className="pai-fields">
 <label className={certificate?"pai-wide":""}>{certificate?"Nama lengkap untuk sertifikat":"Nama lengkap"}<input name={prefix+"-name"} autoComplete="name" placeholder={certificate?"Nama lengkap":"Nama Anda"} required maxLength={120}/></label>
 <label>Email<input type="email" name={prefix+"-email"} autoComplete="email" placeholder="nama@email.com" required maxLength={160}/></label>
 <label>Nomor WhatsApp<input type="tel" name={prefix+"-phone"} autoComplete="tel" placeholder="+62" required pattern="[+]?[0-9]{8,15}" maxLength={20}/></label>
 <label>Kota<input name={prefix+"-city"} autoComplete="address-level2" placeholder="Kota domisili" required maxLength={100}/></label>
 <label className={certificate?"":"pai-wide"}>Peran<select name={prefix+"-role"} defaultValue="" required><option value="" disabled>Pilih peran</option>{roles.map(r=><option key={r}>{r}</option>)}</select></label>
 </div>
}
export function Consent({children,required=false,name}:{children:ReactNode;required?:boolean;name:string}){return <label className="pai-consent"><input type="checkbox" required={required} name={name}/><span>{children}</span></label>}
