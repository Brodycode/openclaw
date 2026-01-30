"use client"

import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, MoreHorizontal, MessageSquare, Trash2, RefreshCw, ExternalLink } from "lucide-react"
import { format } from "date-fns"

const sessions = [
  {
    id: "main",
    name: "Main Session",
    channel: "WebChat",
    status: "active",
    messages: 45,
    tokens: 18500,
    model: "claude-opus-4-5",
    lastActivity: new Date(),
  },
  {
    id: "wa-john",
    name: "WhatsApp - John",
    channel: "WhatsApp",
    status: "active",
    messages: 23,
    tokens: 9200,
    model: "claude-opus-4-5",
    lastActivity: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: "tg-group",
    name: "Telegram Group",
    channel: "Telegram",
    status: "idle",
    messages: 89,
    tokens: 34000,
    model: "claude-opus-4-5",
    lastActivity: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    id: "discord-dev",
    name: "Discord #dev",
    channel: "Discord",
    status: "active",
    messages: 156,
    tokens: 62000,
    model: "claude-opus-4-5",
    lastActivity: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: "imsg-alice",
    name: "iMessage - Alice",
    channel: "iMessage",
    status: "idle",
    messages: 12,
    tokens: 4800,
    model: "claude-opus-4-5",
    lastActivity: new Date(Date.now() - 1000 * 60 * 120),
  },
]

export default function SessionsPage() {
  return (
    <div className="flex flex-col">
      <Header
        title="Sessions"
        description="Monitor and manage active conversation sessions"
      />

      <div className="flex-1 space-y-6 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {sessions.filter((s) => s.status === "active").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {sessions.reduce((acc, s) => acc + s.messages, 0)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Tokens Used
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(sessions.reduce((acc, s) => acc + s.tokens, 0) / 1000).toFixed(1)}K
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Channels Active
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Set(sessions.map((s) => s.channel)).size}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Sessions</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search sessions..." className="w-64 pl-9" />
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Session</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Messages</TableHead>
                  <TableHead>Tokens</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead>Last Activity</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell className="font-medium">{session.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{session.channel}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={session.status === "active" ? "default" : "secondary"}
                        className={
                          session.status === "active"
                            ? "bg-success text-success-foreground"
                            : ""
                        }
                      >
                        {session.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{session.messages}</TableCell>
                    <TableCell>{(session.tokens / 1000).toFixed(1)}K</TableCell>
                    <TableCell className="font-mono text-xs">
                      {session.model}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(session.lastActivity, "HH:mm")}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            View History
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Open in Chat
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Reset Session
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Session
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
