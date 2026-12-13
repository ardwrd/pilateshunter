import {notFound} from "next/navigation";
import {studios} from "@/lib/catalog";
import {StudioDetail} from "@/components/details";
export function generateStaticParams(){return studios.map(i=>({slug:i.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const item=studios.find(i=>i.slug===slug);if(!item)notFound();return <StudioDetail item={item}/>}
