import {participants,readParticipants,type Participant} from "./participant-data";
export const attendanceUrl="/admin/workshops/attendance/";
export const attendanceListUrl=attendanceUrl+"participants/";
export type CheckIn={time:string;method:"QR check-in"|"Manual check-in";by:string;reason?:string};
export type Correction={participantId:string;original:CheckIn;reason:string;recordedAt:string};
export type TicketReissue={version:number;reason:string;recordedAt:string};
export type TicketDelivery={participantId:string;code:string;recipient:string;recordedAt:string};
export type Ledger={checkins:Record<string,CheckIn>;corrections:Correction[];ticketReissues?:Record<string,TicketReissue[]>;ticketDeliveries?:TicketDelivery[]};
export const attendanceKey="ph-admin-r07-attendance";
const seedTimes:Record<string,string>={"002-1":"08:12","002-2":"08:12","003-1":"08:16","005-1":"08:18","007-1":"08:21"};
export const initialLedger:Ledger={checkins:Object.fromEntries(Object.entries(seedTimes).map(([id,time])=>["PH-DEMO-270123-"+id,{time,method:"QR check-in" as const,by:"Front desk (demo)"}])),corrections:[]};
export const eligible=(p:Participant)=>p.payment==="Paid"&&p.status==="Confirmed";
export const ticketsUrl=attendanceUrl+"tickets/";
export const reportsUrl=attendanceUrl+"reports/";
export const ticketReference=(p:Participant,l:Ledger=initialLedger)=>eligible(p)?demoTicketCode(p,l):"—";
export const attendanceStatus=(p:Participant,l:Ledger)=>!eligible(p)?"Not eligible":l.checkins[p.id]?"Checked in":"Not checked in";
export function readLedger():Ledger{
 if(typeof window==="undefined")return initialLedger;
 const raw=localStorage.getItem(attendanceKey);if(raw===null)return initialLedger;
 const value=JSON.parse(raw) as Ledger;
 if(!value||!value.checkins||typeof value.checkins!=="object"||Array.isArray(value.checkins)||!Array.isArray(value.corrections)||Object.values(value.checkins).some(c=>!c||typeof c.time!=="string"||!["QR check-in","Manual check-in"].includes(c.method)||typeof c.by!=="string"))throw Error("Invalid attendance records.");
 if(value.ticketReissues!==undefined&&(!value.ticketReissues||typeof value.ticketReissues!=="object"||Array.isArray(value.ticketReissues)||Object.values(value.ticketReissues).some(h=>!Array.isArray(h)||h.some((r,i)=>!r||r.version!==i+2||typeof r.reason!=="string"||typeof r.recordedAt!=="string"))))throw Error("Invalid ticket records.");
 if(value.ticketDeliveries!==undefined&&(!Array.isArray(value.ticketDeliveries)||value.ticketDeliveries.some(r=>!r||typeof r.participantId!=="string"||typeof r.code!=="string"||typeof r.recipient!=="string"||typeof r.recordedAt!=="string")))throw Error("Invalid ticket delivery records.");
 return value;
}
export function reverseCheckIn(id:string,reason:string){
 const p=readParticipants(true).find(p=>p.id===id),ledger=readLedger(),original=ledger.checkins[id];
 if(!p||!eligible(p)||!original)throw Error("Only an eligible checked-in participant can be corrected.");
 if(!reason.trim())throw Error("Enter the reason for correction.");
 const checkins={...ledger.checkins};delete checkins[id];
 const next:Ledger={...ledger,checkins,corrections:[...ledger.corrections,{participantId:id,original,reason:reason.trim(),recordedAt:new Date().toISOString()}]};
 localStorage.setItem(attendanceKey,JSON.stringify(next));return next;
}
export function attendanceTotals(rows:Participant[],ledger:Ledger){
 const eligibleCount=rows.filter(eligible).length,checked=rows.filter(p=>attendanceStatus(p,ledger)==="Checked in").length;
 return {eligible:eligibleCount,checked,remaining:eligibleCount-checked,ineligible:rows.length-eligibleCount,pending:rows.filter(p=>p.status==="Awaiting payment").length,cancelled:rows.filter(p=>p.status==="Cancelled").length,registrations:new Set(rows.map(p=>p.registrationId)).size};
}

export type ScanState="valid"|"duplicate"|"invalid"|"wrong"|"pending"|"cancelled"|"offline";
export type ScanResult={state:ScanState;participant?:Participant;checkin?:CheckIn};
const demoPrefix="PH-DEMO-270123-";
export const demoTicketCode=(p:Participant,l:Ledger=initialLedger)=>{
 const version=l.ticketReissues?.[p.id]?.at(-1)?.version||1;
 return "TKT-DEMO-"+p.registrationId.split("-").at(-1)+"-"+p.id.split("-").at(-1)!.padStart(2,"0")+(version>1?"-R"+version:"");
};
export const reissueReasons=["Ticket link compromised","Incorrect ticket delivery","Other verified reason"];
export function updateDemoTicket(id:string,expectedCode:string,action:"resend"|"reissue",reason=""){
 if(typeof navigator!=="undefined"&&!navigator.onLine)throw Error("Ticket actions require an online connection.");
 const p=readParticipants(true).find(x=>x.id===id),ledger=readLedger();
 if(!p||!eligible(p))throw Error("Payment and registration must be confirmed.");
 const code=demoTicketCode(p,ledger);
 if(code!==expectedCode)throw Error("The ticket has changed. Close this dialog and review the current ticket.");
 let next:Ledger;
 if(action==="reissue"){
  if(ledger.checkins[id])throw Error("Reissue blocked after check-in.");
  if(!reissueReasons.includes(reason))throw Error("Select a reason for reissue.");
  const history=ledger.ticketReissues?.[id]||[];
  next={...ledger,ticketReissues:{...ledger.ticketReissues,[id]:[...history,{version:history.length+2,reason,recordedAt:new Date().toISOString()}]}};
 }else{
  if(!p.email||!p.email.includes("@"))throw Error("No valid participant email is recorded.");
  next={...ledger,ticketDeliveries:[...(ledger.ticketDeliveries||[]),{participantId:id,code,recipient:p.email,recordedAt:new Date().toISOString()}]};
 }
 localStorage.setItem(attendanceKey,JSON.stringify(next));return next;
}
export function verifyDemoTicket(code:string):ScanResult{
 if(typeof navigator!=="undefined"&&!navigator.onLine)return {state:"offline"};
 try{
 const token=code.trim().toUpperCase();
 if(token==="TKT-DEMO-OTHER-EVENT-01")return {state:"wrong"};
 const match=/^TKT-DEMO-(\d{3})-(\d{2})(?:-R[2-9]\d*|-R1\d+)?$/.exec(token);
 if(!match)return {state:"invalid"};
 const p=readParticipants(true).find(x=>x.id===demoPrefix+match[1]+"-"+Number(match[2]));
 if(!p)return {state:"invalid"};
 if(p.status==="Cancelled")return {state:"cancelled",participant:p};
 if(!eligible(p))return {state:"pending",participant:p};
 const ledger=readLedger();if(token!==demoTicketCode(p,ledger))return {state:"invalid"};
 const checkin=ledger.checkins[p.id];
 return checkin?{state:"duplicate",participant:p,checkin}:{state:"valid",participant:p};
 }catch{return {state:"offline"}}
}
export function confirmDemoCheckIn(code:string):ScanResult{
 const result=verifyDemoTicket(code);
 if(result.state!=="valid"||!result.participant)return result;
 try{const ledger=readLedger(),id=result.participant.id;if(ledger.checkins[id])return {state:"duplicate",participant:result.participant,checkin:ledger.checkins[id]};
 const checkin:CheckIn={time:"08:24",method:"QR check-in",by:"Front desk (demo)"};
 localStorage.setItem(attendanceKey,JSON.stringify({...ledger,checkins:{...ledger.checkins,[id]:checkin}}));
 return {...result,checkin};
 }catch{return {state:"offline"}}
}

export const manualUrl=attendanceUrl+"manual/";
export const manualReasons=["QR scanner unavailable","Participant cannot display QR code","Ticket lookup required","Other verified reason"];
export function recordManualCheckIn(id:string,reason:string):ScanResult{
 if(!reason.trim()||!manualReasons.includes(reason))throw Error("Select a reason for manual entry.");
 if(typeof navigator!=="undefined"&&!navigator.onLine)return {state:"offline"};
 try{
 const p=readParticipants(true).find(x=>x.id===id);
 if(!p)return {state:"invalid"};
 const result=verifyDemoTicket(demoTicketCode(p,readLedger()));
 if(result.state!=="valid"||result.participant?.id!==id)return result.state==="valid"?{state:"invalid"}:result;
 const ledger=readLedger();
 if(ledger.checkins[id])return {state:"duplicate",participant:p,checkin:ledger.checkins[id]};
 const checkin:CheckIn={time:"08:24",method:"Manual check-in",by:"Front desk (demo)",reason};
 localStorage.setItem(attendanceKey,JSON.stringify({...ledger,checkins:{...ledger.checkins,[id]:checkin}}));
 return {state:"valid",participant:p,checkin};
 }catch{return {state:"offline"}}
}



// Report reflects the current event-day snapshot, not final absence classification.
export function attendanceReportSummary(rows:Participant[],ledger:Ledger){
 const totals=attendanceTotals(rows,ledger);
 const checkedRows=rows.filter(p=>attendanceStatus(p,ledger)==="Checked in");
 const qr=checkedRows.filter(p=>ledger.checkins[p.id]?.method==="QR check-in").length;
 const manual=checkedRows.filter(p=>ledger.checkins[p.id]?.method==="Manual check-in").length;
 return {...totals,qr,manual,rate:totals.eligible?100*totals.checked/totals.eligible:0};
}
export function attendanceReportCsv(rows:Participant[],ledger:Ledger){
 const safe=(value:string)=>'"'+(/^[=+\-@\t\r]/.test(value)?"'"+value:value).replaceAll('"','""')+'"';
 return [["Participant ID","Registration ID","Ticket ID","Registration","Attendance","Check-in time (WIB)","Check-in method"],
 ...rows.map(p=>{const entry=eligible(p)?ledger.checkins[p.id]:undefined;return [p.id,p.registrationId,ticketReference(p,ledger),p.status,attendanceStatus(p,ledger),entry?.time||"",entry?.method||""]})].map(row=>row.map(safe).join(",")).join("\r\n");
}
