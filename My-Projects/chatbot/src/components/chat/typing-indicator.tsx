"use client";

import { Bot } from "lucide-react";

export function TypingIndicator() {
  return (
    <div className="flex items-center space-x-2 p-3 animate-in fade-in duration-300">
      <Bot className="h-5 w-5 text-muted-foreground" />
      <span className="text-sm text-muted-foreground">Ms is typing</span>
      <div className="flex space-x-1">
        <div className="typing-dot h-2 w-2 rounded-full bg-muted-foreground"></div>
        <div className="typing-dot h-2 w-2 rounded-full bg-muted-foreground"></div>
        <div className="typing-dot h-2 w-2 rounded-full bg-muted-foreground"></div>
      </div>
    </div>
  );
}
