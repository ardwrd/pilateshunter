import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {Reconciliation} from "@/components/admin/reconciliation";
import "../../admin.css";
export const metadata:Metadata={title:"Payment reconciliation | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><Reconciliation/></AdminDashboard>}
