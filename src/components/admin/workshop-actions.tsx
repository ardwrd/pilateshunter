"use client";
import {useEffect,useState} from "react";
import {Dialog,DropdownMenu} from "radix-ui";
import {Button,Input} from "./primitives";
import {readEvents,writeEvent,deleteDraft,type EventRecord} from "./event-data";
export type WorkshopAction="duplicate"|"archive"|"delete";
export function WorkshopActions({onAction}:{onAction:(a:WorkshopAction)=>void}){
 return <DropdownMenu.Root><DropdownMenu.Trigger asChild><Button className="ad-more-actions" variant="outline">More actions</Button></DropdownMenu.Trigger><DropdownMenu.Portal><DropdownMenu.Content className="ad-workshop-actions-menu" align="start" sideOffset={7}>{(["duplicate","archive","delete"] as const).map(a=><DropdownMenu.Item key={a} className={a==="delete"?"danger":undefined} onSelect={()=>onAction(a)}>{a[0].toUpperCase()+a.slice(1)} event</DropdownMenu.Item>)}</DropdownMenu.Content></DropdownMenu.Portal></DropdownMenu.Root>
}
export function WorkshopActionDialog({event,action,onClose,onDone}:{event:EventRecord;action:WorkshopAction;onClose:()=>void;onDone:(a:WorkshopAction)=>void}){
 const [name,N]=useState(event.name+" (copy)"),[error,E]=useState("");
 useEffect(()=>{N(event.name+" (copy)");E("")},[event.id,event.name,action]);
 const blockedArchive=action==="archive"&&(event.status!=="Completed"||!!event.archived),blockedDelete=action==="delete"&&(event.publication!=="Draft"||event.paid>0||!!event.archived);
 const kind=action==="archive"?(blockedArchive?"archive-blocked":"archive"):action==="delete"?(blockedDelete?"delete-blocked":"delete"):"duplicate";
 const title={duplicate:"Duplicate this event?",archive:"Archive completed event?","archive-blocked":"Archive unavailable",delete:"Delete this draft?","delete-blocked":"Delete unavailable"}[kind];
 function submit(){try{
 const current=readEvents().find(x=>x.id===event.id);if(!current)throw new Error("The event is no longer available.");
 if(action==="duplicate"){if(!name.trim())throw new Error("Enter a new event name.");if(readEvents().some(x=>x.id==="duplicate"))throw new Error("A duplicated draft already exists. Complete or delete it before duplicating another event in this preview.");writeEvent({...current,id:"duplicate",name:name.trim(),paid:0,publication:"Draft",registration:"Closed",status:"Closed",archived:false})}
 else if(action==="archive"){if(current.status!=="Completed"||current.archived)throw new Error("Only completed events can be archived.");writeEvent({...current,archived:true,registration:"Closed"})}
 else deleteDraft(current.id);
 onDone(action);
 }catch(e){E(e instanceof Error?e.message:"Unable to complete the action. Try again.")}}
 return <Dialog.Root open onOpenChange={v=>{if(!v)onClose()}}><Dialog.Portal><Dialog.Overlay className="ad-media-overlay"/><Dialog.Content className={"ad-action-dialog "+kind}><Dialog.Title>{title}</Dialog.Title><Dialog.Description>{kind==="duplicate"?<>A new draft will be created from the selected workshop.<br/>Registrations, payments and attendance will not be copied.</>:kind==="archive"?<>Move this completed workshop to the archive.<br/>Participant records and financial history will be retained.</>:kind==="archive-blocked"?<>{event.archived?"This workshop is already archived.":event.paid>0?"This workshop is upcoming and has "+event.paid+" paid registrations.":"This workshop has not been completed."}<br/>Complete or cancel the event before archiving it.</>:kind==="delete"?<>This draft has no registrations or payments.<br/>Deleting it permanently removes the draft and its settings.</>:<>{event.paid>0?"This event has "+event.paid+" paid registrations and cannot be deleted.":"Only an unpaid draft can be deleted."}<br/>Manage its status and preserve all participant records.</>}</Dialog.Description>
 {kind==="duplicate"&&<div className="ad-action-field"><label htmlFor="ad-copy-name">New event name</label><Input id="ad-copy-name" value={name} onChange={e=>N(e.target.value)}/><div className="ad-action-summary">New event status: Draft · Registration closed</div></div>}
 {kind==="archive"&&<div className="ad-action-summary"><strong>Selected event: {event.name}</strong><small>Completed · Example past event</small></div>}
 {kind==="archive-blocked"&&<div className="ad-action-summary">Existing registrations and payments must be resolved first.</div>}
 {kind==="delete"&&<div className="ad-action-summary danger">This action cannot be undone.</div>}
 {error&&<p className="ad-inline-validation" role="alert">{error}</p>}
 <div className="ad-action-footer">{kind==="delete-blocked"?<Button onClick={onClose}>Close</Button>:<><Button variant="outline" onClick={onClose}>{blockedArchive?"Close":"Cancel"}</Button><Button disabled={blockedArchive||(action==="duplicate"&&!name.trim())} onClick={submit}>{action==="duplicate"?"Create draft":action==="archive"?"Archive event":"Delete draft"}</Button></>}</div>
 </Dialog.Content></Dialog.Portal></Dialog.Root>
}
export function WorkshopSaveToast({kind,onDismiss}:{kind:"success"|"error";onDismiss:()=>void}){return <div role={kind==="success"?"status":"alert"} className={"ad-save-toast "+kind}><div><strong>{kind==="success"?"Changes saved":"Unable to save changes"}</strong><p>{kind==="success"?"Workshop information is up to date.":"Your edits are retained. Try saving again."}</p>{kind==="success"&&<span className="ad-save-sr">Changes saved in this browser only.</span>}</div><button onClick={onDismiss}>Dismiss</button></div>}
