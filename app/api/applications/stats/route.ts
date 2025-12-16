import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"
import type { Application } from "@/lib/models/application"

export async function GET() {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const applicationsCollection = db.collection<Application>("applications")

    // Get stats for dashboard
    const applications = await applicationsCollection.find({ recruiterId: new ObjectId(session.userId) }).toArray()

    const stats = {
      total: applications.length,
      new: applications.filter((app) => app.status === "new").length,
      reviewing: applications.filter((app) => app.status === "reviewing").length,
      interview: applications.filter((app) => app.status === "interview").length,
      offer: applications.filter((app) => app.status === "offer").length,
      rejected: applications.filter((app) => app.status === "rejected").length,
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("[v0] Get stats error:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
