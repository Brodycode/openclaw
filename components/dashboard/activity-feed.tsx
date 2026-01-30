"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { formatDistanceToNow } from "date-fns"

const activities = [
  {
    id: 1,
    type: "message",
    title: "New message from WhatsApp",
    description: "User asked about weather in San Francisco",
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
  },
  {
    id: 2,
    type: "session",
    title: "Session started",
    description: "New session created for Telegram user",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: 3,
    type: "tool",
    title: "Browser tool executed",
    description: "Searched web for latest news",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: 4,
    type: "config",
    title: "Configuration updated",
    description: "Model changed to claude-opus-4-5",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
  },
  {
    id: 5,
    type: "channel",
    title: "Channel connected",
    description: "Discord channel successfully paired",
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
  },
]

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={activity.id} className="flex gap-3">
              <div className="relative">
                <div
                  className={cn(
                    "h-2 w-2 rounded-full mt-2",
                    activity.type === "message" && "bg-primary",
                    activity.type === "session" && "bg-success",
                    activity.type === "tool" && "bg-warning",
                    activity.type === "config" && "bg-muted-foreground",
                    activity.type === "channel" && "bg-success"
                  )}
                />
                {index < activities.length - 1 && (
                  <div className="absolute left-1/2 top-4 h-full w-px -translate-x-1/2 bg-border" />
                )}
              </div>
              <div className="flex-1 pb-4">
                <p className="text-sm font-medium">{activity.title}</p>
                <p className="text-xs text-muted-foreground">
                  {activity.description}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
