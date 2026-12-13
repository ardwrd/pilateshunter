import {notFound} from "next/navigation";
import {instructors} from "@/lib/catalog";
import {InstructorDetail} from "@/components/details";
export function generateStaticParams(){return instructors.map(i=>({slug:i.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const item=instructors.find(i=>i.slug===slug);if(!item)notFound();return <InstructorDetail item={item}/>}
