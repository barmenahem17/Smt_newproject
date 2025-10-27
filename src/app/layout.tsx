import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "SMT - מערכת פנימית לניהול הסעות",
  description: "מערכת פנימית לניהול הסעות לילדים עם צרכים מיוחדים",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="rtl" lang="he">
      <body className="min-h-screen bg-gray-50">
        <div className="flex h-screen">
          {/* Sidebar - positioned on the right */}
          <Sidebar />
          
          {/* Main content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
