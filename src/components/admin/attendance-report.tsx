"use client";
import {useState} from "react";
import {Dialog} from "radix-ui";
import {faDownload} from "fa-admin-solid";
import {AdminIcon} from "./admin-icon";
import {Button,AdminSelect} from "./primitives";
import {Metrics} from "./registration-management";
import {Banner,Tabs,useAttendance} from "./attendance";
import {attendanceReportSummary,attendanceReportCsv,readLedger} from "./attendance-data";
import {readParticipants} from "./participant-data";
import {dateText} from "./event-data";

const scope="Current workshop · all participant records",format="CSV (.csv)";
export function AttendanceReport(){
 const d=useAttendance(),[open,O]=useState(false),[notice,N]=useState(""),[error,E]=useState(""),s=attendanceReportSummary(d.rows,d.ledger);
 const ready=d.ready&&!d.error;
 function exportCsv(){
  try{
   // Read the current records again rather than exporting a stale snapshot.
   const csv=attendanceReportCsv(readParticipants(true),readLedger());
   const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"}));
   const link=document.createElement("a");link.href=url;link.download="pilates-hunter-demo-attendance-report.csv";link.click();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
   O(false);N("Attendance report exported · demo records");d.refresh();
  }catch{E("Unable to export attendance. Check the records and try again.");d.refresh()}
 }
 return <main className="ad-content ad-attendance ad-finance-detail ad-attendance-report">
 <div className="ad-heading"><div><h1>Attendance report</h1><p>Review event-day attendance and export authorized records.</p></div><div className="ad-heading-actions"><Button variant="outline" disabled={!ready} onClick={()=>{E("");O(true)}}><AdminIcon icon={faDownload}/> Export</Button></div></div>
 <Tabs active="Reports"/>
 {d.error?<section className="ad-reg-state" role="alert"><h2>Unable to load attendance</h2><p>Check your connection and try again.</p><Button onClick={d.refresh}>Try again</Button></section>:!d.ready?<p className="ad-reg-loading-label" role="status">Loading attendance records…</p>:<>
 <Banner {...d}/>
 <Metrics items={[["Eligible attendees",String(s.eligible),"Confirmed registrations"],["Checked in",String(s.checked),"Event-day snapshot"],["Not checked in",String(s.remaining),"Not classified as absent yet"],["Attendance rate",s.eligible?s.rate.toFixed(1)+"%":"—",s.checked+" ÷ "+s.eligible+" eligible"]]}/>
 <div className="ad-finance-columns ad-report-columns"><section><h2>Check-ins by method</h2><dl className="ad-report-methods">{[["QR check-in",s.qr],["Manual check-in",s.manual],["Total checked in",s.checked]].map(([label,count])=><div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}</dl>
 <section className="ad-report-status"><h2>Attendance by status</h2><div className="ad-attendance-progress" role="progressbar" aria-label="Attendance rate" aria-valuenow={s.checked} aria-valuemin={0} aria-valuemax={Math.max(1,s.eligible)}><i style={{width:s.rate+"%"}}/></div><div className="ad-report-status-labels"><strong>{s.checked} checked in</strong><span>{s.remaining} not checked in</span></div></section></section>
 <aside><h2>Report scope</h2><div className="ad-finance-settlement"><strong>Current workshop</strong><p>{dateText(d.event.date,true)} · 08:24 WIB<br/>Example in-progress event.</p></div><div className="ad-finance-pending"><strong>Final attendance</strong><p>Absences are determined only<br/>after the event is closed.</p></div></aside></div></>}
 <Dialog.Root open={open} onOpenChange={O}><Dialog.Portal><Dialog.Overlay className="ad-media-overlay"/><Dialog.Content className="ad-reg-export ad-attendance-export"><Dialog.Title>Export attendance report</Dialog.Title><Dialog.Description>Download attendance records for this workshop.</Dialog.Description>
 <div className="ad-reg-export-fields"><label>Scope</label><AdminSelect label="Scope" value={scope} options={[scope]} onChange={()=>{}}/><label>Format</label><AdminSelect label="Format" value={format} options={[format]} onChange={()=>{}}/></div>
 <div className="ad-action-summary"><strong>Authorized use only</strong><small>Export includes attendee IDs and check-in status.</small></div>
 {error&&<p role="alert" className="ad-inline-validation">{error}</p>}<div className="ad-action-footer"><Button variant="outline" onClick={()=>O(false)}>Cancel</Button><Button onClick={exportCsv}>Export CSV</Button></div></Dialog.Content></Dialog.Portal></Dialog.Root>
 {notice&&<div className="ad-notice" role="status">{notice}<button onClick={()=>N("")}>Dismiss</button></div>}</main>
}
