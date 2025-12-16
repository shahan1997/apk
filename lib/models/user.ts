import type { ObjectId } from "mongodb"

export interface User {
  _id?: ObjectId
  email: string
  password: string // hashed
  name: string
  company?: string
  role?: string
  createdAt: Date
  updatedAt: Date
}

export interface UserSession {
  userId: string
  email: string
  name: string
}
