import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {WorkshopEditor} from "@/components/admin/workshop-editor";
import {eventIds} from "@/components/admin/event-data";
import "../../../admin.css";
export const metadata:Metadata={title:"Workshop & Events | Pilates Hunter",robots:{index:false,follow:false}};
export function generateStaticParams(){return eventIds.map(id=>({id}))}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <AdminDashboard><WorkshopEditor id={id}/></AdminDashboard>}
