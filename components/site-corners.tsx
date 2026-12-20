"use client"

import { usePathname } from "next/navigation"

import {
  BottomCorners,
  TopCorners,
  useColumnUnderCorners,
} from "@/components/corners"

/*
 * The site's corners, as ui.zyx.tw sets the frame: where a page's column
 * clears them (a wide screen) all four stay fixed and clear and the page
 * scrolls under them; where it runs under them (a phone) the top corners
 * sit on a solid band and the bottom ones are the page's last line.
 */
export function SiteTop() {
  const under = useColumnUnderCorners(true, usePathname())
  return <TopCorners scrolls={under} trail={[{ label: "1909" }]} />
}

export function SiteBottom({ links }: { links: React.ReactNode }) {
  const under = useColumnUnderCorners(true, usePathname())
  return <BottomCorners scrolls={under} copyrightTip="zyx" links={links} />
}
