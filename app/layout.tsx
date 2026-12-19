import { cn } from "@/lib/utils"
import { attributeRootLayoutRequest } from "@/lib/otel/layout"
import { BottomCorners, TopCorners } from "@/components/corners"
import { LegalCorner } from "@/components/legal-corner"
import "@/styles/globals.css"
import { NextPageDecode } from "@/components/page-decode-next"
import { fontVariables } from "@/lib/fonts"

export const metadata = {
  title: "1909",
  description: "三個室友的共同支出",
  // A private app for three flatmates: keep every page out of search results.
  robots: { index: false, follow: false },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Client attribution for Sensorium — see @workspace/otel/layout for why
  // this has to run here (Node.js Server Component) and not middleware.
  await attributeRootLayoutRequest()

  return (
    <html
      lang="zh-TW"
      className={cn("antialiased", fontVariables, "font-sans")}
    >
      {/* Nothing fixed sits over the page: the top corners scroll away and
          the bottom ones are its last line. */}
      <body className="flex min-h-dvh flex-col">
        <NextPageDecode />
        <TopCorners scrolls trail={[{ label: "1909" }]} />
        {children}
        <BottomCorners scrolls copyrightTip="zyx" links={<LegalCorner />} />
      </body>
    </html>
  )
}
