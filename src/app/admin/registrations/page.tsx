import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {RegistrationList} from "@/components/admin/registration-management";
import "../admin.css";
export const metadata:Metadata={title:"Registrations | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><RegistrationList/></AdminDashboard>}
