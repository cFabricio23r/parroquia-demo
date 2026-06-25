import type { Metadata } from "next";
import { PageContent } from "@/lib/page-content";

export const metadata: Metadata = { title: "Sectores y ermitas" };

export default function Page() {
  return <PageContent slug="sectores" />;
}
