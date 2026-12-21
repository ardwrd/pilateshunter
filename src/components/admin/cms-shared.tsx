"use client";
import {useState,type ReactNode} from "react";
import {Heading,Action,Tabs,Summary,Columns,Field,Input,Button} from "./studio-shared";
import {cmsUrl} from "./cms-data";
export const sections:[string,string][]=[["Overview","overview"],["Pages","pages"],["Hero & sections","hero"],["Media","media"],["Navigation","navigation"],["Instructors","instructors"],["SEO & publishing","publishing"]];
export function CMSHeading({title,desc,active,children}:{title:string;desc:string;active:string;children?:ReactNode}){return <><Heading title={title} desc={desc}>{children}</Heading><Tabs items={sections.map(([name,view])=>[name,cmsUrl(view)])} active={active} label="Website sections"/></>}
export function CMSPill({value}:{value:string}){return <span className={"ad-reg-pill "+(value==="Published"?"green":"amber")}>{value}</span>}
export function TextArea({label,value,change}:{label:string;value:string;change:(v:string)=>void}){return <Field label={label}><textarea className="ad-input ad-cms-textarea" value={value} onChange={e=>change(e.target.value)}/></Field>}
export function Text({label,value,change,readOnly=false}:{label:string;value:string;change?:(v:string)=>void;readOnly?:boolean}){return <Field label={label}><Input value={value} readOnly={readOnly} onChange={e=>change?.(e.target.value)}/></Field>}
export function EditFrame({title,desc,section,summaryTitle,summary,children,cancel,save,note,actions,active="Pages"}:{title:string;desc:string;section:string;summaryTitle:string;summary:[string,ReactNode][];children:ReactNode;cancel:string;save:()=>void;note?:string;actions?:ReactNode;active?:string}){
 const [err,E]=useState("");
 return <><CMSHeading title={title} desc={desc} active={active}>{actions}</CMSHeading><div className="ad-cms-editor"><Columns><section><h2>{section}</h2><div className="ad-studio-form">{children}</div></section><Summary title={summaryTitle} items={summary}/></Columns>{note&&<p className="ad-cms-editor-note">{note}</p>}</div>{err&&<p role="alert" className="ad-studio-error">{err}</p>}<footer className="ad-studio-footer"><span>Changes are saved to a draft until published.</span><Action href={cancel} outline>Cancel</Action><Button onClick={()=>{try{save();E("")}catch(e){E(e instanceof Error?e.message:"Unable to save draft.")}}}>Save draft</Button></footer></>
}
