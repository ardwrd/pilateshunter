import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {QRScanner} from "@/components/admin/qr-scanner";
import "../../../admin.css";
export const metadata:Metadata={title:"QR scanner | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><QRScanner/></AdminDashboard>}
