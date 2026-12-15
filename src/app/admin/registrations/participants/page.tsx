import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {ParticipantList} from "@/components/admin/participant-management";
import "../../admin.css";
export const metadata:Metadata={title:"Participants | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><ParticipantList/></AdminDashboard>}
