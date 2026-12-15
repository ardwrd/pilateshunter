import {registrationAmount,readRegistrations,type Registration} from "./registration-data";
import {paymentReference} from "./finance-data";
export type Settlement={reference:string;amount:number;matched:boolean;note:string};
export type SettlementMap=Record<string,Settlement>;
const key="ph-admin-r06-reconciliation";
export const sampleSettlements: SettlementMap={"PAY-DEMO-001":{reference:"DEMO-BANK-001",amount:1850000,matched:true,note:""},"PAY-DEMO-003":{reference:"DEMO-BANK-003",amount:1800000,matched:false,note:"Investigate fee or settlement difference."}};
export function readSettlements():SettlementMap{if(typeof window==="undefined")return sampleSettlements;try{return {...sampleSettlements,...JSON.parse(localStorage.getItem(key)||"{}")}}catch{return sampleSettlements}}
export function matchStatus(r:Registration,s?:Settlement){return !s?"Awaiting match":s.amount!==registrationAmount(r)?"Mismatch":s.matched?"Matched":"Awaiting match"}
export function reviewRows(rows:Registration[],settlements:SettlementMap){return rows.filter(r=>r.payment==="Paid"&&(["PAY-DEMO-001","PAY-DEMO-002","PAY-DEMO-003"].includes(paymentReference(r))||!!settlements[paymentReference(r)]))}
export function parseStatement(text:string,rows:Registration[],existing:SettlementMap):SettlementMap{
 const lines=text.replace(/^\uFEFF/,"").trim().split(/\r?\n/);if(lines.shift()?.trim().toLowerCase()!=="payment_reference,statement_reference,amount_idr")throw Error("Use CSV columns: payment_reference,statement_reference,amount_idr.");
 if(!lines.length||lines.length>500)throw Error("Choose a statement containing 1–500 rows.");
 const known=new Set(rows.filter(r=>r.payment==="Paid").map(paymentReference)),next={...existing},seen=new Set<string>(),refs=new Set(Object.values(existing).map(s=>s.reference.toLowerCase()));
 for(const line of lines){const parts=line.split(",").map(v=>v.trim());const [id,ref,amount]=parts;if(parts.length!==3||!known.has(id)||!ref||!/^[0-9]+$/.test(amount)||!Number.isSafeInteger(Number(amount))||Number(amount)<=0)throw Error("Invalid row or unknown verified payment: "+(id||"empty"));if(seen.has(id)||refs.has(ref.toLowerCase())||next[id]?.matched)throw Error("Duplicate or already matched statement record: "+id);seen.add(id);refs.add(ref.toLowerCase());next[id]={reference:ref,amount:Number(amount),matched:false,note:""}}
 return next;
}
export function saveSettlements(next:SettlementMap){localStorage.setItem(key,JSON.stringify(next))}
export function saveReview(id:string,note:string,match:boolean){const rows=readRegistrations(true),r=rows.find(x=>x.payment==="Paid"&&paymentReference(x)===id),next=readSettlements(),s=next[id];if(!r||!s)throw Error("No verified payment and settlement to review.");if(match&&s.amount!==registrationAmount(r))throw Error("Settlement differs from verified receipt.");if(!match&&!note.trim())throw Error("Enter a review note.");next[id]={...s,matched:match||s.matched,note:note.trim()};saveSettlements(next);return next}
