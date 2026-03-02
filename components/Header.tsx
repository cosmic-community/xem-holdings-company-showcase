import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-lg font-semibold text-ink-900">
          XEM Holdings
        </Link>
        <nav className="flex flex-wrap gap-5 text-sm font-medium text-ink-500">
          <Link href="/services" className="hover:text-ink-900">Services</Link>
          <Link href="/team" className="hover:text-ink-900">Team</Link>
          <Link href="/testimonials" className="hover:text-ink-900">Testimonials</Link>
          <Link href="/case-studies" className="hover:text-ink-900">Case Studies</Link>
        </nav>
      </div>
    </header>
  )
}