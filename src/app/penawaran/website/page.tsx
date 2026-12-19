import type { Metadata } from "next";
import { ProposalDetail } from "../proposal";

export const metadata: Metadata = {
  title: "Penawaran Website Utama | Pilates Hunter",
  description: "Penawaran redesign dan pengembangan website utama Pilates Hunter.",
  robots: { index: false, follow: false },
};

export default function WebsiteProposalPage() {
  return <ProposalDetail kind="website" />;
}
