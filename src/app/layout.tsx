'use client'

import './globals.css'
import { ThemeProvider } from '../context/ThemeContext'
import Header from '../layouts/Header'
import Footer from '../layouts/Footer'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
