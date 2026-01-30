"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Save, RefreshCw, Copy } from "lucide-react"

export default function SettingsPage() {
  const [gatewayPort, setGatewayPort] = useState("18789")
  const [gatewayBind, setGatewayBind] = useState("loopback")
  const [verbose, setVerbose] = useState(false)
  const [autoStart, setAutoStart] = useState(true)

  return (
    <div className="flex flex-col">
      <Header title="Settings" description="Configure your OpenClaw gateway and assistant" />

      <div className="flex-1 space-y-6 p-6">
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="agent">Agent</TabsTrigger>
            <TabsTrigger value="models">Models</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gateway Configuration</CardTitle>
                <CardDescription>
                  Configure your OpenClaw gateway server settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="port">Port</Label>
                    <Input
                      id="port"
                      value={gatewayPort}
                      onChange={(e) => setGatewayPort(e.target.value)}
                      placeholder="18789"
                    />
                    <p className="text-xs text-muted-foreground">
                      The port the gateway listens on
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bind">Bind Address</Label>
                    <Select value={gatewayBind} onValueChange={setGatewayBind}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select bind address" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="loopback">Loopback (127.0.0.1)</SelectItem>
                        <SelectItem value="all">All interfaces (0.0.0.0)</SelectItem>
                        <SelectItem value="tailscale">Tailscale only</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Network interface to bind to
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div>
                    <Label>Verbose Logging</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable detailed logging for debugging
                    </p>
                  </div>
                  <Switch checked={verbose} onCheckedChange={setVerbose} />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div>
                    <Label>Auto-start Daemon</Label>
                    <p className="text-sm text-muted-foreground">
                      Start gateway automatically on system boot
                    </p>
                  </div>
                  <Switch checked={autoStart} onCheckedChange={setAutoStart} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Workspace</CardTitle>
                <CardDescription>
                  Configure your agent workspace and skills directory
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Workspace Path</Label>
                  <div className="flex gap-2">
                    <Input
                      value="~/.openclaw/workspace"
                      readOnly
                      className="font-mono text-sm"
                    />
                    <Button variant="outline" size="icon">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Skills Directory</Label>
                  <div className="flex gap-2">
                    <Input
                      value="~/.openclaw/workspace/skills"
                      readOnly
                      className="font-mono text-sm"
                    />
                    <Button variant="outline" size="icon">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Config File</Label>
                  <div className="flex gap-2">
                    <Input
                      value="~/.openclaw/openclaw.json"
                      readOnly
                      className="font-mono text-sm"
                    />
                    <Button variant="outline" size="icon">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="agent" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Agent Settings</CardTitle>
                <CardDescription>
                  Configure your AI assistant behavior and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Default Model</Label>
                  <Select defaultValue="claude-opus-4-5">
                    <SelectTrigger>
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="claude-opus-4-5">Claude Opus 4.5</SelectItem>
                      <SelectItem value="claude-sonnet-4">Claude Sonnet 4</SelectItem>
                      <SelectItem value="gpt-5-mini">GPT-5 Mini</SelectItem>
                      <SelectItem value="gpt-5">GPT-5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Thinking Level</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue placeholder="Select thinking level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="off">Off</SelectItem>
                      <SelectItem value="minimal">Minimal</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="xhigh">Extra High</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Extended thinking for more complex reasoning
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div>
                    <Label>Verbose Responses</Label>
                    <p className="text-sm text-muted-foreground">
                      Include detailed explanations in responses
                    </p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div>
                    <Label>Usage Tracking</Label>
                    <p className="text-sm text-muted-foreground">
                      Show token usage in response footers
                    </p>
                  </div>
                  <Select defaultValue="tokens">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="off">Off</SelectItem>
                      <SelectItem value="tokens">Tokens</SelectItem>
                      <SelectItem value="full">Full</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Prompt Files</CardTitle>
                <CardDescription>
                  Injected prompt files that customize agent behavior
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["AGENTS.md", "SOUL.md", "TOOLS.md"].map((file) => (
                    <div
                      key={file}
                      className="flex items-center justify-between rounded-lg border border-border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm">{file}</span>
                        <Badge variant="secondary">Active</Badge>
                      </div>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="models" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Model Configuration</CardTitle>
                <CardDescription>
                  Configure AI model providers and authentication
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center font-mono text-sm font-bold">
                        A
                      </div>
                      <div>
                        <p className="font-medium">Anthropic</p>
                        <p className="text-sm text-muted-foreground">
                          Claude Pro/Max subscription
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-success text-success-foreground">Connected</Badge>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center font-mono text-sm font-bold">
                        O
                      </div>
                      <div>
                        <p className="font-medium">OpenAI</p>
                        <p className="text-sm text-muted-foreground">
                          ChatGPT/Codex subscription
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">Not configured</Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Model Failover</Label>
                  <p className="text-sm text-muted-foreground">
                    Enable automatic failover to backup models when primary is unavailable
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Switch defaultChecked />
                    <span className="text-sm">Enabled</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>
                  Configure security policies for DM access and tools
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>DM Policy</Label>
                  <Select defaultValue="pairing">
                    <SelectTrigger>
                      <SelectValue placeholder="Select DM policy" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pairing">Pairing (Recommended)</SelectItem>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Pairing: Unknown senders receive a pairing code before access
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Sandbox Mode</Label>
                  <Select defaultValue="non-main">
                    <SelectTrigger>
                      <SelectValue placeholder="Select sandbox mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="off">Off</SelectItem>
                      <SelectItem value="non-main">Non-main sessions</SelectItem>
                      <SelectItem value="all">All sessions</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Isolate tool execution for group and channel sessions
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div>
                    <Label>Elevated Bash Access</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow host-level command execution (requires allowlist)
                    </p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Gateway Authentication</CardTitle>
                <CardDescription>
                  Configure authentication for remote access
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Auth Mode</Label>
                  <Select defaultValue="tailscale">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None (local only)</SelectItem>
                      <SelectItem value="password">Password</SelectItem>
                      <SelectItem value="tailscale">Tailscale Identity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Tailscale Mode</Label>
                  <Select defaultValue="serve">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="off">Off</SelectItem>
                      <SelectItem value="serve">Serve (tailnet only)</SelectItem>
                      <SelectItem value="funnel">Funnel (public)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex items-center justify-end gap-4">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset to Defaults
          </Button>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  )
}
