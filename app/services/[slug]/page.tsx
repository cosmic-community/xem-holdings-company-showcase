// app/services/[slug]/page.tsx
import RichText from '@/components/RichText'
import { getServiceBySlug } from '@/lib/queries'
import { Service } from '@/types'
import Link from 'next/link'

export default async function ServiceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service: Service | null = await getServiceBySlug(slug)

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-ink-500">Service not found.</p>
      </div>
    )
  }

  const image = service.metadata?.icon_image

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Link href="/services" className="text-sm font-medium text-brand-600 hover:text-brand-700">
        ← Back to Services
      </Link>
      <div className="mt-6 rounded-3xl bg-slate-50 p-8">
        {image && (
          <img
            src={`${image.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
            alt={service.title}
            width={120}
            height={120}
            className="h-24 w-24 rounded-2xl object-cover"
          />
        )}
        <h1 className="mt-6 text-3xl font-semibold">{service.title}</h1>
        <p className="mt-3 text-ink-500">{service.metadata?.short_description}</p>
        <div className="mt-6">
          <RichText content={service.metadata?.detailed_overview} />
        </div>
      </div>
    </div>
  )
}