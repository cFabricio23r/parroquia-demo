import type { Metadata } from "next";
import { PageContent } from "@/lib/page-content";

export const metadata: Metadata = { title: "Horarios y sacramentos" };

export default function Page() {
  return <PageContent slug="horarios" />;
}
