"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Mail, Phone, Briefcase, Calendar, ExternalLink, Trash2 } from "lucide-react"
import { format } from "date-fns"

interface ApplicationDetailProps {
  application: {
    _id: string
    candidateName: string
    email: string
    phone?: string
    position: string
    resumeUrl?: string
    coverLetter?: string
    status: string
    experienceLevel?: string
    skills?: string[]
    notes?: string
    appliedDate: string
    updatedAt: string
  }
}

const statusColors = {
  new: "bg-blue-500/10 text-blue-500",
  reviewing: "bg-yellow-500/10 text-yellow-500",
  interview: "bg-purple-500/10 text-purple-500",
  offer: "bg-green-500/10 text-green-500",
  rejected: "bg-red-500/10 text-red-500",
}

export function ApplicationDetail({ application: initialApplication }: ApplicationDetailProps) {
  const [application, setApplication] = useState(initialApplication)
  const [status, setStatus] = useState(application.status)
  const [notes, setNotes] = useState(application.notes || "")
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const router = useRouter()

  const handleUpdate = async () => {
    setIsUpdating(true)

    const response = await fetch(`/api/applications/${application._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, notes }),
    })

    if (!response.ok) {
      console.error("[v0] Error updating application")
    } else {
      setApplication({ ...application, status, notes })
      router.refresh()
    }

    setIsUpdating(false)
  }

  const handleDelete = async () => {
    setIsDeleting(true)

    const response = await fetch(`/api/applications/${application._id}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      console.error("[v0] Error deleting application")
      setIsDeleting(false)
    } else {
      router.push("/dashboard")
      router.refresh()
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{application.candidateName}</CardTitle>
              <CardDescription className="mt-1">{application.position}</CardDescription>
            </div>
            <Badge variant="secondary" className={statusColors[application.status as keyof typeof statusColors]}>
              {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Contact Information */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-3">
              <Mail className="size-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <a href={`mailto:${application.email}`} className="text-sm text-muted-foreground hover:underline">
                  {application.email}
                </a>
              </div>
            </div>

            {application.phone && (
              <div className="flex items-center gap-3">
                <Phone className="size-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <a href={`tel:${application.phone}`} className="text-sm text-muted-foreground hover:underline">
                    {application.phone}
                  </a>
                </div>
              </div>
            )}

            {application.experienceLevel && (
              <div className="flex items-center gap-3">
                <Briefcase className="size-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Experience Level</p>
                  <p className="text-sm capitalize text-muted-foreground">{application.experienceLevel}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <Calendar className="size-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Applied</p>
                <p className="text-sm text-muted-foreground">{format(new Date(application.appliedDate), "PPP")}</p>
              </div>
            </div>
          </div>

          {/* Skills */}
          {application.skills && application.skills.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-medium">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {application.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Resume */}
          {application.resumeUrl && (
            <div>
              <h3 className="mb-2 text-sm font-medium">Resume</h3>
              <Button variant="outline" size="sm" asChild>
                <a href={application.resumeUrl} target="_blank" rel="noopener noreferrer">
                  View Resume
                  <ExternalLink className="ml-2 size-4" />
                </a>
              </Button>
            </div>
          )}

          {/* Cover Letter */}
          {application.coverLetter && (
            <div>
              <h3 className="mb-2 text-sm font-medium">Cover Letter</h3>
              <div className="rounded-lg bg-muted p-4">
                <p className="whitespace-pre-wrap text-sm text-muted-foreground">{application.coverLetter}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Update Status & Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Update Application</CardTitle>
          <CardDescription>Change the status and add notes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="reviewing">Reviewing</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="offer">Offer</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Internal Notes</Label>
            <Textarea
              id="notes"
              rows={4}
              placeholder="Add notes about this candidate..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Button onClick={handleUpdate} disabled={isUpdating}>
              {isUpdating ? "Updating..." : "Save Changes"}
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" disabled={isDeleting}>
                  <Trash2 className="mr-2 size-4" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete the application for {application.candidateName}. This action cannot be
                    undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    {isDeleting ? "Deleting..." : "Delete Application"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
