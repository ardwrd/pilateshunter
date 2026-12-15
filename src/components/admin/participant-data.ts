import {registrationRecords, type Registration} from "./registration-data";
export type Participant={id:string;registrationId:string;name:string;email:string;phone:string;status:Registration["status"];payment:Registration["payment"];fee:number};
export const participants:Participant[]=registrationRecords.flatMap(r=>r.participants.map((name,i)=>({id:r.id+"-"+(i+1),registrationId:r.id,name,email:i===0?r.email:name.split(" ")[0].toLowerCase()+"@example.com",phone:"+62 8XX XXXX XXXX",status:r.status,payment:r.payment,fee:r.fee})));
export const participantIds=participants.map(p=>p.id);
const key="ph-admin-r05-participants";
type Personal=Pick<Participant,"name"|"email"|"phone">;
export function readParticipants():Participant[]{if(typeof window==="undefined")return participants;try{const edits=JSON.parse(localStorage.getItem(key)||"{}");return participants.map(p=>({...p,...(edits[p.id]?{name:edits[p.id].name,email:edits[p.id].email,phone:edits[p.id].phone}:{})}))}catch{return participants}}
export function saveParticipant(id:string,personal:Personal){if(!participants.some(p=>p.id===id))throw Error("Participant not found.");const edits=JSON.parse(localStorage.getItem(key)||"{}");localStorage.setItem(key,JSON.stringify({...edits,[id]:personal}))}
