import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {AttendanceReport} from "@/components/admin/attendance-report";
import "../../../admin.css";
export const metadata:Metadata={title:"Attendance reports | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><AttendanceReport/></AdminDashboard>}
