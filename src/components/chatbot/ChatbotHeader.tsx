"use client";

import { Bot, X, Minimize2, Maximize2 } from "lucide-react";

interface ChatbotHeaderProps {
  title: string;
  assistantName: string;
  avatarColor: string;
}

export function ChatbotHeader({
  title,
  assistantName,
  avatarColor,
}: ChatbotHeaderProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-[#1A7A6D] text-white rounded-t-2xl">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${avatarColor} flex items-center justify-center`}>
          <Bot size={20} />
        </div>
        <div className="flex flex-col">
          <h3 className="text-sm font-bold text-white">{assistantName}</h3>
          <span className="text-xs flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-xs text-gray-300">Online</span>
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
      </div>
    </div>
  );
}
