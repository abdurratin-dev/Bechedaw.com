"use client";

import { useState } from "react";
import { SellerSidebar } from "@/components/layout/seller-sidebar";
import { SellerHeader } from "@/components/layout/seller-header";
import { Chatbot } from "@/components/chatbot";

export default function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      <SellerSidebar
        isChatbotOpen={isChatbotOpen}
        setIsChatbotOpen={setIsChatbotOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <SellerHeader />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
