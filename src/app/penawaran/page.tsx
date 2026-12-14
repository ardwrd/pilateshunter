import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDesktop, faMobileScreenButton, faLayerGroup, faSliders, faWandMagicSparkles, faCircleCheck, faArrowDown, faArrowRight, faServer, faDatabase, faCalendarCheck, faCreditCard } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "Website Redesign — Penawaran | Pilates Hunter",
  description: "Proposal redesign website Pilates Hunter.",
  robots: { index: false, follow: false },
};

const scope = [
  { icon: faDesktop, title: "Frontend Desktop", description: "Redesign halaman website sesuai desain yang disepakati, dengan struktur konten dan navigasi yang lebih konsisten." },
  { icon: faMobileScreenButton, title: "Responsive Mobile", description: "Penyesuaian layout, navigasi dan interaksi untuk layar mobile dan tablet." },
  { icon: faLayerGroup, title: "Frontend Development", description: "Implementasi UI ke website, termasuk halaman kelas, lokasi, instruktur, academy dan halaman pendukung existing." },
  { icon: faSliders, title: "Admin Panel Redesign", description: "Redesign dan implementasi admin panel untuk pengelolaan data, konten, booking, dan pembayaran sesuai kebutuhan operasional." },
  { icon: faServer, title: "Backend Development", description: "Pembangunan ulang backend dan business logic untuk mendukung operasional website dan admin panel." },
  { icon: faDatabase, title: "Database Development", description: "Pembangunan ulang struktur database dan integrasi penyimpanan data dengan sistem website." },
  { icon: faCalendarCheck, title: "Booking System", description: "Pengembangan sistem reservasi kelas, jadwal, ketersediaan dan pengelolaan booking melalui admin panel." },
  { icon: faCreditCard, title: "Payment System", description: "Pengembangan alur pembayaran baru dan integrasi payment gateway sesuai kebutuhan yang disepakati." },
  { icon: faWandMagicSparkles, title: "Motion & Micro-interaction", description: "Hover, transition, feedback tombol dan interaksi antarmuka yang halus dan konsisten." },
  { icon: faCircleCheck, title: "Testing & Deployment", description: "Pengujian tampilan, navigasi, fungsi, responsivitas dan integrasi, deployment, pelatihan admin serta serah terima akses dan source code." },
];

const breakdown = [
  ["UI/UX redesign desktop & mobile", "Rp750.000"],
  ["Frontend development", "Rp750.000"],
  ["Admin panel redesign & development", "Rp500.000"],
  ["Backend & database development", "Rp600.000"],
  ["Booking & payment system", "Rp650.000"],
  ["Motion, testing & deployment", "Rp250.000"],
];

export default function PenawaranPage() {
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
        .ph-proposal .proposal-price hr{border:0;border-top:1px solid var(--line);margin:24px 0}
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
      `}</style>
      <section className="proposal-hero">
        <div className="container proposal-hero-grid">
          <div>
            <p className="eyebrow">PROJECT PROPOSAL · PILATES HUNTER</p>
            <h1>Website Redesign <span>&amp; Development.</span></h1>
            <p className="proposal-lead">Pembaruan tampilan dan pengalaman digital Pilates Hunter agar lebih modern, konsisten, mudah digunakan, dan selaras dengan identitas brand.</p>
            <div className="actions">
              <a className="action primary" href="#ruang-lingkup">Lihat Ruang Lingkup <FontAwesomeIcon icon={faArrowDown} aria-hidden="true"/></a>
              <Link className="action outline" href="/">Lihat Demo Website <FontAwesomeIcon icon={faArrowRight} aria-hidden="true"/></Link>
            </div>
          </div>
          <aside className="proposal-price" aria-label="Ringkasan penawaran">
            <p className="eyebrow">SPECIAL PROJECT OFFER</p>
            <strong>Rp3.000.000</strong>
            <p>Biaya proyek satu kali · Full website redesign & development</p>
            <hr/>
            <ul>
              {["Frontend desktop & mobile","Admin panel, backend & database","Sistem booking & pembayaran baru","Testing, deployment & garansi 90 hari"].map(item=><li key={item}><FontAwesomeIcon icon={faCircleCheck} fixedWidth aria-hidden="true"/><span>{item}</span></li>)}
            </ul>
          </aside>
        </div>
      </section>
      <section className="proposal-section container" id="ruang-lingkup">
        <p className="eyebrow">01 / SCOPE OF WORK</p>
        <h2>Ruang Lingkup Pekerjaan</h2>
        <p className="proposal-intro">Pembaruan visual dan pengembangan ulang sistem website secara menyeluruh, meliputi frontend, admin panel, backend, database, booking dan pembayaran.</p>
        <div className="proposal-scope">
          {scope.map(item=><article key={item.title}><FontAwesomeIcon icon={item.icon} fixedWidth aria-hidden="true"/><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
      </section>
      <section className="proposal-section proposal-soft" id="investasi">
        <div className="container">
          <p className="eyebrow">02 / PROJECT INVESTMENT</p>
          <h2>Rincian Penawaran</h2>
          <p className="proposal-intro">Satu paket pengerjaan dengan harga khusus untuk Pilates Hunter. Penawaran diterbitkan 14 Desember 2026 dan berlaku selama 30 hari sejak tanggal penerbitan.</p>
          <div className="proposal-cost-grid">
            <div className="proposal-cost-card">
              <h3>Biaya Pengerjaan</h3>
              <dl>
                {breakdown.map(([label,price])=><div key={label}><dt>{label}</dt><dd>{price}</dd></div>)}
                <div><dt>Subtotal</dt><dd>Rp3.500.000</dd></div>
                <div className="proposal-discount"><dt>Potongan harga khusus</dt><dd>−Rp500.000</dd></div>
                <div className="proposal-total"><dt>Total penawaran</dt><dd>Rp3.000.000</dd></div>
              </dl>
            </div>
            <div className="proposal-cost-card">
              <h3>Termin Pembayaran</h3>
              <dl>
                <div><dt>DP · Awal proyek</dt><dd>Rp2.000.000</dd></div>
                <div><dt>Pelunasan · Handover</dt><dd>Rp1.000.000</dd></div>
              </dl>
              <p>Pembayaran awal Rp2.000.000 dan pelunasan Rp1.000.000 saat serah terima hasil pekerjaan.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="proposal-section container">
        <p className="eyebrow">03 / TERMS &amp; SUPPORT</p>
        <h2>Ketentuan &amp; Dukungan</h2>
        <div className="proposal-terms">
          <div><h3>Termasuk dalam penawaran</h3><ul><li>Implementasi berdasarkan desain dan ruang lingkup yang disepakati, termasuk pembangunan ulang backend, database, sistem booking dan pembayaran baru.</li><li>Penyesuaian tampilan desktop, tablet dan mobile, pengujian serta pelatihan admin.</li><li>Integrasi satu payment gateway sesuai kebutuhan yang disepakati.</li><li>Source code dan akses website diserahkan setelah pelunasan.</li><li>Garansi pengembangan selama 90 hari sejak serah terima website serta perbaikan gratis untuk bug yang terbukti berasal dari kesalahan development Astakula.</li></ul></div>
          <div><h3>Ketentuan &amp; biaya terpisah</h3><ul><li>Domain, hosting dan akun pihak ketiga menjadi milik Pilates Hunter. Biaya infrastruktur, API berbayar dan lisensi pihak ketiga tidak termasuk biaya pengembangan.</li><li>Akun merchant payment gateway atas nama perusahaan Pilates Hunter. Dana transaksi masuk langsung ke rekening perusahaan sesuai ketentuan penyedia layanan, bukan melalui Astakula.</li><li>Biaya transaksi payment gateway mengikuti tarif penyedia layanan dan menjadi tanggung jawab klien.</li><li>Fitur tambahan di luar ruang lingkup dikenakan biaya terpisah setelah persetujuan klien.</li></ul></div>
        </div>
      </section>
      <section className="proposal-section proposal-soft" id="garansi-maintenance">
        <div className="container">
          <p className="eyebrow">04 / WARRANTY &amp; MAINTENANCE</p>
          <h2>Garansi &amp; Biaya Operasional</h2>
          <p className="proposal-intro">Dukungan setelah serah terima dengan ketentuan yang jelas dan biaya pemeliharaan yang terpisah dari biaya pengembangan.</p>
          <div className="proposal-cost-grid">
            <article className="proposal-cost-card">
              <h3>Garansi Pengembangan</h3>
              <dl><div><dt>90 hari sejak serah terima</dt><dd>Termasuk</dd></div></dl>
              <p>Selama 90 hari sejak serah terima, perbaikan kesalahan pemrograman, tampilan atau fungsi yang tidak sesuai dengan ruang lingkup pekerjaan, termasuk kesalahan implementasi integrasi, tidak dikenakan biaya. Setelah masa garansi, perbaikan bug yang terbukti berasal dari kesalahan development awal Astakula tetap tidak dikenakan biaya.</p>
              <p>Perbaikan bug akibat kesalahan development tidak mensyaratkan langganan Maintenance & Technical Support dan tidak mengurangi alokasi waktu maintenance.</p>
            </article>
            <article className="proposal-cost-card">
              <h3>Maintenance &amp; Technical Support</h3>
              <dl><div><dt>Opsional</dt><dd>Rp100.000/bulan</dd></div><div><dt>Alokasi teknis</dt><dd>12 jam/tahun</dd></div></dl>
              <p>Layanan opsional untuk menjaga website tetap terawat, mendukung kebutuhan visual banner, serta membantu pengelolaan server dan layanan pendukung website. Biaya bulanan bukan biaya perbaikan bug akibat kesalahan development Astakula.</p><p>Alokasi penanganan teknis dan permintaan desain banner maksimal 12 jam per tahun secara kumulatif. Monitoring berkala bersifat preventif, bukan layanan siaga 24 jam.</p>
            </article>
          </div>
          <div className="proposal-scope">
            <article><FontAwesomeIcon icon={faWandMagicSparkles} fixedWidth aria-hidden="true"/><h3>Banner Design Support</h3><p>Pembuatan dan penyesuaian desain banner website untuk promosi, workshop, event dan pengumuman sesuai brief serta materi yang disediakan klien. Termasuk penyesuaian ukuran desktop dan mobile serta pemasangan atau penggantian banner pada website.</p></article>
            <article><FontAwesomeIcon icon={faSliders} fixedWidth aria-hidden="true"/><h3>Website Maintenance</h3><p>Pemeriksaan fungsi website, booking dan integrasi pembayaran dasar, pembaruan minor, pemeriksaan keamanan dasar, troubleshooting ringan serta bantuan konfigurasi domain, SSL dan layanan pihak ketiga.</p></article>
            <article><FontAwesomeIcon icon={faServer} fixedWidth aria-hidden="true"/><h3>Server Monitoring &amp; Management</h3><p>Monitoring berkala ketersediaan website dan penggunaan CPU, RAM serta penyimpanan server; pengelolaan konfigurasi dasar, pembaruan keamanan minor, backup database bulanan, dan penanganan ringan gangguan server sesuai akses yang tersedia.</p></article>
          </div>
          <div className="proposal-terms">
            <div><h3>Penanganan di luar garansi</h3><p className="proposal-intro">Penyebab kendala diperiksa terlebih dahulu. Bug akibat kesalahan development Astakula diperbaiki gratis. Gangguan server yang bukan akibat development, perubahan layanan pihak ketiga, perubahan kode oleh pihak lain atau kesalahan pengoperasian ditangani sesuai cakupan serta alokasi maintenance. Biaya tambahan dikonfirmasi sebelum pekerjaan di luar cakupan dilakukan.</p></div>
            <div><h3>Pekerjaan tambahan</h3><p className="proposal-intro">Perubahan besar API, pemulihan insiden berat, migrasi atau upgrade server besar, penambahan fitur, redesign halaman, produksi foto/video, desain kampanye di luar banner website, pengelolaan konten rutin selain banner, dan pekerjaan di luar alokasi waktu dikenakan biaya terpisah setelah persetujuan klien. Biaya server, domain dan layanan pihak ketiga tetap ditanggung klien.</p></div>
          </div>
        </div>
      </section>
      <div className="container" style={{paddingTop: "clamp(32px,5vw,72px)"}}>
        <section className="proposal-closing">
          <div><h2>See the redesign in action.</h2><p>Jelajahi demo Pilates Hunter untuk melihat arah visual dan pengalaman pengguna yang diusulkan.</p></div>
          <Link className="action primary" href="/">Explore Website <FontAwesomeIcon icon={faArrowRight} aria-hidden="true"/></Link>
        </section>
      </div>
    </main>
  );
}
