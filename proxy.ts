import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getSession } from "@/lib/auth"

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the path is protected (dashboard routes)
  const isProtectedRoute = pathname.startsWith("/dashboard")

  if (isProtectedRoute) {
    const session = await getSession()

    if (!session) {
      // Redirect to login if not authenticated
      const loginUrl = new URL("/auth/login", request.url)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*"],
}
