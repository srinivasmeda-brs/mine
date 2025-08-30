"use client";

import { Button } from "@/components/ui/button";

interface QuickReplyButtonProps {
  text: string;
  onClick: (text: string) => void;
}

export function QuickReplyButton({ text, onClick }: QuickReplyButtonProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="h-auto rounded-full border-accent bg-accent/10 px-3 py-1.5 text-sm text-accent-foreground hover:bg-accent/20"
      onClick={() => onClick(text)}
    >
      {text}
    </Button>
  );
}
