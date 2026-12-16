import { languageAlternates, localizedPath, localize, type Locale } from "@/lib/i18n"
import type { Metadata } from "next"
import { restoreLanguageScrollScript } from "@/lib/language-scroll"
import localFont from "next/font/local"
import "./globals.css"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { absoluteUrl, siteUrl, siteUrlObject } from "@/lib/site"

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

export function rootMetadata(locale: Locale): Metadata {
 const title=localize(locale,"Pascal.dev — Web, apps, automation & AI integration","Pascal.dev — Web, aplicaciones, automatización e IA")
 const description=localize(locale,"Independent digital studio building websites, custom applications, automation and AI integrations for businesses.","Estudio digital independiente que desarrolla sitios web, aplicaciones a medida, automatización e integraciones de IA para negocios.")
 const socialDescription=localize(locale,"Websites, custom applications, automation and AI integration to help businesses grow and simplify daily work.","Sitios web, aplicaciones a medida, automatización e IA para ayudar a que tu negocio crezca y simplificar el trabajo diario.")
 const url=absoluteUrl(localizedPath(locale,"/"))
 return {
  metadataBase: siteUrlObject,
  title,
  description,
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
    ...languageAlternates(locale,"/"),
  },
  openGraph: {
    type: "website",
    locale: locale === "es" ? "es_GT" : "en_US",
    url,
    title,
    description: socialDescription,
    siteName: "pascal.dev",
    images: [{...socialImage,alt:title}],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: socialDescription,
    images: [{...socialImage,alt:title}],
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
}}

export function RootLayout({
  children, locale,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  return (
    <html lang={locale} className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html:restoreLanguageScrollScript}} /></head>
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
