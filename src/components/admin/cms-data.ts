import {heroSeed,ctaSeed,sectionSeed,isHeroSlide,isHeroTarget,type HeroSlide,type HomepageCTA} from "./cms-hero-data";
export const CMS_STORAGE="ph-admin-cms-r11";
export const cmsUrl=(view="overview",id="",page=1)=>"/admin/website/"+(view==="overview"?"":"?view="+encodeURIComponent(view)+(id?"&id="+encodeURIComponent(id):"")+(page>1?"&page="+page:""));
export const cmsPages=[
 {id:"home",name:"Home",route:"/"},{id:"about",name:"About Us",route:"/about"},{id:"classes",name:"Classes",route:"/classes"},{id:"academy",name:"Academy",route:"/academy"},{id:"schedule",name:"Schedule",route:"/schedule"},{id:"instructors",name:"Instructors",route:"/instructors"},{id:"locations",name:"Locations",route:"/locations"},{id:"contact",name:"Contact",route:"/contact"},{id:"workshops",name:"Workshop & Events",route:"/workshops"}
] as const;
export type HomeDraft={name:string;headline:string;intro:string;cta:string};
export type ContactDraft={name:string;hero:string;form:string;studio:string;consent:string};
export type Editorial={id:string;title:string;excerpt:string;source:string;status:"Review"};
export type CMSStore={home:HomeDraft;contact:ContactDraft;posts:Editorial[];modified:string[];slides:HeroSlide[];sectionOrder:string[];homepageCTA:HomepageCTA};
export const seedCMS:CMSStore={
 home:{name:"Home",headline:"Why Choose Pilates Hunter?",intro:"Your journey to balance, strength, and well-being starts here.",cta:"Find Your Flow with Pilates Hunter"},
 contact:{name:"Contact",hero:"Contact Us",form:"Send Message",studio:"Find us near you.",consent:"I agree to the Privacy Policy."},
 posts:[
 {id:"benefits",title:"Top 7 Benefits of Regular Pilates Practice",excerpt:"Learn how a consistent Pilates routine can enhance your strength, flexibility, and overall well-being both in and out of the studio.",source:"Approved homepage",status:"Review"},
 {id:"motivation",title:"How to Stay Motivated: Tips from Our Instructors",excerpt:"",source:"Approved homepage",status:"Review"},
 {id:"back-pain",title:"Pilates for Back Pain Relief",excerpt:"",source:"Approved homepage",status:"Review"},
 {id:"class",title:"Finding the Perfect Pilates Class for You",excerpt:"",source:"Approved homepage",status:"Review"}],
 modified:[],slides:heroSeed,sectionOrder:sectionSeed,homepageCTA:ctaSeed
};
const checkStrings=(v:unknown,keys:string[])=>!!v&&typeof v==="object"&&keys.every(k=>typeof (v as Record<string,unknown>)[k]==="string");
export function readCMS():CMSStore{
 const raw=localStorage.getItem(CMS_STORAGE);if(!raw)return structuredClone(seedCMS);
 const d=JSON.parse(raw) as CMSStore;
 if(!d||!checkStrings(d.home,["name","headline","intro","cta"])||!checkStrings(d.contact,["name","hero","form","studio","consent"])||!Array.isArray(d.posts)||!d.posts.every(p=>checkStrings(p,["id","title","excerpt","source"])&&p.status==="Review")||new Set(d.posts.map(p=>p.id)).size!==d.posts.length||!Array.isArray(d.modified)||!d.modified.every(x=>typeof x==="string"))throw new Error("Website drafts could not be read.");
 // R11.01 storage predates the hero module. Preserve all existing drafts and
 // initialize only fields that did not previously exist.
 if(d.slides===undefined)d.slides=structuredClone(heroSeed);
 if(d.sectionOrder===undefined)d.sectionOrder=[...sectionSeed];
 if(d.homepageCTA===undefined)d.homepageCTA={...ctaSeed};
 if(!Array.isArray(d.slides)||!d.slides.length||!d.slides.every(isHeroSlide)||new Set(d.slides.map(s=>s.id)).size!==d.slides.length||!d.slides.some(s=>!s.hidden)||!Array.isArray(d.sectionOrder)||d.sectionOrder.length!==sectionSeed.length||new Set(d.sectionOrder).size!==sectionSeed.length||!d.sectionOrder.every(x=>sectionSeed.includes(x))||!d.homepageCTA||typeof d.homepageCTA.button!=="string"||!d.homepageCTA.button.trim()||!isHeroTarget(d.homepageCTA.target)||typeof d.homepageCTA.hidden!=="boolean")throw new Error("Website hero drafts could not be read.");
 return d;
}
export function updateCMS(change:(draft:CMSStore)=>void){const d=readCMS();change(d);localStorage.setItem(CMS_STORAGE,JSON.stringify(d));return d}
export function markDraft(d:CMSStore,id:string){if(!d.modified.includes(id))d.modified.push(id)}
