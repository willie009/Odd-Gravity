import Link from 'next/link'
import Clock from './Clock'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <nav>
          <div className="nav-left">
            <Link href="/">INDEX</Link>
            <Link href="/info">INFO</Link>
            <a href="https://instagram.com" target="_blank">INSTAGRAM</a>
          </div>
          <div className="nav-clock">
            <Clock />
          </div>
          <div className="nav-center">ODD GRAVITY™</div>
          <div className="nav-right">
            <Link href="/contact">CONTACT</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}