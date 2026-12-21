export type ChatRole = "user" | "seller" | "admin";

export interface ChatMessage {
  id: string;
  role: "user"| "seller" | "admin" | "assistant" | undefined | null;
  content: string;
  timestamp: string;
}

export interface ChatbotProps {
  role: ChatRole;
  title?: string;
  welcomeMessage?: string;
  suggestions?: string[];
  className?: string;
}

/**
 * Role-based configuration for the chatbot assistant.
 */
export interface ChatbotRoleConfig {
  title: string;
  welcomeMessage: string;
  suggestions: string[];
  assistantName: string;
  avatarColor: string;
}

export const CHATBOT_CONFIGS: Record<ChatRole, ChatbotRoleConfig> = {
  user: {
    title: "Shopping Assistant",
    welcomeMessage:
      "Hello! I'm your shopping assistant. How can I help you today?",
    suggestions: [
      "How can I track my order?",
      "How do I cancel an order?",
      "How can I contact a seller?",
      "Help me find a product.",
    ],
    assistantName: "Shopping Assistant",
    avatarColor: "bg-blue-100 text-blue-600",
  },
  seller: {
    title: "Seller Assistant",
    welcomeMessage:
      "Welcome back! I'm here to help you manage your store and sales.",
    suggestions: [
      "How can I manage my products?",
      "How do I handle new orders?",
      "How can I improve my sales?",
      "How can I manage customer inquiries?",
    ],
    assistantName: "Seller Assistant",
    avatarColor: "bg-green-100 text-green-600",
  },
  admin: {
    title: "Admin Assistant",
    welcomeMessage:
      "Hello Admin! I'm here to assist you with platform management.",
    suggestions: [
      "How can I manage users?",
      "Show me platform management options.",
      "How can I handle seller requests?",
      "How can I monitor orders?",
    ],
    assistantName: "Admin Assistant",
    avatarColor: "bg-purple-100 text-purple-600",
  },
};

export const getChatbotConfig = (role: ChatRole): ChatbotRoleConfig => {
  return CHATBOT_CONFIGS[role];
};
