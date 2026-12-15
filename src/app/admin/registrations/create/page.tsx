import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {RegistrationEditor} from "@/components/admin/registration-editor";
import "../../admin.css";
export const metadata:Metadata={title:"Add registration | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><RegistrationEditor/></AdminDashboard>}
