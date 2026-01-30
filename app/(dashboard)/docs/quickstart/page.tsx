import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export default function QuickStartPage() {
  return (
    <div className="flex flex-col">
      <Header
        title="Quick Start"
        description="Get OpenClaw running in 5 minutes"
      />

      <div className="flex-1 space-y-8 p-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/docs" className="hover:text-foreground">
              Docs
            </Link>
            <span>/</span>
            <span>Quick Start</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight">
            Quick Start Guide
          </h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            This guide will walk you through installing OpenClaw, running the
            onboarding wizard, and sending your first message. The entire
            process takes about 5 minutes.
          </p>
        </div>

        <div className="max-w-3xl space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="h-8 w-8 rounded-full p-0 flex items-center justify-center">
                  1
                </Badge>
                <CardTitle>Prerequisites</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Before you begin, make sure you have:
              </p>
              <ul className="space-y-2">
                {[
                  "Node.js 22 or higher installed",
                  "npm, pnpm, or bun package manager",
                  "An Anthropic or OpenAI subscription for AI models",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="h-8 w-8 rounded-full p-0 flex items-center justify-center">
                  2
                </Badge>
                <CardTitle>Install OpenClaw</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Install OpenClaw globally using your preferred package manager:
              </p>
              <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
                <code className="font-mono">{`# Using npm
npm install -g openclaw@latest

# Or using pnpm
pnpm add -g openclaw@latest

# Or using bun
bun add -g openclaw@latest`}</code>
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="h-8 w-8 rounded-full p-0 flex items-center justify-center">
                  3
                </Badge>
                <CardTitle>Run the Onboarding Wizard</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                The onboarding wizard walks you through gateway setup, workspace
                configuration, channel connections, and skills installation:
              </p>
              <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
                <code className="font-mono">openclaw onboard --install-daemon</code>
              </pre>
              <p className="text-sm text-muted-foreground">
                The <code className="rounded bg-muted px-1">--install-daemon</code> flag
                sets up a system service so the Gateway stays running.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="h-8 w-8 rounded-full p-0 flex items-center justify-center">
                  4
                </Badge>
                <CardTitle>Start the Gateway</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Start the Gateway control plane:
              </p>
              <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
                <code className="font-mono">openclaw gateway --port 18789 --verbose</code>
              </pre>
              <p className="text-sm text-muted-foreground">
                The Gateway will start listening on{" "}
                <code className="rounded bg-muted px-1">ws://127.0.0.1:18789</code>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="h-8 w-8 rounded-full p-0 flex items-center justify-center">
                  5
                </Badge>
                <CardTitle>Send Your First Message</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Test the assistant with a simple message:
              </p>
              <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
                <code className="font-mono">{`openclaw agent --message "Hello, what can you do?" --thinking high`}</code>
              </pre>
              <p className="text-sm text-muted-foreground">
                You should receive a response from your AI assistant powered by
                Claude Opus 4.5 (or your configured model).
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {[
                  { title: "Connect WhatsApp", href: "/docs/channels/whatsapp" },
                  { title: "Connect Telegram", href: "/docs/channels/telegram" },
                  { title: "Connect Discord", href: "/docs/channels/discord" },
                  { title: "Configure Security", href: "/docs/security" },
                  { title: "Install Skills", href: "/docs/tools/skills" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between rounded-lg border border-border p-3 hover:bg-accent transition-colors"
                  >
                    <span className="text-sm font-medium">{link.title}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
