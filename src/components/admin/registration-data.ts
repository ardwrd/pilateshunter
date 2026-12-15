export type Payment="Paid"|"Pending"|"Unpaid";
export type VerifiedPayment={method:string;amount:number;receivedOn:string;reference:string;notes:string;evidenceName:string};
export type Registration={id:string;contact:string;date:string;participants:string[];payment:Payment;status:"Confirmed"|"Awaiting payment"|"Cancelled";email:string;source:"Website"|"Manual registration";fee:number;phone?:string;participantEmails?:string[];cancelReason?:string;cancelledAt?:string;verifiedPayment?:VerifiedPayment};
const contacts=["Nadia Putri","Alya Rahman","Dina Pratama","Rina Maheswari","Saskia Tan","Maya Sari","Keisha Wijaya","Clara Dewi","Amelia Putri","Tania Lestari","Nina Hartono","Vina Sari","Elisa Pranata"];
const days=[15,15,14,14,13,13,12,12,11,11,10,10,9];
export const registrationRecords:Registration[]=contacts.map((contact,i)=>{const payment:Payment=i===3||i===12?"Pending":i===5?"Unpaid":"Paid";return {id:"PH-DEMO-270123-"+String(i+1).padStart(3,"0"),contact,date:"2026-12-"+String(days[i]).padStart(2,"0"),participants:i===1?[contact,"Sinta Rahman"]:i===6?[contact,"Example participant"]: [contact],payment,status:payment==="Paid"?"Confirmed":payment==="Pending"?"Awaiting payment":"Cancelled",email:contact.split(" ")[0].toLowerCase()+"@example.com",source:"Website",fee:1850000}});
const key="ph-admin-r05-registrations";
export const manualIds=Array.from({length:10},(_,i)=>"PH-DEMO-270123-"+String(i+14).padStart(3,"0"));
export const registrationIds=[...registrationRecords.map(r=>r.id),...manualIds];
export function readRegistrations(strict=false):Registration[]{if(typeof window==="undefined")return registrationRecords;try{const added=JSON.parse(localStorage.getItem(key)||"[]");const changes=JSON.parse(localStorage.getItem("ph-admin-r05-registration-actions")||"{}");if(strict&&(!Array.isArray(added)||!changes||typeof changes!=="object"||Array.isArray(changes)))throw Error("Invalid registration records");return [...(Array.isArray(added)?added:[]),...registrationRecords].map(r=>{const c=changes[r.id];if(c?.status==="Cancelled"&&r.payment!=="Paid")return {...r,status:"Cancelled",payment:"Unpaid",cancelReason:c.cancelReason,cancelledAt:c.cancelledAt};if(c?.status==="Confirmed"&&r.status==="Awaiting payment"&&c.verifiedPayment?.amount===registrationAmount(r))return {...r,status:"Confirmed",payment:"Paid",verifiedPayment:c.verifiedPayment};return r})}catch(e){if(strict)throw e;return registrationRecords}}
export function createManualRegistration(input:{contact:string;email:string;phone:string;participants:string[];participantEmails:string[];fee:number}):Registration{
 const all=readRegistrations(true),id=manualIds.find(v=>!all.some(r=>r.id===v));
 if(!id)throw Error("All ten demo registration slots are in use.");
 if(!input.contact.trim()||!input.email.trim()||!input.phone.trim()||input.participants.length<1||input.participants.length>2||input.participants.some(v=>!v.trim()))throw Error("Check the registration details.");
 const date=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const record:Registration={...input,id,date,payment:"Pending",status:"Awaiting payment",source:"Manual registration"};
 localStorage.setItem(key,JSON.stringify([record,...JSON.parse(localStorage.getItem(key)||"[]")]));
 return record;
}
export const registrationAmount=(r:Registration)=>r.fee*r.participants.length;
export const registrationDate=(date:string)=>new Intl.DateTimeFormat("en-GB",{day:"2-digit",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
export const number=(n:number)=>n.toLocaleString("en-US");
export function summarizeRegistrations(rows:Registration[]){return {count:rows.length,participants:rows.reduce((n,r)=>n+r.participants.length,0),paid:rows.filter(r=>r.payment==="Paid").reduce((n,r)=>n+r.participants.length,0),received:rows.filter(r=>r.payment==="Paid").reduce((n,r)=>n+registrationAmount(r),0),pending:rows.filter(r=>r.payment==="Pending").length,cancelled:rows.filter(r=>r.status==="Cancelled").length}}
export const registrationTotals=summarizeRegistrations(registrationRecords);

export function cancelUnpaidRegistration(id:string,reason:string):Registration{
 const record=readRegistrations(true).find(r=>r.id===id);
 if(!record||record.payment==="Paid"||record.status!=="Awaiting payment")throw Error("Only awaiting-payment registrations can be cancelled here.");
 if(!reason.trim())throw Error("Select a cancellation reason.");
 const cancelledAt=new Date().toISOString().slice(0,10);
 const changes=JSON.parse(localStorage.getItem("ph-admin-r05-registration-actions")||"{}");
 const next:Registration={...record,status:"Cancelled",payment:"Unpaid",cancelReason:reason,cancelledAt};
 localStorage.setItem("ph-admin-r05-registration-actions",JSON.stringify({...changes,[id]:{status:next.status,cancelReason:reason,cancelledAt}}));
 return next;
}
