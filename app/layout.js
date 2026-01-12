import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'

export const metadata = {
  title: 'Future Forge Labs - Enterprise AI Solutions',
  description: 'Enterprise AI Solutions Built to Scale, Secure, and Deliver Results',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

