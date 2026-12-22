"use client";

import { useState } from "react";
import { Chatbot } from "@/components/chatbot";

export default function ChatPage() {


  return (
    <div className="h-full">
      <Chatbot role="seller" />
    </div>
  );
}
