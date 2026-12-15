"use client";
import {useRef,useState} from "react";
import {Dialog} from "radix-ui";
import {Button,Input} from "./primitives";
type Asset={name:string;src:string;alt:string};
const library:Asset[]=[
 {name:"Workshop cover",src:"/images/8d2d4d7bafc310056255.webp",alt:"Pilates workshop instruction"},
 {name:"Studio session",src:"/images/1a9e08c05cc09ddbfb8a.webp",alt:"Studio session"},
 {name:"Group practice",src:"/images/998ee3f85db72a8f044c.webp",alt:"Group practice"},
 {name:"Movement class",src:"/images/890d6c8b3ab5f58b4369.webp",alt:"Movement class"}
];
type Mode="manager"|"select"|"upload";
type Pending={name:string;src:string};
const MAX=10*1024*1024;
export function WorkshopMedia({cover,alt,onSave}:{cover?:string;alt?:string;onSave:(cover:string,alt:string)=>void}){
 const [mode,M]=useState<Mode|null>(null),[draft,D]=useState<Asset>(library[0]),[selection,S]=useState(library[0].src),[search,Q]=useState(""),[added,A]=useState<Asset[]>([]),[pending,P]=useState<Pending|null>(null),[failure,F]=useState<{name:string;message:string}|null>(null),[busy,B]=useState(false),[dragging,G]=useState(false);
 const input=useRef<HTMLInputElement>(null),origin=useRef<"manager"|"select">("manager"),generation=useRef(0);
 const all=[...library,...added,...(draft.src&&!library.some(a=>a.src===draft.src)&&!added.some(a=>a.src===draft.src)?[draft]:[])];
 function resetFile(){generation.current++;P(null);F(null);B(false);G(false);if(input.current)input.current.value=""}
 function open(){D({src:cover||library[0].src,name:library.find(a=>a.src===cover)?.name||library[0].name,alt:alt??library[0].alt});Q("");resetFile();M("manager")}
 function back(){resetFile();if(mode==="upload")M(origin.current);else if(mode==="select")M("manager");else M(null)}
 function upload(from:"manager"|"select"){origin.current=from;resetFile();M("upload")}
 async function pick(file?:File){
  resetFile();if(!file)return;const token=generation.current;
  if(!["image/jpeg","image/png","image/webp"].includes(file.type)||!(/\.(jpe?g|png|webp)$/i.test(file.name))){F({name:file.name,message:"This file format is not supported. Choose JPG, PNG or WebP."});return}
  if(file.size>MAX){F({name:file.name,message:"The image exceeds 10 MB. Choose a smaller file."});return}
  B(true);const url=URL.createObjectURL(file);
  try{
   const img=new Image();img.src=url;await img.decode();
   if(!img.naturalWidth||!img.naturalHeight)throw Error("Invalid image");
   // Keep the local demo within browser-storage limits; no server upload.
   const scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   const ctx=canvas.getContext("2d");if(!ctx)throw Error("Image preview unavailable");ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const src=canvas.toDataURL("image/webp",.84);if(generation.current===token)P({name:file.name,src});
  }catch{if(generation.current===token)F({name:file.name,message:"This image cannot be opened. Choose a valid JPG, PNG or WebP."})}
  finally{URL.revokeObjectURL(url);if(generation.current===token)B(false)}
 }
 function useImage(){const a=all.find(a=>a.src===selection);if(a){D(a);M("manager")}}
 function useUpload(){if(!pending||busy)return;const a={name:pending.name,src:pending.src,alt:""};A(v=>[...v,a]);D(a);S(a.src);resetFile();M("manager")}
 const filtered=all.filter(a=>a.name.toLowerCase().includes(search.trim().toLowerCase()));
 const title=mode==="manager"?"Event cover & media":mode==="select"?"Choose cover image":"Upload cover image";
 return <Dialog.Root open={mode!==null} onOpenChange={v=>{if(!v){resetFile();M(null)}else open()}}><section className="ad-media-entry"><h3>Event cover</h3><p>Choose the image shown on the website.</p><Dialog.Trigger asChild><Button variant="outline">Manage media</Button></Dialog.Trigger></section><Dialog.Portal><Dialog.Overlay className="ad-media-overlay"/><Dialog.Content className={"ad-media-dialog ad-media-"+(mode||"manager")} onEscapeKeyDown={e=>{e.preventDefault();back()}} onPointerDownOutside={e=>e.preventDefault()}><Dialog.Title>{title}</Dialog.Title><Dialog.Description>{mode==="manager"?"Manage the cover displayed on the workshop page.":mode==="select"?"Select one image from the media library.":"Select a JPG, PNG or WebP image (maximum 10 MB)."}</Dialog.Description>
 {mode==="manager"&&<><div className="ad-media-manager-grid"><section><h3>Current cover</h3><img className="ad-media-current" src={draft.src} alt={draft.alt}/><p>Landscape cover · recommended 1600 × 900 px</p></section><section><h3>Cover image</h3><p>Choose an existing image or upload a new one.</p><div className="ad-media-choice"><Button variant="outline" onClick={()=>{Q("");S(draft.src);M("select")}}>Choose image</Button><Button onClick={()=>upload("manager")}>Upload image</Button></div><label className="ad-media-alt">Alternative text<textarea value={draft.alt} onChange={e=>D(v=>({...v,alt:e.target.value}))}/></label><p>Describe the image for accessibility.</p></section></div><div className="ad-media-footer"><Button variant="outline" onClick={back}>Cancel</Button><Button onClick={()=>{onSave(draft.src,draft.alt);M(null)}}>Save cover</Button></div></>}
 {mode==="select"&&<><div className="ad-media-search-row"><Input aria-label="Search media" placeholder="Search media" value={search} onChange={e=>Q(e.target.value)}/><Button variant="outline" onClick={()=>upload("select")}>Upload image</Button></div><div className="ad-media-library" role="group" aria-label="Media library">{filtered.map(a=><button type="button" key={a.src} className="ad-media-tile" aria-pressed={selection===a.src} onClick={()=>S(a.src)}><img src={a.src} alt=""/><strong>{a.name}</strong><small>Image asset</small></button>)}{!filtered.length&&<p className="ad-media-no-results">No images found.</p>}</div><p className="ad-media-selection">{selection?"1 image selected":"No image selected"}</p><p className="ad-media-select-note">The current cover changes only after you save.</p><div className="ad-media-footer"><Button variant="outline" onClick={back}>Cancel</Button><Button disabled={!all.some(a=>a.src===selection)} onClick={useImage}>Use selected image</Button></div></>}
 {mode==="upload"&&<><div className={"ad-media-drop"+(dragging?" dragging":"")} onDragOver={e=>{e.preventDefault();G(true)}} onDragLeave={()=>G(false)} onDrop={e=>{e.preventDefault();G(false);void pick(e.dataTransfer.files[0])}}><strong>Drag an image here</strong><p>{pending?"or choose another file from your device":"or choose a file from your device"}</p><Button variant="outline" onClick={()=>input.current?.click()}>Browse files</Button><input ref={input} type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" aria-label="Choose cover file" className="ad-media-file" onChange={e=>void pick(e.target.files?.[0])}/></div>{busy?<p className="ad-media-file-note" role="status">Reading image…</p>:failure?<div className="ad-media-upload-error" role="alert"><strong>Upload failed — {failure.name}</strong><p>{failure.message}</p></div>:pending?<div className="ad-media-upload-ready"><img src={pending.src} alt=""/><div><strong>{pending.name}</strong><p>Image ready to upload · local preview</p></div><button onClick={resetFile}>Remove</button></div>:<div className="ad-media-file-note"><p>No file selected</p><p>Recommended aspect ratio 16:9.</p></div>}<div className="ad-media-footer"><Button variant="outline" onClick={back}>Cancel</Button><Button disabled={!pending||busy||!!failure} onClick={useUpload}>Upload image</Button></div></>}
 </Dialog.Content></Dialog.Portal></Dialog.Root>
}
