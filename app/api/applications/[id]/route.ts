import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"
import type { Application } from "@/lib/models/application"

// GET single application by ID
export async function GET(request: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const applicationsCollection = db.collection<Application>("applications")

    const application = await applicationsCollection.findOne({
      _id: new ObjectId(params.id),
      recruiterId: new ObjectId(session.userId),
    })

    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 })
    }

    return NextResponse.json({
      ...application,
      _id: application._id!.toString(),
      recruiterId: application.recruiterId.toString(),
    })
  } catch (error) {
    console.error("[v0] Get application error:", error)
    return NextResponse.json({ error: "Failed to fetch application" }, { status: 500 })
  }
}

// PATCH update application
export async function PATCH(request: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const db = await getDatabase()
    const applicationsCollection = db.collection<Application>("applications")

    // Remove fields that shouldn't be updated directly
    const { _id, recruiterId, createdAt, ...updateData } = body

    const result = await applicationsCollection.updateOne(
      {
        _id: new ObjectId(params.id),
        recruiterId: new ObjectId(session.userId),
      },
      {
        $set: {
          ...updateData,
          updatedAt: new Date(),
        },
      },
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update application error:", error)
    return NextResponse.json({ error: "Failed to update application" }, { status: 500 })
  }
}

// DELETE application
export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const applicationsCollection = db.collection<Application>("applications")

    const result = await applicationsCollection.deleteOne({
      _id: new ObjectId(params.id),
      recruiterId: new ObjectId(session.userId),
    })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete application error:", error)
    return NextResponse.json({ error: "Failed to delete application" }, { status: 500 })
  }
}
