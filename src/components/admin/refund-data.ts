import {readRegistrations,registrationAmount} from "./registration-data";
export const refundUrl="/admin/finance/refunds/";
export const refundReference=(id:string)=>"REF-DEMO-"+id.split("-").at(-1);
export type RefundStatus="Pending review"|"Approved"|"Rejected"|"Processed";
export type Refund={id:string;registrationId:string;amount:number;reason:string;notes:string;status:RefundStatus;updated:string;rejection?:string;externalRef?:string;evidenceName?:string};
const key="ph-admin-r06-refunds";
export function readRefunds(strict=false):Refund[]{if(typeof window==="undefined")return [];try{const r=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(r)||r.some(x=>!x||typeof x.id!=="string"||typeof x.registrationId!=="string"||!Number.isSafeInteger(x.amount)||x.amount<=0||!["Pending review","Approved","Rejected","Processed"].includes(x.status)))throw Error("Invalid refund records.");return r}catch(e){if(strict)throw e;return []}}
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
function save(rows:Refund[]){localStorage.setItem(key,JSON.stringify(rows))}
export function requestRefund(registrationId:string,amount:number,reason:string,notes:string){
 const rows=readRefunds(true),r=readRegistrations(true).find(x=>x.id===registrationId);
 if(!r||r.payment!=="Paid"||r.status!=="Confirmed")throw Error("Only confirmed paid registrations are eligible for refund review.");
 if(rows.some(x=>x.registrationId===registrationId))throw Error("A refund request already exists for this registration.");
 if(!Number.isSafeInteger(amount)||amount<=0||amount>registrationAmount(r))throw Error("Cannot exceed the refundable amount.");
 if(!reason.trim())throw Error("Select a refund reason.");
 const next:Refund={id:refundReference(registrationId),registrationId,amount,reason,notes:notes.trim(),status:"Pending review",updated:today()};save([next,...rows]);return next;
}
export function reviewRefund(id:string,action:"approve"|"reject"|"record",input?:{reason?:string;reference?:string;amount?:number;evidenceName?:string}){
 const rows=readRefunds(true),r=rows.find(x=>x.id===id);if(!r)throw Error("Refund not found.");
 const payment=readRegistrations(true).find(x=>x.id===r.registrationId);
 if(!payment||payment.payment!=="Paid"||r.amount>registrationAmount(payment))throw Error("Original verified payment needs review.");
 let next:Refund={...r,updated:today()};
 if(action==="approve"||action==="reject"){
  if(r.status!=="Pending review")throw Error("This request has already been reviewed.");
  if(action==="reject"&&!input?.reason?.trim())throw Error("Record the rejection reason.");
  next={...next,status:action==="approve"?"Approved":"Rejected",...(action==="reject"?{rejection:input!.reason!.trim()}:{})};
 }else{
  if(r.status!=="Approved")throw Error("Only approved requests can be recorded.");
  const ref=input?.reference?.trim()||"";
  if(!ref||!input?.evidenceName?.trim()||input.amount!==r.amount)throw Error("Enter the approved amount, reference and external evidence.");
  if(rows.some(x=>x.externalRef?.toLowerCase()===ref.toLowerCase()))throw Error("External refund reference already recorded.");
  next={...next,status:"Processed",externalRef:ref,evidenceName:input.evidenceName};
 }
 save(rows.map(x=>x.id===id?next:x));return next;
}
