"use client";

import type { ChatConversation, Message, UserProfile } from "@/types";
import { useState, useEffect }
from "react";
import { Sidebar, SidebarContent, SidebarHeader, SidebarInset, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { ChatList } from "./chat-list";
import { ChatConversation as ChatConversationArea } from "./chat-conversation";
import { ChatInput } from "./chat-input";
import { getQuickRepliesAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

// Mock Data
const MOCK_USER: UserProfile = {
  id: "user123",
  name: "You",
  avatarUrl: "https://placehold.co/100x100.png?text=U",
};

const MOCK_BOT_MS: UserProfile = {
  id: "botMs",
  name: "Ms AI",
  avatarUrl: "https://placehold.co/100x100.png?text=Ms",
  isBot: true,
};

const initialConversations: ChatConversation[] = [
  {
    id: "chat1",
    name: "Ms AI - General Support",
    participants: [MOCK_USER, MOCK_BOT_MS],
    messages: [
      { id: "msg1", chatId: "chat1", senderId: MOCK_BOT_MS.id, text: "Hello! I am Ms, your friendly AI assistant. How can I help you today?", timestamp: Date.now() - 100000, quickReplies: ["Account help", "Billing question", "Tech support"] },
      { id: "msg2", chatId: "chat1", senderId: MOCK_USER.id, text: "I need help with my account.", timestamp: Date.now() - 90000 },
      { id: "msg3", chatId: "chat1", senderId: MOCK_BOT_MS.id, text: "Sure, I can help with that. What specific issue are you facing with your account?", timestamp: Date.now() - 80000, quickReplies: ["Password reset", "Update profile", "Login issue"] },
    ],
    lastMessage: { id: "msg3", chatId: "chat1", senderId: MOCK_BOT_MS.id, text: "Sure, I can help with that. What specific issue are you facing with your account?", timestamp: Date.now() - 80000 },
    unreadCount: 1,
    avatarUrl: MOCK_BOT_MS.avatarUrl,
  },
  {
    id: "chat2",
    name: "Ms AI - Product Feedback",
    participants: [MOCK_USER, MOCK_BOT_MS],
    messages: [
      { id: "msg4", chatId: "chat2", senderId: MOCK_BOT_MS.id, text: "Hi there! This channel is for product feedback. Do you have any suggestions?", timestamp: Date.now() - 200000, quickReplies: ["New feature idea", "Report a bug", "Usability feedback"] },
    ],
    lastMessage: { id: "msg4", chatId: "chat2", senderId: MOCK_BOT_MS.id, text: "Hi there! This channel is for product feedback. Do you have any suggestions?", timestamp: Date.now() - 200000 },
    avatarUrl: MOCK_BOT_MS.avatarUrl,
  },
];


export function ChatLayout() {
  const [conversations, setConversations] = useState<ChatConversation[]>(initialConversations);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(initialConversations[0]?.id || null);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const { toast } = useToast();
  const { setOpenMobile } = useSidebar(); // To close mobile sidebar after selecting a chat

  const currentConversation = conversations.find(c => c.id === selectedChatId);
  const currentQuickReplies = currentConversation?.messages[currentConversation.messages.length -1]?.quickReplies;


  const handleSelectChat = (chatId: string) => {
    setSelectedChatId(chatId);
    const chat = conversations.find(c => c.id === chatId);
    if (chat && chat.unreadCount) {
      // Mark as read
      setConversations(prev => prev.map(c => c.id === chatId ? {...c, unreadCount: 0} : c));
    }
    // Close sidebar on mobile after selection
    if (useSidebar().isMobile) {
      setOpenMobile(false);
    }
  };

  const formatConversationHistoryForAI = (messages: Message[]): string => {
    return messages.map(msg => {
      const senderName = msg.senderId === MOCK_USER.id ? MOCK_USER.name : MOCK_BOT_MS.name;
      return `${senderName}: ${msg.text}`;
    }).join("\n");
  };

  const handleSendMessage = async (messageText: string, contentType?: Message['contentType'], contentUrl?: string) => {
    if (!selectedChatId || !currentConversation) return;
    setIsSendingMessage(true);

    const newMessage: Message = {
      id: `msg${Date.now()}`,
      chatId: selectedChatId,
      senderId: MOCK_USER.id,
      text: messageText,
      timestamp: Date.now(),
      contentType: contentType || 'text',
      contentUrl: contentUrl,
    };

    // Update UI immediately with user's message
    setConversations(prev =>
      prev.map(c =>
        c.id === selectedChatId
          ? { ...c, messages: [...c.messages, newMessage], lastMessage: newMessage, quickReplies: [] } // Clear previous quick replies
          : c
      )
    );
    
    setIsBotTyping(true);

    // Simulate bot response & AI quick replies
    // 1. Prepare input for AI
    const updatedMessages = [...currentConversation.messages, newMessage];
    const aiInput = {
      conversationHistory: formatConversationHistoryForAI(updatedMessages.slice(-5)), // Take last 5 messages for context
      userMessage: messageText,
    };

    // 2. Call AI for quick replies
    let newQuickReplies: string[] = [];
    try {
      const quickReplyResponse = await getQuickRepliesAction(aiInput);
      newQuickReplies = quickReplyResponse.suggestions;
    } catch (error) {
      console.error("Failed to get quick replies:", error);
      toast({ title: "AI Error", description: "Could not generate quick replies.", variant: "destructive" });
    }
    
    // 3. Simulate bot thinking time and then respond
    setTimeout(() => {
      const botResponseText = `Thanks for your message: "${messageText}". What else can I do for you?`;
      const botMessage: Message = {
        id: `msg${Date.now() + 1}`,
        chatId: selectedChatId,
        senderId: MOCK_BOT_MS.id,
        text: botResponseText,
        timestamp: Date.now(),
        quickReplies: newQuickReplies,
      };

      setConversations(prev =>
        prev.map(c =>
          c.id === selectedChatId
            ? { ...c, messages: [...c.messages, botMessage], lastMessage: botMessage }
            : c
        )
      );
      setIsBotTyping(false);
      setIsSendingMessage(false);
    }, 1500 + Math.random() * 1000); // Simulate network and processing delay
  };
  
  // Effect to set initial chat if none selected
  useEffect(() => {
    if (!selectedChatId && conversations.length > 0) {
      setSelectedChatId(conversations[0].id);
    }
  }, [conversations, selectedChatId]);


  return (
    <div className="flex h-screen max-h-screen overflow-hidden bg-background">
      <Sidebar collapsible="icon" side="left" variant="sidebar" className="max-w-xs md:max-w-sm lg:max-w-md">
        <ChatList
          chats={conversations}
          currentUser={MOCK_USER}
          selectedChatId={selectedChatId}
          onSelectChat={handleSelectChat}
        />
      </Sidebar>
      <SidebarInset className="flex flex-col !m-0 !rounded-none !shadow-none">
        <SidebarHeader className="p-0 md:hidden"> {/* Only show trigger on mobile layouts based on shadcn example */}
           <div className="flex items-center justify-between p-4 border-b">
            <h1 className="text-xl font-semibold">Adaptive Chat</h1>
            <SidebarTrigger />
           </div>
        </SidebarHeader>
        <ChatConversationArea
          conversation={currentConversation || null}
          currentUser={MOCK_USER}
          botUser={MOCK_BOT_MS}
          isTyping={isBotTyping}
        />
        {currentConversation && (
            <ChatInput
              onSendMessage={handleSendMessage}
              quickReplies={currentQuickReplies}
              isSending={isSendingMessage}
              inputDisabled={isBotTyping}
            />
        )}
      </SidebarInset>
    </div>
  );
}
