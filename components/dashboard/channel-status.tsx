"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  MessageSquare,
  Send,
  Hash,
  Bot,
  Smartphone,
  Globe,
  Mail,
} from "lucide-react"

const channels = [
  {
    name: "WhatsApp",
    icon: Smartphone,
    status: "connected",
    messages: 124,
  },
  {
    name: "Telegram",
    icon: Send,
    status: "connected",
    messages: 89,
  },
  {
    name: "Discord",
    icon: Hash,
    status: "connected",
    messages: 56,
  },
  {
    name: "Slack",
    icon: MessageSquare,
    status: "disconnected",
    messages: 0,
  },
  {
    name: "iMessage",
    icon: Bot,
    status: "connected",
    messages: 34,
  },
  {
    name: "WebChat",
    icon: Globe,
    status: "connected",
    messages: 12,
  },
  {
    name: "Google Chat",
    icon: Mail,
    status: "disconnected",
    messages: 0,
  },
]

export function ChannelStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Channel Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {channels.map((channel) => (
            <div
              key={channel.name}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    channel.status === "connected"
                      ? "bg-success/10 text-success"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <channel.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">{channel.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {channel.messages} messages today
                  </p>
                </div>
              </div>
              <Badge
                variant={channel.status === "connected" ? "default" : "secondary"}
                className={cn(
                  channel.status === "connected" && "bg-success text-success-foreground"
                )}
              >
                {channel.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
