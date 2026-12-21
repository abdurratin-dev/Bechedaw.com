"use client";

import { useState } from "react";
import { Chatbot } from "@/components/chatbot";

export default function ChatPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      <Chatbot role="seller" isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
    </div>
  );
}
