"use client";

import type { Message, UserProfile, ChatConversation as ChatConversationType } from "@/types";
import { ChatMessage } from "./chat-message";
import { TypingIndicator } from "./typing-indicator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChatScroll } from "@/hooks/use-chat-scroll";
import { useMemo } from "react";

interface ChatConversationProps {
  conversation: ChatConversationType | null;
  currentUser: UserProfile;
  botUser: UserProfile;
  isTyping: boolean;
}

export function ChatConversation({ conversation, currentUser, botUser, isTyping }: ChatConversationProps) {
  const scrollRef = useChatScroll(conversation?.messages);

  const messagesWithSequenceInfo = useMemo(() => {
    if (!conversation?.messages) return [];
    return conversation.messages.map((msg, index, arr) => {
      const prevMsg = arr[index - 1];
      const nextMsg = arr[index + 1];
      return {
        ...msg,
        isFirstInSequence: !prevMsg || prevMsg.senderId !== msg.senderId,
        isLastInSequence: !nextMsg || nextMsg.senderId !== msg.senderId,
      };
    });
  }, [conversation?.messages]);

  if (!conversation) {
    return (
      <div className="flex h-full flex-1 flex-col items-center justify-center">
        <p className="text-muted-foreground">Select a chat to start messaging.</p>
      </div>
    );
  }
  
  return (
    <div className="flex h-full flex-1 flex-col overflow-hidden">
       <div className="p-4 border-b bg-card">
          <h2 className="text-lg font-semibold">{conversation.name}</h2>
          <p className="text-sm text-muted-foreground">
            {conversation.participants.find(p => p.id !== currentUser.id)?.name || 'Chatting with Ms'}
          </p>
        </div>
      <ScrollArea
        className="flex-1"
        ref={scrollRef}
        aria-live="polite"
        aria-label="Chatbot conversation with Ms"
        tabIndex={0}
      >
        <div className="p-4 space-y-1"> {/* Reduced space-y for tighter sequence packing */}
          {messagesWithSequenceInfo.map((message) => {
            const senderProfile = message.senderId === currentUser.id ? currentUser : botUser;
            return (
              <ChatMessage
                key={message.id}
                message={message}
                senderProfile={senderProfile}
                isUser={message.senderId === currentUser.id}
                isFirstInSequence={message.isFirstInSequence}
                isLastInSequence={message.isLastInSequence}
              />
            );
          })}
          {isTyping && <TypingIndicator />}
        </div>
      </ScrollArea>
    </div>
  );
}
