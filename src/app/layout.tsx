import type { Metadata } from "next"
import { Toaster } from "sonner"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Mahal Prime — Temukan Kost Idealmu di Medan",
    template: "%s | Mahal Prime",
  },
  description:
    "Platform pencarian kost dan hunian mahasiswa terpercaya di Medan. Temukan kost terbaik dekat kampus dengan harga transparan, fasilitas lengkap, dan proses booking mudah.",
  keywords: [
    "kost medan",
    "kost mahasiswa medan",
    "sewa kost medan",
    "kost dekat kampus",
    "hunian mahasiswa",
    "kost murah medan",
    "mahal prime",
    "kost USU",
    "kost UNIMED",
    "kost UIN Medan",
  ],
  authors: [{ name: "Mahal Prime" }],
  creator: "Mahal Prime",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "Mahal Prime",
    title: "Mahal Prime — Temukan Kost Idealmu di Medan",
    description:
      "Platform pencarian kost dan hunian mahasiswa terpercaya di Medan. Temukan kost terbaik dekat kampus dengan harga transparan dan proses booking mudah.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahal Prime — Temukan Kost Idealmu di Medan",
    description:
      "Platform pencarian kost dan hunian mahasiswa terpercaya di Medan.",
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
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen antialiased font-serif">
        {children}
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            duration: 4000,
            classNames: {
              toast: "font-sans",
            },
          }}
        />
      </body>
    </html>
  )
}
