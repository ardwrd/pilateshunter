import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {RefundDetail} from "@/components/admin/refunds";
import {registrationIds} from "@/components/admin/registration-data";
import {refundReference} from "@/components/admin/refund-data";
import "../../../admin.css";
export const metadata:Metadata={title:"Refund details | Pilates Hunter",robots:{index:false,follow:false}};
export function generateStaticParams(){return registrationIds.map(id=>({id:refundReference(id)}))}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <AdminDashboard><RefundDetail id={id}/></AdminDashboard>}
