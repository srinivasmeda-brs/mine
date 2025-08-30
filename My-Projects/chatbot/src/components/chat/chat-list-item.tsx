"use client";

import type { ChatConversation, UserProfile } from "@/types";
import { cn } from "@/lib/utils";
import { ChatAvatar } from "./chat-avatar";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNowStrict } from 'date-fns';

interface ChatListItemProps {
  chat: ChatConversation;
  currentUser: UserProfile;
  isSelected: boolean;
  onSelectChat: (chatId: string) => void;
}

export function ChatListItem({ chat, currentUser, isSelected, onSelectChat }: ChatListItemProps) {
  const otherParticipant = chat.participants.find(p => p.id !== currentUser.id) || chat.participants[0];
  const lastMessageText = chat.lastMessage?.text || "No messages yet";
  const lastMessageTimestamp = chat.lastMessage?.timestamp 
    ? formatDistanceToNowStrict(new Date(chat.lastMessage.timestamp), { addSuffix: true })
    : "";

  return (
    <button
      onClick={() => onSelectChat(chat.id)}
      className={cn(
        "flex w-full items-center space-x-3 rounded-lg p-3 text-left transition-colors hover:bg-sidebar-accent",
        isSelected ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
      )}
      aria-current={isSelected ? "page" : undefined}
    >
      <ChatAvatar user={otherParticipant || { id: 'bot', name: chat.name, avatarUrl: chat.avatarUrl || `https://placehold.co/40x40.png?text=${chat.name.substring(0,1)}`, isBot: true }} className="h-10 w-10" />
      <div className="flex-1 overflow-hidden">
        <div className="flex items-center justify-between">
          <h3 className="truncate font-semibold text-sm">{chat.name}</h3>
          {chat.lastMessage && (
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {lastMessageTimestamp}
            </span>
          )}
        </div>
        <p className="truncate text-xs text-muted-foreground">{lastMessageText}</p>
      </div>
      {chat.unreadCount && chat.unreadCount > 0 && (
        <Badge variant="default" className="bg-primary text-primary-foreground h-5 min-w-[1.25rem] justify-center p-1 text-xs">
          {chat.unreadCount > 9 ? '9+' : chat.unreadCount}
        </Badge>
      )}
    </button>
  );
}
