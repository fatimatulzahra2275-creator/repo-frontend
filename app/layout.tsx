import { ReactNode } from 'react'
import { Inter } from 'next/font/google'
import './globals.css'   // ✅ ADD THIS LINE
const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'AI Order Intelligence System',
  description: 'An intelligent order management system powered by AI',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-[#0B1F3A] antialiased`}>
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}