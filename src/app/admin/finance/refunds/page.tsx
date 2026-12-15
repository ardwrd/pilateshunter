import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {RefundList} from "@/components/admin/refunds";
import "../../admin.css";
export const metadata:Metadata={title:"Refunds | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><RefundList/></AdminDashboard>}
