import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"
import type { Application } from "@/lib/models/application"

// GET all applications for logged-in recruiter
export async function GET() {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const applicationsCollection = db.collection<Application>("applications")

    const applications = await applicationsCollection
      .find({ recruiterId: new ObjectId(session.userId) })
      .sort({ appliedDate: -1 })
      .toArray()

    // Convert ObjectId to string for JSON serialization
    const serializedApplications = applications.map((app) => ({
      ...app,
      _id: app._id!.toString(),
      recruiterId: app.recruiterId.toString(),
    }))

    return NextResponse.json(serializedApplications)
  } catch (error) {
    console.error("[v0] Get applications error:", error)
    return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 })
  }
}

// POST create new application
export async function POST(request: Request) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { candidateName, email, phone, position, experienceLevel, status, resumeUrl, coverLetter, skills, notes } =
      body

    // Validate required fields
    if (!candidateName || !email || !position || !experienceLevel) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()
    const applicationsCollection = db.collection<Application>("applications")

    const newApplication: Application = {
      recruiterId: new ObjectId(session.userId),
      candidateName,
      email,
      phone,
      position,
      experienceLevel,
      status: status || "new",
      resumeUrl,
      coverLetter,
      skills: skills || [],
      appliedDate: new Date(),
      notes,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await applicationsCollection.insertOne(newApplication)

    return NextResponse.json({
      success: true,
      id: result.insertedId.toString(),
    })
  } catch (error) {
    console.error("[v0] Create application error:", error)
    return NextResponse.json({ error: "Failed to create application" }, { status: 500 })
  }
}
