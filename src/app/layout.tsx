import type { Metadata } from "next";
import "./globals.css";
import { PortalProvider } from "@/context/PortalContext";
import { SkipToContent } from "@/components/SkipToContent";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DemoLoginModal } from "@/components/DemoLoginModal";
import { getSiteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Sarkaar Saathi | An AI-Powered Citizen Services Guidance Platform",
  description:
    "Sarkaar Saathi is an independent citizen-guidance platform (not a government website) for discovering Indian government documents, application procedures, smart checklists, and nearby service centres.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "Sarkaar Saathi",
    title: "Sarkaar Saathi | An AI-Powered Citizen Services Guidance Platform",
    description:
      "Independent citizen-guidance platform (not an official government portal) helping citizens understand document requirements, checklists, and official portals.",
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Sarkaar Saathi | Citizen Services Guidance Platform",
    description:
      "Independent citizen-guidance platform for Indian document requirements, smart checklists, and official portal links.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0B1F3A]">
        <PortalProvider>
          <SkipToContent />
          <DisclaimerBanner />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <DemoLoginModal />
        </PortalProvider>
      </body>
    </html>
  );
}
