import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="mt-4 text-lg text-text-muted">Page not found</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center px-6 py-3 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors"
      >
        Go home
      </Link>
    </main>
  )
}
