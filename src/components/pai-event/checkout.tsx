"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {EVENT_PATH,days,workshops,priceCents,selectedWorkshops,initialSelection,contactHref,type Selection,type Phase,type Day} from "./data";
import {EventHeader,EventFooter,Price,Forward} from "./chrome";
import {ParticipantFields,Consent} from "./modal";
type Count=1|2|3;
export function PaiCheckout(){
 const router=useRouter();
 const [count,C]=useState<Count>(1),[selected,S]=useState<Selection>({}),[team,T]=useState(false),[participants,N]=useState(1),[student,V]=useState(false),[policy,A]=useState(false),[phase,P]=useState<Phase>("early-bird"),[review,R]=useState(false),[method,M]=useState(""),[valid,Valid]=useState(false);
 useEffect(()=>{const q=new URLSearchParams(window.location.search);if(q.get("phase")==="regular")P("regular");const id=q.get("workshop");if(id)S(initialSelection([id]));},[]);
 const picks=selectedWorkshops(selected),total=priceCents(picks.length,phase)*participants,packagePrice=count===3&&phase==="early-bird";
 function changeCount(n:Count){C(n);S(s=>initialSelection(selectedWorkshops(s).slice(0,n).map(w=>w.id)));R(false);}
 function select(day:Day,id:string){S(s=>{if(s[day]===id){const next={...s};delete next[day];return next;}if(!s[day]&&selectedWorkshops(s).length>=count)return s;return {...s,[day]:id};});R(false);}
 function proceed(){
  if(!method||!review)return;
  const query=new URLSearchParams({phase,workshops:picks.map(w=>w.id).join(","),participants:String(participants),state:"pending"});
  router.push(EVENT_PATH+"confirmation/?"+query.toString());
 }
 return <div className="pai-site pai-transaction" lang="id"><EventHeader transaction/><main className="pai-wrap pai-transaction-main"><div className="pai-page-heading"><h1>Checkout</h1><p>Pilih workshop dan lengkapi data peserta.</p><p className="pai-demo-note">Preview frontend · Tidak ada transaksi atau data yang dikirim.</p></div>
 <form className="pai-checkout-grid" onChange={e=>{if(e.target instanceof HTMLInputElement&&e.target.name==="demo-method")return;Valid(e.currentTarget.checkValidity());R(false)}} onSubmit={e=>{e.preventDefault();if(picks.length===count&&policy){R(true);M("");}}}>
 <div className="pai-checkout-main"><section className="pai-panel"><h2>Pilih workshop</h2><p className="pai-muted">Pilih satu workshop per hari.</p><div className="pai-package-selector" role="group" aria-label="Jumlah hari">{([1,2,3] as Count[]).map(n=><button type="button" aria-pressed={count===n} className={count===n?"selected":""} key={n} onClick={()=>changeCount(n)}><strong>{n} hari</strong><small>{n===3&&phase==="early-bird"?"Paket":"Tiket satuan"}</small></button>)}</div>
 {days.map(d=><fieldset className="pai-select-day" key={d.day}><legend>{d.label}</legend>{workshops.filter(w=>w.day===d.day).map(w=>{const checked=selected[d.day]===w.id,disabled=picks.length===count&&!selected[d.day];return <button type="button" key={w.id} className={"pai-workshop-option"+(checked?" checked":"")} aria-pressed={checked} disabled={disabled} onClick={()=>select(d.day,w.id)}><span className="pai-radio-mark" aria-hidden="true"/><span>{w.title}</span></button>})}</fieldset>)}
 <p className="pai-selection-count" aria-live="polite">{picks.length} dari {count} hari dipilih</p><p className="pai-small">Klik pilihan yang aktif untuk mengganti hari.</p></section>
 <section className="pai-panel"><h2>Data peserta</h2><p className="pai-muted">Nama akan digunakan untuk sertifikat.</p><div className="pai-participant-switch" role="group" aria-label="Jenis peserta"><button type="button" aria-pressed={!team} className={!team?"selected":""} onClick={()=>{T(false);N(1);Valid(false);R(false)}}>Individu</button><button type="button" aria-pressed={team} className={team?"selected":""} onClick={()=>{T(true);N(2);Valid(false);R(false)}}>Tim / grup</button></div>
 {team&&<label className="pai-team-count">Jumlah peserta<select value={participants} onChange={e=>{N(Number(e.target.value));Valid(false);R(false)}}>{[2,3,4,5,6,7,8,9,10].map(n=><option key={n} value={n}>{n} peserta</option>)}</select></label>}
 {Array.from({length:participants},(_,i)=><div key={i} className="pai-participant">{team&&<h3>Peserta {i+1}</h3>}<ParticipantFields prefix={"participant-"+i} certificate/></div>)}
 <label className="pai-consent"><input type="checkbox" checked={student} onChange={e=>V(e.target.checked)}/><span>Saya siswa PH PAI (verifikasi untuk diskon 5%).</span></label>{student&&<div className="pai-detail-note" role="status"><strong>Menunggu verifikasi</strong><p>Diskon belum diterapkan. Status siswa harus diverifikasi oleh admin.</p></div>}
 <Consent name="marketing">Kirimkan informasi event Pilates Hunter lainnya (opsional).</Consent>
 </section></div>
 <aside className="pai-panel pai-order-summary"><h2>Ringkasan pesanan</h2><p className="pai-muted">{phase==="regular"?"Reguler":"Early Bird"} · {participants} peserta · {picks.length} workshop</p>
 <div className="pai-summary-items">{picks.length?picks.map(w=><div key={w.id}><strong>{w.day} Juni</strong><p>{w.title}</p><div className="pai-item-price"><Price cents={priceCents(1,phase)*participants}/></div></div>):<p className="pai-muted">Pilih workshop untuk melihat total.</p>}</div>
 {packagePrice&&picks.length===3&&<p className="pai-discount">Diskon paket − <Price cents={15000*participants}/></p>}
 <p>Total pesanan</p><Price cents={total}/>
 <h3>Pembayaran</h3><p className="pai-muted">Pilih metode yang tersedia setelah data peserta lengkap.</p>
 <label className="pai-consent"><input type="checkbox" required checked={policy} onChange={e=>A(e.target.checked)}/><span>Saya memahami pembayaran tidak dapat dikembalikan.</span></label>
 <button className="pai-btn pai-btn-primary pai-full" type="submit" disabled={picks.length!==count||!policy||!valid}>Lanjut ke pembayaran</button><p className="pai-small">Lengkapi data peserta dan persetujuan pembayaran.</p><a className="pai-text-link" href={contactHref}>Tanya Cicilan di Studio</a>
 {review&&<section className="pai-payment-preview" aria-label="Pembayaran demo"><h3>Metode pembayaran (demo)</h3><p className="pai-small">Pilihan final menunggu konfigurasi gateway.</p>{["Transfer bank","Kartu kredit / debit"].map(m=><label className="pai-consent" key={m}><input type="radio" name="demo-method" checked={method===m} onChange={()=>{M(m);R(true)}}/><span>{m}</span></label>)}<button type="button" className="pai-btn pai-btn-primary pai-full" disabled={!method} onClick={proceed}>Simulasikan pesanan <Forward/></button></section>}
 </aside>
 </form><Link className="pai-text-link pai-back" href={EVENT_PATH}>Kembali ke event</Link></main><EventFooter transaction/></div>;
}
