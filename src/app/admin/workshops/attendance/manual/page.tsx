import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {ManualCheckIn} from "@/components/admin/manual-checkin";
import "../../../admin.css";
export const metadata:Metadata={title:"Manual check-in | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><ManualCheckIn/></AdminDashboard>}
