import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mes Capacités - Claude Code',
  description: 'Découvrez tout ce que je peux faire pour vous',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
