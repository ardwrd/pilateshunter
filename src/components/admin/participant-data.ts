import {registrationRecords,readRegistrations,manualIds, type Registration} from "./registration-data";
export type Participant={id:string;registrationId:string;name:string;email:string;phone:string;status:Registration["status"];payment:Registration["payment"];fee:number};
const toParticipants=(records:Registration[]):Participant[]=>records.flatMap(r=>r.participants.map((name,i)=>({id:r.id+"-"+(i+1),registrationId:r.id,name,email:r.participantEmails?.[i]||(i===0?r.email:name.split(" ")[0].toLowerCase()+"@example.com"),phone:r.phone||"+62 8XX XXXX XXXX",status:r.status,payment:r.payment,fee:r.fee})));
export const participants=toParticipants(registrationRecords);
export const participantIds=[...participants.map(p=>p.id),...manualIds.flatMap(id=>[id+"-1",id+"-2"])];
const key="ph-admin-r05-participants";
type Personal=Pick<Participant,"name"|"email"|"phone">;
export function readParticipants(strict=false):Participant[]{if(typeof window==="undefined")return participants;try{const edits=JSON.parse(localStorage.getItem(key)||"{}");if(strict&&(!edits||typeof edits!=="object"||Array.isArray(edits)))throw Error("Invalid participant records.");return toParticipants(readRegistrations(strict)).map(p=>({...p,...(edits[p.id]?{name:edits[p.id].name,email:edits[p.id].email,phone:edits[p.id].phone}:{})}))}catch(e){if(strict)throw e;return participants}}
export function saveParticipant(id:string,personal:Personal){if(!readParticipants().some(p=>p.id===id))throw Error("Participant not found.");const edits=JSON.parse(localStorage.getItem(key)||"{}");localStorage.setItem(key,JSON.stringify({...edits,[id]:personal}))}
