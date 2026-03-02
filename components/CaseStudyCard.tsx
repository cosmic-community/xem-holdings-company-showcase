import Link from 'next/link'
import { CaseStudy } from '@/types'

export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const image = caseStudy.metadata?.featured_image

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
    >
      {image && (
        <img
          src={`${image.imgix_url}?w=900&h=500&fit=crop&auto=format,compress`}
          alt={caseStudy.title}
          width={450}
          height={250}
          className="h-48 w-full rounded-2xl object-cover"
        />
      )}
      <h3 className="mt-4 text-lg font-semibold text-ink-900">{caseStudy.title}</h3>
      <p className="mt-2 text-sm text-ink-500">{caseStudy.metadata?.summary}</p>
    </Link>
  )
}