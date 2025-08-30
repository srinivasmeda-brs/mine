import { ChatLayout } from "@/components/chat/chat-layout";

export default function HomePage() {
  return (
    <>
      {/* Visually hidden skip link for accessibility */}
      <a href="#chat-input" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:p-2 focus:bg-background focus:text-foreground focus:border focus:rounded">
        Skip to chat input
      </a>
      <ChatLayout />
    </>
  );
}
