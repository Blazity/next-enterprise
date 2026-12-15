import { cn } from "cn"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Manrope } from "next/font/google"

import "@/styles/tailwind.css"

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] })
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://next-enterprise.vercel.app"),
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(manrope.variable, inter.variable, jetbrainsMono.variable, "antialiased")}>
      <body className="bg-neutral-50 font-sans text-neutral-900">{children}</body>
    </html>
  )
}
