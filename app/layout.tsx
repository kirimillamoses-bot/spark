import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Spark — Find Love. Earn While You Connect.',
  description: 'The dating app where real connections pay. Match, chat, and earn from virtual gifts.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="noise">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
