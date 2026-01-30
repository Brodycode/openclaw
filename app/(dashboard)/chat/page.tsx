"use client"

import { useState, useRef, useEffect } from "react"
import { Header } from "@/components/header"
import { ChatMessage, Message } from "@/components/chat/chat-message"
import { ChatInput } from "@/components/chat/chat-input"
import { SessionPanel } from "@/components/chat/session-panel"
import { ScrollArea } from "@/components/ui/scroll-area"

const initialSessions = [
  {
    id: "1",
    name: "Main Session",
    channel: "WebChat",
    lastMessage: "How can I help you today?",
    timestamp: new Date(),
    messageCount: 5,
  },
  {
    id: "2",
    name: "WhatsApp - John",
    channel: "WhatsApp",
    lastMessage: "Thanks for the information!",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    messageCount: 12,
  },
  {
    id: "3",
    name: "Telegram Group",
    channel: "Telegram",
    lastMessage: "I'll check that for you.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    messageCount: 8,
  },
]

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "Hello! I'm OpenClaw, your personal AI assistant. I'm connected to your Gateway and ready to help. You can send messages here or through any of your connected channels like WhatsApp, Telegram, Discord, or Slack.\n\nHow can I assist you today?",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    channel: "WebChat",
  },
  {
    id: "2",
    role: "user",
    content: "What channels are currently connected?",
    timestamp: new Date(Date.now() - 1000 * 60 * 4),
    channel: "WebChat",
  },
  {
    id: "3",
    role: "assistant",
    content: "Based on your Gateway configuration, you have the following channels connected:\n\n1. **WhatsApp** - Connected via Baileys\n2. **Telegram** - Connected via grammY\n3. **Discord** - Connected via discord.js\n4. **iMessage** - Connected via imsg\n5. **WebChat** - This interface\n\nSlack and Google Chat are configured but currently disconnected. Would you like me to help you troubleshoot the disconnected channels?",
    timestamp: new Date(Date.now() - 1000 * 60 * 3),
    channel: "WebChat",
    thinking: "Checking Gateway WebSocket connection... Found 5 active channels and 2 configured but disconnected channels.",
  },
]

export default function ChatPage() {
  const [sessions, setSessions] = useState(initialSessions)
  const [activeSessionId, setActiveSessionId] = useState("1")
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async (content: string, channel?: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
      channel,
    }
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    // Simulate assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I understand your request. Let me process that for you...\n\nThis is a demo response from the OpenClaw web interface. In production, this would connect to your actual Gateway WebSocket at ws://127.0.0.1:18789 and use the configured AI model (Claude Opus 4.5 by default) to generate responses.",
        timestamp: new Date(),
        channel,
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleNewSession = () => {
    const newSession = {
      id: Date.now().toString(),
      name: `New Session ${sessions.length + 1}`,
      channel: "WebChat",
      lastMessage: "New conversation started",
      timestamp: new Date(),
      messageCount: 0,
    }
    setSessions((prev) => [newSession, ...prev])
    setActiveSessionId(newSession.id)
    setMessages([])
  }

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id))
    if (activeSessionId === id && sessions.length > 1) {
      setActiveSessionId(sessions.find((s) => s.id !== id)?.id || "")
    }
  }

  return (
    <div className="flex h-screen flex-col">
      <Header title="Chat" description="Interact with your AI assistant" />

      <div className="flex flex-1 overflow-hidden">
        <SessionPanel
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelectSession={setActiveSessionId}
          onNewSession={handleNewSession}
          onDeleteSession={handleDeleteSession}
        />

        <div className="flex flex-1 flex-col">
          <ScrollArea className="flex-1" ref={scrollRef}>
            <div className="mx-auto max-w-4xl">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex gap-4 bg-muted/30 px-4 py-4">
                  <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-primary/20" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                    <div className="h-4 w-full animate-pulse rounded bg-muted" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <ChatInput onSend={handleSend} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}
