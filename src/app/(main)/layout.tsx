import type { ReactNode } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { PublicDocumentLanguage } from "@/components/public-language";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicDocumentLanguage />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
