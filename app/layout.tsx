import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'Base examen',
  description: 'CRUD Next.js + Drizzle',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-3xl gap-4 p-4">
            <Link href="/" className="font-semibold">
              Accueil
            </Link>
            <Link href="/items/new" className="hover:underline">
              Ajouter
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-3xl p-4">{children}</main>
      </body>
    </html>
  )
}
