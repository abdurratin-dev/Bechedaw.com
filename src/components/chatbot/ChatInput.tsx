"use client";

import { Send } from "lucide-react";
import { Spinner } from "../ui/spinner";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  disabled?: boolean;
  isSending : boolean
}

export function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  isSending
}: ChatInputProps) {
  return (
    <div className="absolute bottom-0 w-full rounded-b-2xl bg-card border-t border-border p-4">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSubmit(value);
            }
          }}
          placeholder="Ask me anything..."
          disabled={disabled}
          className="flex-1 h-10 rounded-full border border-input px-4 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none disabled:bg-muted placeholder:text-muted-foreground/70"
        />
        <button
          onClick={() => onSubmit(value)}
          disabled={disabled || !value.trim()}
          className="w-10 h-10 rounded-full bg-[#117A66] text-white hover:bg-[#0E5B4C] disabled:bg-gray-300 disabled:text-[#117A66] disabled:cursor-not-allowed transition-all flex items-center justify-center"
          title="Send"
        >
          {isSending ? <Spinner className="size-4" /> : 
          <Send size={18} />
          }
        </button>
      </div>
    </div>
  );
}
