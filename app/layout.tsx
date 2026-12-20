import { cn } from "@/lib/utils"
import { attributeRootLayoutRequest } from "@/lib/otel/layout"
import { SiteBottom, SiteTop } from "@/components/site-corners"
import { LegalCorner } from "@/components/legal-corner"
import "@/styles/globals.css"
import { NextPageDecode } from "@/components/page-decode-next"
import { fontVariables } from "@/lib/fonts"

export const metadata = {
  title: { default: "1909", template: "%s | 1909" },
  description: "三個室友的共同支出",
  // A private app for three flatmates: keep every page out of search results.
  robots: { index: false, follow: false },
}

// Safari tints its bars from theme-color: the page's background.
export const viewport = { themeColor: "#fdfdfc" }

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
      {/* The frame: clear fixed corners on a wide screen; on a phone the top
          ones sit on a solid band and the bottom ones close the page. */}
      <body className="flex min-h-dvh flex-col">
        <NextPageDecode />
        <SiteTop />
        {children}
        <SiteBottom links={<LegalCorner />} />
      </body>
    </html>
  )
}
