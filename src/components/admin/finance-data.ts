import {registrationAmount,type Registration} from "./registration-data";
export const financeUrl="/admin/finance/";
export const transactionUrl=financeUrl+"transactions/";
export const paymentReference=(r:Registration)=>r.payment==="Paid"?"PAY-DEMO-"+r.id.split("-").at(-1):"Not yet recorded";
export const paymentMethod=(r:Registration)=>r.payment==="Paid"?"Bank transfer (example)":r.payment==="Pending"?"Awaiting payment":"No confirmed payment";
export function financeSummary(rows:Registration[]){const paid=rows.filter(r=>r.payment==="Paid"),pending=rows.filter(r=>r.payment==="Pending"&&r.status!=="Cancelled");const scoliosis=paid.reduce((sum,r)=>sum+registrationAmount(r),0);return {scoliosis,paidSeats:paid.reduce((sum,r)=>sum+r.participants.length,0),gross:scoliosis+7600000+17500000,paidParticipants:paid.reduce((sum,r)=>sum+r.participants.length,0)+8+14,pendingCount:pending.length,pendingAmount:pending.reduce((sum,r)=>sum+registrationAmount(r),0),refunds:0}}
