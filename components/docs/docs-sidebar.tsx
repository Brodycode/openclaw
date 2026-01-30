"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const navigation = [
  {
    title: "Getting Started",
    links: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Quick Start", href: "/docs/quickstart" },
      { title: "Onboarding Wizard", href: "/docs/wizard" },
    ],
  },
  {
    title: "Core Concepts",
    links: [
      { title: "Architecture", href: "/docs/architecture" },
      { title: "Gateway", href: "/docs/gateway" },
      { title: "Sessions", href: "/docs/sessions" },
      { title: "Agent", href: "/docs/agent" },
      { title: "Models", href: "/docs/models" },
    ],
  },
  {
    title: "Channels",
    links: [
      { title: "Overview", href: "/docs/channels" },
      { title: "WhatsApp", href: "/docs/channels/whatsapp" },
      { title: "Telegram", href: "/docs/channels/telegram" },
      { title: "Discord", href: "/docs/channels/discord" },
      { title: "Slack", href: "/docs/channels/slack" },
      { title: "iMessage", href: "/docs/channels/imessage" },
      { title: "Signal", href: "/docs/channels/signal" },
      { title: "WebChat", href: "/docs/channels/webchat" },
    ],
  },
  {
    title: "Tools",
    links: [
      { title: "Overview", href: "/docs/tools" },
      { title: "Browser Control", href: "/docs/tools/browser" },
      { title: "Canvas", href: "/docs/tools/canvas" },
      { title: "Skills", href: "/docs/tools/skills" },
    ],
  },
  {
    title: "Platforms",
    links: [
      { title: "macOS App", href: "/docs/platforms/macos" },
      { title: "iOS Node", href: "/docs/platforms/ios" },
      { title: "Android Node", href: "/docs/platforms/android" },
    ],
  },
  {
    title: "Security",
    links: [
      { title: "Overview", href: "/docs/security" },
      { title: "DM Policies", href: "/docs/security/dm-policies" },
      { title: "Sandbox", href: "/docs/security/sandbox" },
    ],
  },
  {
    title: "Reference",
    links: [
      { title: "Configuration", href: "/docs/configuration" },
      { title: "CLI Commands", href: "/docs/cli" },
      { title: "API", href: "/docs/api" },
      { title: "Troubleshooting", href: "/docs/troubleshooting" },
    ],
  },
]

export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-64 top-0 z-30 h-screen w-64 border-r border-border bg-card">
      <div className="flex h-16 items-center border-b border-border px-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search docs..." className="pl-9" />
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-4rem)]">
        <nav className="space-y-6 p-4">
          {navigation.map((section) => (
            <div key={section.title}>
              <h4 className="mb-2 text-sm font-semibold">{section.title}</h4>
              <ul className="space-y-1">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "block rounded-lg px-3 py-1.5 text-sm transition-colors",
                        pathname === link.href
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  )
}
