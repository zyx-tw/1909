"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { authClient } from "@/lib/auth-client"

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)

  async function handleLogin() {
    setIsLoading(true)

    await authClient.signIn.social({ provider: "google", callbackURL: "/" })
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-title font-medium">1909</h1>
      <Button disabled={isLoading} onClick={handleLogin}>
        {isLoading && <Spinner />}
        {isLoading ? "Signing in…" : "Sign in with Google"}
      </Button>
    </div>
  )
}
