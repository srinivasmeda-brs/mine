"use client";

import { useState, useRef, FormEvent, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Paperclip, Send, Smile, Mic } from "lucide-react";
import { QuickReplyButton } from "./quick-reply-button";
import type { Message } from "@/types";

interface ChatInputProps {
  onSendMessage: (messageText: string, contentType?: Message['contentType'], contentUrl?: string) => void;
  quickReplies?: string[];
  isSending: boolean;
  inputDisabled?: boolean;
}

export function ChatInput({ onSendMessage, quickReplies, isSending, inputDisabled = false }: ChatInputProps) {
  const [inputText, setInputText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputText.trim() && !isSending && !inputDisabled) {
      onSendMessage(inputText.trim());
      setInputText("");
    }
  };

  const handleQuickReplyClick = (text: string) => {
    if (!isSending && !inputDisabled) {
        onSendMessage(text);
    }
  };
  
  // Focus input when quick replies appear or input becomes enabled
  useEffect(() => {
    if ((quickReplies && quickReplies.length > 0) || !inputDisabled) {
      inputRef.current?.focus();
    }
  }, [quickReplies, inputDisabled]);


  return (
    <div className="border-t bg-card p-4 shadow-sm">
      {quickReplies && quickReplies.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {quickReplies.map((reply, index) => (
            <QuickReplyButton key={index} text={reply} onClick={handleQuickReplyClick} />
          ))}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <Button variant="ghost" size="icon" type="button" aria-label="Emoji (not implemented)" disabled={inputDisabled}>
          <Smile className="h-5 w-5" />
        </Button>
        <Input
          ref={inputRef}
          type="text"
          placeholder="Type a message..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="flex-1 rounded-full px-4 py-2 focus-visible:ring-1"
          disabled={isSending || inputDisabled}
          aria-label="Message input"
        />
        <Button variant="ghost" size="icon" type="button" aria-label="Attach file (not implemented)" disabled={inputDisabled}>
          <Paperclip className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" type="button" aria-label="Voice input (not implemented)" disabled={inputDisabled}>
          <Mic className="h-5 w-5" />
        </Button>
        <Button 
            type="submit" 
            size="icon" 
            className="bg-accent text-accent-foreground rounded-full hover:bg-accent/90"
            disabled={!inputText.trim() || isSending || inputDisabled}
            aria-label="Send message"
        >
          <Send className="h-5 w-5" />
        </Button>
      </form>
    </div>
  );
}
