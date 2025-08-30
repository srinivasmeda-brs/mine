
export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  isBot?: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string; // 'user' or 'bot-id'
  text: string;
  timestamp: number; // Use number for easier sorting and Date conversion
  contentType?: 'text' | 'image' | 'emoji';
  contentUrl?: string; // URL for image
  quickReplies?: string[];
}

export interface ChatConversation {
  id:string;
  participants: UserProfile[]; // Includes the user and the bot
  messages: Message[];
  lastMessage?: Message; // For display in chat list
  unreadCount?: number;
  name: string; // Could be bot name or group chat name
  avatarUrl?: string; // For chat list display
}
