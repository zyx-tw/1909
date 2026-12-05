"use client"

import { useState } from "react"

import { SignInButton } from "@/components/sign-in-button"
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
      <SignInButton
        provider="google"
        disabled={isLoading}
        loading={isLoading ? <Spinner /> : undefined}
        onClick={handleLogin}
      />
    </div>
  )
}
