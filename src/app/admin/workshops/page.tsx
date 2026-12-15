import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {WorkshopList} from "@/components/admin/workshop-list";
import "../admin.css";
export const metadata:Metadata={title:"Workshop & Events | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><WorkshopList/></AdminDashboard>}
