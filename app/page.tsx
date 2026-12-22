import type { Metadata } from "next"
import { WelcomeSection } from "@/features/welcome/components/welcome-section"

export const metadata: Metadata = {
  title: "Next.js Enterprise Boilerplate",
  description: "A Next.js starter for teams and coding agents.",
}

export default function HomePage() {
  return <WelcomeSection />
}
