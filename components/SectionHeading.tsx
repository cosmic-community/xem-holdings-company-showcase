import Link from 'next/link'

interface SectionHeadingProps {
  title: string
  subtitle: string
  href?: string
}

export default function SectionHeading({ title, subtitle, href }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold text-ink-900">{title}</h2>
        <p className="mt-2 text-ink-500">{subtitle}</p>
      </div>
      {href && (
        <Link href={href} className="text-sm font-semibold text-brand-600 hover:text-brand-700">
          View all
        </Link>
      )}
    </div>
  )
}