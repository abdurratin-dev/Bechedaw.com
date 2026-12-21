"use client";

import type { ChatMessage } from "./chatbot.types";
import { User, Bot, Clock } from "lucide-react";

interface ChatMessageProps {
  message: ChatMessage;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${isUser ? "flex-row-reverse" : "flex-row"} gap-3 mb-4`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
          <Bot size={16} />
        </div>
      )}

      {/* Message bubble */}
      <div className="flex gap-3">
        <div
          className={`max-w-[80%] rounded-2xl p-3 ${
            isUser
              ? "bg-[#1A7A6D] text-white ml-auto"
              : "bg-white border border-gray-200 text-gray-900"
          }`}
        >
          <div
            className={`flex items-center gap-1 text-xs ${isUser ? "text-gray-300" : "text-gray-500"} mb-1"`}
          >
            {isUser ? "You" : "Assistant"}
            <Clock size={10} />
            <span className="text-[10px]">
              {new Date(message.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
        {/* Avatar */}
        {isUser && (
          <div className="w-8 h-8 rounded-full bg-[#1A7A6D] flex items-center justify-center text-white flex-shrink-0">
            <User size={16} />
          </div>
        )}
      </div>
    </div>
  );
}
