"use client";
import {useState} from "react";
import {Dialog,DropdownMenu} from "radix-ui";
import {Button,AdminSelect} from "./primitives";
import {cancelUnpaidRegistration,registrationAmount,number,type Registration} from "./registration-data";
export type RegistrationAction="status"|"cancel"|"resend";
export function RegistrationActions({record,onAction,onPayment}:{record:Registration;onAction:(a:RegistrationAction)=>void;onPayment:()=>void}){
 const paid=record.payment==="Paid"&&record.status==="Confirmed",cancelled=record.status==="Cancelled";
 return <DropdownMenu.Root><DropdownMenu.Trigger asChild><Button variant="outline">More actions</Button></DropdownMenu.Trigger><DropdownMenu.Portal><DropdownMenu.Content className="ad-workshop-actions-menu ad-registration-actions-menu" align="start" sideOffset={6}>{!paid&&!cancelled&&<DropdownMenu.Item onSelect={()=>onAction("status")}>Manage status</DropdownMenu.Item>}<DropdownMenu.Item onSelect={onPayment}>View payment record</DropdownMenu.Item>{paid&&<DropdownMenu.Item onSelect={()=>onAction("resend")}>Resend confirmation</DropdownMenu.Item>}<DropdownMenu.Item className="danger" disabled={cancelled} onSelect={()=>onAction("cancel")}>Cancel registration</DropdownMenu.Item></DropdownMenu.Content></DropdownMenu.Portal></DropdownMenu.Root>
}
const reasons=["Participant requested cancellation","Duplicate registration","Other"];
export function RegistrationActionDialog({record,action,onClose,onPayment,onCancelled,onResent}:{record:Registration;action:RegistrationAction;onClose:()=>void;onPayment:()=>void;onCancelled:(r:Registration)=>void;onResent:()=>void}){
 const [reason,R]=useState(reasons[0]),[error,E]=useState("");
 const kind=action==="cancel"?(record.payment==="Paid"?"paid":"unpaid"):action;
 const title={status:"Manage registration status",unpaid:"Cancel unpaid registration?",paid:"Paid registration cancellation",resend:"Resend confirmation?"}[kind];
 function cancel(){try{onCancelled(cancelUnpaidRegistration(record.id,reason))}catch(e){E(e instanceof Error?e.message:"Unable to cancel registration.")}}
 function payment(){onClose();onPayment()}
 return <Dialog.Root open onOpenChange={v=>{if(!v)onClose()}}><Dialog.Portal><Dialog.Overlay className="ad-media-overlay"/><Dialog.Content className={"ad-action-dialog ad-reg-action "+kind}><Dialog.Title>{title}</Dialog.Title><Dialog.Description>{kind==="status"?<>Confirmation is linked to a verified payment record.<br/>To confirm or reconcile payment, open the payment record.</>:kind==="unpaid"?<>Cancel this pending booking and prevent payment confirmation.<br/>Participant: {record.contact} · {record.id}</>:kind==="paid"?<>This registration has a confirmed payment.<br/>Review the refund policy before cancelling a paid booking.</>:<>Send the registration confirmation again to the booking contact.<br/>No additional payment will be collected.</>}</Dialog.Description>
 {kind==="status"&&<div className="ad-action-summary"><small>Current registration status</small><span className="ad-reg-pill amber">{record.status}</span></div>}
 {kind==="unpaid"&&<><div className="ad-reg-reason"><label>Cancellation reason</label><AdminSelect label="Cancellation reason" value={reason} options={reasons} onChange={R}/></div><div className="ad-action-summary"><strong>No payment has been received.</strong><small>The registration remains in the history.</small></div></>}
 {kind==="paid"&&<div className="ad-action-summary"><strong>IDR {number(registrationAmount(record))} received</strong><small>Refund and seat release require a separate approved workflow.</small></div>}
 {kind==="resend"&&<div className="ad-action-summary"><small>Recipient</small><strong>{record.email}</strong></div>}
 {error&&<p role="alert" className="ad-inline-validation">{error}</p>}
 <div className="ad-action-footer"><Button variant="outline" onClick={onClose}>{kind==="unpaid"?"Keep booking":kind==="resend"?"Cancel":"Close"}</Button><Button onClick={kind==="unpaid"?cancel:kind==="resend"?onResent:payment}>{kind==="unpaid"?"Cancel registration":kind==="resend"?"Send confirmation":kind==="paid"?"Open payment record":"View payment record"}</Button></div>
 </Dialog.Content></Dialog.Portal></Dialog.Root>
}
