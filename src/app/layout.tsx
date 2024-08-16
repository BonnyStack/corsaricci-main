import type { Metadata } from 'next'
import './globals.css'


export const metadata: Metadata = {
  title: 'CorsaRicci',
  description: 'Have fun!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="">{children}</body>
    </html>
  )
}
