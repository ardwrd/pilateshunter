import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {PaymentVerification} from "@/components/admin/payment-verification";
import {registrationIds} from "@/components/admin/registration-data";
import "../../../../admin.css";
export const metadata:Metadata={title:"Verify received payment | Pilates Hunter",robots:{index:false,follow:false}};
export function generateStaticParams(){return registrationIds.map(id=>({id}))}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <AdminDashboard><PaymentVerification id={id}/></AdminDashboard>}
