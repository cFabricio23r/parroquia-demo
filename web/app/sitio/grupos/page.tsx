import type { Metadata } from "next";
import { PageContent } from "@/lib/page-content";

export const metadata: Metadata = { title: "Grupos y ministerios" };

export default function Page() {
  return <PageContent slug="grupos" />;
}
