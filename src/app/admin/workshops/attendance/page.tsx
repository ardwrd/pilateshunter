import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {AttendanceOverview} from "@/components/admin/attendance";
import "../../admin.css";
export const metadata:Metadata={title:"Attendance overview | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><AttendanceOverview/></AdminDashboard>}
