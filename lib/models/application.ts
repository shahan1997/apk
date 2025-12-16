import type { ObjectId } from "mongodb"

export type ApplicationStatus = "new" | "reviewing" | "interview" | "offer" | "rejected"

export interface Application {
  _id?: ObjectId
  recruiterId: ObjectId
  candidateName: string
  email: string
  phone?: string
  position: string
  experienceLevel: "entry" | "mid" | "senior" | "lead"
  status: ApplicationStatus
  resumeUrl?: string
  coverLetter?: string
  skills?: string[]
  appliedDate: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}
