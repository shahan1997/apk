"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Eye, UserCheck, XCircle, FileText } from "lucide-react"

interface Application {
  status: string
}

interface StatsCardsProps {
  applications: Application[]
}

export function StatsCards({ applications }: StatsCardsProps) {
  const totalApplications = applications.length
  const newApplications = applications.filter((app) => app.status === "new").length
  const reviewing = applications.filter((app) => app.status === "reviewing").length
  const interviews = applications.filter((app) => app.status === "interview").length
  const rejected = applications.filter((app) => app.status === "rejected").length

  const stats = [
    {
      title: "Total Applications",
      value: totalApplications,
      icon: FileText,
      description: "All time",
    },
    {
      title: "New",
      value: newApplications,
      icon: Users,
      description: "Awaiting review",
    },
    {
      title: "In Review",
      value: reviewing,
      icon: Eye,
      description: "Being evaluated",
    },
    {
      title: "Interviews",
      value: interviews,
      icon: UserCheck,
      description: "Scheduled or completed",
    },
    {
      title: "Rejected",
      value: rejected,
      icon: XCircle,
      description: "Not moving forward",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
