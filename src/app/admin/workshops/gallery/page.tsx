import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {GalleryList} from "@/components/admin/gallery";
import "../../admin.css";
export const metadata:Metadata={title:"Event galleries | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><GalleryList/></AdminDashboard>}
