import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {GalleryEditor} from "@/components/admin/gallery";
import {albumIds} from "@/components/admin/gallery-data";
import "../../../../admin.css";
export const metadata:Metadata={title:"Edit album | Pilates Hunter",robots:{index:false,follow:false}};
export function generateStaticParams(){return albumIds.map(id=>({id}))}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <AdminDashboard><GalleryEditor id={id}/></AdminDashboard>}
