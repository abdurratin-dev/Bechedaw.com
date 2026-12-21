"use client";

import { ChatbotWindow } from "./ChatbotWindow";
import { getChatbotConfig, ChatbotProps } from "./chatbot.types";

export function Chatbot({
  role = "user",
  title,
  welcomeMessage,
  suggestions,
}: ChatbotProps
) {
  const config = getChatbotConfig(role);

  return (
    <div className={`h-full`}>
        <ChatbotWindow
          role={role}
          title={title || config.title}
          welcomeMessage={welcomeMessage || config.welcomeMessage}
          suggestions={suggestions || config.suggestions}
          assistantName={config.assistantName}
          avatarColor={config.avatarColor}
        />
    
    </div>
  );
}
