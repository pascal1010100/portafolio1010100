import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { siteUrl, siteUrlObject } from "@/lib/site"

const socialImage = {
  url: "/social-preview-v2.png",
  width: 1200,
  height: 630,
  alt: "Pascal.dev — Web, apps, automation & AI integration",
}

// Locally hosted, variable originals. No remote font request during a production build.
const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  display: "swap",
  variable: "--font-inter",
  weight: "100 900",
  preload: true,
})

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGroteskVariable.woff2",
  display: "swap",
  variable: "--font-space-grotesk",
  weight: "300 700",
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: siteUrlObject,
  title: "Pascal.dev — Web, apps, automation & AI integration",
  description:
    "Independent digital studio building websites, custom applications, automation and AI integrations for businesses.",
  keywords: [
    "pascal.dev",
    "Digital product design",
    "Full-stack architecture",
    "AI integration",
    "Business automation",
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
    title: "Pascal.dev — Web, apps, automation & AI integration",
    description: "Websites, custom applications, automation and AI integration to help businesses grow and simplify daily work.",
    siteName: "pascal.dev",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pascal.dev — Web, apps, automation & AI integration",
    description: "Websites, custom applications, automation and AI integration to help businesses grow and simplify daily work.",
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
