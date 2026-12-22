import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import { Toast } from "@heroui/react";
import { PublicLanguageProvider } from "@/components/public-language";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-bangla",
  subsets: ["bengali"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KrishiHaat | Farm-to-Home Harvest Pre-Order",
  description:
    "Pre-order fresh harvests straight from verified farmer groups in Bangladesh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansBengali.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Toast.Provider placement="top end" />
        <PublicLanguageProvider>{children}</PublicLanguageProvider>
      </body>
    </html>
  );
}
