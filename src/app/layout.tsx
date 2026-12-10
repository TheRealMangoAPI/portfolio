import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://mangoapi.dev'),
  title: {
    default: 'MangoAPI\'s Portfolio',
    template: '%s | MangoAPI',
  },
  description: '18-year-old developer from Switzerland. Web development, self-hosting and cybersecurity.',
  openGraph: {
    siteName: 'MangoAPI',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <body className={`${montserrat.className} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  )
}
