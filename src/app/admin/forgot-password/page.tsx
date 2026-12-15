import type {Metadata} from "next";
import {AdminAuth} from "@/components/admin/admin-auth";
import "../admin.css";
export const metadata:Metadata={title:"Administration | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminAuth mode="forgot-password"/>}
