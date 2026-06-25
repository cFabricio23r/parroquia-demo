import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteBehaviors from "@/components/SiteBehaviors";

// Parish website chrome — applies to every /sitio route, not to the hub,
// the presentation, or the mobile demo.
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <SiteBehaviors />
      <Script src="/image-slot.js" strategy="afterInteractive" />
    </>
  );
}
