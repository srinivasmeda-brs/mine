"use client";

import type { UserProfile } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";

interface ChatAvatarProps {
  user: UserProfile;
  className?: string;
}

export function ChatAvatar({ user, className }: ChatAvatarProps) {
  return (
    <Avatar className={className}>
      <AvatarImage src={user.avatarUrl} alt={`${user.name}'s avatar`} data-ai-hint={user.isBot ? "bot avatar" : "person avatar"} />
      <AvatarFallback>
        {user.isBot ? (
          <Bot className="h-5 w-5" />
        ) : user.name ? (
          user.name.substring(0, 2).toUpperCase()
        ) : (
          <User className="h-5 w-5" />
        )}
      </AvatarFallback>
    </Avatar>
  );
}
