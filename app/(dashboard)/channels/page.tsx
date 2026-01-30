"use client"

import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import {
  MessageSquare,
  Send,
  Hash,
  Smartphone,
  Globe,
  Mail,
  Settings,
  RefreshCw,
  Plus,
  ExternalLink,
} from "lucide-react"

const channels = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    description: "Connected via Baileys",
    icon: Smartphone,
    status: "connected",
    enabled: true,
    stats: { messages: 124, users: 3 },
    docs: "https://docs.openclaw.ai/channels/whatsapp",
  },
  {
    id: "telegram",
    name: "Telegram",
    description: "Connected via grammY",
    icon: Send,
    status: "connected",
    enabled: true,
    stats: { messages: 89, users: 5 },
    docs: "https://docs.openclaw.ai/channels/telegram",
  },
  {
    id: "discord",
    name: "Discord",
    description: "Connected via discord.js",
    icon: Hash,
    status: "connected",
    enabled: true,
    stats: { messages: 56, users: 12 },
    docs: "https://docs.openclaw.ai/channels/discord",
  },
  {
    id: "slack",
    name: "Slack",
    description: "Connected via Bolt",
    icon: MessageSquare,
    status: "disconnected",
    enabled: false,
    stats: { messages: 0, users: 0 },
    docs: "https://docs.openclaw.ai/channels/slack",
  },
  {
    id: "imessage",
    name: "iMessage",
    description: "Connected via imsg",
    icon: MessageSquare,
    status: "connected",
    enabled: true,
    stats: { messages: 34, users: 2 },
    docs: "https://docs.openclaw.ai/channels/imessage",
  },
  {
    id: "webchat",
    name: "WebChat",
    description: "Built-in web interface",
    icon: Globe,
    status: "connected",
    enabled: true,
    stats: { messages: 12, users: 1 },
    docs: "https://docs.openclaw.ai/web/webchat",
  },
  {
    id: "googlechat",
    name: "Google Chat",
    description: "Connected via Chat API",
    icon: Mail,
    status: "disconnected",
    enabled: false,
    stats: { messages: 0, users: 0 },
    docs: "https://docs.openclaw.ai/channels/googlechat",
  },
  {
    id: "signal",
    name: "Signal",
    description: "Connected via signal-cli",
    icon: MessageSquare,
    status: "not_configured",
    enabled: false,
    stats: { messages: 0, users: 0 },
    docs: "https://docs.openclaw.ai/channels/signal",
  },
]

export default function ChannelsPage() {
  return (
    <div className="flex flex-col">
      <Header
        title="Channels"
        description="Manage your connected messaging channels"
      />

      <div className="flex-1 space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              {channels.filter((c) => c.status === "connected").length} of{" "}
              {channels.length} channels connected
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Channel
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel) => (
            <Card key={channel.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        channel.status === "connected"
                          ? "bg-success/10 text-success"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      <channel.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{channel.name}</CardTitle>
                      <CardDescription className="text-xs">
                        {channel.description}
                      </CardDescription>
                    </div>
                  </div>
                  <Switch
                    checked={channel.enabled}
                    aria-label={`Toggle ${channel.name}`}
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <Badge
                      variant={
                        channel.status === "connected"
                          ? "default"
                          : channel.status === "disconnected"
                          ? "destructive"
                          : "secondary"
                      }
                      className={cn(
                        channel.status === "connected" &&
                          "bg-success text-success-foreground"
                      )}
                    >
                      {channel.status === "not_configured"
                        ? "Not Configured"
                        : channel.status}
                    </Badge>
                  </div>

                  {channel.status === "connected" && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          Messages today
                        </span>
                        <span className="text-sm font-medium">
                          {channel.stats.messages}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          Active users
                        </span>
                        <span className="text-sm font-medium">
                          {channel.stats.users}
                        </span>
                      </div>
                    </>
                  )}

                  <div className="flex items-center gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Settings className="mr-1 h-3 w-3" />
                      Configure
                    </Button>
                    {channel.status === "disconnected" && (
                      <Button variant="outline" size="sm">
                        <RefreshCw className="h-3 w-3" />
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" asChild>
                      <a
                        href={channel.docs}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
