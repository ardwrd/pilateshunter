import {initialEvents} from "./event-data";
export const voucherRoot="/admin/workshops/vouchers/";
export const voucherKey="ph-admin-r08-vouchers";
export const discountTypes=["Percentage","Fixed amount (IDR)"] as const;
export type DiscountType=typeof discountTypes[number];
export type VoucherStatus="Scheduled"|"Active"|"Draft"|"Disabled"|"Expired";
export type Voucher={id:string;name:string;code:string;type:DiscountType;value:number;cap:number;notes:string;scope:"All workshops"|"Selected workshops";events:string[];minimum:number;limit:number;customerLimit:number;from:string;until:string;mode:"Draft"|"Enabled"|"Disabled"};
export type Redemption={id:string;registration:string;code:string;voucherId:string;discount:string;date:string;status:"Confirmed"};
export const blankVoucher:Voucher={id:"",name:"",code:"",type:"Percentage",value:0,cap:0,notes:"",scope:"All workshops",events:[],minimum:0,limit:30,customerLimit:1,from:"2027-01-01T00:00",until:"2027-01-22T23:59",mode:"Draft"};
export const seedVouchers:Voucher[]=[
 {...blankVoucher,id:"workshop10",name:"Workshop early offer",code:"WORKSHOP10",value:10,mode:"Enabled",notes:"Example campaign for January workshops"},
 {...blankVoucher,id:"sco150",name:"Scoliosis workshop offer",code:"SCO150",type:"Fixed amount (IDR)",value:150000,scope:"Selected workshops",events:["scoliosis"],minimum:1850000,limit:10},
 {...blankVoucher,id:"community5",name:"Community offer",code:"COMMUNITY5",value:5,limit:20,from:"2026-11-01T00:00",until:"2026-11-30T23:59",mode:"Enabled"}
];
// Demo-only immutable historical payment-confirmed records. No payment creation or
// retroactive mutation is performed by voucher configuration.
export const redemptions:Redemption[]=Array.from({length:8},(_,i)=>({id:"RED-DEMO-"+String(i+1).padStart(3,"0"),registration:"PH-PAST-DEMO-"+String(i+1).padStart(3,"0"),code:"COMMUNITY5",voucherId:"community5",discount:"5% of eligible fee",date:"2026-11-"+(21-i),status:"Confirmed"}));
export const usage=(id:string)=>redemptions.filter(r=>r.voucherId===id).length;
export const money=(n:number)=>"IDR "+n.toLocaleString("en-US");
export const discount=(v:Voucher)=>v.type==="Percentage"?v.value+"%":money(v.value);
const validTime=(s:string)=>/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+"+07:00"));
export function voucherStatus(v:Voucher,now=Date.now()):VoucherStatus{
 if(v.mode!=="Enabled")return v.mode;
 if(now>Date.parse(v.until+"+07:00")+59999)return "Expired";
 return now<Date.parse(v.from+"+07:00")?"Scheduled":"Active";
}
export function validity(v:Voucher){const date=(s:string)=>new Intl.DateTimeFormat("en-GB",{day:"2-digit",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(s.slice(0,10)+"T00:00:00Z"));return validTime(v.from)&&validTime(v.until)?date(v.from)+" – "+date(v.until):"Not configured"}
export function eligibility(v:Voucher,events=initialEvents){return v.scope==="All workshops"?"All workshops":v.events.map(id=>events.find(e=>e.id===id)?.name||id).join(", ")||"No selected workshops"}
export type VoucherErrors=Partial<Record<keyof Voucher,string>>;
export function validateVoucher(v:Voucher,all:Voucher[]):VoucherErrors{
 const e:VoucherErrors={};
 if(!v.name.trim())e.name="Enter a campaign name.";
 if(!/^[A-Z0-9-]{2,40}$/.test(v.code))e.code="Use letters, numbers or hyphens without spaces.";
 else if(all.some(x=>x.id!==v.id&&x.code.toUpperCase()===v.code.toUpperCase()))e.code="This voucher code is already in use.";
 if(!Number.isFinite(v.value)||v.value<=0||(v.type==="Percentage"&&(v.value<1||v.value>100)))e.value=v.type==="Percentage"?"Enter a percentage between 1 and 100.":"Enter a positive fixed amount.";
 if(v.type==="Percentage"&&(!Number.isFinite(v.cap)||v.cap<0))e.cap="Enter a valid discount cap.";
 if(!Number.isFinite(v.minimum)||v.minimum<0)e.minimum="Enter a non-negative subtotal.";
 if(v.scope==="Selected workshops"&&!v.events.length)e.events="Select at least one workshop.";
 if(!Number.isInteger(v.limit)||v.limit<Math.max(1,usage(v.id)))e.limit="Enter a limit at least equal to confirmed usage.";
 if(!Number.isInteger(v.customerLimit)||v.customerLimit<1||v.customerLimit>v.limit)e.customerLimit="Enter a limit from 1 to the total redemption limit.";
 if(!validTime(v.from))e.from="Enter a valid start date.";
 if(!validTime(v.until)||(validTime(v.from)&&v.until<v.from))e.until="End date must not be before start date.";
 return e;
}
export function readVouchers():Voucher[]{
 if(typeof window==="undefined")return structuredClone(seedVouchers);
 const raw=localStorage.getItem(voucherKey);if(raw===null)return structuredClone(seedVouchers);
 const v:unknown=JSON.parse(raw);
 if(!Array.isArray(v)||v.some(x=>!x||typeof x.id!=="string"||typeof x.code!=="string"||typeof x.name!=="string"||!["Draft","Enabled","Disabled"].includes(x.mode)||!discountTypes.includes(x.type)||!Array.isArray(x.events)||Object.keys(validateVoucher(x,v)).length))throw Error("Unable to load vouchers");
 return v;
}
export function saveVoucher(v:Voucher){const all=readVouchers();const e=validateVoucher(v,all);if(Object.keys(e).length)throw Error(Object.values(e)[0]);const record={...v,id:v.id||crypto.randomUUID()};localStorage.setItem(voucherKey,JSON.stringify(all.some(x=>x.id===record.id)?all.map(x=>x.id===record.id?record:x):[...all,record]));return record}
export function duplicateVoucher(v:Voucher,code:string){return saveVoucher({...v,id:"",code,mode:"Draft"})}
export function setVoucherMode(v:Voucher,mode:"Enabled"|"Disabled"){
 if(mode==="Enabled"&&voucherStatus({...v,mode},Date.now())==="Expired")throw Error("Update the validity period before enabling this voucher.");
 return saveVoucher({...v,mode})
}
export const detailUrl=(id:string)=>voucherRoot+"details/?id="+encodeURIComponent(id);
export const editUrl=(id:string)=>voucherRoot+"edit/?id="+encodeURIComponent(id);
export const redemptionUrl=(id:string)=>voucherRoot+"redemptions/?id="+encodeURIComponent(id);
