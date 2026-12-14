import {workshops,formatFee} from "./workshops";
export const types=["Studio Classes","Academy & Certification","Workshops","Special Events"] as const;
export type Kind=typeof types[number];
export type Activity={id:string;date:string;start:number;end:number;kind:Kind;title:string;studio:string;instructor?:string;href:string;fee?:string;availability?:string};
export const locations=["Kelapa Gading","BSD","Kemang","Menteng","Pakubuwono"];
export const colors:Record<Kind,string>={"Studio Classes":"studio","Academy & Certification":"academy","Workshops":"workshop","Special Events":"special"};
export const toISO=(d:Date)=>d.toISOString().slice(0,10);
export function shift(date:string,amount:number){const d=new Date(date+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+amount);return toISO(d)}
export function monthShift(date:string,amount:number){const d=new Date(date+"T00:00:00Z");d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+amount);return toISO(d)}
export function weekStart(date:string){const d=new Date(date+"T00:00:00Z");return shift(date,-((d.getUTCDay()+6)%7))}
export function monthCells(date:string){const month=date.slice(0,7),first=month+"-01",start=weekStart(first);let cells=Array.from({length:42},(_,i)=>shift(start,i));if(cells[35].slice(0,7)!==month)cells=cells.slice(0,35);return cells}
export const fmt=(date:string,options:Intl.DateTimeFormatOptions)=>new Intl.DateTimeFormat("en-GB",{...options,timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
export const time=(h:number)=>String(h).padStart(2,"0")+":00";
export const range=(a:Activity)=>time(a.start)+"–"+time(a.end);
export function todayJakarta(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}
const group=(date:string,studio:string):Activity=>({id:date+"-group",date,start:8,end:9,kind:"Studio Classes",title:"Group Reformer Class",studio,href:"/classes/group/"});
export const activities:Activity[]=[
...Array.from({length:6},(_,i)=>group("2027-01-"+(18+i),i===5?"Kelapa Gading":"Studio to confirm")),
{ id:"semi-23",date:"2027-01-23",start:10,end:11,kind:"Studio Classes",title:"Semi Private Class",studio:"BSD",href:"/classes/semi-private/"},
...workshops.map((w):Activity=>({id:w.slug,date:w.iso,start:9,end:16,kind:"Workshops",title:w.title,studio:w.studio,href:"/workshops/"+w.slug+"/",instructor:w.slug==="scoliosis"?"Venven (example trainer)":undefined,fee:formatFee(w.fee),availability:w.slug==="scoliosis"?"8 of 20 seats remaining":w.seats+" seats remaining"})),
{id:"community-24",date:"2027-01-24",start:10,end:12,kind:"Special Events",title:"Community Pilates Event",studio:"Kemang",href:"/contact/"},
{id:"apm-30",date:"2027-01-30",start:9,end:17,kind:"Academy & Certification",title:"All Population Mat · Day 1",studio:"BSD",href:"/instructor-training/apm/"}];
export const classSlots=[
{hour:8,types:["Group Class","Private Class","Group Class","","Group Class","Semi Private","Private Class"]},
{hour:10,types:["Private Class","","Semi Private","Private Class","","Group Class","Group Class"]},
{hour:16,types:["Semi Private","Group Class","","Semi Private","Private Class","",""]},
{hour:18,types:["Group Class","","Private Class","Group Class","Semi Private","",""]}];
