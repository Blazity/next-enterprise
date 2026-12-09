import { Metadata } from "next"

import { LandingPage } from "@/features/landing"

export const metadata: Metadata = {
  title: "Next.js Enterprise Boilerplate",
  description:
    "A Next.js starter where coding agents build features and lint rules, types and tests decide what merges.",
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    url: "https://next-enterprise.vercel.app/",
    images: [
      {
        width: 1200,
        height: 630,
        url: "https://raw.githubusercontent.com/Blazity/next-enterprise/main/.github/assets/project-logo.png",
      },
    ],
  },
}

export default function Web() {
  return <LandingPage />
}
