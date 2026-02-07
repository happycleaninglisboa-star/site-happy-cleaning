import type React from "react"
import type { Metadata } from "next"
import { Poppins, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { GoogleAnalytics } from "@/components/analytics/google-analytics"
import { MetaPixel } from "@/components/analytics/meta-pixel"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["400", "600", "700"],
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: "Happy Cleaning - Serviços de Limpeza Profissional",
  description:
    "Transformamos seu ambiente com limpeza profissional e cuidado especial. Atendemos residências e empresas com qualidade garantida em Lisboa, Setúbal, Évora e Algarve.",
  keywords: [
    "limpeza profissional",
    "limpeza residencial",
    "limpeza empresarial",
    "Lisboa",
    "Portugal",
    "Happy Cleaning",
  ],
  authors: [{ name: "Happy Cleaning" }],
  creator: "Happy Cleaning",
  publisher: "Happy Cleaning",
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://happycleaning.pt",
    siteName: "Happy Cleaning",
    title: "Happy Cleaning - Serviços de Limpeza Profissional",
    description:
      "Transformamos seu ambiente com limpeza profissional e cuidado especial. Atendemos residências e empresas com qualidade garantida.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Happy Cleaning - Serviços de Limpeza Profissional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Cleaning - Serviços de Limpeza Profissional",
    description: "Transformamos seu ambiente com limpeza profissional e cuidado especial.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#35D0C4" />
      </head>
      <body className={`font-sans ${poppins.variable} ${inter.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
        <GoogleAnalytics />
        <MetaPixel />
      </body>
    </html>
  )
}
