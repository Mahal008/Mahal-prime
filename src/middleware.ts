import { type NextRequest, NextResponse } from "next/server"
import { updateSession } from "@/lib/supabase/middleware"

// Routes that require authentication
const protectedPaths = [
  "/dashboard",
  "/profil",
  "/pesan",
  "/favorit",
  "/booking",
  "/kelola-properti",
  "/admin",
]

// Routes only accessible to unauthenticated users
const authPaths = ["/masuk", "/daftar"]

export async function middleware(request: NextRequest) {
  const { supabaseResponse, user } = await updateSession(request)
  const { pathname } = request.nextUrl

  // Check if the current path is protected
  const isProtectedRoute = protectedPaths.some((path) =>
    pathname.startsWith(path)
  )

  // Check if the current path is an auth route
  const isAuthRoute = authPaths.some((path) => pathname.startsWith(path))

  // Redirect unauthenticated users away from protected routes if Supabase is connected
  const hasLiveSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your_supabase')

  if (hasLiveSupabase && isProtectedRoute && !user) {
    const redirectUrl = new URL("/masuk", request.url)
    redirectUrl.searchParams.set("redirect", pathname)
    return NextResponse.redirect(redirectUrl)
  }

  // Redirect authenticated users away from auth routes
  if (hasLiveSupabase && isAuthRoute && user) {
    return NextResponse.redirect(new URL("/penyewa", request.url))
  }

  return supabaseResponse
}

export const config = {
  matcher: [],
}
