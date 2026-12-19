import type { Metadata } from "next";
import { ProposalDetail } from "../proposal";

export const metadata: Metadata = {
  title: "Penawaran Workshop & Event Microsite | Pilates Hunter",
  description: "Penawaran pengembangan microsite workshop dan event Pilates Hunter.",
  robots: { index: false, follow: false },
};

export default function MicrositeProposalPage() {
  return <ProposalDetail kind="microsite" />;
}
