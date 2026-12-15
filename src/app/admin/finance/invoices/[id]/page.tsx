import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {InvoiceDetail} from "@/components/admin/invoices";
import {registrationIds} from "@/components/admin/registration-data";
import {invoiceReference} from "@/components/admin/finance-data";
import "../../../admin.css";
export const metadata:Metadata={title:"Invoice details | Pilates Hunter",robots:{index:false,follow:false}};
export function generateStaticParams(){return registrationIds.map(id=>({id:invoiceReference({id})}))}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <AdminDashboard><InvoiceDetail id={id}/></AdminDashboard>}
