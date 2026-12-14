export const workshops=[
{slug:"scoliosis",title:"Corrective Exercise for Scoliosis",category:"Corrective Exercise",status:"Registration open",date:"23 January 2027",shortDate:"23 Jan 2027",iso:"2027-01-23",studio:"Kelapa Gading",fee:1850000,seats:8,photo:"1a9e08c05cc09ddbfb8a",pastDate:"21 November 2026",shortPast:"21 Nov 2026",participants:24},
{slug:"foam-roller",title:"Foam Roller Workshop",category:"Movement & Props",status:"Early bird",date:"6 February 2027",shortDate:"6 Feb 2027",iso:"2027-02-06",studio:"BSD",fee:950000,seats:12,photo:"998ee3f85db72a8f044c",pastDate:"24 October 2026",shortPast:"24 Oct 2026",participants:18},
{slug:"pilates-for-runner",title:"Pilates for Runner",category:"Sports & Fitness",status:"Limited seats",date:"20 February 2027",shortDate:"20 Feb 2027",iso:"2027-02-20",studio:"Kemang",fee:1250000,seats:6,photo:"890d6c8b3ab5f58b4369",pastDate:"19 September 2026",shortPast:"19 Sep 2026",participants:16}];
export type Workshop=typeof workshops[number];
export const galleryPhotos=["1a9e08c05cc09ddbfb8a","8d2d4d7bafc310056255","f8e14104566ec9e70f82","6976877c47de7569508e","6973799d49dca06f7b89","9167d103b8400c084488"];
export const workshopUrl=(slug:string)=>"/workshops/"+slug+"/";
export const formatFee=(fee:number)=>"IDR "+fee.toLocaleString("en-US");
