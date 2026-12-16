import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {AttendanceList} from "@/components/admin/attendance";
import "../../../admin.css";
export const metadata:Metadata={title:"Participant attendance | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><AttendanceList/></AdminDashboard>}
