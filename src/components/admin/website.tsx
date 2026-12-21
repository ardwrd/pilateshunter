"use client";
import {useEffect,useState,type ReactNode} from "react";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {Heading,Action,Tabs,Table,Empty,Summary,Columns,Field,Input,Button,AdminSelect,Notice,Missing} from "./studio-shared";
import {sections,CMSHeading,CMSPill,Text,TextArea,EditFrame} from "./cms-shared";
import {HomepageSectionList,HeroList,HeroEditor,HeroDestinations,HomepageCTAEditor} from "./cms-hero";
import {cmsUrl,cmsPages,readCMS,updateCMS,markDraft,type CMSStore,type Editorial,type HomeDraft,type ContactDraft} from "./cms-data";

const link=(view:string,id:string,label:string,verb="Edit")=><Link className="ad-text-button" href={cmsUrl(view,id)} aria-label={verb+" "+label}>{verb}</Link>;
function Overview({data}:{data:CMSStore}){
 const metrics=[["Website pages","9","Example content records"],["Hero slides",String(data.slides.length),"Example content records"],["Instructor profiles","18","Approved directory"],["Draft changes",String(2+data.modified.length),"Example pending updates"]];
 return <><CMSHeading title="Website overview" desc="Manage the public website without changing its approved design system." active="Overview"/>
 <div className="ad-cms-metrics">{metrics.map(([label,value,desc])=><div key={label}><small>{label}</small><strong>{value}</strong><small>{desc}</small></div>)}</div>
 <h2 className="ad-cms-heading">Content requiring review</h2><div className="ad-cms-frame"><Table columns={["Content","Section","Revision","Status",""]} compact>
 <tr><td><strong>Homepage hero copy</strong></td><td>Hero &amp; sections</td><td>Draft 02</td><td><CMSPill value="Review"/></td><td>{link("hero","","Homepage hero copy","Review")}</td></tr>
 <tr><td><strong>Venven biography</strong></td><td>Instructors</td><td>Draft 02</td><td><CMSPill value="Review"/></td><td>{link("instructors","","Venven biography","Review")}</td></tr>
 {data.modified.map(id=>{
 const slide=id.startsWith("hero:")?data.slides.find(s=>s.id===id.slice(5)):undefined;
 const hero=id==="hero-order"||id==="section-order"||id==="homepage-cta"||!!slide;
 const title=id==="home"?"Homepage content":id==="contact"?"Contact content":id==="hero-order"?"Hero slideshow order":id==="section-order"?"Homepage section order":id==="homepage-cta"?"Homepage CTA":slide?slide.headline:data.posts.find(p=>p.id===id)?.title||id;
 const view=id==="home"||id==="contact"?"page-edit":id==="hero-order"?"hero-slides":id==="section-order"?"hero":id==="homepage-cta"?"homepage-cta":slide?"hero-edit":"editorial-edit";
 return <tr key={id}><td><strong>{title}</strong></td><td>{hero?"Hero & sections":"Pages"}</td><td>Local draft</td><td><CMSPill value="Review"/></td><td>{link(view,slide?slide.id:id==="hero-order"||id==="section-order"||id==="homepage-cta"?"":id,id,"Review")}</td></tr>
 })}
 </Table><p className="ad-cms-caption">{2+data.modified.length} example pending revisions · No actual website changes</p></div>
 <section className="ad-cms-reference"><div><h2>Public website reference</h2><p>Homepage V03 NavR01 remains the visual baseline. Content edits are staged as drafts.</p></div><Action href={cmsUrl("reference")} outline>View reference</Action></section></>
}
function PageList({page}:{page:number}){
 const [q,Q]=useState(""),[template,T]=useState("All templates"),[status,S]=useState("All statuses"),[notice,N]=useState("");
 const router=useRouter();
 const filtered=cmsPages.filter(p=>(p.name+" "+p.route).toLowerCase().includes(q.trim().toLowerCase())&&(template==="All templates"||template==="Approved layout")&&(status==="All statuses"||status==="Published"));
 const resetPage=()=>{if(page!==1)router.replace(cmsUrl("pages"))};
 const current=Math.max(1,Math.min(page,Math.ceil(filtered.length/6))),visible=filtered.slice((current-1)*6,current*6);
 return <><CMSHeading title="Website pages" desc="Manage content within approved frontend templates." active="Pages"><Action href={cmsUrl("editorial")} outline>Editorial posts</Action></CMSHeading>
 <div className="ad-studio-filters ad-cms-filters"><Input aria-label="Search page or route" placeholder="Search page or route" value={q} onChange={e=>{Q(e.target.value);resetPage()}}/><AdminSelect label="Template" value={template} options={["All templates","Approved layout"]} onChange={v=>{T(v);resetPage()}}/><AdminSelect label="Status" value={status} options={["All statuses","Published","Draft"]} onChange={v=>{S(v);resetPage()}}/><button className="ad-text-button" onClick={()=>{Q("");T("All templates");S("All statuses");resetPage()}}>Reset</button></div>
 <Notice text={notice} close={()=>N("")}/>
 {visible.length?<div className="ad-cms-frame"><Table columns={["Page","Proposed route","Template","Status",""]}>{visible.map(p=><tr key={p.id}><td><strong>{p.name}</strong></td><td>{p.route}</td><td>Approved layout</td><td><CMSPill value="Published"/></td><td>{p.id==="home"||p.id==="contact"?link("page-edit",p.id,p.name):<button className="ad-text-button" aria-label={"Edit "+p.name} onClick={()=>N("The structured editor for "+p.name+" is not included in this approved batch.")}>Edit</button>}</td></tr>)}</Table>
 <div className="ad-cms-pagination"><span>Showing {(current-1)*6+1}–{Math.min(current*6,filtered.length)} of {filtered.length} example page records · Route mapping requires implementation confirmation</span>{Math.ceil(filtered.length/6)>1&&<div>{current>1&&<Link className="ad-text-button" href={cmsUrl("pages","",current-1)}>Previous</Link>}{[1,2].map(n=><Link key={n} className={"ad-cms-page-number"+(current===n?" current":"")} aria-current={current===n?"page":undefined} href={cmsUrl("pages","",n)} aria-label={"Page "+n}>{n}</Link>)}{current===1&&<Link className="ad-text-button" href={cmsUrl("pages","",2)}>Next</Link>}</div>}</div></div>:<Empty title="No pages found" button="Reset filters" action={()=>{Q("");T("All templates");S("All statuses");resetPage()}}/>}</>
}
function HomeEditor({initial}:{initial:HomeDraft}){
 const router=useRouter(),[v,V]=useState(initial);const set=(k:keyof HomeDraft,value:string)=>V(x=>({...x,[k]:value}));
 const save=()=>{if(Object.values(v).some(x=>!x.trim()))throw new Error("Complete all homepage content fields.");updateCMS(d=>{d.home=v;markDraft(d,"home")});router.push(cmsUrl("pages"))};
 return <EditFrame title="Edit homepage" desc="Update copy inside the approved homepage sections." section="Homepage content" summaryTitle="Page settings" summary={[["Template","Homepage V03 NavR01"],["Live version","Example R01"],["Draft version","Example R02"]]} cancel={cmsUrl("pages")} save={save} actions={<Action href={cmsUrl("reference")} outline>View reference</Action>}>
 <Text label="Page name" value={v.name} change={x=>set("name",x)}/><Text label="Intro headline" value={v.headline} change={x=>set("headline",x)}/><TextArea label="Intro copy" value={v.intro} change={x=>set("intro",x)}/><Text label="CTA heading" value={v.cta} change={x=>set("cta",x)}/></EditFrame>
}
function ContactEditor({initial}:{initial:ContactDraft}){
 const router=useRouter(),[v,V]=useState(initial);const set=(k:keyof ContactDraft,value:string)=>V(x=>({...x,[k]:value}));
 const save=()=>{if(Object.values(v).some(x=>!x.trim()))throw new Error("Complete all contact content fields.");updateCMS(d=>{d.contact=v;markDraft(d,"contact")});router.push(cmsUrl("pages","",2))};
 return <EditFrame title="Edit contact page" desc="Manage published contact page text and form introduction." section="Contact content" summaryTitle="Page settings" summary={[["Template","Contact Us Approved"],["Form routing","Communication module"],["Studio data","Studio Management"]]} cancel={cmsUrl("pages","",2)} save={save} note="Contact routing, location data and form processing are owned by their respective modules."><div className="ad-studio-fields-grid"><Text label="Page name" value={v.name} change={x=>set("name",x)}/><Text label="Hero heading" value={v.hero} change={x=>set("hero",x)}/><Text label="Form heading" value={v.form} change={x=>set("form",x)}/><Text label="Studio section" value={v.studio} change={x=>set("studio",x)}/><Text label="Consent label" value={v.consent} change={x=>set("consent",x)}/><Text label="Enquiry options" value="Manage in Communication" readOnly/></div></EditFrame>
}
function Reference(){return <><CMSHeading title="Homepage preview" desc="Approved layout reference · not a live rendering of an unpublished draft." active="Pages"/><div className="ad-cms-preview-grid"><img className="ad-cms-preview" src="/assets/admin/cms-home-reference.jpg" alt="Approved Homepage V03 NavR01 reference"/><aside className="ad-studio-summary"><h2>Preview context</h2><p>Desktop reference: Homepage V03 NavR01.</p><p>A connected preview renderer must apply draft content during implementation.</p><Action href={cmsUrl("page-edit","home")} outline>Back to editor</Action></aside></div></>}
function EditorialList({data}:{data:CMSStore}){
 const [q,Q]=useState(""),[status,S]=useState("All statuses");const filtered=data.posts.filter(p=>p.title.toLowerCase().includes(q.trim().toLowerCase())&&(status==="All statuses"||p.status===status));
 const reset=()=>{Q("");S("All statuses")};
 return <><CMSHeading title="Homepage editorial posts" desc="Manage article references shown in the approved homepage editorial section." active="Pages"><Action href={cmsUrl("editorial-create")}>Add post</Action></CMSHeading><div className="ad-studio-filters ad-cms-editorial-filters"><Input aria-label="Search article title" placeholder="Search article title" value={q} onChange={e=>Q(e.target.value)}/><AdminSelect label="Status" value={status} options={["All statuses","Review","Published"]} onChange={S}/><button className="ad-text-button" onClick={reset}>Reset</button></div>{filtered.length?<div className="ad-cms-frame"><Table columns={["Article title","Source","Status",""]}>{filtered.map(p=><tr key={p.id}><td><strong>{p.title}</strong></td><td>{p.source}</td><td><CMSPill value={p.status}/></td><td>{link("editorial-edit",p.id,p.title)}</td></tr>)}</Table><p className="ad-cms-caption">{filtered.length} article references · Full article content and factual claims require editorial review</p></div>:<Empty title="No article references found" button="Reset filters" action={reset}/>}</>
}
function EditorialEditor({post}:{post?:Editorial}){
 const router=useRouter(),[title,T]=useState(post?.title||""),[excerpt,E]=useState(post?.excerpt||"");
 function save(){if(!title.trim()||!excerpt.trim())throw new Error("Enter a title and excerpt for editorial review.");updateCMS(d=>{const id=post?.id||"draft-"+crypto.randomUUID(),next:Editorial={id,title:title.trim(),excerpt:excerpt.trim(),source:post?.source||"Local draft",status:"Review"};const idx=d.posts.findIndex(p=>p.id===id);if(idx>=0)d.posts[idx]=next;else d.posts.push(next);markDraft(d,id)});router.push(cmsUrl("editorial"))}
 return <EditFrame title={post?"Edit editorial post":"Add editorial post"} desc="Manage the homepage card and link to reviewed article content." section="Article card" summaryTitle="Editorial controls" summary={[["Source",post?.source==="Approved homepage"?"Approved homepage card":"Local draft"],["Full article","Not provided"],["Publication","Requires review"]]} cancel={cmsUrl("editorial")} save={save}><Text label="Title" value={title} change={T}/><TextArea label="Excerpt" value={excerpt} change={E}/><Text label="Article destination" value="Select reviewed article route" readOnly/><Text label="Publication" value="Review" readOnly/></EditFrame>
}
function Screen({view,id,page}:{view:string;id:string;page:number}){
 const [data,D]=useState<CMSStore|null>(null),[error,E]=useState(false),[attempt,A]=useState(0);
 useEffect(()=>{try{D(readCMS());E(false)}catch{E(true)}},[attempt]);
 const post=data?.posts.find(p=>p.id===id),slide=data?.slides.find(s=>s.id===id);
 return <main className="ad-content ad-studio ad-cms">{error?<Empty title="Unable to load website drafts" desc="Drafts could not be read from this browser." button="Try again" action={()=>A(x=>x+1)}/>:!data?<p role="status">Loading website data…</p>:view==="overview"?<Overview data={data}/>:view==="pages"?<PageList page={page}/>:view==="page-edit"&&id==="home"?<HomeEditor initial={data.home}/>:view==="page-edit"&&id==="contact"?<ContactEditor initial={data.contact}/>:view==="reference"?<Reference/>:view==="editorial"?<EditorialList data={data}/>:view==="editorial-create"?<EditorialEditor/>:view==="editorial-edit"&&post?<EditorialEditor post={post}/>:view==="hero"?<HomepageSectionList data={data}/>:view==="hero-slides"?<HeroList data={data}/>:view==="hero-create"?<HeroEditor data={data}/>:view==="hero-edit"&&slide?<HeroEditor data={data} slide={slide}/>:view==="hero-destinations"&&slide?<HeroDestinations slide={slide}/>:view==="homepage-cta"?<HomepageCTAEditor data={data}/>:sections.some(x=>x[1]===view)?<><CMSHeading title={sections.find(x=>x[1]===view)![0]} desc="This approved module is not yet connected in the browser preview." active={sections.find(x=>x[1]===view)![0]}/><Action href={cmsUrl()} outline>Back to website overview</Action></>:<Missing href={cmsUrl("pages")} label="Website content"/>}</main>
}
export function WebsitePage(){const p=useSearchParams(),view=p.get("view")||"overview",id=p.get("id")||"",page=Number(p.get("page"))===2?2:1;return <Screen key={view+"|"+id} view={view} id={id} page={page}/>}
