export const studioKey="ph-admin-r09-studio";
export const studioRoot="/admin/studios/";
export const classRoot="/admin/classes/";
export const areas=["North Jakarta","Tangerang","South Jakarta","Central Jakarta","West Jakarta","East Jakarta","Other"];
export const formats=["One-to-one","Small group","Group class","Sample program"];
export const levels=["All levels","Beginner","Intermediate","Advanced"];
export const roomTypes=["Reformer studio","Private studio","Mat studio","Other"];
export const instructors=["Instructor A","Instructor B","Instructor C"];
export type Visibility="Published"|"Draft";
export type Location={id:string;name:string;area:string;city:string;address:string;additional:string;postal:string;contact:string;phone:string;whatsapp:string;email:string;weekdays:string;weekends:string;publication:Visibility};
export type StudioClass={id:string;name:string;format:string;level:string;duration:number;capacity:number;description:string;publication:Visibility;tag:string};
export type Equipment={id:string;type:string;total:number;available:number};
export type Room={id:string;name:string;locationId:string;type:string;capacity:number;availability:"Available"|"Unavailable";equipment:Equipment[]};
export type Session={id:string;classId:string;locationId:string;roomId:string;instructor:string;date:string;start:string;end:string;capacity:number;booking:"Open"|"Closed"|"Cancelled"};
export type Booking={id:string;member:string;sessionId:string;participants:number;status:"Confirmed"|"Cancelled";tag:string};
export type StudioStore={locations:Location[];classes:StudioClass[];rooms:Room[];sessions:Session[];bookings:Booking[]};
export const blankLocation:Location={id:"",name:"",area:"",city:"",address:"",additional:"",postal:"",contact:"",phone:"",whatsapp:"",email:"",weekdays:"",weekends:"",publication:"Draft"};
export const blankClass:StudioClass={id:"",name:"",format:"",level:"",duration:0,capacity:0,description:"",publication:"Draft",tag:"To be confirmed"};
export const blankRoom:Room={id:"",name:"",locationId:"kelapa-gading",type:"",capacity:0,availability:"Available",equipment:[]};
export const blankSession:Session={id:"",classId:"group-reformer",locationId:"kelapa-gading",roomId:"kg-room-a",instructor:"Instructor A",date:"2027-01-23",start:"08:00",end:"09:00",capacity:8,booking:"Open"};
export const blankBooking:Booking={id:"",member:"",sessionId:"ST-270123-01",participants:1,status:"Confirmed",tag:"New booking"};
const sharedLocation={...blankLocation,contact:"To be confirmed",phone:"To be confirmed",whatsapp:"To be confirmed",email:"To be confirmed",weekdays:"To be confirmed",weekends:"To be confirmed"};
export const seedStudio:StudioStore={
 locations:[
 {...sharedLocation,id:"kelapa-gading",name:"Kelapa Gading",area:"North Jakarta",city:"Jakarta",address:"Ruko Gading Park View, Blok ZC1 No. 18–19",additional:"Jl. Boulevard Timur, Jakarta 14240",postal:"14240",publication:"Published"},
 {...sharedLocation,id:"bsd",name:"BSD",area:"Tangerang",city:"Tangerang",address:"The Icon Business Park, Blok H",additional:"Jl. BSD Raya Barat No. 1, Sampora City",publication:"Published"},
 {...sharedLocation,id:"kemang",name:"Kemang",area:"South Jakarta",city:"Jakarta",address:"Jl. Kemang Timur No. 64, Bangka",additional:"Mampang Prapatan, Jakarta 12730",postal:"12730",publication:"Published"},
 {...sharedLocation,id:"menteng",name:"Menteng",area:"Central Jakarta",city:"Jakarta",address:"Jl. KH Wahid Hasyim No. 55, Gondangdia"},
 {...sharedLocation,id:"pakubuwono",name:"Pakubuwono",area:"South Jakarta",city:"Jakarta",address:"Pakubuwono Social Club, Kramat Pela"}],
 classes:[
 {...blankClass,id:"private",name:"Private Class",format:"One-to-one",level:"All levels",duration:60,capacity:1,tag:"Tailored",publication:"Published"},
 {...blankClass,id:"semi-private",name:"Semi Private Class",format:"Small group",level:"All levels",duration:60,capacity:2,tag:"Together",publication:"Published"},
 {...blankClass,id:"group-reformer",name:"Group Reformer Class",format:"Group class",level:"All levels",duration:60,capacity:8,description:"Join a scheduled Pilates class in a supportive studio environment.",tag:"Scheduled",publication:"Published"},
 {...blankClass,id:"balance",name:"Balance & Restore",format:"Sample program"},
 {...blankClass,id:"performance",name:"Pilates Performance",format:"Sample program"}],
 rooms:[
 {id:"kg-room-a",name:"Room A",locationId:"kelapa-gading",type:"Reformer studio",capacity:8,availability:"Available",equipment:[{id:"eq-kg-a",type:"Reformer",total:8,available:8}]},
 {id:"kg-room-b",name:"Room B",locationId:"kelapa-gading",type:"Private studio",capacity:2,availability:"Available",equipment:[{id:"eq-kg-b",type:"Reformer",total:2,available:2}]},
 {id:"bsd-room-a",name:"Room A",locationId:"bsd",type:"Reformer studio",capacity:2,availability:"Available",equipment:[{id:"eq-bsd-a",type:"Reformer",total:2,available:2}]}],
 sessions:[
 {...blankSession,id:"ST-270123-01"},
 {...blankSession,id:"ST-270123-02",classId:"semi-private",locationId:"bsd",roomId:"bsd-room-a",instructor:"Instructor B",start:"10:00",end:"11:00",capacity:2}],
 bookings:Array.from({length:6},(_,i)=>({id:"BK-270123-"+String(i+1).padStart(2,"0"),member:"Member "+String.fromCharCode(65+i)+" (example)",sessionId:i<5?"ST-270123-01":"ST-270123-02",participants:i<5?1:2,status:"Confirmed" as const,tag:i<5?"Example booking":"2 seats"}))
};
export const locationName=(d:StudioStore,id:string)=>d.locations.find(x=>x.id===id)?.name||"Unknown studio";
export const className=(d:StudioStore,id:string)=>d.classes.find(x=>x.id===id)?.name||"Unknown class";
export const roomName=(d:StudioStore,id:string)=>d.rooms.find(x=>x.id===id)?.name||"Unknown room";
export const confirmed=(d:StudioStore,id:string)=>d.bookings.filter(b=>b.sessionId===id&&b.status==="Confirmed").reduce((sum,b)=>sum+b.participants,0);
export const remaining=(d:StudioStore,s:Session)=>Math.max(0,s.capacity-confirmed(d,s.id));
export const sessionStatus=(d:StudioStore,s:Session)=>s.booking!=="Open"?s.booking:remaining(d,s)===0?"Full":"Open";
export const roomLimit=(r:Room)=>{const reformers=r.equipment.filter(e=>e.type.toLowerCase().includes("reformer"));return (r.type==="Reformer studio"||r.type==="Private studio")&&reformers.length?Math.min(r.capacity,reformers.reduce((sum,e)=>sum+e.available,0)):r.capacity};
export function readStudio():StudioStore{
 if(typeof window==="undefined")return structuredClone(seedStudio);
 const raw=localStorage.getItem(studioKey);if(raw===null)return structuredClone(seedStudio);
 const d=JSON.parse(raw) as StudioStore;
 if(!d||!["locations","classes","rooms","sessions","bookings"].every(k=>Array.isArray(d[k as keyof StudioStore]))||Object.values(d).some(rows=>!Array.isArray(rows)||rows.some(x=>!x||typeof x.id!=="string")))throw Error("Unable to load studio data");
 return d;
}
const save=(d:StudioStore)=>localStorage.setItem(studioKey,JSON.stringify(d));
function upsert<T extends {id:string}>(rows:T[],r:T){return rows.some(x=>x.id===r.id)?rows.map(x=>x.id===r.id?r:x):[...rows,r]}
const newId=()=>crypto.randomUUID();
export function validateLocation(v:Location,d:StudioStore){const e:Record<string,string>={};if(!v.name.trim())e.name="Enter a studio name.";else if(d.locations.some(x=>x.id!==v.id&&x.name.toLowerCase()===v.name.trim().toLowerCase()))e.name="A studio with this name already exists.";if(!v.area)e.area="Select an area.";if(!v.city.trim())e.city="Enter a city.";if(!v.address.trim())e.address="Enter a street address.";return e}
export function validateClass(v:StudioClass,d:StudioStore){const e:Record<string,string>={};if(!v.name.trim())e.name="Enter a class name.";else if(d.classes.some(x=>x.id!==v.id&&x.name.toLowerCase()===v.name.trim().toLowerCase()))e.name="A class with this name already exists.";if(!formats.includes(v.format))e.format="Select a class format.";if(!levels.includes(v.level))e.level="Select a level.";if(!Number.isInteger(v.duration)||v.duration<1)e.duration="Enter a positive duration.";if(!Number.isInteger(v.capacity)||v.capacity<1)e.capacity="Enter a positive capacity.";return e}
export function validateRoom(v:Room,d:StudioStore){const e:Record<string,string>={};if(!v.name.trim())e.name="Enter a room name.";if(!d.locations.some(x=>x.id===v.locationId))e.locationId="Select a studio.";if(d.rooms.some(x=>x.id!==v.id&&x.locationId===v.locationId&&x.name.toLowerCase()===v.name.trim().toLowerCase()))e.name="A room with this name already exists at this studio.";if(!roomTypes.includes(v.type))e.type="Select a room type.";if(!Number.isInteger(v.capacity)||v.capacity<1)e.capacity="Enter a positive maximum capacity.";if(d.sessions.some(s=>s.roomId===v.id&&s.booking!=="Cancelled"&&(s.locationId!==v.locationId||s.capacity>v.capacity)))e.capacity="Existing sessions require this room and capacity. Adjust them first.";return e}
const strictDate=(d:string)=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+"T00:00:00Z"));
const strictTime=(t:string)=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
export function conflicts(v:Session,d:StudioStore){const overlap=d.sessions.filter(s=>s.id!==v.id&&s.booking!=="Cancelled"&&s.date===v.date&&s.start<v.end&&v.start<s.end);return {room:overlap.some(s=>s.roomId===v.roomId),instructor:overlap.some(s=>s.instructor===v.instructor)}}
export function validateSession(v:Session,d:StudioStore){const e:Record<string,string>={};const r=d.rooms.find(x=>x.id===v.roomId);const existing=d.sessions.find(x=>x.id===v.id);if(!d.classes.some(x=>x.id===v.classId))e.classId="Select a class.";if(!d.locations.some(x=>x.id===v.locationId))e.locationId="Select a studio.";if(!r||r.locationId!==v.locationId||r.availability!=="Available")e.roomId="Select an available room at this studio.";if(!instructors.includes(v.instructor)||v.instructor==="Instructor C")e.instructor="Select an available instructor.";if(!strictDate(v.date))e.date="Enter a valid date.";if(!strictTime(v.start)||!strictTime(v.end)||v.start>=v.end)e.end="End time must be after start time.";if(!Number.isInteger(v.capacity)||v.capacity<1)e.capacity="Enter a positive session capacity.";else if(v.capacity<confirmed(d,v.id))e.capacity="Capacity must be at least "+confirmed(d,v.id)+" confirmed bookings.";else if(r&&v.capacity>roomLimit(r))e.capacity="Capacity cannot exceed available room and equipment capacity ("+roomLimit(r)+").";
 if(existing&&existing.booking==="Cancelled")e.booking="Cancelled sessions cannot be edited.";
 if(existing&&confirmed(d,v.id)>0&&existing.classId!==v.classId)e.classId="A booked session cannot change class.";
 if(existing&&confirmed(d,v.id)>0&&existing.locationId!==v.locationId)e.locationId="A booked session cannot move to another studio.";
 const c=conflicts(v,d);if(c.room||c.instructor)e.conflict="Room or instructor already assigned to another session.";return e}
export function validateBooking(v:Booking,d:StudioStore){const e:Record<string,string>={};const s=d.sessions.find(x=>x.id===v.sessionId);const r=s&&d.rooms.find(x=>x.id===s.roomId);if(!v.member.trim())e.member="Enter a member name.";if(!s)e.sessionId="Select a session.";else if(s.booking!=="Open")e.capacity="This session is not open for bookings.";else if(!r||r.availability!=="Available"||s.capacity>roomLimit(r))e.capacity="Session resources require review before booking.";else if(!remaining(d,s))e.capacity="This session is fully booked.";else if(v.participants>remaining(d,s))e.capacity="Not enough seats remaining for this booking.";if(!Number.isInteger(v.participants)||v.participants<1)e.participants="Enter at least one participant.";return e}
function ensure(e:Record<string,string>){if(Object.keys(e).length)throw Error(Object.values(e)[0])}
export function saveLocation(v:Location){const d=readStudio();ensure(validateLocation(v,d));const x={...v,id:v.id||newId(),name:v.name.trim()};save({...d,locations:upsert(d.locations,x)});return x}
export function saveClass(v:StudioClass){const d=readStudio();ensure(validateClass(v,d));const x={...v,id:v.id||newId(),name:v.name.trim()};save({...d,classes:upsert(d.classes,x)});return x}
export function saveRoom(v:Room){const d=readStudio();ensure(validateRoom(v,d));const x={...v,id:v.id||newId(),name:v.name.trim()};save({...d,rooms:upsert(d.rooms,x)});return x}
export function saveEquipment(roomId:string,e:Equipment){const d=readStudio(),r=d.rooms.find(x=>x.id===roomId);if(!r)throw Error("Room not found.");if(!e.type.trim()||!Number.isInteger(e.total)||!Number.isInteger(e.available)||e.total<0||e.available<0||e.available>e.total)throw Error("Enter valid equipment quantities. Available units cannot exceed total.");const x={...e,id:e.id||newId()};save({...d,rooms:upsert(d.rooms,{...r,equipment:upsert(r.equipment,x)})});return x}
function nextId(prefix:string,date:string,rows:{id:string}[]){const key=prefix+"-"+date.slice(2).replaceAll("-","")+"-";let n=1;while(rows.some(x=>x.id===key+String(n).padStart(2,"0")))n++;return key+String(n).padStart(2,"0")}
export function saveSession(v:Session){const d=readStudio();ensure(validateSession(v,d));const x={...v,id:v.id||nextId("ST",v.date,d.sessions)};save({...d,sessions:upsert(d.sessions,x)});return x}
export function createBooking(v:Booking){const d=readStudio();ensure(validateBooking(v,d));const s=d.sessions.find(x=>x.id===v.sessionId)!;const x={...v,id:nextId("BK",s.date,d.bookings),member:v.member.trim(),status:"Confirmed" as const};save({...d,bookings:upsert(d.bookings,x)});return x}
export function setPublication(kind:"locations"|"classes",id:string,publication:Visibility){const d=readStudio();if(kind==="locations"){const x=d.locations.find(x=>x.id===id);if(!x)throw Error("Location not found.");if(publication==="Published")ensure(validateLocation(x,d));save({...d,locations:upsert(d.locations,{...x,publication})})}else{const x=d.classes.find(x=>x.id===id);if(!x)throw Error("Class not found.");if(publication==="Published")ensure(validateClass(x,d));save({...d,classes:upsert(d.classes,{...x,publication})})}}
export function cancelSession(id:string){const d=readStudio(),x=d.sessions.find(x=>x.id===id);if(!x||x.booking==="Cancelled")throw Error("Session is already cancelled or unavailable.");save({...d,sessions:upsert(d.sessions,{...x,booking:"Cancelled"})})}
export function cancelBooking(id:string){const d=readStudio(),x=d.bookings.find(x=>x.id===id);if(!x||x.status==="Cancelled")throw Error("Booking is already cancelled or unavailable.");save({...d,bookings:upsert(d.bookings,{...x,status:"Cancelled"})})}
export function studioUrl(view:string,id?:string,tab?:string){return studioRoot+"?view="+encodeURIComponent(view)+(id?"&id="+encodeURIComponent(id):"")+(tab?"&tab="+encodeURIComponent(tab):"")}
export function classUrl(view:string,id?:string,tab?:string){return classRoot+"?view="+encodeURIComponent(view)+(id?"&id="+encodeURIComponent(id):"")+(tab?"&tab="+encodeURIComponent(tab):"")}
