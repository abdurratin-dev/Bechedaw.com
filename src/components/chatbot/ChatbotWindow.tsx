"use client";

import { useState, useEffect, useRef } from "react";
import type { ChatMessage } from "@/components/chatbot/chatbot.types";
import { ChatbotHeader } from "./ChatbotHeader";
import { ChatMessage as ChatMessageComponent } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { Bot } from "lucide-react";
import { authClient } from "@/lib/auth-client";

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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {data : session } = authClient.useSession()
  const user = session?.user
  // Initialize with welcome message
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

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const handleSendMessage = (text: string) => {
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

    // Simulate AI response after a delay
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: Date.now().toString() + 1,
        role: "assistant",
        content: generateBotResponse(text),
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsSending(false);
    }, 1500);
  };

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (role === "user") {
      if (lowerMessage.includes("track") || lowerMessage.includes("order")) {
        return "You can track your orders in the 'My Orders' section of your dashboard. Simply click on any order to see its current status and tracking details.";
      }
      if (lowerMessage.includes("cancel")) {
        return "To cancel an order, go to your order details page and look for the cancel option. Note that orders can only be cancelled if they haven't been shipped yet.";
      }
      if (lowerMessage.includes("seller") || lowerMessage.includes("contact")) {
        return "You can contact sellers directly from the listing page or through your order details page. Look for the 'Contact Seller' button.";
      }
      if (lowerMessage.includes("find") || lowerMessage.includes("search")) {
        return "Use the search bar at the top of the page to find products. You can also browse categories to discover new items.";
      }
      return "I'm here to help! You can ask me about orders, listings, or any other questions about Bechedaw.com.";
    }

    if (role === "seller") {
      if (lowerMessage.includes("manage") || lowerMessage.includes("product")) {
        return "You can manage your listings in the 'My Listings' section. From there, you can create, edit, or delete your product listings.";
      }
      if (lowerMessage.includes("order") || lowerMessage.includes("ship")) {
        return "Check your 'My Sales' page to see orders placed for your listings. You can mark orders as shipped once they're ready to send.";
      }
      if (lowerMessage.includes("sales") || lowerMessage.includes("improve")) {
        return "To improve your sales, try adding clear photos, detailed descriptions, and competitive pricing. Featured listings also get more visibility.";
      }
      if (lowerMessage.includes("customer") || lowerMessage.includes("inquiry")) {
        return "Buyers can contact you through your listings. Check your messages regularly to respond to inquiries promptly.";
      }
      return "I'm here to help with your seller account. Ask me about listings, orders, or sales performance.";
    }

    if (role === "admin") {
      if (lowerMessage.includes("user") || lowerMessage.includes("users")) {
        return "You can manage users in the Admin Dashboard under the 'Users' section. View, suspend, or reinstate seller accounts as needed.";
      }
      if (lowerMessage.includes("seller")) {
        return "Review seller applications in the 'Sellers' section. You can approve or reject applications based on your review criteria.";
      }
      if (lowerMessage.includes("order")) {
        return "Monitor all platform transactions in the 'Transactions' section to track payment activity and revenue.";
      }
      if (lowerMessage.includes("review") || lowerMessage.includes("reviews")) {
        return "Moderate reviews in the 'Reviews' section. You can remove reviews that violate platform guidelines.";
      }
      return "I'm here to help with platform administration. Ask me about users, sellers, orders, or platform management.";
    }

    return "I'm here to help. Please ask your question.";
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <ChatbotHeader
        title={title}
        assistantName={assistantName}
        avatarColor={avatarColor}
      />
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg) => (
          <ChatMessageComponent key={msg.id} message={msg} />
        ))}
        {isSending && (
          <div className="flex items-center gap-2 p-2">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center animate-pulse">
              <Bot size={16} className="text-gray-600 animate-pulse" />
            </div>
            <span className="text-sm text-gray-600">Assistant is typing...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      {/* Input */}
      <ChatInput
        value={inputValue}
        onChange={setInputValue}
        onSubmit={handleSendMessage}
        disabled={isSending}
      />
    </div>
  );
}
