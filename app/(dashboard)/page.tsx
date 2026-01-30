import { Header } from "@/components/header"
import { StatusCard } from "@/components/dashboard/status-card"
import { ChannelStatus } from "@/components/dashboard/channel-status"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { UsageChart } from "@/components/dashboard/usage-chart"
import {
  Activity,
  MessageSquare,
  Cpu,
  Zap,
  Users,
  Clock,
} from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex flex-col">
      <Header
        title="Dashboard"
        description="Monitor your OpenClaw gateway and assistant activity"
      />

      <div className="flex-1 space-y-6 p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatusCard
            title="Gateway Status"
            value="Online"
            description="Running for 3h 24m"
            icon={Activity}
            status="success"
          />
          <StatusCard
            title="Active Sessions"
            value={12}
            description="from last hour"
            icon={Users}
            trend={{ value: 8, isPositive: true }}
          />
          <StatusCard
            title="Messages Today"
            value="1,284"
            description="across all channels"
            icon={MessageSquare}
            trend={{ value: 12, isPositive: true }}
          />
          <StatusCard
            title="Tokens Used"
            value="156K"
            description="Claude Opus 4.5"
            icon={Cpu}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <UsageChart />
          </div>
          <div>
            <ChannelStatus />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ActivityFeed />
          <div className="grid gap-4">
            <StatusCard
              title="Average Response Time"
              value="1.2s"
              description="Last 100 requests"
              icon={Clock}
              trend={{ value: 5, isPositive: true }}
            />
            <StatusCard
              title="Tools Executed"
              value={47}
              description="Today"
              icon={Zap}
              status="success"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
