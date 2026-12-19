import type {Metadata} from "next";
import {Suspense} from "react";
import {AdminDashboard} from "@/components/admin-dashboard";
import {StudioPage} from "@/components/admin/studio";
import "../admin.css";
export const metadata:Metadata={title:"Classes & Schedule | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><Suspense fallback={<main className="ad-content" role="status">Loading studio data…</main>}><StudioPage section="classes"/></Suspense></AdminDashboard>}
