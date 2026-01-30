"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, MessageSquare, Trash2 } from "lucide-react"
import { format } from "date-fns"

interface Session {
  id: string
  name: string
  channel: string
  lastMessage: string
  timestamp: Date
  messageCount: number
}

interface SessionPanelProps {
  sessions: Session[]
  activeSessionId?: string
  onSelectSession: (id: string) => void
  onNewSession: () => void
  onDeleteSession: (id: string) => void
}

export function SessionPanel({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  onDeleteSession,
}: SessionPanelProps) {
  return (
    <div className="flex h-full w-72 flex-col border-r border-border bg-card">
      <div className="flex items-center justify-between border-b border-border p-4">
        <h2 className="text-sm font-semibold">Sessions</h2>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onNewSession}>
          <Plus className="h-4 w-4" />
          <span className="sr-only">New session</span>
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-1 p-2">
          {sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => onSelectSession(session.id)}
              className={cn(
                "group flex w-full items-start gap-3 rounded-lg p-3 text-left transition-colors",
                activeSessionId === session.id
                  ? "bg-accent"
                  : "hover:bg-accent/50"
              )}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-medium">{session.name}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteSession(session.id)
                    }}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Trash2 className="h-3 w-3 text-muted-foreground hover:text-destructive" />
                  </button>
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {session.lastMessage}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                    {session.channel}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {format(session.timestamp, "MMM d, HH:mm")}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
