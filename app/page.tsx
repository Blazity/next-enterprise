import { Metadata } from "next"
import { LandingSection } from "@/features/landing/components/landing-section"

export const metadata: Metadata = {
  title: "Next.js Enterprise Boilerplate",
  description:
    "A Next.js starter for teams and coding agents, with task guides, project lint rules and pull request checks.",
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    url: "/",
  },
}

export default function Web() {
  return <LandingSection />
}
