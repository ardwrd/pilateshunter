import type { ReactNode } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDesktop, faMobileScreenButton, faLayerGroup, faSliders, faWandMagicSparkles, faCircleCheck, faArrowDown, faArrowRight, faArrowLeft, faServer, faDatabase, faCalendarCheck, faCreditCard } from "@fortawesome/free-solid-svg-icons";

const websiteScope = [
  { icon: faDesktop, title: "Frontend Desktop", description: "Redesign halaman website sesuai desain yang disepakati, dengan struktur konten dan navigasi yang lebih konsisten." },
  { icon: faMobileScreenButton, title: "Responsive Mobile", description: "Penyesuaian layout, navigasi dan interaksi untuk layar mobile dan tablet." },
  { icon: faLayerGroup, title: "Frontend Development", description: "Implementasi UI ke website, termasuk halaman kelas, lokasi, instruktur, academy dan halaman pendukung existing." },
  { icon: faSliders, title: "Admin Panel Redesign", description: "Redesign dan implementasi satu Admin Panel Pilates Hunter untuk konten, instruktur, kelas, jadwal dan kebutuhan operasional website utama, dengan modul Workshops & Events terintegrasi. Pengembangan modul event tercakup dalam penawaran microsite." },
  { icon: faServer, title: "Backend Development", description: "Pembangunan ulang backend dan business logic untuk mendukung website utama serta Admin Panel Pilates Hunter yang terintegrasi dengan modul event." },
  { icon: faDatabase, title: "Database Development", description: "Pembangunan ulang struktur database, integrasi data website utama dengan sistem event, serta migrasi data sesuai kebutuhan yang disepakati." },
  { icon: faCalendarCheck, title: "Booking System", description: "Pengembangan sistem reservasi kelas, jadwal, ketersediaan dan pengelolaan booking kelas melalui admin panel. Registrasi event ditangani pada microsite." },
  { icon: faCreditCard, title: "Payment System", description: "Pengembangan alur pembayaran untuk layanan website utama sesuai kebutuhan yang disepakati, terpisah dari checkout workshop dan event." },
  { icon: faWandMagicSparkles, title: "Motion & Micro-interaction", description: "Hover, transition, feedback tombol dan interaksi antarmuka yang halus dan konsisten." },
  { icon: faCircleCheck, title: "Testing & Deployment", description: "Pengujian tampilan, navigasi, fungsi, responsivitas dan integrasi, deployment, pelatihan admin serta serah terima akses dan source code." },
];

const eventScope = [
  { icon: faDesktop, title: "Event Microsite UI/UX", description: "Landing page event dengan informasi workshop, jadwal, instruktur, pilihan tiket, FAQ dan tampilan responsif desktop serta mobile." },
  { icon: faLayerGroup, title: "Reusable Event Template", description: "Template microsite yang dapat digunakan kembali untuk berbagai workshop dan event melalui pengaturan konten, agenda, tiket dan informasi event di Admin Panel Pilates Hunter." },
  { icon: faCalendarCheck, title: "Registration & Workshop Selection", description: "Form registrasi peserta, pilihan workshop, ketersediaan kuota dan alur pendaftaran hingga konfirmasi." },
  { icon: faCreditCard, title: "Checkout & Payment", description: "Alur checkout, pembayaran melalui payment gateway yang disepakati, konfirmasi pembayaran dan status registrasi." },
  { icon: faSliders, title: "Integrated Event Management", description: "Pengembangan modul Workshops & Events di Admin Panel Pilates Hunter yang sama untuk pengelolaan agenda, tiket, peserta, transaksi dan registrasi. Tidak diperlukan admin panel microsite terpisah." },
  { icon: faLayerGroup, title: "Event Publishing & Subdomain", description: "Pembuatan, konfigurasi dan publikasi microsite dengan subdomain event langsung dari modul Workshops & Events, menggunakan template reusable dan konfigurasi routing pada VPS yang sama." },
  { icon: faCircleCheck, title: "E-ticket & Check-in", description: "Pengelolaan e-ticket, validasi peserta dan check-in sesuai kebutuhan event yang disepakati." },
  { icon: faServer, title: "Backend & Database", description: "Business logic dan data registrasi, transaksi serta pengelolaan event terintegrasi dengan backend dan database Pilates Hunter." },
  { icon: faWandMagicSparkles, title: "Testing, Deployment & Integration", description: "Pengujian alur registrasi dan pembayaran, publikasi microsite melalui Admin Panel Pilates Hunter, integrasi daftar event dari website utama serta pelatihan admin." },
];

export const proposals = {
  website: {
    href: "/penawaran/website/",
    title: "Website Utama Pilates Hunter",
    headline: "Website Redesign",
    headlineAccent: "& Development.",
    price: 4_000_000,
    dp: 2_000_000,
    icon: faDesktop,
    lead: "Pembaruan website resmi Pilates Hunter yang modern, responsif dan selaras dengan identitas brand, termasuk pengembangan sistem pendukung operasional website utama.",
    highlights: ["Frontend desktop & mobile", "Unified admin panel, backend & database", "Booking kelas dan integrasi layanan", "Testing, deployment & garansi 90 hari"],
    scope: websiteScope,
    scopeIntro: "Pengembangan website utama mencakup halaman profil Pilates Hunter, Academy, Classes, Instructors, Schedule, Locations dan Contact serta sistem pendukung layanan kelas.",
    timelineLabel: "Estimasi ±3 bulan",
    timeline: "Estimasi waktu pengerjaan dan serah terima kurang lebih 3 (tiga) bulan sejak DP diterima, materi yang dibutuhkan tersedia, dan ruang lingkup disepakati. Penyesuaian jadwal akibat keterlambatan materi, persetujuan, atau aktivasi layanan pihak ketiga dilakukan berdasarkan kesepakatan.",
    integration: "Website utama dan microsite event menggunakan satu VPS dan Admin Panel Pilates Hunter yang sama. Daftar workshop & event menautkan pengunjung ke subdomain event untuk registrasi dan checkout. Pengembangan engine microsite dan modul event merupakan scope penawaran terpisah.",
    implementation: "Implementasi website utama berdasarkan desain dan ruang lingkup yang disepakati, termasuk frontend, satu admin panel terintegrasi, backend, database dan booking kelas.",
    payment: "Integrasi payment gateway untuk alur layanan website utama sesuai kebutuhan yang disepakati.",
  },
  microsite: {
    href: "/penawaran/microsite/",
    title: "Workshop & Event Microsite",
    headline: "Workshop & Event",
    headlineAccent: "Microsite.",
    price: 3_000_000,
    dp: 2_000_000,
    icon: faCalendarCheck,
    lead: "Sistem microsite workshop dan event yang reusable, terintegrasi dengan Admin Panel Pilates Hunter untuk publikasi subdomain event, registrasi, checkout dan pengelolaan peserta.",
    highlights: ["Event landing page responsif", "Registrasi, pilihan workshop & checkout", "Modul event terintegrasi, transaksi & e-ticket", "Testing, deployment & garansi 90 hari"],
    scope: eventScope,
    scopeIntro: "Pengembangan engine microsite dan modul Workshops & Events pada Admin Panel Pilates Hunter, mencakup publikasi subdomain event, landing page, registrasi, pilihan workshop dan tiket, checkout, serta pengelolaan peserta.",
    timelineLabel: "3 minggu · 5 Januari 2027",
    timeline: "Target penyelesaian microsite: 3 minggu sejak pengerjaan dimulai pada 15 Desember 2026, yaitu 5 Januari 2027.",
    integration: "Microsite event menggunakan satu VPS dan Admin Panel Pilates Hunter yang sama dengan website utama. Subdomain event dibuat dan dipublikasikan melalui modul Workshops & Events; event selanjutnya dapat menggunakan kembali template microsite. Redesign website utama merupakan scope penawaran terpisah.",
    implementation: "Implementasi engine microsite dan integrasi modul Workshops & Events pada Admin Panel Pilates Hunter yang sama, termasuk publikasi subdomain, registrasi, checkout dan data peserta.",
    payment: "Integrasi satu payment gateway sesuai kebutuhan pembayaran workshop dan event yang disepakati.",
  },
} as const;

export type ProposalKind = keyof typeof proposals;
const rupiah = (value: number) => "Rp" + value.toLocaleString("id-ID");

function ProposalFrame({ children }: { children: ReactNode }) {
  return (
    <main className="ph-proposal" lang="id">
      <style>{`
        .ph-proposal{color:var(--ink)}
        .ph-proposal .proposal-hero{background:var(--soft);padding:80px 0}
        .ph-proposal .proposal-hero-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:64px;align-items:center}
        .ph-proposal h1{font-size:clamp(34px,4vw,48px);line-height:1.25;font-weight:700;letter-spacing:-.025em}
        .ph-proposal h1 span{display:block;color:var(--accent)}
        .ph-proposal .proposal-lead{font-size:17px;line-height:1.7;color:var(--muted);margin-top:24px;max-width:620px}
        .ph-proposal .proposal-hero .actions{margin-top:32px;flex-wrap:wrap}
        .ph-proposal .proposal-price{border:1px solid var(--line);border-radius:12px;padding:36px;background:white;min-width:0}
        .ph-proposal .proposal-price .eyebrow{margin-bottom:14px}
        .ph-proposal .proposal-price strong{display:block;color:var(--accent);font-size:clamp(30px,3.5vw,42px);line-height:1.2;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
        .ph-proposal .proposal-price p{font-size:14px;color:var(--muted);margin-top:12px}
        .ph-proposal .proposal-price .proposal-line-items{margin:20px 0 0}.ph-proposal .proposal-price .proposal-line-items>div{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);font-size:14px;line-height:1.5}.ph-proposal .proposal-price .proposal-line-items dd{margin:0;white-space:nowrap;font-weight:600;font-variant-numeric:tabular-nums}.ph-proposal .proposal-price hr{border:0;border-top:1px solid var(--line);margin:24px 0}
        .ph-proposal .proposal-price ul{display:grid;gap:14px;padding:0;margin:0;list-style:none}
        .ph-proposal .proposal-price li{display:flex;align-items:flex-start;gap:10px;font-size:14px;line-height:1.5}
        .ph-proposal .proposal-price li svg{color:var(--accent);margin-top:3px}
        .ph-proposal .proposal-section{padding:72px 0;scroll-margin-top:24px}
        .ph-proposal .proposal-section h2{font-size:clamp(26px,3vw,36px)}
        .ph-proposal .proposal-section .eyebrow{margin-bottom:12px}
        .ph-proposal .proposal-intro{color:var(--muted);margin-top:12px;max-width:760px}
        .ph-proposal .proposal-scope{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:36px}
        .ph-proposal .proposal-scope article{border:1px solid var(--line);border-radius:12px;padding:28px;transition:border-color var(--hover) var(--ease),background var(--hover) var(--ease)}
        .ph-proposal .proposal-scope article>svg{font-size:25px;color:var(--accent);margin-bottom:22px}
        .ph-proposal .proposal-scope h3{font-size:19px;line-height:1.4;margin-bottom:12px}
        .ph-proposal .proposal-scope p{font-size:15px;color:var(--muted);line-height:1.7}
        .ph-proposal .proposal-soft{background:var(--soft)}
        .ph-proposal .proposal-cost-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:32px;margin-top:32px;align-items:start}
        .ph-proposal .proposal-cost-card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:28px;min-width:0}
        .ph-proposal .proposal-cost-card h3{font-size:20px;margin-bottom:14px}
        .ph-proposal .proposal-cost-card dl{margin:0}
        .ph-proposal .proposal-cost-card dl>div{display:flex;align-items:baseline;justify-content:space-between;gap:20px;padding:15px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.5}
        .ph-proposal .proposal-cost-card dd{margin:0;white-space:nowrap;font-weight:600;font-variant-numeric:tabular-nums}
        .ph-proposal .proposal-cost-card .proposal-discount{color:var(--accent)}
        .ph-proposal .proposal-cost-card .proposal-total{border-bottom:0;padding-bottom:0;font-weight:700;color:var(--accent);font-size:19px}
        .ph-proposal .proposal-cost-card p{font-size:14px;color:var(--muted);margin-top:14px}
        .ph-proposal .proposal-terms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px;margin-top:32px}
        .ph-proposal .proposal-terms h3{font-size:21px;margin-bottom:15px}
        .ph-proposal .proposal-terms ul{padding-left:20px;margin:0;display:grid;gap:12px;color:var(--muted);font-size:15px;line-height:1.65}
        .ph-proposal .proposal-terms li::marker{color:var(--accent)}
        .ph-proposal .proposal-closing{border-radius:12px;background:var(--soft);padding:40px;display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:72px}
        .ph-proposal .proposal-closing h2{font-size:26px}
        .ph-proposal .proposal-closing p{margin-top:10px;color:var(--muted);font-size:15px;max-width:680px}
        @media(hover:hover){.ph-proposal .proposal-scope article:hover{border-color:var(--accent);background:var(--soft)}}
        @media(max-width:960px){.ph-proposal .proposal-hero{padding:56px 0}.ph-proposal .proposal-hero-grid{grid-template-columns:1fr;gap:32px}.ph-proposal .proposal-scope{grid-template-columns:repeat(2,minmax(0,1fr))}.ph-proposal .proposal-cost-grid{grid-template-columns:1fr}.ph-proposal .proposal-section{padding:56px 0}}
        @media(max-width:600px){.ph-proposal .proposal-scope,.ph-proposal .proposal-terms{grid-template-columns:1fr;gap:20px}.ph-proposal .proposal-price,.ph-proposal .proposal-cost-card,.ph-proposal .proposal-scope article{padding:22px}.ph-proposal .proposal-closing{align-items:flex-start;flex-direction:column;padding:24px;margin-bottom:48px}.ph-proposal .proposal-cost-card dl>div{gap:10px;font-size:13px}.ph-proposal .proposal-cost-card .proposal-total{font-size:17px}.ph-proposal .proposal-lead{font-size:15px}.ph-proposal .proposal-hero .actions .action{min-width:0;white-space:normal;text-align:center}.ph-proposal .proposal-hero .actions{gap:12px}}
        @media print{.site-header,.footer,.ph-proposal .actions,.ph-proposal .proposal-closing .action{display:none!important}.ph-proposal .container{width:100%}.ph-proposal .proposal-hero,.ph-proposal .proposal-section{padding:24px 0}.ph-proposal .proposal-scope article,.ph-proposal .proposal-cost-card,.ph-proposal .proposal-price{break-inside:avoid}.ph-proposal .proposal-scope{gap:12px}.ph-proposal .proposal-closing{margin-bottom:0}}
      
        .ph-proposal .proposal-index-hero{padding:72px 0 40px;background:var(--soft)}
        .ph-proposal .proposal-index-hero .proposal-lead{max-width:740px}
        .ph-proposal .proposal-selection{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;padding:38px 0 72px}
        .ph-proposal .proposal-selection-card{border:1px solid var(--line);border-radius:16px;padding:36px;display:flex;flex-direction:column;gap:16px;min-width:0;background:white;transition:border-color var(--hover) var(--ease),box-shadow var(--hover) var(--ease)}
        .ph-proposal .proposal-selection-card>svg{font-size:28px;color:var(--accent)}
        .ph-proposal .proposal-selection-card h2{font-size:clamp(23px,2vw,30px);line-height:1.3}
        .ph-proposal .proposal-selection-card p{color:var(--muted);font-size:15px;line-height:1.7}
        .ph-proposal .proposal-selection-card .selection-price{font-size:clamp(28px,3vw,36px);font-weight:700;letter-spacing:-.035em;color:var(--accent);font-variant-numeric:tabular-nums}
        .ph-proposal .proposal-selection-card dl{margin:0;padding:18px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);display:grid;gap:12px}
        .ph-proposal .proposal-selection-card dl>div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:14px}
        .ph-proposal .proposal-selection-card dd{margin:0;white-space:nowrap;font-weight:600}
        .ph-proposal .proposal-selection-card .selection-footer{margin-top:auto;padding-top:12px}
        .ph-proposal .proposal-selection-card .action{display:flex;justify-content:center;gap:12px;align-items:center;text-align:center;white-space:normal}
        .ph-proposal .proposal-back{display:inline-flex;gap:8px;align-items:center;font-size:14px;font-weight:600;color:var(--muted);margin-bottom:20px;text-decoration:none}
        .ph-proposal .proposal-back:hover{color:var(--accent)}
        .ph-proposal .proposal-selection-card ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;color:var(--ink);font-size:14px}
        .ph-proposal .proposal-selection-card li{display:flex;align-items:flex-start;gap:10px;line-height:1.5}
        .ph-proposal .proposal-selection-card li svg{color:var(--accent);margin-top:3px}
        @media(hover:hover){.ph-proposal .proposal-selection-card:hover{border-color:var(--accent);box-shadow:0 10px 24px rgba(0,0,0,.05)}}
        @media(max-width:760px){.ph-proposal .proposal-selection{grid-template-columns:1fr;gap:20px;padding-bottom:48px}.ph-proposal .proposal-selection-card{padding:24px}.ph-proposal .proposal-index-hero{padding:48px 0 28px}}
        @media print{.ph-proposal .proposal-back,.ph-proposal .selection-footer{display:none!important}.ph-proposal .proposal-selection-card{break-inside:avoid}}
`}</style>
      {children}
    </main>
  );
}

export function ProposalIndex() {
  return (
    <ProposalFrame>
      <section className="proposal-index-hero">
        <div className="container">
          <p className="eyebrow">PENAWARAN PENGEMBANGAN · PILATES HUNTER</p>
          <h1>Penawaran Pengembangan <span>Pilates Hunter.</span></h1>
          <p className="proposal-lead">Website utama dan microsite event terintegrasi dalam satu VPS dan Admin Panel Pilates Hunter. Pilih penawaran untuk melihat ruang lingkup, biaya, termin pembayaran, dan jadwal pengerjaan masing-masing.</p>
        </div>
      </section>
      <section className="container proposal-selection" aria-label="Daftar penawaran">
        {Object.values(proposals).map(proposal => (
          <article className="proposal-selection-card" key={proposal.href}>
            <FontAwesomeIcon icon={proposal.icon} fixedWidth aria-hidden="true"/>
            <h2>{proposal.title}</h2>
            <p>{proposal.lead}</p>
            <strong className="selection-price">{rupiah(proposal.price)}</strong>
            <dl>
              <div><dt>Uang muka</dt><dd>{rupiah(proposal.dp)}</dd></div>
              <div><dt>Pelunasan</dt><dd>{rupiah(proposal.price - proposal.dp)}</dd></div>
              <div><dt>Jadwal</dt><dd style={{whiteSpace:"normal",textAlign:"right"}}>{proposal.timelineLabel}</dd></div>
            </dl>
            <ul>{proposal.highlights.map(item => <li key={item}><FontAwesomeIcon icon={faCircleCheck} fixedWidth aria-hidden="true"/><span>{item}</span></li>)}</ul>
            <div className="selection-footer"><Link className="action primary" href={proposal.href}>Lihat penawaran <FontAwesomeIcon icon={faArrowRight} aria-hidden="true"/></Link></div>
          </article>
        ))}
      </section>
    </ProposalFrame>
  );
}

export function ProposalDetail({ kind }: { kind: ProposalKind }) {
  const proposal = proposals[kind];
  return (
    <ProposalFrame>
      <section className="proposal-hero">
        <div className="container proposal-hero-grid">
          <div>
            <Link className="proposal-back" href="/penawaran/"><FontAwesomeIcon icon={faArrowLeft} aria-hidden="true"/> Semua penawaran</Link>
            <p className="eyebrow">PROJECT PROPOSAL · PILATES HUNTER</p>
            <h1>{proposal.headline} <span>{proposal.headlineAccent}</span></h1>
            <p className="proposal-lead">{proposal.lead}</p>
            <div className="actions">
              <a className="action primary" href="#ruang-lingkup">Lihat ruang lingkup <FontAwesomeIcon icon={faArrowDown} aria-hidden="true"/></a>
              {kind === "website" ? <Link className="action outline" href="/">Lihat demo website <FontAwesomeIcon icon={faArrowRight} aria-hidden="true"/></Link> : <a className="action outline" href="#investasi">Rincian biaya <FontAwesomeIcon icon={faArrowRight} aria-hidden="true"/></a>}
            </div>
          </div>
          <aside className="proposal-price" aria-label="Ringkasan penawaran">
            <p className="eyebrow">{proposal.title}</p>
            <strong>{rupiah(proposal.price)}</strong>
            <p>Biaya pengembangan satu kali</p>
            <dl className="proposal-line-items">
              <div><dt>Uang muka</dt><dd>{rupiah(proposal.dp)}</dd></div>
              <div><dt>Pelunasan</dt><dd>{rupiah(proposal.price - proposal.dp)}</dd></div>
            </dl>
            <hr/>
            <ul>{proposal.highlights.map(item => <li key={item}><FontAwesomeIcon icon={faCircleCheck} fixedWidth aria-hidden="true"/><span>{item}</span></li>)}</ul>
          </aside>
        </div>
      </section>
      <section className="proposal-section container" id="ruang-lingkup">
        <h2>Ruang Lingkup Pekerjaan</h2>
        <p className="proposal-intro">{proposal.scopeIntro}</p>
        <div className="proposal-scope">
          {proposal.scope.map(item => <article key={item.title}><FontAwesomeIcon icon={item.icon} fixedWidth aria-hidden="true"/><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
      </section>
      <section className="proposal-section proposal-soft" id="investasi">
        <div className="container">
          <h2>Rincian Penawaran</h2>
          <p className="proposal-intro">Penawaran awal diterbitkan 14 Desember 2026 dan direvisi 19 Desember 2026. Masa berlaku tetap 30 hari sejak penerbitan awal. Biaya dan termin ini hanya berlaku untuk {proposal.title}.</p>
          <div className="proposal-cost-grid">
            <div className="proposal-cost-card">
              <h3>Biaya Pengembangan</h3>
              <dl><div className="proposal-total"><dt>{proposal.title}</dt><dd>{rupiah(proposal.price)}</dd></div></dl>
              <p>Biaya pengembangan satu kali; biaya operasional, infrastruktur dan maintenance tidak termasuk.</p>
            </div>
            <div className="proposal-cost-card">
              <h3>Termin Pembayaran</h3>
              <dl>
                <div><dt>DP · Awal proyek</dt><dd>{rupiah(proposal.dp)}</dd></div>
                <div><dt>Pelunasan · Serah terima</dt><dd>{rupiah(proposal.price - proposal.dp)}</dd></div>
                <div className="proposal-total"><dt>Total</dt><dd>{rupiah(proposal.price)}</dd></div>
              </dl>
              <p>Termin dan serah terima berlaku khusus untuk proyek ini.</p>
            </div>
          </div>
          <div className="proposal-terms">
            <div><h3>Timeline Pengerjaan</h3><p className="proposal-intro">{proposal.timeline}</p></div>
            <div><h3>Batasan &amp; Integrasi</h3><p className="proposal-intro">{proposal.integration}</p></div>
          </div>
        </div>
      </section>
      <section className="proposal-section container">
        <h2>Ketentuan &amp; Dukungan</h2>
        <div className="proposal-terms">
          <div><h3>Termasuk dalam penawaran</h3><ul>
            <li>{proposal.implementation}</li>
            <li>Penyesuaian tampilan desktop, tablet dan mobile, pengujian serta pelatihan admin.</li>
            <li>{proposal.payment}</li>
            <li>Source code dan akses proyek diserahkan setelah pelunasan proyek ini.</li>
            <li>Garansi pengembangan selama 90 hari sejak serah terima proyek serta perbaikan gratis untuk bug yang terbukti berasal dari kesalahan development Astakula.</li>
          </ul></div>
          <div><h3>Ketentuan &amp; biaya terpisah</h3><ul>
            <li>Domain, hosting dan akun pihak ketiga menjadi milik Pilates Hunter. Website utama dan microsite menggunakan satu VPS bersama; biaya VPS tidak dihitung sebagai dua layanan hosting terpisah. Biaya infrastruktur, API berbayar dan lisensi pihak ketiga tidak termasuk biaya pengembangan.</li>
            <li>Akun merchant payment gateway atas nama perusahaan Pilates Hunter. Dana transaksi masuk langsung ke rekening perusahaan sesuai ketentuan penyedia layanan, bukan melalui Astakula.</li>
            <li>Biaya transaksi payment gateway mengikuti tarif penyedia layanan dan menjadi tanggung jawab klien.</li>
            <li>Fitur tambahan di luar ruang lingkup dikenakan biaya terpisah setelah persetujuan klien.</li>
          </ul></div>
        </div>
      </section>
      <section className="proposal-section proposal-soft" id="garansi-maintenance">
        <div className="container">
          <h2>Garansi &amp; Biaya Operasional</h2>
          <p className="proposal-intro">Dukungan setelah serah terima dengan biaya pemeliharaan terpisah dari biaya pengembangan. Kedua sistem menggunakan satu VPS dan Admin Panel Pilates Hunter; cakupan dan biaya maintenance gabungan dikonfirmasi sesuai kesepakatan, tidak otomatis ditagihkan dua kali.</p>
          <div className="proposal-cost-grid">
            <article className="proposal-cost-card">
              <h3>Garansi Pengembangan</h3>
              <dl><div><dt>90 hari sejak serah terima</dt><dd>Termasuk</dd></div></dl>
              <p>Selama 90 hari sejak serah terima proyek ini, perbaikan kesalahan pemrograman, tampilan atau fungsi yang tidak sesuai dengan ruang lingkup pekerjaan, termasuk kesalahan implementasi integrasi, tidak dikenakan biaya. Setelah masa garansi, perbaikan bug yang terbukti berasal dari kesalahan development awal Astakula tetap tidak dikenakan biaya.</p>
              <p>Perbaikan bug akibat kesalahan development tidak mensyaratkan langganan Maintenance & Technical Support dan tidak mengurangi alokasi waktu maintenance.</p>
            </article>
            <article className="proposal-cost-card">
              <h3>Maintenance &amp; Technical Support</h3>
              <dl><div><dt>Tarif acuan (opsional)</dt><dd>Rp100.000/bulan</dd></div><div><dt>Alokasi teknis</dt><dd>12 jam/tahun</dd></div></dl>
              <p>Layanan opsional untuk menjaga website tetap terawat, mendukung kebutuhan visual banner, serta membantu pengelolaan server dan layanan pendukung website. Biaya bulanan bukan biaya perbaikan bug akibat kesalahan development Astakula.</p><p>Alokasi penanganan teknis dan permintaan desain banner maksimal 12 jam per tahun secara kumulatif. Monitoring berkala bersifat preventif, bukan layanan siaga 24 jam.</p>
            </article>
          </div>
          <div className="proposal-scope">
            <article><FontAwesomeIcon icon={faWandMagicSparkles} fixedWidth aria-hidden="true"/><h3>Banner Design Support</h3><p>Pembuatan dan penyesuaian desain banner untuk promosi dan pengumuman proyek ini sesuai brief serta materi yang disediakan klien. Termasuk penyesuaian ukuran desktop dan mobile serta pemasangan atau penggantian banner pada website.</p></article>
            <article><FontAwesomeIcon icon={faSliders} fixedWidth aria-hidden="true"/><h3>Website Maintenance</h3><p>Pemeriksaan fungsi aplikasi, alur layanan dan integrasi pembayaran dasar, pembaruan minor, pemeriksaan keamanan dasar, troubleshooting ringan serta bantuan konfigurasi domain, SSL dan layanan pihak ketiga.</p></article>
            <article><FontAwesomeIcon icon={faServer} fixedWidth aria-hidden="true"/><h3>Server Monitoring &amp; Management</h3><p>Monitoring berkala ketersediaan website dan penggunaan CPU, RAM serta penyimpanan server; pengelolaan konfigurasi dasar, pembaruan keamanan minor, backup database bulanan, dan penanganan ringan gangguan server sesuai akses yang tersedia.</p></article>
          </div>
          <div className="proposal-terms">
            <div><h3>Penanganan di luar garansi</h3><p className="proposal-intro">Penyebab kendala diperiksa terlebih dahulu. Bug akibat kesalahan development Astakula diperbaiki gratis. Gangguan server yang bukan akibat development, perubahan layanan pihak ketiga, perubahan kode oleh pihak lain atau kesalahan pengoperasian ditangani sesuai cakupan serta alokasi maintenance. Biaya tambahan dikonfirmasi sebelum pekerjaan di luar cakupan dilakukan.</p></div>
            <div><h3>Pekerjaan tambahan</h3><p className="proposal-intro">Perubahan besar API, pemulihan insiden berat, migrasi atau upgrade server besar, penambahan fitur, redesign halaman, produksi foto/video, desain kampanye di luar banner website, pengelolaan konten rutin selain banner, dan pekerjaan di luar alokasi waktu dikenakan biaya terpisah setelah persetujuan klien. Biaya server, domain dan layanan pihak ketiga tetap ditanggung klien.</p></div>
          </div>
        </div>
      </section>

    </ProposalFrame>
  );
}
