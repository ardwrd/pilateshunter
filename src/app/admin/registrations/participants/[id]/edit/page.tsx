import type {Metadata} from "next";
import {AdminDashboard} from "@/components/admin-dashboard";
import {ParticipantProfile} from "@/components/admin/participant-management";
import {participantIds} from "@/components/admin/participant-data";
import "../../../../admin.css";
export const metadata:Metadata={title:"Participant profile | Pilates Hunter",robots:{index:false,follow:false}};
export function generateStaticParams(){return participantIds.map(id=>({id}))}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <AdminDashboard><ParticipantProfile id={id} editing/></AdminDashboard>}
