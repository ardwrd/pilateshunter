import {readEvents,type EventRecord} from "./event-data";
export const galleryUrl="/admin/workshops/gallery/";
export const galleryKey="ph-admin-r08-gallery";
export type GalleryEvent={id:string;name:string;date:string;location:string;thumbnail?:string};
export type Asset={id:string;src:string;name:string;illustrative:boolean};
export type AlbumPhoto={assetId:string;alt:string;caption:string};
export type Album={id:string;eventId:string;title:string;description:string;publication:"Published"|"Draft";photos:AlbumPhoto[];coverId:string;permissionsReviewed:boolean};
export type GalleryStore={albums:Album[];assets:Asset[]};
const historical:GalleryEvent[]=[
 {id:"scoliosis-2026",name:"Corrective Exercise for Scoliosis",date:"2026-11-21",location:"Kelapa Gading",thumbnail:"/gallery/photo-01.jpg"},
 {id:"foam-roller-2026",name:"Foam Roller Workshop",date:"2026-10-24",location:"BSD",thumbnail:"/gallery/event-02.jpg"},
 {id:"runner-2026",name:"Pilates for Runner",date:"2026-09-19",location:"Kemang",thumbnail:"/gallery/event-03.jpg"},
];
export function completedGalleryEvents():GalleryEvent[]{
 return [...historical,...readEvents().filter(e=>e.status==="Completed"&&!e.archived).map((e:EventRecord)=>({id:e.id,name:e.name,date:e.date,location:e.location,thumbnail:e.cover}))];
}
export const seedAssets:Asset[]=Array.from({length:6},(_,i)=>({id:"photo-"+String(i+1).padStart(2,"0"),src:"/gallery/photo-"+String(i+1).padStart(2,"0")+".jpg",name:"Photo "+String(i+1).padStart(2,"0"),illustrative:true}));
const alt=["Group Pilates exercise","Reformer group practice","Instructor guiding movement","Pilates reformer practice","Studio class activity","Equipment exercise"];
export const seedGallery:GalleryStore={assets:seedAssets,albums:historical.map((event,i)=>({id:event.id,eventId:event.id,title:event.name,description:i===0?"A look back at a shared learning experience.":"",publication:i===0?"Published":"Draft",photos:i===0?seedAssets.map((a,j)=>({assetId:a.id,alt:alt[j],caption:j===0?"Guided movement practice":""})):[],coverId:i===0?seedAssets[0].id:"",permissionsReviewed:i===0}))};
export const albumIds=[...historical.map(e=>e.id),...Array.from({length:12},(_,i)=>"album-"+String(i+1).padStart(2,"0"))];
export function eventFor(a:Album,events=completedGalleryEvents()){return events.find(e=>e.id===a.eventId)}
export function assetFor(store:GalleryStore,id:string){return store.assets.find(a=>a.id===id)}
export function readGallery():GalleryStore{
 if(typeof window==="undefined")return seedGallery;
 const raw=localStorage.getItem(galleryKey);if(raw===null)return seedGallery;
 const s=JSON.parse(raw) as GalleryStore;
 if(!s||!Array.isArray(s.albums)||!Array.isArray(s.assets)||s.assets.some(a=>!a||typeof a.id!=="string"||typeof a.src!=="string"||typeof a.name!=="string"||typeof a.illustrative!=="boolean"||!(/^\/gallery\/[\w-]+\.jpg$/.test(a.src)||/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(a.src)))||new Set(s.assets.map(a=>a.id)).size!==s.assets.length)throw Error("Invalid gallery media records.");
 if(s.albums.some(a=>!a||!albumIds.includes(a.id)||typeof a.eventId!=="string"||typeof a.title!=="string"||typeof a.description!=="string"||!["Published","Draft"].includes(a.publication)||typeof a.permissionsReviewed!=="boolean"||!Array.isArray(a.photos)||a.photos.some(p=>!p||!assetFor(s,p.assetId)||typeof p.alt!=="string"||typeof p.caption!=="string")||new Set(a.photos.map(p=>p.assetId)).size!==a.photos.length||typeof a.coverId!=="string"||(a.coverId&&!a.photos.some(p=>p.assetId===a.coverId)))||new Set(s.albums.map(a=>a.id)).size!==s.albums.length)throw Error("Invalid gallery album records.");
 return s;
}
function save(s:GalleryStore){localStorage.setItem(galleryKey,JSON.stringify(s));return s}
function change(id:string,fn:(a:Album,s:GalleryStore)=>Album){
 const s=readGallery(),a=s.albums.find(x=>x.id===id);if(!a)throw Error("Album not found.");
 const next=fn(a,s);return save({...s,albums:s.albums.map(x=>x.id===id?next:x)});
}
export function saveAlbum(id:string|null,fields:Pick<Album,"eventId"|"title"|"description"|"coverId">){
 const s=readGallery(),event=completedGalleryEvents().find(e=>e.id===fields.eventId);
 if(!event)throw Error("Select a completed event.");
 if(!fields.title.trim())throw Error("Enter an album title.");
 if(s.albums.some(a=>a.eventId===fields.eventId&&a.id!==id))throw Error("This event already has an album.");
 const prev=s.albums.find(a=>a.id===id);
 if(id&&!prev)throw Error("Album no longer exists.");
 if(fields.coverId&&!prev?.photos.some(p=>p.assetId===fields.coverId))throw Error("Select a photo from this album.");
 const nextId=id||albumIds.find(x=>!s.albums.some(a=>a.id===x));
 if(!nextId)throw Error("All twelve demo album slots are in use.");
 const next:Album={...(prev||{id:nextId,photos:[],publication:"Draft" as const,permissionsReviewed:false}),...fields,title:fields.title.trim(),description:fields.description.trim()};
 if(prev?.eventId!==fields.eventId&&prev){next.publication="Draft";next.permissionsReviewed=false}
 if(!next.coverId&&next.publication==="Published"){next.publication="Draft";next.permissionsReviewed=false}
 save({...s,albums:prev?s.albums.map(a=>a.id===id?next:a):[...s.albums,next]});return next;
}
export function addGalleryPhotos(id:string,files:{name:string;src:string}[]){
 if(!files.length)throw Error("Choose at least one valid photo.");
 const s=readGallery(),a=s.albums.find(x=>x.id===id);if(!a)throw Error("Album not found.");
 if(files.some(f=>!f.name||!/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(f.src)))throw Error("Invalid photo preview.");
 const usedNames=new Set(s.assets.map(a=>a.name));
 const added=files.map((f,i)=>{let name=f.name,n=2;while(usedNames.has(name))name=f.name+" ("+(n++)+")";usedNames.add(name);return {id:"upload-"+Date.now()+"-"+i+"-"+Math.random().toString(36).slice(2,9),name,src:f.src,illustrative:false}});
 const photos=[...a.photos,...added.map(f=>({assetId:f.id,alt:"",caption:""}))];
 // New images require a renewed permission review before any demo publication.
 const next:Album={...a,photos,coverId:a.coverId||added[0].id,publication:"Draft",permissionsReviewed:false};
 return save({assets:[...s.assets,...added],albums:s.albums.map(x=>x.id===id?next:x)});
}
export function savePhoto(id:string,assetId:string,alt:string,caption:string){return change(id,a=>{
 if(!a.photos.some(p=>p.assetId===assetId))throw Error("Photo no longer belongs to the album.");
 return {...a,photos:a.photos.map(p=>p.assetId===assetId?{...p,alt:alt.trim(),caption:caption.trim()}:p)};
})}
export function removePhoto(id:string,assetId:string){return change(id,a=>{
 if(!a.photos.some(p=>p.assetId===assetId))throw Error("Photo no longer belongs to the album.");
 const photos=a.photos.filter(p=>p.assetId!==assetId),coverId=a.coverId===assetId?photos[0]?.assetId||"":a.coverId;
 return {...a,photos,coverId,publication:photos.length?a.publication:"Draft",permissionsReviewed:photos.length?a.permissionsReviewed:false};
})}
export function reorderAlbum(id:string,order:string[]){return change(id,a=>{
 if(order.length!==a.photos.length||new Set(order).size!==order.length||order.some(v=>!a.photos.some(p=>p.assetId===v)))throw Error("The album changed. Refresh and retry.");
 return {...a,photos:order.map(v=>a.photos.find(p=>p.assetId===v)!)};
})}
export function setCover(id:string,assetId:string){return change(id,a=>{
 if(!a.photos.some(p=>p.assetId===assetId))throw Error("Choose an album photo.");
 return {...a,coverId:assetId};
})}
export function galleryChecklist(a:Album){return {event:!!eventFor(a),photos:a.photos.length>0,cover:a.photos.some(p=>p.assetId===a.coverId)}}
export function setPublication(id:string,target:Album["publication"],reviewed=false){return change(id,a=>{
 if(target==="Published"&&(!Object.values(galleryChecklist(a)).every(Boolean)||!reviewed))throw Error("Complete the checklist and confirm photo permissions first.");
 return {...a,publication:target,permissionsReviewed:target==="Published"};
})}
