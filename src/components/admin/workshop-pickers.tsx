"use client";
import {useEffect,useState} from "react";
import {Popover} from "radix-ui";
import {faCalendarDays,faClock,faAngleLeft,faAngleRight} from "fa-admin-solid";
import {AdminIcon} from "./admin-icon";
import {Button,Input} from "./primitives";
const pad=(v:number)=>String(v).padStart(2,"0");
const iso=(y:number,m:number,d:number)=>y+"-"+pad(m+1)+"-"+pad(d);
const valid=(v:string)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const date=new Date(v+"T00:00:00Z");return !isNaN(date.getTime())&&date.toISOString().slice(0,10)===v};
const display=(v:string,short=false)=>valid(v)?new Intl.DateTimeFormat("en-GB",{day:"numeric",month:short?"short":"long",year:"numeric",timeZone:"UTC"}).format(new Date(v+"T00:00:00Z")):v;
const timeValid=(v:string)=>/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
export function DatePicker({label,value,onChange,invalid=false}:{label:string;value:string;onChange:(v:string)=>void;invalid?:boolean}){
 const [open,O]=useState(false),[text,T]=useState(display(value)),[draft,D]=useState(value),[month,M]=useState({y:2027,m:0});
 useEffect(()=>T(display(value)),[value]);
 function toggle(v:boolean){if(v){const base=valid(value)?value:new Date().toISOString().slice(0,10);const [y,m]=base.split("-").map(Number);M({y,m:m-1});D(value)}O(v)}
 function shift(n:number){M(v=>{const d=new Date(Date.UTC(v.y,v.m+n,1));return {y:d.getUTCFullYear(),m:d.getUTCMonth()}})}
 function type(v:string){T(v);if(valid(v)||!v)onChange(v)}
 function blur(){if(!valid(text)&&text!==display(value)&&text){const d=new Date(text+" UTC");if(!isNaN(d.getTime()))onChange(d.toISOString().slice(0,10));else T(display(value))}}
 const offset=(new Date(Date.UTC(month.y,month.m,1)).getUTCDay()+6)%7,count=new Date(Date.UTC(month.y,month.m+1,0)).getUTCDate();
 return <Popover.Root open={open} onOpenChange={toggle}><Popover.Anchor asChild><div className={"ad-picker-field"+(invalid?" invalid":"")}><Input aria-label={label} aria-invalid={invalid||undefined} value={text} placeholder="Select date" onChange={e=>type(e.target.value)} onBlur={blur}/><Popover.Trigger asChild><button type="button" aria-label={"Open "+label+" calendar"}><AdminIcon icon={faCalendarDays}/></button></Popover.Trigger></div></Popover.Anchor><Popover.Portal><Popover.Content className="ad-date-pop ad-picker-pop" align="start" sideOffset={8} collisionPadding={12} aria-label={label+" calendar"}><header><strong>{new Intl.DateTimeFormat("en-GB",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(month.y,month.m,1)))}</strong><div><button aria-label="Previous month" onClick={()=>shift(-1)}><AdminIcon icon={faAngleLeft}/></button><button aria-label="Next month" onClick={()=>shift(1)}><AdminIcon icon={faAngleRight}/></button></div></header><div className="ad-calendar-week">{["Mo","Tu","We","Th","Fr","Sa","Su"].map(w=><span key={w}>{w}</span>)}</div><div className="ad-calendar-days">{Array.from({length:offset},(_,i)=><span key={"blank"+i}/>)}{Array.from({length:count},(_,i)=>{const day=iso(month.y,month.m,i+1);return <button key={day} type="button" aria-label={display(day)} aria-pressed={draft===day} onClick={()=>D(day)}>{i+1}</button>})}</div><footer><span>{display(draft,true)||"Select date"}</span><Button disabled={!valid(draft)} onClick={()=>{onChange(draft);O(false)}}>Apply</Button></footer></Popover.Content></Popover.Portal></Popover.Root>
}
export function TimePicker({label,value,onChange,invalid=false}:{label:string;value:string;onChange:(v:string)=>void;invalid?:boolean}){
 const [open,O]=useState(false),[text,T]=useState(value),[hour,H]=useState("09"),[minute,M]=useState("00");
 useEffect(()=>T(value),[value]);
 function toggle(v:boolean){if(v){const t=timeValid(value)?value:"09:00";H(t.slice(0,2));M(t.slice(3))}O(v)}
 const hrs=Array.from({length:24},(_,i)=>pad(i));
 const mins=Array.from(new Set(["00","15","30","45",minute])).sort();
 useEffect(()=>{if(open){const el=document.querySelector(".ad-time-pop .ad-time-hours");const selected=el?.querySelector("[aria-pressed=true]") as HTMLElement|null;if(el&&selected)el.scrollTop=Math.max(0,selected.offsetTop-(el as HTMLElement).offsetTop-60)}},[open]);
 return <Popover.Root open={open} onOpenChange={toggle}><Popover.Anchor asChild><div className={"ad-picker-field"+(invalid?" invalid":"")}><Input aria-label={label} aria-invalid={invalid||undefined} value={text} placeholder="HH:mm" onChange={e=>{T(e.target.value);if(timeValid(e.target.value)||!e.target.value)onChange(e.target.value)}} onBlur={()=>{if(text!==value&&!timeValid(text))T(value)}}/><Popover.Trigger asChild><button type="button" aria-label={"Open "+label+" picker"}><AdminIcon icon={faClock}/></button></Popover.Trigger></div></Popover.Anchor><Popover.Portal><Popover.Content className="ad-time-pop ad-picker-pop" align="start" sideOffset={9} collisionPadding={12} aria-label={label+" picker"}><header><strong>{label}</strong></header><div className="ad-time-grid"><section><span>Hours</span><div className="ad-time-hours" role="group" aria-label="Hours">{hrs.map(h=><button key={h} type="button" aria-pressed={hour===h} onClick={()=>H(h)}>{h}</button>)}</div></section><section><span>Minutes</span><div className="ad-time-minutes" role="group" aria-label="Minutes">{mins.map(m=><button key={m} type="button" aria-pressed={minute===m} onClick={()=>M(m)}>{m}</button>)}</div></section></div><footer><span>{hour}:{minute} WIB</span><Button onClick={()=>{onChange(hour+":"+minute);O(false)}}>Apply</Button></footer></Popover.Content></Popover.Portal></Popover.Root>
}
