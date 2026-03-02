// app/case-studies/[slug]/page.tsx
import Link from 'next/link'
import RichText from '@/components/RichText'
import { getCaseStudyBySlug } from '@/lib/queries'
import { CaseStudy } from '@/types'

export default async function CaseStudyDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy: CaseStudy | null = await getCaseStudyBySlug(slug)

  if (!caseStudy) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-ink-500">Case study not found.</p>
      </div>
    )
  }

  const image = caseStudy.metadata?.featured_image
  const relatedService = caseStudy.metadata?.related_service

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Link href="/case-studies" className="text-sm font-medium text-brand-600 hover:text-brand-700">
        ← Back to Case Studies
      </Link>

      <div className="mt-6 rounded-3xl bg-slate-50 p-8">
        {image && (
          <img
            src={`${image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
            alt={caseStudy.title}
            width={600}
            height={300}
            className="h-64 w-full rounded-2xl object-cover"
          />
        )}
        <h1 className="mt-6 text-3xl font-semibold">{caseStudy.title}</h1>
        <p className="mt-3 text-ink-500">{caseStudy.metadata?.summary}</p>

        {relatedService && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Related Service</p>
            <p className="mt-2 text-lg font-semibold text-ink-900">{relatedService.title}</p>
            <p className="mt-1 text-sm text-ink-500">{relatedService.metadata?.short_description}</p>
          </div>
        )}

        <div className="mt-6">
          <RichText content={caseStudy.metadata?.body_content} />
        </div>
      </div>
    </div>
  )
}