"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search } from "lucide-react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"

interface Application {
  _id: string
  candidateName: string
  email: string
  position: string
  status: string
  experienceLevel?: string
  phone?: string
  appliedDate: string
}

interface ApplicationsTableProps {
  applications: Application[]
}

const statusColors = {
  new: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
  reviewing: "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20",
  interview: "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20",
  offer: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
  rejected: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
}

export function ApplicationsTable({ applications }: ApplicationsTableProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.position.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || app.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Applications</CardTitle>
            <CardDescription>View and manage all candidate applications</CardDescription>
          </div>
          <Button asChild>
            <Link href="/dashboard/applications/new">
              <Plus className="mr-2 size-4" />
              Add Application
            </Link>
          </Button>
        </div>
        <div className="flex flex-col gap-4 pt-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="reviewing">Reviewing</SelectItem>
              <SelectItem value="interview">Interview</SelectItem>
              <SelectItem value="offer">Offer</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {filteredApplications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="mb-2 text-sm font-medium text-muted-foreground">No applications found</p>
            <p className="mb-4 text-xs text-muted-foreground">
              {applications.length === 0
                ? "Get started by adding your first application"
                : "Try adjusting your search or filters"}
            </p>
            {applications.length === 0 && (
              <Button asChild>
                <Link href="/dashboard/applications/new">Add Application</Link>
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-sm text-muted-foreground">
                  <th className="pb-3 font-medium">Candidate</th>
                  <th className="pb-3 font-medium">Position</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Experience</th>
                  <th className="pb-3 font-medium">Phone</th>
                  <th className="pb-3 font-medium">Applied</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app) => (
                  <tr key={app._id} className="border-b last:border-0">
                    <td className="py-4">
                      <div>
                        <p className="font-medium">{app.candidateName}</p>
                        <p className="text-sm text-muted-foreground">{app.email}</p>
                      </div>
                    </td>
                    <td className="py-4">
                      <p className="text-sm">{app.position}</p>
                    </td>
                    <td className="py-4">
                      <Badge variant="secondary" className={statusColors[app.status as keyof typeof statusColors]}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-4 text-sm text-muted-foreground capitalize">{app.experienceLevel || "—"}</td>
                    <td className="py-4 text-sm text-muted-foreground">{app.phone || "—"}</td>
                    <td className="py-4 text-sm text-muted-foreground">
                      {formatDistanceToNow(new Date(app.appliedDate), { addSuffix: true })}
                    </td>
                    <td className="py-4">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/dashboard/applications/${app._id}`}>View</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
