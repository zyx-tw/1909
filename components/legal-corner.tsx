"use client"

import { usePathname } from "next/navigation"

import { LegalLinks } from "@/components/corners"

// The app is in Chinese, but every zyx.tw sign-in screen is in English.
export function LegalCorner() {
  const signIn = usePathname().startsWith("/auth/login")
  return (
    <LegalLinks
      labels={signIn ? undefined : { privacy: "隱私權", terms: "條款" }}
    />
  )
}
