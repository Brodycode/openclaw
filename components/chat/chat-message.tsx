"use client"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bot, User } from "lucide-react"
import { format } from "date-fns"

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  channel?: string
  thinking?: string
}

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user"

  return (
    <div
      className={cn(
        "flex gap-4 px-4 py-4",
        isUser ? "bg-transparent" : "bg-muted/30"
      )}
    >
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarFallback
          className={cn(
            isUser
              ? "bg-secondary text-secondary-foreground"
              : "bg-primary text-primary-foreground"
          )}
        >
          {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">
            {isUser ? "You" : "OpenClaw"}
          </span>
          {message.channel && (
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {message.channel}
            </span>
          )}
          <span className="text-xs text-muted-foreground">
            {format(message.timestamp, "HH:mm")}
          </span>
        </div>

        {message.thinking && (
          <div className="rounded-lg border border-border bg-muted/50 p-3 text-sm text-muted-foreground">
            <p className="mb-1 text-xs font-medium uppercase tracking-wider">
              Thinking
            </p>
            <p className="whitespace-pre-wrap">{message.thinking}</p>
          </div>
        )}

        <div className="prose prose-sm prose-invert max-w-none">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">
            {message.content}
          </p>
        </div>
      </div>
    </div>
  )
}
