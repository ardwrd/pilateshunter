import {notFound} from "next/navigation";
import {classes} from "@/lib/catalog";
import {ClassDetail} from "@/components/details";
export function generateStaticParams(){return classes.map(i=>({slug:i.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const item=classes.find(i=>i.slug===slug);if(!item)notFound();return <ClassDetail item={item}/>}
