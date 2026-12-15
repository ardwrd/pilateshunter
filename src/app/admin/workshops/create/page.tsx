import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {WorkshopEditor} from "@/components/admin/workshop-editor";

import "../../admin.css";
export const metadata:Metadata={title:"Workshop & Events | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><WorkshopEditor id="draft" create/></AdminDashboard>}
