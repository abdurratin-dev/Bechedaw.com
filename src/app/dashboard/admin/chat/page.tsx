"use client";

import { useState } from "react";
import { Chatbot } from "@/components/chatbot";

export default function ChatPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="h-full">
      <Chatbot role="admin" />
    </div>
  );
}
