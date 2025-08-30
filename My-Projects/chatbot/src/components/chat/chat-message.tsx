"use client";

import type { Message, UserProfile } from "@/types";
import { cn } from "@/lib/utils";
import { ChatAvatar } from "./chat-avatar";
import Image from "next/image";
import { format } from 'date-fns';

interface ChatMessageProps {
  message: Message;
  senderProfile: UserProfile;
  isUser: boolean;
  isFirstInSequence: boolean;
  isLastInSequence: boolean;
}

export function ChatMessage({ message, senderProfile, isUser, isFirstInSequence, isLastInSequence }: ChatMessageProps) {
  const messageDate = new Date(message.timestamp);
  const formattedTime = format(messageDate, 'p'); // e.g., 2:41 PM

  const messageAlignment = isUser ? "items-end" : "items-start";
  const bubbleStyles = isUser
    ? "bg-primary text-primary-foreground rounded-tr-none"
    : "bg-card text-card-foreground rounded-tl-none";
  const sequenceMargin = isFirstInSequence ? "mt-2" : "mt-0.5";

  return (
    <div
      className={cn(
        "flex flex-col px-4 py-1 message-enter",
        messageAlignment,
        sequenceMargin
      )}
      role="listitem"
      aria-label={`${senderProfile.name} said at ${formattedTime}`}
    >
      <div className={cn("flex items-end space-x-2", isUser ? "flex-row-reverse space-x-reverse" : "flex-row")}>
        {isLastInSequence && <ChatAvatar user={senderProfile} className="h-8 w-8" />}
        {!isLastInSequence && <div className="w-8 h-8"></div>} {/* Placeholder for avatar alignment */}
        
        <div
          className={cn(
            "max-w-xs rounded-xl p-3 shadow-md md:max-w-md lg:max-w-lg",
            bubbleStyles
          )}
        >
          {message.contentType === 'image' && message.contentUrl ? (
            <Image
              src={message.contentUrl}
              alt="User uploaded image"
              width={200}
              height={200}
              className="rounded-md object-cover"
              data-ai-hint="chat image"
            />
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.text}</p>
          )}
        </div>
      </div>
      {isLastInSequence && (
        <p className={cn("text-xs text-muted-foreground mt-1", isUser ? "text-right mr-10" : "text-left ml-10")}>
          {formattedTime}
        </p>
      )}
    </div>
  );
}
