"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

interface ChatbotTriggerProps {
  isOpen: boolean;
  unreadCount: number;
  onOpen: () => void;
}

export function ChatbotTrigger({
  isOpen,
  unreadCount,
  onOpen,
}: ChatbotTriggerProps) {
  return (
    <button
      onClick={onOpen}
      className={
        "fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#1A7A6D] text-white flex items-center justify-center shadow-lg hover:bg-[#146B5F] transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#1A7A6D] offset-[0,0]"
      }
      aria-label="Open chatbot"
    >
      <MessageCircle size={20} />
      {unreadCount > 0 && (
        <span className="absolute top-0 right-0 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center border-2 border-white">
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </button>
  );
}
