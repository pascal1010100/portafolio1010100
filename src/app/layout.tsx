import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { siteUrl, siteUrlObject } from "@/lib/site"

const socialImage = {
  url: "/social-preview-v2.png",
  width: 1200,
  height: 630,
  alt: "Pascal.dev — Websites, applications and digital tools",
}

// Font configuration
const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
  preload: true,
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: siteUrlObject,
  title: "Pascal.dev — Websites, applications and digital tools",
  description:
    "Independent digital studio building websites, custom applications and tools for businesses.",
  keywords: [
    "pascal.dev",
    "Digital product design",
    "Full-stack architecture",
    "AI-assisted development",
    "Experience design",
    "React",
    "Next.js",
    "TypeScript",
    "AI",
    "SaaS",
    "CI/CD",
  ],
  authors: [{ name: "Pascal.dev", url: siteUrl }],
  creator: "Pascal.dev",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Pascal.dev — Websites, applications and digital tools",
    description: "Websites, custom applications and tools designed to help businesses grow and simplify daily work.",
    siteName: "pascal.dev",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pascal.dev — Websites, applications and digital tools",
    description: "Websites, custom applications and tools designed to help businesses grow and simplify daily work.",
    images: [socialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <body
        className={`${inter.className} bg-background text-foreground antialiased`}
        suppressHydrationWarning
      >
        <div className="relative z-10">
          {children}
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
