import './globals.css'
import { ReactNode } from 'react'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 dark:bg-black text-black dark:text-white font-sans">
        <header className="sticky top-0 bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-700 z-50 p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Art Portfolio</h1>
          <nav className="flex gap-6">
            <a href="#shop" className="hover:text-indigo-500">Shop</a>
            <a href="#blog" className="hover:text-indigo-500">Blog</a>
            <a href="#about" className="hover:text-indigo-500">About</a>
            <a href="#contact" className="hover:text-indigo-500">Contact</a>
          </nav>
        </header>
        {children}
        <footer className="p-6 border-t border-zinc-200 dark:border-zinc-700 text-sm text-zinc-500 text-center">
          © 2026 Your Friend
        </footer>
      </body>
    </html>
  )
}