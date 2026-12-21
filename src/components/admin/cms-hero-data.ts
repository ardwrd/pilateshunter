export const heroMedia=[
 {id:"studio",name:"Studio reformer",url:"/assets/admin/cms-hero-studio.jpg"},
 {id:"academy",name:"Academy training",url:"/assets/admin/cms-hero-academy.jpg"},
 {id:"locations",name:"Studio interior",url:"/assets/admin/cms-hero-locations.jpg"}
] as const;
export const heroTargets=["Approved booking flow","Approved Classes page","Approved Academy page","Approved Schedule page","Approved Locations page","Approved Contact page"] as const;
export type HeroTarget=(typeof heroTargets)[number];
export type HeroSlide={id:string;eyebrow:string;headline:string;copy:string;primary:string;secondary:string;mediaId:string;primaryTarget:HeroTarget;secondaryTarget:HeroTarget;hidden:boolean;isNew:boolean};
export const heroSeed:HeroSlide[]=[
 {id:"studio",eyebrow:"THE STUDIO",headline:"Find Your Flow with Pilates Hunter.",copy:"Feel stronger, move freely, and unwind with us.",primary:"Book a Class",secondary:"Explore Classes",mediaId:"studio",primaryTarget:"Approved booking flow",secondaryTarget:"Approved Classes page",hidden:false,isNew:false},
 {id:"academy",eyebrow:"THE ACADEMY",headline:"Move with Purpose. Teach with Confidence.",copy:"Explore Pilates education and instructor training.",primary:"Explore Academy",secondary:"Training Schedule",mediaId:"academy",primaryTarget:"Approved Academy page",secondaryTarget:"Approved Schedule page",hidden:false,isNew:false},
 {id:"locations",eyebrow:"OUR LOCATIONS",headline:"Find Your Space. Start Your Journey.",copy:"Discover a Pilates Hunter studio near you.",primary:"Find a Studio",secondary:"Contact Us",mediaId:"locations",primaryTarget:"Approved Locations page",secondaryTarget:"Approved Contact page",hidden:false,isNew:false}
];
export const homepageSections=[
 {id:"hero",name:"Hero slideshow",source:"Hero & sections",view:"hero-slides"},
 {id:"intro",name:"Why Choose Pilates Hunter?",source:"Homepage copy",view:"page-edit",target:"home"},
 {id:"classes",name:"Explore Our Classes",source:"Class Management",view:"classes"},
 {id:"editorial",name:"Stay Inspired with Our Latest Posts",source:"Editorial content",view:"editorial"},
 {id:"cta",name:"Find Your Flow with Pilates Hunter",source:"Homepage CTA",view:"homepage-cta"},
 {id:"testimonials",name:"Testimonials",source:"Approved content review",view:""}
] as const;
export type HomepageCTA={button:string;target:HeroTarget;hidden:boolean};
export const ctaSeed:HomepageCTA={button:"Book a Class Now",target:"Approved booking flow",hidden:false};
export const sectionSeed=homepageSections.map(s=>String(s.id));
export const heroImage=(id:string)=>heroMedia.find(m=>m.id===id);
export const isHeroTarget=(x:unknown):x is HeroTarget=>typeof x==="string"&&(heroTargets as readonly string[]).includes(x);
export function validateHero(s:HeroSlide):string{
 if(!s.headline.trim())return "Headline is required.";
 if(!s.eyebrow.trim()||!s.copy.trim()||!s.primary.trim()||!s.secondary.trim())return "Complete the slide content and CTA labels.";
 if(!heroImage(s.mediaId))return "Select an approved slide image.";
 if(!isHeroTarget(s.primaryTarget)||!isHeroTarget(s.secondaryTarget))return "Select approved CTA destinations.";
 return "";
}
export function isHeroSlide(x:unknown):x is HeroSlide{
 if(!x||typeof x!=="object")return false;
 const s=x as HeroSlide;
 return ["id","eyebrow","headline","copy","primary","secondary","mediaId"].every(k=>typeof (s as unknown as Record<string,unknown>)[k]==="string")&&!!s.id&&typeof s.hidden==="boolean"&&typeof s.isNew==="boolean"&&isHeroTarget(s.primaryTarget)&&isHeroTarget(s.secondaryTarget)&&!validateHero(s);
}
export function moveItem<T>(items:readonly T[],from:number,to:number):T[]{
 if(from<0||to<0||from>=items.length||to>=items.length||from===to)return [...items];
 const next=[...items];const [item]=next.splice(from,1);next.splice(to,0,item);return next;
}
