"use client"

import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Shield, AlertTriangle, CheckCircle2, XCircle, RefreshCw } from "lucide-react"
import { format } from "date-fns"

const pairingRequests = [
  {
    id: "1",
    channel: "WhatsApp",
    sender: "+1234567890",
    code: "ABC123",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    status: "pending",
  },
  {
    id: "2",
    channel: "Telegram",
    sender: "@john_doe",
    code: "DEF456",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    status: "approved",
  },
  {
    id: "3",
    channel: "Discord",
    sender: "user#1234",
    code: "GHI789",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    status: "rejected",
  },
]

const securityChecks = [
  {
    name: "DM Policy",
    description: "Using pairing mode for unknown senders",
    status: "pass",
  },
  {
    name: "Sandbox Mode",
    description: "Non-main sessions are sandboxed",
    status: "pass",
  },
  {
    name: "Gateway Bind",
    description: "Bound to loopback interface only",
    status: "pass",
  },
  {
    name: "Tailscale Auth",
    description: "Tailscale identity headers enabled",
    status: "pass",
  },
  {
    name: "Elevated Access",
    description: "Elevated bash is disabled",
    status: "pass",
  },
  {
    name: "Public Funnel",
    description: "Funnel requires password auth",
    status: "warning",
    message: "Password not set for funnel mode",
  },
]

export default function SecurityPage() {
  return (
    <div className="flex flex-col">
      <Header
        title="Security"
        description="Monitor security status and manage access controls"
      />

      <div className="flex-1 space-y-6 p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Shield className="h-4 w-4" />
                Security Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-success" />
                <span className="text-lg font-semibold">Secure</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                All critical checks passing
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {pairingRequests.filter((r) => r.status === "pending").length}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Awaiting approval
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Approved Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7</div>
              <p className="mt-1 text-sm text-muted-foreground">
                In allowlist
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Security Checks</CardTitle>
            <CardDescription>
              Run `openclaw doctor` to check for security misconfigurations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {securityChecks.map((check) => (
                <div
                  key={check.name}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="flex items-center gap-3">
                    {check.status === "pass" ? (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    ) : check.status === "warning" ? (
                      <AlertTriangle className="h-5 w-5 text-warning" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive" />
                    )}
                    <div>
                      <p className="font-medium">{check.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {check.message || check.description}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      check.status === "pass"
                        ? "default"
                        : check.status === "warning"
                        ? "secondary"
                        : "destructive"
                    }
                    className={
                      check.status === "pass"
                        ? "bg-success text-success-foreground"
                        : ""
                    }
                  >
                    {check.status}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="mt-4">
              <RefreshCw className="mr-2 h-4 w-4" />
              Run Doctor
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pairing Requests</CardTitle>
            <CardDescription>
              Manage incoming DM pairing requests from unknown senders
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Channel</TableHead>
                  <TableHead>Sender</TableHead>
                  <TableHead>Pairing Code</TableHead>
                  <TableHead>Requested</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pairingRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <Badge variant="secondary">{request.channel}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {request.sender}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {request.code}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(request.timestamp, "MMM d, HH:mm")}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          request.status === "approved"
                            ? "default"
                            : request.status === "rejected"
                            ? "destructive"
                            : "secondary"
                        }
                        className={
                          request.status === "approved"
                            ? "bg-success text-success-foreground"
                            : ""
                        }
                      >
                        {request.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {request.status === "pending" && (
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="outline">
                            Reject
                          </Button>
                          <Button size="sm">Approve</Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <Label>Lockdown Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Reject all new DM requests automatically
                </p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <Label>Audit Logging</Label>
                <p className="text-sm text-muted-foreground">
                  Log all security events to file
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
