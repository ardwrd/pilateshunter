import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {InvoiceList} from "@/components/admin/invoices";
import "../../admin.css";
export const metadata:Metadata={title:"Invoices | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><InvoiceList/></AdminDashboard>}
