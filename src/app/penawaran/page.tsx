import type { Metadata } from "next";
import { ProposalIndex } from "./proposal";

export const metadata: Metadata = {
  title: "Daftar Penawaran | Pilates Hunter",
  description: "Penawaran pengembangan website utama dan microsite event Pilates Hunter.",
  robots: { index: false, follow: false },
};

export default function PenawaranPage() {
  return <ProposalIndex />;
}
