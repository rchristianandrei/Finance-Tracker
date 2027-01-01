"use client"

import { Toaster } from "@/src/components/ui/sonner"
import { TooltipProvider } from "@/src/components/ui/tooltip"
import { AuthProvider } from "@/src/providers/auth-provider"
import { GoogleOAuthProvider } from "@react-oauth/google"
import { ThemeProvider } from "@/src/components/theme-provider"

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
        <TooltipProvider>
          <AuthProvider>{children}</AuthProvider>
        </TooltipProvider>
      </GoogleOAuthProvider>
      <Toaster position="top-center" richColors />
    </ThemeProvider>
  )
}
