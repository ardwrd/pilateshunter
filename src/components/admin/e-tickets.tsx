"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Dialog} from "radix-ui";
import {faDownload} from "fa-admin-solid";
import {AdminIcon} from "./admin-icon";
import {Button,Input,AdminSelect} from "./primitives";
import {Banner,Tabs,useAttendance} from "./attendance";
import {Metrics,Pill} from "./registration-management";
import {attendanceStatus,attendanceTotals,eligible,ticketReference,ticketsUrl,updateDemoTicket,reissueReasons,type Ledger} from "./attendance-data";
import type {Participant} from "./participant-data";
import {TicketPreview} from "./ticket-preview";

const ticketFilters=["All ticket statuses","Issued","Not issued"];
const registrationFilters=["All registration statuses","Confirmed","Awaiting payment","Cancelled"];
const ticketStatus=(p:Participant)=>eligible(p)?"Issued":"Not issued";
function exportTickets(rows:Participant[],ledger:Ledger){
 const quote=(s:string)=>'"'+(/^[=+\-@\t\r]/.test(s)?"'"+s:s).replaceAll('"','""')+'"';
 const csv=[["Participant","Registration ID","Ticket ID","Registration","Ticket status","Check-in time (WIB)"],...rows.map(p=>[p.name,p.registrationId,ticketReference(p,ledger),p.status,ticketStatus(p),eligible(p)?ledger.checkins[p.id]?.time||"":""])].map(row=>row.map(quote).join(",")).join("\r\n");
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"}));const a=document.createElement("a");a.href=url;a.download="pilates-hunter-demo-etickets.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function Notice({message,close}:{message:string;close:()=>void}){return message?<div className="ad-notice" role="status">{message}<button onClick={close}>Dismiss</button></div>:null}
function TicketError({error,refresh}:{error:string;refresh:()=>void}){return <section className="ad-reg-state" role="alert"><h2>Unable to load e-tickets</h2><p>{error}</p><Button onClick={refresh}>Try again</Button></section>}
export function ETicketList(){
 const d=useAttendance(),s=attendanceTotals(d.rows,d.ledger),[q,Q]=useState(""),[ticket,T]=useState(ticketFilters[0]),[reg,R]=useState(registrationFilters[0]),[page,P]=useState(1),[notice,N]=useState("");
 useEffect(()=>{const n=Number(new URLSearchParams(location.search).get("page"));if(Number.isSafeInteger(n)&&n>0)P(n)},[]);
 function go(n:number){P(n);const u=new URL(location.href);if(n===1)u.searchParams.delete("page");else u.searchParams.set("page",String(n));history.replaceState(history.state,"",u.pathname+u.search)}
 function reset(){Q("");T(ticketFilters[0]);R(registrationFilters[0]);go(1)}
 const filtered=d.rows.filter(p=>(p.name+" "+p.registrationId+" "+ticketReference(p,d.ledger)).toLowerCase().includes(q.trim().toLowerCase())&&(ticket===ticketFilters[0]||ticketStatus(p)===ticket)&&(reg===registrationFilters[0]||p.status===reg));
 const pages=Math.max(1,Math.ceil(filtered.length/7)),active=Math.min(page,pages),start=(active-1)*7,items=filtered.slice(start,start+7);
 return <main className="ad-content ad-attendance ad-attendance-list ad-ticket-list">
 <div className="ad-heading"><div><h1>E-tickets</h1><p>Manage individual ticket issuance and delivery.</p></div><div className="ad-heading-actions"><Button variant="outline" disabled={!d.ready||!!d.error} onClick={()=>exportTickets(filtered,d.ledger)}><AdminIcon icon={faDownload}/> Export</Button></div></div>
 <Tabs active="E-tickets" onPending={t=>N(t+" will be available in a later batch.")}/>
 {d.error?<TicketError error={d.error} refresh={d.refresh}/>:<><Banner {...d}/><Metrics items={[["Participant records",String(d.rows.length),s.registrations+" registrations"],["Tickets issued",String(s.eligible),"Confirmed participants"],["Not issued",String(s.ineligible),s.pending+" pending · "+s.cancelled+" cancelled"],["Checked in",String(s.checked),"Individual tickets used"]]}/>
 <div className="ad-finance-filters ad-attendance-filters"><Input aria-label="Search name, registration or ticket" placeholder="Search name, registration or ticket" value={q} onChange={e=>{Q(e.target.value);go(1)}}/><AdminSelect label="Ticket status" options={ticketFilters} value={ticket} onChange={v=>{T(v);go(1)}}/><AdminSelect label="Registration status" options={registrationFilters} value={reg} onChange={v=>{R(v);go(1)}}/><button className="ad-text-button" onClick={reset}>Reset</button></div>
 <div className="ad-table-wrap"><table className="ad-event-table ad-finance-table ad-attendance-table ad-ticket-table"><colgroup>{[28.5,20,19.5,16,10,6].map((w,i)=><col key={i} style={{width:w+"%"}}/>)}</colgroup><thead><tr>{["Participant / registration","Ticket ID","Registration","Ticket status","Check-in time",""].map((v,i)=><th key={i} scope="col">{v}</th>)}</tr></thead><tbody>{items.map(p=><tr key={p.id}><th scope="row"><strong>{p.name}</strong><small>{p.registrationId}</small></th><td><strong>{ticketReference(p,d.ledger)}</strong></td><td><Pill value={p.status}/></td><td><span className={"ad-reg-pill "+(eligible(p)?"green":"neutral")}>{ticketStatus(p)}</span></td><td>{eligible(p)?d.ledger.checkins[p.id]?.time||"—":"—"}</td><td><Link className="ad-text-button" aria-label={"View "+p.name} href={ticketsUrl+p.id+"/"}>View</Link></td></tr>)}</tbody></table></div>
 {!items.length&&<div className="ad-reg-state"><h2>No matching e-tickets</h2><Button onClick={reset}>Reset filters</Button></div>}
 <div className="ad-reg-pagination ad-attendance-pagination"><span>Showing {items.length?start+1:0}–{start+items.length} of {filtered.length} participants</span><div><span>Page {active} of {pages}</span><Button variant="outline" disabled={active===1} onClick={()=>go(active-1)}>Previous</Button><Button variant="outline" disabled={active===pages} onClick={()=>go(active+1)}>Next</Button></div></div></>}
 <Notice message={notice} close={()=>N("")}/></main>
}
export function ETicketDetail({id}:{id:string}){
 const d=useAttendance(),p=d.rows.find(x=>x.id===id),[action,A]=useState<"resend"|"reissue"|null>(null),[reason,R]=useState(reissueReasons[0]),[expected,X]=useState(""),[notice,N]=useState(""),[error,E]=useState("");
 if(d.error)return <main className="ad-content"><TicketError error={d.error} refresh={d.refresh}/></main>;
 if(!p)return <main className="ad-content" aria-busy={!d.ready}>{d.ready&&<><h1>Participant not found</h1><Link href={ticketsUrl}>Back to e-tickets</Link></>}</main>;
 const issued=eligible(p),used=attendanceStatus(p,d.ledger)==="Checked in",code=ticketReference(p,d.ledger);
 const details=[["Participant",p.name],["Registration ID",p.registrationId],["Ticket ID",issued?code:"Not issued"],["Payment",p.payment],["Ticket status",ticketStatus(p)],["Attendance",attendanceStatus(p,d.ledger)]];
 function open(a:"resend"|"reissue"){X(code);R(reissueReasons[0]);E("");A(a)}
 function commit(){if(!action)return;try{const next=updateDemoTicket(id,expected,action,reason);d.refresh();A(null);N(action==="resend"?"Resend recorded in demo. No email was sent.":"E-ticket reissued · "+ticketReference(p!,next)+" · previous code invalidated.")}catch(e){E(e instanceof Error?e.message:"Unable to update ticket.");d.refresh()}}
 return <main className="ad-content ad-attendance ad-finance-detail ad-ticket-detail">
 <div className="ad-heading"><div><h1>E-ticket details</h1><p>{p.name} · {p.registrationId}</p></div></div>
 <Tabs active="E-tickets" onPending={t=>N(t+" will be available in a later batch.")}/><Banner {...d}/>
 <div className="ad-finance-columns"><section><h2>Ticket information</h2><dl>{details.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
 <aside><h2>Ticket preview</h2>{issued?<><TicketPreview code={code}/><div className="ad-ticket-actions"><Button variant="outline" disabled={!d.ready} onClick={()=>open("resend")}>Resend e-ticket</Button><Button variant="outline" disabled={!d.ready||used} onClick={()=>open("reissue")}>Reissue e-ticket</Button></div>{used&&<p className="ad-ticket-blocked">Reissue blocked after check-in.</p>}</>:<><div className="ad-finance-pending ad-ticket-not-issued"><strong>Not issued</strong><p>{p.status==="Cancelled"?"Registration is cancelled.":"Payment must be confirmed first."}<br/>No valid ticket is available.</p></div><Button variant="outline" asChild><Link href={"/admin/registrations/"+p.registrationId+"/"}>View registration</Link></Button></>}</aside></div>
 <Dialog.Root open={action!==null} onOpenChange={v=>{if(!v)A(null)}}><Dialog.Portal><Dialog.Overlay className="ad-media-overlay"/><Dialog.Content className="ad-action-dialog ad-ticket-dialog"><Dialog.Title>{action==="resend"?"Resend e-ticket?":"Reissue e-ticket?"}</Dialog.Title><Dialog.Description>{action==="resend"?"Send the existing individual e-ticket to the participant.":"Generate a replacement ticket for "+p.name+"."}</Dialog.Description>
 {action==="resend"?<><label htmlFor="ticket-recipient">Recipient</label><Input id="ticket-recipient" value={p.email} readOnly/><div className="ad-finance-settlement"><strong>Existing ticket</strong><p>Resending does not replace the ticket ID.</p></div><p className="ad-ticket-demo-note">Demo only — no email is sent.</p></>:<><label>Reason</label><AdminSelect label="Reason" options={reissueReasons} value={reason} onChange={R}/><div className="ad-finance-pending"><strong>Previous ticket becomes invalid</strong><p>Only the new ticket will be eligible for entry.</p></div></>}
 {error&&<p role="alert" className="ad-inline-validation">{error}</p>}<div className="ad-action-footer"><Button variant="outline" onClick={()=>A(null)}>Cancel</Button><Button disabled={!d.ready||!issued||(action==="reissue"&&used)} onClick={commit}>{action==="resend"?"Resend ticket":"Reissue ticket"}</Button></div></Dialog.Content></Dialog.Portal></Dialog.Root>
 <Notice message={notice} close={()=>N("")}/></main>
}
