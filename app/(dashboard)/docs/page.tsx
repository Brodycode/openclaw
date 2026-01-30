import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  ArrowRight,
  Terminal,
  Radio,
  Shield,
  Zap,
  BookOpen,
  Code,
} from "lucide-react"

const quickLinks = [
  {
    title: "Quick Start",
    description: "Get up and running in 5 minutes",
    href: "/docs/quickstart",
    icon: Zap,
  },
  {
    title: "Onboarding Wizard",
    description: "Step-by-step setup guide",
    href: "/docs/wizard",
    icon: Terminal,
  },
  {
    title: "Channels Setup",
    description: "Connect WhatsApp, Telegram, Discord, and more",
    href: "/docs/channels",
    icon: Radio,
  },
  {
    title: "Security Guide",
    description: "Best practices for secure deployment",
    href: "/docs/security",
    icon: Shield,
  },
]

const codeExample = `# Install OpenClaw globally
npm install -g openclaw@latest

# Run the onboarding wizard
openclaw onboard --install-daemon

# Start the gateway
openclaw gateway --port 18789 --verbose

# Send a test message
openclaw agent --message "Hello, OpenClaw!"`

export default function DocsPage() {
  return (
    <div className="flex flex-col">
      <Header title="Documentation" description="Learn how to use OpenClaw" />

      <div className="flex-1 space-y-8 p-6">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tight">
            Welcome to OpenClaw
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            OpenClaw is a personal AI assistant you run on your own devices. It
            answers you on the channels you already use — WhatsApp, Telegram,
            Slack, Discord, Google Chat, Signal, iMessage, Microsoft Teams, and
            WebChat. The Gateway is the control plane; the product is your
            assistant.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <Button asChild>
              <Link href="/docs/quickstart">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <a
                href="https://github.com/openclaw/openclaw"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code className="mr-2 h-4 w-4" />
                View on GitHub
              </a>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((link) => (
            <Card key={link.href} className="group hover:border-primary/50 transition-colors">
              <Link href={link.href}>
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <link.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base">{link.title}</CardTitle>
                  <CardDescription>{link.description}</CardDescription>
                </CardHeader>
              </Link>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Terminal className="h-5 w-5" />
              Quick Install
            </CardTitle>
            <CardDescription>
              Get started with OpenClaw in a few commands
            </CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
              <code className="font-mono">{codeExample}</code>
            </pre>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Architecture Overview</CardTitle>
              <CardDescription>
                Understand how OpenClaw components work together
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs font-mono">
{`WhatsApp / Telegram / Slack / Discord / Signal / iMessage / WebChat
               │
               ▼
┌───────────────────────────────┐
│            Gateway            │
│       (control plane)         │
│     ws://127.0.0.1:18789      │
└──────────────┬────────────────┘
               │
               ├─ Pi agent (RPC)
               ├─ CLI (openclaw …)
               ├─ WebChat UI
               ├─ macOS app
               └─ iOS / Android nodes`}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
              <CardDescription>
                What makes OpenClaw powerful
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[
                  "Local-first Gateway — single control plane for everything",
                  "Multi-channel inbox — WhatsApp, Telegram, Slack, Discord, and more",
                  "Multi-agent routing — route channels to isolated agents",
                  "Voice Wake + Talk Mode — always-on speech on macOS/iOS/Android",
                  "Live Canvas — agent-driven visual workspace",
                  "First-class tools — browser, canvas, cron, sessions",
                  "Companion apps — macOS menu bar, iOS/Android nodes",
                  "Skills platform — bundled, managed, and workspace skills",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Learn More
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Link
                href="/docs/gateway"
                className="rounded-lg border border-border p-4 hover:bg-accent transition-colors"
              >
                <h4 className="font-medium">Gateway Guide</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Configure and manage the control plane
                </p>
              </Link>
              <Link
                href="/docs/channels"
                className="rounded-lg border border-border p-4 hover:bg-accent transition-colors"
              >
                <h4 className="font-medium">Channel Setup</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Connect messaging platforms
                </p>
              </Link>
              <Link
                href="/docs/tools"
                className="rounded-lg border border-border p-4 hover:bg-accent transition-colors"
              >
                <h4 className="font-medium">Tools & Skills</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Extend agent capabilities
                </p>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
