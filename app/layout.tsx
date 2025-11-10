import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://texas.votingpublic.org"),
  title: {
    default: "Texas Gerrymandering Analysis - Voter Engagement System",
    template: "%s | Texas Voting Public",
  },
  description:
    "Comprehensive analysis of gerrymandering patterns and voter engagement tools for Texas congressional districts. Examine district boundaries, demographics, and voting patterns.",
  keywords: [
    "Texas",
    "gerrymandering",
    "voting rights",
    "congressional districts",
    "voter engagement",
    "redistricting",
    "democracy",
    "civic participation",
  ],
  authors: [{ name: "Texas Voting Public" }],
  creator: "Texas Voting Public",
  publisher: "Texas Voting Public",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://texas.votingpublic.org",
    siteName: "Texas Voting Public",
    title: "Texas Gerrymandering Analysis - Voter Engagement System",
    description:
      "Comprehensive analysis of gerrymandering patterns and voter engagement tools for Texas congressional districts.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Texas Gerrymandering Analysis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Texas Gerrymandering Analysis - Voter Engagement System",
    description:
      "Comprehensive analysis of gerrymandering patterns and voter engagement tools for Texas congressional districts.",
    images: ["/og-image.png"],
    creator: "@texasvotingpublic",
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
    google: "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://texas.votingpublic.org" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
