// app/layout.js
import { Inter } from 'next/font/google'
import './globals.css' // Import Tailwind CSS
import { siteDescription } from './data/profile'

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['500', '600', '900'] 
})

export const metadata = {
  title: "David Alexander",
  description: siteDescription,
  openGraph: {
    title: "David Alexander",
    description: siteDescription,
    url: "https://dapid.vercel.app",
    siteName: "David Alexander",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  )
}