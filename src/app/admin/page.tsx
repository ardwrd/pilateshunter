import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import "./admin.css";
export const metadata:Metadata={title:"Administration Preview | Pilates Hunter",description:"Illustrative dashboard preview. No live operational data.",robots:{index:false,follow:false}};
export default function AdminPage(){return <AdminDashboard/>}
