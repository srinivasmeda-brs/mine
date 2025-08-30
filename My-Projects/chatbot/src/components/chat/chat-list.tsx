"use client";

import type { ChatConversation, UserProfile } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatListItem } from "./chat-list-item";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

interface ChatListProps {
  chats: ChatConversation[];
  currentUser: UserProfile;
  selectedChatId: string | null;
  onSelectChat: (chatId: string) => void;
}

export function ChatList({ chats, currentUser, selectedChatId, onSelectChat }: ChatListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.participants.some(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="p-4 border-b border-sidebar-border">
        <h2 className="text-xl font-semibold">Chats</h2>
        <div className="relative mt-2">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search chats..." 
            className="pl-8 bg-background text-foreground focus-visible:ring-sidebar-ring"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <nav className="p-2 space-y-1" aria-label="Chat list">
          {filteredChats.length > 0 ? (
            filteredChats.map((chat) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                currentUser={currentUser}
                isSelected={selectedChatId === chat.id}
                onSelectChat={onSelectChat}
              />
            ))
          ) : (
            <p className="p-4 text-center text-sm text-muted-foreground">No chats found.</p>
          )}
        </nav>
      </ScrollArea>
      {/* Optional: Footer for new chat button or settings */}
    </div>
  );
}
