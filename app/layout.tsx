import type React from "react"
import type { Metadata } from "next"
import { Merriweather, Inter } from "next/font/google"
import "./globals.css"
import WhatsappFab from "../components/whatsapp-fab"
import AnimatedTabTitle from "../components/animated-tab-title"

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  variable: "--font-serif",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Imah Kayu — Satu Gerbang, Berbagi Cerita dan Rasa",
  description:
    "Temukan kenikmatan bersama Imah Kayu, kafe cozy dengan suasana hangat, kopi berkualitas, dan komunitas yang ramah.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  alternates: {
    canonical: "https://imahkayu.example/",
  },
  openGraph: {
    siteName: "Imah Kayu",
    title: "Imah Kayu — Satu Gerbang, Berbagi Cerita dan Rasa",
    description:
      "Temukan kenikmatan bersama Imah Kayu, kafe cozy dengan suasana hangat, kopi berkualitas, dan komunitas yang ramah.",
    type: "website",
    url: "https://imahkayu.example/",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Imah Kayu — Satu Gerbang, Berbagi Cerita dan Rasa",
    description: "Temukan kenikmatan bersama Imah Kayu",
  },
}

export const viewport = {
  themeColor: "#8D6E63",
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${merriweather.variable} ${inter.variable} antialiased`}>
      <body className="font-sans bg-background text-foreground overflow-x-hidden">
        {children}
        <WhatsappFab />
        <AnimatedTabTitle />
      </body>
    </html>
  )
}
