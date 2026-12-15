import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {FinanceTransactions} from "@/components/admin/finance-management";
import "../../admin.css";
export const metadata:Metadata={title:"Finance | Pilates Hunter",robots:{index:false,follow:false}};
export default function Page(){return <AdminDashboard><FinanceTransactions/></AdminDashboard>}
