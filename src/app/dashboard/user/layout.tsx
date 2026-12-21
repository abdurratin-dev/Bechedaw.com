"use client";

import { useState } from "react";
import { UserSidebar } from "@/components/layout/user-sidebar";
import { UserHeader } from "@/components/layout/user-header";
import { Chatbot } from "@/components/chatbot";

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      <UserSidebar/>
      <div className="flex-1 flex flex-col overflow-hidden">
        <UserHeader />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
