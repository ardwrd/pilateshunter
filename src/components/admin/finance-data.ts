import {readEvents} from "./event-data";
import {registrationAmount,readRegistrations,summarizeRegistrations,type VerifiedPayment,type Registration} from "./registration-data";
export const financeUrl="/admin/finance/";
export const transactionUrl=financeUrl+"transactions/";
export const invoiceUrl=financeUrl+"invoices/";
export const invoiceReference=(r:Pick<Registration,"id">)=>"INV-DEMO-"+r.id.split("-").at(-1);
export const paymentReference=(r:Registration)=>r.payment==="Paid"?"PAY-DEMO-"+r.id.split("-").at(-1):"Not yet recorded";
export const paymentMethod=(r:Registration)=>r.payment==="Paid"?(r.verifiedPayment?.method||"Bank transfer")+" (example)":r.payment==="Pending"?"Awaiting payment":"No confirmed payment";
export function financeSummary(rows:Registration[]){const paid=rows.filter(r=>r.payment==="Paid"),pending=rows.filter(r=>r.payment==="Pending"&&r.status!=="Cancelled");const scoliosis=paid.reduce((sum,r)=>sum+registrationAmount(r),0);return {scoliosis,paidSeats:paid.reduce((sum,r)=>sum+r.participants.length,0),gross:scoliosis+7600000+17500000,paidParticipants:paid.reduce((sum,r)=>sum+r.participants.length,0)+8+14,pendingCount:pending.length,pendingAmount:pending.reduce((sum,r)=>sum+registrationAmount(r),0),refunds:0}}

export function verifyReceivedPayment(id:string,input:VerifiedPayment){
 const rows=readRegistrations(true),r=rows.find(x=>x.id===id);
 if(!r||r.payment!=="Pending"||r.status!=="Awaiting payment")throw Error("This registration is no longer awaiting payment.");
 if(input.amount!==registrationAmount(r))throw Error("Amount does not match the outstanding balance.");
 if(!["Bank transfer","QRIS","Cash"].includes(input.method)||!input.reference.trim()||!input.evidenceName.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(input.receivedOn))throw Error("Complete payment evidence.");
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 if(input.receivedOn>today||!Number.isFinite(Date.parse(input.receivedOn)))throw Error("Received on must not be in the future.");
 const normalized=input.reference.trim().toLowerCase();
 if(rows.some(x=>x.verifiedPayment?.reference.trim().toLowerCase()===normalized||x.payment==="Paid"&&paymentReference(x).toLowerCase()===normalized))throw Error("This payment reference is already recorded.");
 const event=readEvents().find(x=>x.id==="scoliosis");
 if(!event||event.archived||event.status==="Completed"||summarizeRegistrations(rows).paid+r.participants.length>event.capacity)throw Error("Insufficient available capacity. Review this payment before confirmation.");
 const key="ph-admin-r05-registration-actions",changes=JSON.parse(localStorage.getItem(key)||"{}");
 localStorage.setItem(key,JSON.stringify({...changes,[id]:{status:"Confirmed",verifiedPayment:{...input,reference:input.reference.trim()}}}));
}
