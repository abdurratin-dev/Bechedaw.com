"use client";

import { useState, useEffect, useRef } from "react";
import type { ChatMessage } from "@/components/chatbot/chatbot.types";
import { ChatbotHeader } from "./ChatbotHeader";
import { ChatMessage as ChatMessageComponent } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { Bot } from "lucide-react";
import { createUserData } from "@/lib/actions/api/user/api";

interface ChatbotWindowProps {
  role: "user" | "seller" | "admin";
  title: string;
  welcomeMessage: string;
  suggestions: string[];
  assistantName: string;
  avatarColor: string;
}

export function ChatbotWindow({
  role,
  title,
  welcomeMessage,
  suggestions,
  assistantName,
  avatarColor,
}: ChatbotWindowProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "1",
          role: "assistant",
          content: welcomeMessage,
          timestamp: new Date().toISOString(),
        },
      ]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isSending]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isSending) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsSending(true);
    setError(null);

    try {
      const response: any = await createUserData("/chat", {
        message: text,
      });

      const botResponse: ChatMessage = {
        id: Date.now().toString() + 1,
        role: "assistant",
        content:
          response.data ||
          "I'm sorry, I couldn't process your request. Please try again.",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content:
            err.message ||
            "Failed to get response from assistant. Please try again.",
          timestamp: new Date().toISOString(),
        },
      ]);
      setError(err.message || "Failed to send message");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="relative h-full bg-card border border-input rounded-2xl flex flex-col transform transition-all duration-300">
      <ChatbotHeader
        title={title}
        assistantName={assistantName}
        avatarColor={avatarColor}
      />
      <div
        className="overflow-y-auto p-4 h-full w-full mb-19 
             scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent 
             hover:scrollbar-thumb-gray-400 transition-all"
      >
        {messages.map((msg) => (
          <ChatMessageComponent key={msg.id} message={msg} avatarColor={avatarColor}/>
        ))}

        {isSending && (
          <div className="flex items-center gap-2 p-2">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center animate-pulse">
              <Bot size={16} className="text-muted-foreground" />
            </div>
            <span className="text-sm text-muted-foreground">
              Assistant is typing...
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
      <ChatInput
        value={inputValue}
        onChange={setInputValue}
        onSubmit={handleSendMessage}
        disabled={isSending}
        isSending={isSending}
      />
    </div>
  );
}
