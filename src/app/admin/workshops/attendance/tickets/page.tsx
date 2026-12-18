import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {ETicketList} from "@/components/admin/e-tickets";
import "../../../admin.css";
export const metadata:Metadata={title:"E-tickets | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><ETicketList/></AdminDashboard>}
