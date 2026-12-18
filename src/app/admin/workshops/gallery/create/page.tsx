import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {GalleryEditor} from "@/components/admin/gallery";
import "../../../admin.css";
export const metadata:Metadata={title:"Create album | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><GalleryEditor/></AdminDashboard>}
