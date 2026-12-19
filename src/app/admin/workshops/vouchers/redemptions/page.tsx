import type {Metadata} from "next";
import {Suspense} from "react";
import {AdminDashboard} from "@/components/admin-dashboard";
import {VoucherRedemptions} from "@/components/admin/vouchers";
import "../../../admin.css";
export const metadata:Metadata={title:"Voucher redemptions | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><Suspense fallback={<main className="ad-content" role="status">Loading vouchers…</main>}><VoucherRedemptions/></Suspense></AdminDashboard>}
