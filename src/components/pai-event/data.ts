// R13: event content is isolated so future events can use the same booking model.
export const EVENT_PATH = "/events/pai-2027/";
export const ASSETS = "/events/pai-2027/";
export type Phase = "priority" | "early-bird" | "regular" | "closed" | "completed";
export const event = {
  name: "From New York to Jakarta",
  host: "Pilates Hunter × Pilates Academy International",
  location: "Pilates Hunter Kemang",
  date: "6–8 Juni 2027",
  phase: "priority" as Phase,
  videoUrl: null as string | null,
  whatsappUrl: null as string | null,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pilates%20Hunter%20Kemang%20Jl.%20Kemang%20Timur%20No.%2064%20Jakarta",
  earlyBird: { one: 75000, three: 210000 },
  regular: { one: 90000 },
  studentDiscountPercent: 5,
};
export const days = [
  { day: 6, label: "Minggu, 6 Juni 2027", short: "6 Juni" },
  { day: 7, label: "Senin, 7 Juni 2027", short: "7 Juni" },
  { day: 8, label: "Selasa, 8 Juni 2027", short: "8 Juni" },
] as const;
export type Day = typeof days[number]["day"];
export type Workshop = { id: string; day: Day; title: string; description: string; materials?: string[] };
export const workshops: Workshop[] = [
  {id:"corrective",day:6,title:"Corrective Exercise Specialist for Postural Dysfunction",description:"Asesmen postur kepala, bahu, tulang rusuk dan panggul. Latihan untuk forward head posture, upper crossed, skoliosis dan asimetri.",materials:["Asesmen postur dan pola gerak.","Forward head posture, upper crossed, skoliosis, dan asimetri.","Penyusunan program latihan beberapa minggu."]},
  {id:"silk",day:6,title:"SilkSuspension™ Workshop",description:"Rincian materi, level dan peralatan akan diumumkan."},
  {id:"prenatal",day:7,title:"Prenatal and Postpartum Specialist",description:"Adaptasi latihan selama kehamilan dan setelah melahirkan, dengan fokus core dan pelvic floor."},
  {id:"boomer",day:7,title:"OK, Boomer! Balance, Back Pain & Bendability",description:"Keseimbangan, mobilitas tulang belakang dan latihan terkontrol untuk peserta usia lanjut."},
  {id:"osteoporosis",day:8,title:"OMG! Osteoporosis, Menopause & Glutes",description:"Kesehatan tulang, menopause, glutes, serta perubahan otot dan tulang terkait GLP-1."},
  {id:"neurological",day:8,title:"Neurological Disorders, Including Long COVID",description:"Rincian materi dan prasyarat akan diumumkan."},
];
export const faqs = [
 ["Siapa yang akan mengajar?","Katherine dan Kimberly Corp, pendiri PAI."],
 ["Bisakah saya mengikuti keenam workshop?","Dua workshop berlangsung bersamaan setiap hari. Anda dapat mengikuti maksimal tiga workshop, satu per hari."],
 ["Bagaimana cara mendaftar?","Gabung daftar prioritas untuk menerima informasi saat pendaftaran dibuka. Kursi dikonfirmasi setelah pembayaran terverifikasi."],
 ["Apakah ada harga khusus siswa PH PAI?","Siswa PH PAI mendapat diskon 5% setelah status siswa terverifikasi."],
 ["Apakah bisa mencicil?","Cicilan 0% dapat ditanyakan langsung ke studio Pilates Hunter."],
 ["Kapan saya mendapatkan sertifikat?","Informasi penerbitan sertifikat akan dikonfirmasi oleh penyelenggara."],
 ["Apakah pembayaran bisa dikembalikan?","Pembayaran tidak dapat dikembalikan. Pastikan pilihan workshop sebelum melanjutkan."],
] as const;
export const roles = ["Instruktur Pilates","Siswa PH PAI","Pemilik / pengelola studio","Praktisi gerak","Lainnya"];
export const money = (cents: number) => "$" + (cents/100).toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:cents%100?2:0});
export type Selection = Partial<Record<Day,string>>;
export function selectedWorkshops(s: Selection){return days.flatMap(d=>workshops.filter(w=>w.day===d.day&&w.id===s[d.day]));}
export function priceCents(dayCount:number, phase:Phase="early-bird", verified=false){
 const count=Math.max(0,Math.min(3,Math.floor(dayCount)));
 const amount=phase==="regular"?event.regular.one*count:count===3?event.earlyBird.three:event.earlyBird.one*count;
 return verified?Math.round(amount*(100-event.studentDiscountPercent)/100):amount;
}
export function initialSelection(ids:string[]):Selection{
 const result:Selection={};
 for(const id of ids){const w=workshops.find(w=>w.id===id);if(w)result[w.day]=w.id;}
 return result;
}
export const contactHref=event.whatsappUrl || "/contact/";
